"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import {
  eliminarImagenCursoDeStorage,
  pathDeImagenCursoSubida,
  subirFotoPerfilTutorAStorage,
} from "@/lib/supabase/storage";
import {
  MAX_TAMANO_FOTO_PERFIL_BYTES,
  esTipoFotoPerfilPermitido,
  esUrlRedSocialSegura,
  parsearPerfilTutor,
  type PerfilTutorDatos,
} from "@/lib/perfil-tutor";

export type ResultadoAccionPerfil =
  | { success: true; mensaje: string; fotoUrl?: string | null }
  | { success: false; error: string };

async function verificarTutorAutenticado(): Promise<
  { ok: true; userId: string } | { ok: false; error: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Debes iniciar sesión para editar tu perfil." };
  }

  const usuarioActual = await prisma.users.findUnique({
    where: { authId: user.id },
    select: { id: true, rol: true },
  });

  if (!usuarioActual || usuarioActual.rol !== "TUTOR") {
    return { ok: false, error: "Solo los tutores pueden gestionar su hoja de vida docente." };
  }

  return { ok: true, userId: usuarioActual.id };
}

function revalidarRutasPerfil() {
  revalidatePath("/tutor/perfil");
  revalidatePath("/tutor");
  revalidatePath("/estudiante/cursos", "layout");
}

function parsearJsonSeguro(campo: FormDataEntryValue | null): unknown {
  if (typeof campo !== "string" || campo.trim().length === 0) return [];
  try {
    return JSON.parse(campo);
  } catch {
    return [];
  }
}

/**
 * US33 (27/12/2026) — Guarda los datos textuales, listas de hoja de vida,
 * hobbies, redes sociales y visibilidad del perfil del Tutor.
 *
 * No sobreescribe `fotoUrl` (la foto se gestiona con `actualizarFotoPerfilTutor`
 * y `quitarFotoPerfilTutor` para no obligar a re-subir el archivo al editar texto).
 */
export async function guardarPerfilTutor(
  _prevState: ResultadoAccionPerfil | null,
  formData: FormData
): Promise<ResultadoAccionPerfil> {
  const sesion = await verificarTutorAutenticado();
  if (!sesion.ok) {
    return { success: false, error: sesion.error };
  }

  const titular = String(formData.get("titular") ?? "").trim();
  const mensajeMotivador = String(formData.get("mensajeMotivador") ?? "").trim();
  const biografia = String(formData.get("biografia") ?? "").trim();
  const visibleParaEstudiantes = formData.get("visibleParaEstudiantes") === "true";

  if (titular.length > 140) {
    return { success: false, error: "El titular profesional no puede superar 140 caracteres." };
  }
  if (mensajeMotivador.length > 280) {
    return {
      success: false,
      error: "El mensaje motivador para tus estudiantes no puede superar 280 caracteres.",
    };
  }
  if (biografia.length > 1500) {
    return { success: false, error: "La reseña personal no puede superar 1500 caracteres." };
  }

  const redesCrudas = parsearJsonSeguro(formData.get("redesSocialesJson"));
  if (Array.isArray(redesCrudas)) {
    for (const item of redesCrudas) {
      if (
        item &&
        typeof item === "object" &&
        "url" in item &&
        typeof (item as { url: unknown }).url === "string"
      ) {
        const url = (item as { url: string }).url.trim();
        if (url.length > 0 && !esUrlRedSocialSegura(url)) {
          return {
            success: false,
            error: `El enlace «${url}» no es válido. Usa una dirección segura que empiece por https://`,
          };
        }
      }
    }
  }

  const datosLimpios: PerfilTutorDatos = parsearPerfilTutor({
    titular,
    mensajeMotivador,
    biografia,
    formacion: parsearJsonSeguro(formData.get("formacionJson")),
    capacitaciones: parsearJsonSeguro(formData.get("capacitacionesJson")),
    experiencia: parsearJsonSeguro(formData.get("experienciaJson")),
    logros: parsearJsonSeguro(formData.get("logrosJson")),
    intereses: parsearJsonSeguro(formData.get("interesesJson")),
    redesSociales: redesCrudas,
    visibleParaEstudiantes,
  });

  const payload = {
    titular: datosLimpios.titular,
    mensajeMotivador: datosLimpios.mensajeMotivador,
    biografia: datosLimpios.biografia,
    formacion: datosLimpios.formacion,
    capacitaciones: datosLimpios.capacitaciones,
    experiencia: datosLimpios.experiencia,
    logros: datosLimpios.logros,
    intereses: datosLimpios.intereses,
    redesSociales: datosLimpios.redesSociales,
    visibleParaEstudiantes: datosLimpios.visibleParaEstudiantes,
  };

  try {
    await prisma.perfilesTutor.upsert({
      where: { userId: sesion.userId },
      create: {
        userId: sesion.userId,
        ...payload,
      },
      update: payload,
    });
  } catch (error) {
    console.error("Error guardando perfil del tutor:", error);
    return {
      success: false,
      error: "No se pudo guardar tu perfil en este momento. Intenta de nuevo.",
    };
  }

  revalidarRutasPerfil();
  return { success: true, mensaje: "Tu hoja de vida y perfil quedaron guardados." };
}

