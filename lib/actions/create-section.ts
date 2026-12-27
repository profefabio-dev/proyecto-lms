"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import {
  ICONO_BLOQUE_POR_DEFECTO,
  colorPorPosicion,
  esColorBloque,
  normalizarIconoBloque,
} from "@/lib/bloques";

/**
 * US30: el Tutor crea una sección para agrupar el contenido de un curso.
 * Nace siempre "Disponible" y al final de la lista (mismo criterio de
 * `orden` incremental que ya usa `crearContenidoTexto`/`crearContenidoVideo`
 * para el contenido) — el Tutor puede reordenarla después con
 * `moverSeccion`.
 */
const crearSeccionSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  titulo: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  color: z.string().optional(),
  icono: z.string().optional(),
});

type ResultadoCrearSeccion =
  | { success: true; seccionId: string }
  | { success: false; error: string };

export async function crearSeccion(
  _prevState: ResultadoCrearSeccion | null,
  formData: FormData
): Promise<ResultadoCrearSeccion> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede crear secciones." };
  }

  const parsed = crearSeccionSchema.safeParse({
    courseId: formData.get("courseId"),
    titulo: formData.get("titulo"),
    color: formData.get("color") || undefined,
    icono: formData.get("icono") || undefined,
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, titulo, color, icono } = parsed.data;

  const curso = await prisma.courses.findUnique({ where: { id: courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no te pertenece." };
  }

  try {
    const totalSecciones = await prisma.secciones.count({ where: { courseId } });

    // US64: el bloque nace con un color distinto al del anterior, rotando
    // por su posición en el curso. Sin esto saldrían todos del color por
    // defecto de la base, y la paleta no serviría de nada hasta que el
    // docente entrara a cambiarla bloque por bloque — justo el trabajo
    // manual que esta historia vino a evitar. Elegirlo es una mejora que
    // viene después; que se distingan, no.
    const seccion = await prisma.secciones.create({
      data: {
        courseId,
        titulo,
        orden: totalSecciones,
        // Lo que eligió el docente; si no eligió —o mandó una clave que ya
        // no existe— el color rota por la posición y el icono cae en el
        // de siempre. Nunca se guarda una clave inventada.
        color: esColorBloque(color) ? color : colorPorPosicion(totalSecciones),
        icono: icono === undefined ? ICONO_BLOQUE_POR_DEFECTO : normalizarIconoBloque(icono),
      },
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/tutor/cursos/${courseId}/estudio`);
    revalidatePath(`/estudiante/cursos/${courseId}`);

    return { success: true, seccionId: seccion.id };
  } catch (error) {
    console.error("Error creando sección:", error);
    return { success: false, error: "No se pudo crear la sección. Intenta de nuevo." };
  }
}
