"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

/**
 * US67 (26/12/2026) — reordenamiento directo del temario por arrastrar y
 * soltar (Drag & Drop) en el nuevo Taller del Tutor.
 *
 * Convive con `moverContenido` (US12) y `moverSeccion` (US30), que siguen
 * funcionando como respaldo accesible por teclado. Acá el servidor recibe
 * el orden final ya decidido y valida en cada llamada:
 *   1. Sesión válida y rol `TUTOR`.
 *   2. Propiedad del curso (`curso.tutorId === usuarioActual.id`).
 *   3. Que cada bloque y cada lección pertenezcan exactamente a ese curso
 *      (jamás permite colar ids ajenos ni dejar una lección sin bloque,
 *      respetando US64).
 */

const reordenarBloquesSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  ordenSeccionIds: z.array(z.string().min(1)).min(1, "Lista de bloques vacía"),
});

const moverYReordenarLeccionSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  contentId: z.string().min(1, "Lección inválida"),
  seccionDestinoId: z.string().min(1, "Bloque destino inválido"),
  ordenIdsEnDestino: z.array(z.string().min(1)).min(1, "Orden de destino vacío"),
});

export type ResultadoReordenar = { success: true } | { success: false; error: string };

async function autenticarDuenoDelCurso(courseId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false as const, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { ok: false as const, error: "Solo un tutor puede reorganizar el temario." };
  }

  const curso = await prisma.courses.findUnique({
    where: { id: courseId },
    select: { id: true, tutorId: true },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { ok: false as const, error: "Este curso no existe o no te pertenece." };
  }

  return { ok: true as const, curso };
}

export async function reordenarBloques(entrada: {
  courseId: string;
  ordenSeccionIds: string[];
}): Promise<ResultadoReordenar> {
  const parsed = reordenarBloquesSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, ordenSeccionIds } = parsed.data;
  const unicos = new Set(ordenSeccionIds);
  if (unicos.size !== ordenSeccionIds.length) {
    return { success: false, error: "La lista de bloques contiene elementos duplicados." };
  }

  const auth = await autenticarDuenoDelCurso(courseId);
  if (!auth.ok) {
    return { success: false, error: auth.error };
  }

  const seccionesExistentes = await prisma.secciones.findMany({
    where: { courseId },
    select: { id: true },
  });

  const idsDelCurso = new Set(seccionesExistentes.map((s) => s.id));
  const todosPertenecen = ordenSeccionIds.every((id) => idsDelCurso.has(id));
  if (!todosPertenecen || ordenSeccionIds.length !== seccionesExistentes.length) {
    return { success: false, error: "Los bloques no coinciden con los de este curso." };
  }

  try {
    await prisma.$transaction(
      ordenSeccionIds.map((id, indice) =>
        prisma.secciones.update({
          where: { id },
          data: { orden: indice },
        })
      )
    );

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);
    return { success: true };
  } catch (error) {
    console.error("Error reordenando bloques:", error);
    return { success: false, error: "No se pudo guardar el nuevo orden de los bloques." };
  }
}

export async function moverYReordenarLeccion(entrada: {
  courseId: string;
  contentId: string;
  seccionDestinoId: string;
  ordenIdsEnDestino: string[];
}): Promise<ResultadoReordenar> {
  const parsed = moverYReordenarLeccionSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, contentId, seccionDestinoId, ordenIdsEnDestino } = parsed.data;
  const unicos = new Set(ordenIdsEnDestino);
  if (unicos.size !== ordenIdsEnDestino.length || !unicos.has(contentId)) {
    return { success: false, error: "El orden de destino de las lecciones es inválido." };
  }

  const auth = await autenticarDuenoDelCurso(courseId);
  if (!auth.ok) {
    return { success: false, error: auth.error };
  }

  const [seccionDestino, contenidosExistentes] = await Promise.all([
    prisma.secciones.findUnique({ where: { id: seccionDestinoId }, select: { id: true, courseId: true } }),
    prisma.contents.findMany({
      where: { courseId, id: { in: ordenIdsEnDestino } },
      select: { id: true },
    }),
  ]);

  if (!seccionDestino || seccionDestino.courseId !== courseId) {
    return { success: false, error: "El bloque de destino no existe en este curso." };
  }

  if (contenidosExistentes.length !== ordenIdsEnDestino.length) {
    return { success: false, error: "Alguna lección no pertenece a este curso." };
  }

  try {
    await prisma.$transaction(
      ordenIdsEnDestino.map((id, indice) =>
        prisma.contents.update({
          where: { id },
          data: {
            orden: indice,
            ...(id === contentId ? { seccionId: seccionDestinoId } : {}),
          },
        })
      )
    );

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);
    return { success: true };
  } catch (error) {
    console.error("Error moviendo y reordenando lección:", error);
    return { success: false, error: "No se pudo guardar el nuevo orden de la lección." };
  }
}
