"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

/**
 * US76 (26/12/2026) — Duplicación rápida de Tareas y Evaluaciones dentro del
 * mismo curso (para crear recuperaciones, versiones B o talleres paralelos sin
 * reescribir consignas ni preguntas).
 *
 * Reglas de seguridad e integridad (Regla 9):
 * - Solo un `TUTOR` autenticado y dueño exacto del curso.
 * - **Nunca se copian entregas, notas ni intentos de estudiantes.**
 * - La tarea duplicada nace **sin fechas límite ni de cierre** (para no nacer
 *   vencida) y **oculta** (`visible: false`) hasta que el docente la revise.
 * - La evaluación duplicada clona todas sus preguntas y opciones dentro de una
 *   transacción y nace **oculta** (`visible: false`).
 */

const duplicarActividadSchema = z.object({
  actividadId: z.string().min(1, "Actividad inválida"),
});

const duplicarQuizSchema = z.object({
  quizId: z.string().min(1, "Evaluación inválida"),
});

export type ResultadoDuplicarEvaluable =
  | { success: true; nuevoId: string; courseId: string }
  | { success: false; error: string };

export async function duplicarActividad(
  _prevState: ResultadoDuplicarEvaluable | null,
  formData: FormData
): Promise<ResultadoDuplicarEvaluable> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });
  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede duplicar tareas." };
  }

  const parsed = duplicarActividadSchema.safeParse({
    actividadId: formData.get("actividadId"),
  });

  if (!parsed.success) {
    return { success: false, error: "Actividad inválida." };
  }

  const original = await prisma.actividades.findUnique({
    where: { id: parsed.data.actividadId },
    include: { course: true },
  });

  if (!original || original.course.tutorId !== usuarioActual.id) {
    return { success: false, error: "Esta actividad no existe o no te pertenece." };
  }

  try {
    const total = await prisma.actividades.count({ where: { courseId: original.courseId } });

    const copia = await prisma.actividades.create({
      data: {
        courseId: original.courseId,
        seccionId: original.seccionId,
        titulo: `${original.titulo} (copia)`,
        descripcion: original.descripcion,
        instrucciones: original.instrucciones,
        puntajeMaximo: original.puntajeMaximo,
        tipoEntrega: original.tipoEntrega,
        fechaLimite: null,
        fechaCierre: null,
        visible: false,
        orden: total,
      },
    });

    revalidatePath(`/tutor/cursos/${original.courseId}`);
    revalidatePath(`/tutor/cursos/${original.courseId}/estudio`);
    revalidatePath(`/estudiante/cursos/${original.courseId}`);

    return { success: true, nuevoId: copia.id, courseId: original.courseId };
  } catch (error) {
    console.error("Error duplicando actividad:", error);
    return { success: false, error: "No se pudo duplicar la tarea. Intenta de nuevo." };
  }
}

export async function duplicarQuiz(
  _prevState: ResultadoDuplicarEvaluable | null,
  formData: FormData
): Promise<ResultadoDuplicarEvaluable> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });
  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede duplicar evaluaciones." };
  }

  const parsed = duplicarQuizSchema.safeParse({
    quizId: formData.get("quizId"),
  });

  if (!parsed.success) {
    return { success: false, error: "Evaluación inválida." };
  }

  const original = await prisma.quizzes.findUnique({
    where: { id: parsed.data.quizId },
    include: {
      course: true,
      preguntas: {
        orderBy: { orden: "asc" },
        include: { opciones: { orderBy: { orden: "asc" } } },
      },
    },
  });

  if (!original || original.course.tutorId !== usuarioActual.id) {
    return { success: false, error: "Esta evaluación no existe o no te pertenece." };
  }

  try {
    const total = await prisma.quizzes.count({ where: { courseId: original.courseId } });

    const copia = await prisma.$transaction(async (tx) => {
      const nuevoQuiz = await tx.quizzes.create({
        data: {
          courseId: original.courseId,
          seccionId: original.seccionId,
          titulo: `${original.titulo} (copia)`,
          descripcion: original.descripcion,
          intentosMaximos: original.intentosMaximos,
          visible: false,
          orden: total,
        },
      });

      for (const pregunta of original.preguntas) {
        await tx.preguntasQuiz.create({
          data: {
            quizId: nuevoQuiz.id,
            enunciado: pregunta.enunciado,
            orden: pregunta.orden,
            opciones: {
              create: pregunta.opciones.map((opcion) => ({
                texto: opcion.texto,
                esCorrecta: opcion.esCorrecta,
                orden: opcion.orden,
              })),
            },
          },
        });
      }

      return nuevoQuiz;
    });

    revalidatePath(`/tutor/cursos/${original.courseId}`);
    revalidatePath(`/tutor/cursos/${original.courseId}/estudio`);
    revalidatePath(`/estudiante/cursos/${original.courseId}`);

    return { success: true, nuevoId: copia.id, courseId: original.courseId };
  } catch (error) {
    console.error("Error duplicando evaluación:", error);
    return { success: false, error: "No se pudo duplicar la evaluación. Intenta de nuevo." };
  }
}
