"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

/**
 * US30: el Tutor elimina una sección. Su contenido NO se borra.
 *
 * **Reescrito en US64 (23/12/2026), por dos razones.**
 *
 * La primera es la regla nueva: ningún material queda sin bloque, así que
 * mandarlo a `seccionId: null` —lo que hacía esta acción— dejó de ser una
 * salida. Ahora el material **se muda al bloque vecino**: el que esté
 * marcado como actual, o el primero por orden. Si el bloque que se elimina
 * es el único del curso y tiene material, la acción se niega y lo dice: no
 * hay a dónde mudarlo, y borrar lecciones publicadas por eliminar la
 * agrupación que las contenía sería la peor lectura posible de "eliminar
 * una sección". Un bloque vacío, en cambio, se elimina aunque sea el único.
 *
 * La segunda es un defecto que llevaba desde el 19/11/2026 y que nadie
 * había visto: esta acción solo reasignaba `contents`. Las **actividades**
 * y las **evaluaciones** de la sección quedaban a merced del
 * `ON DELETE SET NULL` de su clave foránea, así que desaparecían del
 * temario sin que nada avisara. Se mudan las tres tablas.
 */
const eliminarSeccionSchema = z.object({
  seccionId: z.string().min(1, "Sección inválida"),
});

type ResultadoEliminarSeccion =
  | { success: true; movidos: number; destino: string | null }
  | { success: false; error: string };

export async function eliminarSeccion(
  _prevState: ResultadoEliminarSeccion | null,
  formData: FormData
): Promise<ResultadoEliminarSeccion> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede eliminar secciones." };
  }

  const parsed = eliminarSeccionSchema.safeParse({ seccionId: formData.get("seccionId") });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { seccionId } = parsed.data;

  const seccion = await prisma.secciones.findUnique({ where: { id: seccionId } });

  if (!seccion) {
    return { success: false, error: "Esta sección no existe." };
  }

  const curso = await prisma.courses.findUnique({ where: { id: seccion.courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no te pertenece." };
  }

  // A dónde se muda lo que tenga adentro: el bloque actual del curso si no
  // es este mismo, y si no, el primero por orden.
  const vecino =
    (await prisma.secciones.findFirst({
      where: { courseId: seccion.courseId, esActual: true, id: { not: seccionId } },
      orderBy: { orden: "asc" },
    })) ??
    (await prisma.secciones.findFirst({
      where: { courseId: seccion.courseId, id: { not: seccionId } },
      orderBy: { orden: "asc" },
    }));

  const material =
    (await prisma.contents.count({ where: { seccionId } })) +
    (await prisma.actividades.count({ where: { seccionId } })) +
    (await prisma.quizzes.count({ where: { seccionId } }));

  if (!vecino && material > 0) {
    return {
      success: false,
      error:
        "Este es el único bloque del curso y tiene material adentro. Crea otro bloque y mueve el material antes de eliminarlo.",
    };
  }

  try {
    const destino = vecino ? { seccionId: vecino.id } : undefined;

    await prisma.$transaction([
      ...(destino
        ? [
            prisma.contents.updateMany({ where: { seccionId }, data: destino }),
            prisma.actividades.updateMany({ where: { seccionId }, data: destino }),
            prisma.quizzes.updateMany({ where: { seccionId }, data: destino }),
          ]
        : []),
      prisma.secciones.delete({ where: { id: seccionId } }),
    ]);

    revalidatePath(`/tutor/cursos/${seccion.courseId}`);
    revalidatePath(`/estudiante/cursos/${seccion.courseId}`);

    return { success: true, movidos: material, destino: vecino?.titulo ?? null };
  } catch (error) {
    console.error("Error eliminando sección:", error);
    return { success: false, error: "No se pudo eliminar la sección. Intenta de nuevo." };
  }
}