/**
 * Sube una foto de perfil del Tutor validando estrictamente formato
 * (JPG, PNG, WEBP) y tamaño (máx. 2 MB), con rollback en Storage si falla BD
 * y eliminación limpia de la foto anterior.
 */
export async function actualizarFotoPerfilTutor(
  formData: FormData
): Promise<ResultadoAccionPerfil> {
  const sesion = await verificarTutorAutenticado();
  if (!sesion.ok) {
    return { success: false, error: sesion.error };
  }

  const archivo = formData.get("foto");
  if (!(archivo instanceof File) || archivo.size === 0) {
    return { success: false, error: "Selecciona una imagen antes de subirla." };
  }

  if (!esTipoFotoPerfilPermitido(archivo.type)) {
    return {
      success: false,
      error: "Formato no permitido. Sube una foto en JPG, PNG o WEBP.",
    };
  }

  if (archivo.size > MAX_TAMANO_FOTO_PERFIL_BYTES) {
    return {
      success: false,
      error: "La foto supera el límite permitido de 2 MB. Elige una imagen más liviana.",
    };
  }

  const perfilPrevio = await prisma.perfilesTutor.findUnique({
    where: { userId: sesion.userId },
    select: { fotoUrl: true },
  });

  let subida: { path: string; url: string };
  try {
    subida = await subirFotoPerfilTutorAStorage(sesion.userId, archivo);
  } catch (error) {
    console.error("Error subiendo foto de perfil del tutor:", error);
    return {
      success: false,
      error: "No se pudo subir la imagen al almacenamiento. Intenta de nuevo.",
    };
  }

  try {
    await prisma.perfilesTutor.upsert({
      where: { userId: sesion.userId },
      create: {
        userId: sesion.userId,
        fotoUrl: subida.url,
      },
      update: {
        fotoUrl: subida.url,
      },
    });
  } catch (error) {
    console.error("Error guardando URL de foto de perfil en BD:", error);
    try {
      await eliminarImagenCursoDeStorage(subida.path);
    } catch {
      // Mejor esfuerzo para no dejar archivos huérfanos.
    }
    return {
      success: false,
      error: "No se pudo actualizar tu foto en la base de datos. Intenta de nuevo.",
    };
  }

  const rutaAnterior = pathDeImagenCursoSubida(perfilPrevio?.fotoUrl);
  if (rutaAnterior && rutaAnterior !== subida.path) {
    try {
      await eliminarImagenCursoDeStorage(rutaAnterior);
    } catch (error) {
      console.error("No se pudo eliminar la foto anterior del tutor:", error);
    }
  }

  revalidarRutasPerfil();
  return {
    success: true,
    mensaje: "Foto de perfil actualizada.",
    fotoUrl: subida.url,
  };
}

/**
 * Elimina la foto de perfil actual del Tutor y borra el archivo de Storage si
 * pertenece a nuestro bucket.
 */
export async function quitarFotoPerfilTutor(): Promise<ResultadoAccionPerfil> {
  const sesion = await verificarTutorAutenticado();
  if (!sesion.ok) {
    return { success: false, error: sesion.error };
  }

  const perfilPrevio = await prisma.perfilesTutor.findUnique({
    where: { userId: sesion.userId },
    select: { fotoUrl: true },
  });

  if (!perfilPrevio?.fotoUrl) {
    return { success: true, mensaje: "No había foto cargada.", fotoUrl: null };
  }

  try {
    await prisma.perfilesTutor.update({
      where: { userId: sesion.userId },
      data: { fotoUrl: null },
    });
  } catch (error) {
    console.error("Error quitando foto de perfil del tutor:", error);
    return { success: false, error: "No se pudo quitar la foto. Intenta de nuevo." };
  }

  const rutaAnterior = pathDeImagenCursoSubida(perfilPrevio.fotoUrl);
  if (rutaAnterior) {
    try {
      await eliminarImagenCursoDeStorage(rutaAnterior);
    } catch (error) {
      console.error("No se pudo borrar el archivo de foto en Storage:", error);
    }
  }

  revalidarRutasPerfil();
  return { success: true, mensaje: "Foto de perfil retirada.", fotoUrl: null };
}
