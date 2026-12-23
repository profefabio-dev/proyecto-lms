"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol, TipoContenido } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { resolverBloqueDelMaterial } from "@/lib/bloque-para-material";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

const crearContenidoTextoSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  seccionId: z.string().optional(),
  titulo: z.string().trim().min(2, "El título es obligatorio"),
  descripcion: z.string().trim().optional(),
  // El contenido se guarda en formato Markdown (admite títulos con "#",
  // listas con "-" y negrita con "**texto**"); se renderiza en el curso
  // con react-markdown, tanto para el Tutor como para el Estudiante.
  contenido: z.string().trim().min(2, "El contenido es obligatorio"),
});

/** Lo que se le devuelve al usuario si algo falla — ver `lib/formulario.ts`. */
const CAMPOS = [
  "titulo",
  "descripcion",
  "contenido",
] as const;

type ResultadoCrearContenidoTexto = ResultadoDeFormulario<{ contenidoId: string }>;

export async function crearContenidoTexto(
  _prevState: ResultadoCrearContenidoTexto | null,
  formData: FormData
): Promise<ResultadoCrearContenidoTexto> {
  // Si algo falla, el formulario vuelve con lo escrito (02/12/2026).
  const valores = loQueEscribio(formData, CAMPOS);

  // 1. Verificar que quien llama sea un Tutor autenticado.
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
      error: "Solo un tutor puede publicar contenido.",
      valores,
    };
  }

  // 2. Validar los datos del formulario en el servidor.
  const parsed = crearContenidoTextoSchema.safeParse({
    courseId: formData.get("courseId"),
    seccionId: formData.get("seccionId") || undefined,
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    contenido: formData.get("contenido"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { courseId, seccionId, titulo, descripcion, contenido } = parsed.data;

  // 3. El curso debe existir y pertenecer al tutor autenticado.
  const curso = await prisma.courses.findUnique({ where: { id: courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Este curso no existe o no te pertenece.",
      valores,
    };
  }

  try {
    // El nuevo contenido se agrega al final del orden actual del curso.
    // US64: ningún material queda sin bloque. Si el docente no eligió uno,
    // se resuelve solo —el bloque actual, el primero, o se crea el primero
    // si el curso todavía no tiene—. Ver lib/bloque-para-material.ts
    const bloque = await resolverBloqueDelMaterial(courseId, seccionId);

    if (!bloque.ok) {
      return { success: false, error: bloque.error, valores };
    }

    const totalContenidos = await prisma.contents.count({ where: { courseId } });

    const nuevoContenido = await prisma.contents.create({
      data: {
        courseId,
        titulo,
        descripcion: descripcion || null,
        tipo: TipoContenido.TEXTO,
        contenido,
        orden: totalContenidos,
        seccionId: bloque.seccionId,
      },
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);

    return { success: true, contenidoId: nuevoContenido.id };
  } catch (error) {
    console.error("Error creando contenido de texto:", error);
    return {
      success: false,
      error: "No se pudo publicar el contenido. Intenta de nuevo.",
      valores,
    };
  }
}
