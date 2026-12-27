"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * US78 (26/12/2026) — Edición de una Ruta de Aprendizaje y reordenamiento de
 * sus cursos (`editarRuta` y `moverCursoEnRuta`).
 *
 * Hasta hoy una ruta solo permitía agregar o quitar cursos y publicar/ocultar:
 * no se podía corregir su título/descripción ni cambiar el orden del camino
 * sin quitar y volver a agregar cursos. Toda regla de acceso se valida en el
 * servidor (Regla 9) y los errores de formulario devuelven `valores` (Regla 22).
 */
const editarRutaSchema = z.object({
  rutaId: z.string().min(1, "Ruta inválida"),
  titulo: z.string().trim().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().trim().min(10, "La descripción debe tener al menos 10 caracteres"),
});

const moverCursoSchema = z.object({
  rutaId: z.string().min(1, "Ruta inválida"),
  courseId: z.string().min(1, "Curso inválido"),
  direccion: z.enum(["arriba", "abajo"]),
});

const CAMPOS_EDITAR = ["titulo", "descripcion"] as const;

export type ResultadoEditarRuta = ResultadoDeFormulario;
export type ResultadoMoverCursoRuta = { success: true } | { success: false; error: string };

export async function editarRuta(
  _prevState: ResultadoEditarRuta | null,
  formData: FormData
): Promise<ResultadoEditarRuta> {
  const valores = loQueEscribio(formData, CAMPOS_EDITAR);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "Debes iniciar sesión para realizar esta acción.",
      valores,
    };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });
  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return {
      success: false,
      error: "Solo un tutor puede editar rutas de aprendizaje.",
      valores,
    };
  }

  const parsed = editarRutaSchema.safeParse({
    rutaId: formData.get("rutaId"),
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { rutaId, titulo, descripcion } = parsed.data;

  const ruta = await prisma.rutas.findUnique({ where: { id: rutaId } });
  if (!ruta || ruta.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Esta ruta no existe o no te pertenece.",
      valores,
    };
  }

  try {
    await prisma.rutas.update({
      where: { id: rutaId },
      data: { titulo, descripcion },
    });

    revalidatePath("/tutor/rutas");
    revalidatePath(`/tutor/rutas/${rutaId}`);
    revalidatePath("/estudiante/rutas");
    revalidatePath(`/estudiante/rutas/${rutaId}`);

    return { success: true };
  } catch (error) {
    console.error("Error editando ruta:", error);
    return {
      success: false,
      error: "No se pudieron guardar los cambios de la ruta. Intenta de nuevo.",
      valores,
    };
  }
}

export async function moverCursoEnRuta(
  _prevState: ResultadoMoverCursoRuta | null,
  formData: FormData
): Promise<ResultadoMoverCursoRuta> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });
  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede reordenar cursos en una ruta." };
  }

  const parsed = moverCursoSchema.safeParse({
    rutaId: formData.get("rutaId"),
    courseId: formData.get("courseId"),
    direccion: formData.get("direccion"),
  });

  if (!parsed.success) {
    return { success: false, error: "Datos inválidos para mover el curso." };
  }

  const { rutaId, courseId, direccion } = parsed.data;

  const ruta = await prisma.rutas.findUnique({
    where: { id: rutaId },
    include: {
      cursos: {
        orderBy: { orden: "asc" },
        select: { id: true, courseId: true, orden: true },
      },
    },
  });

  if (!ruta || ruta.tutorId !== usuarioActual.id) {
    return { success: false, error: "Esta ruta no existe o no te pertenece." };
  }

  const indiceActual = ruta.cursos.findIndex((c) => c.courseId === courseId);
  if (indiceActual === -1) {
    return { success: false, error: "Este curso no pertenece a la ruta." };
  }

  const indiceDestino = direccion === "arriba" ? indiceActual - 1 : indiceActual + 1;
  if (indiceDestino < 0 || indiceDestino >= ruta.cursos.length) {
    return { success: true };
  }

  const reordenados = [...ruta.cursos];
  const [movido] = reordenados.splice(indiceActual, 1);
  reordenados.splice(indiceDestino, 0, movido);

  try {
    await prisma.$transaction(
      reordenados.map((item, idx) =>
        prisma.rutaCursos.update({
          where: { id: item.id },
          data: { orden: idx },
        })
      )
    );

    revalidatePath(`/tutor/rutas/${rutaId}`);
    revalidatePath(`/estudiante/rutas/${rutaId}`);

    return { success: true };
  } catch (error) {
    console.error("Error reordenando cursos en la ruta:", error);
    return { success: false, error: "No se pudo cambiar el orden del curso. Intenta de nuevo." };
  }
}
