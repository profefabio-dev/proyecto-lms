"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * US72 — Gestión completa de preguntas en Evaluaciones (26/12/2026).
 *
 * Hasta hoy el Tutor solo podía agregar preguntas nuevas a una evaluación:
 * si cometía un error de escritura o marcaba mal la respuesta correcta, tenía
 * que borrar la evaluación entera. Aquí se habilita editar y eliminar cada
 * pregunta manteniendo todas las reglas de acceso y de integridad en el servidor
 * (Regla 9 de AGENTS.md):
 *
 * - Solo un `TUTOR` autenticado y dueño exacto del curso puede editar o borrar.
 * - Al borrar, si la evaluación está publicada (`visible: true`) y solo queda
 *   esa pregunta, se bloquea la eliminación para conservar la invariante de US40
 *   (ninguna evaluación publicada queda vacía con 0 preguntas).
 * - Todo error devuelve `valores` para no vaciar lo escrito (Regla 22).
 */
const editarPreguntaSchema = z.object({
  preguntaId: z.string().min(1, "Pregunta inválida"),
  enunciado: z.string().trim().min(5, "El enunciado debe tener al menos 5 caracteres"),
  correcta: z.coerce.number().int().min(0).max(3),
});

const eliminarPreguntaSchema = z.object({
  preguntaId: z.string().min(1, "Pregunta inválida"),
});

const CAMPOS_EDITAR = [
  "enunciado",
  "correcta",
  "opcion0",
  "opcion1",
  "opcion2",
  "opcion3",
] as const;

export type ResultadoEditarPregunta = ResultadoDeFormulario;
export type ResultadoEliminarPregunta = { success: true } | { success: false; error: string };

export async function editarPreguntaQuiz(
  _prevState: ResultadoEditarPregunta | null,
  formData: FormData
): Promise<ResultadoEditarPregunta> {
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
      error: "Solo un tutor puede editar preguntas de una evaluación.",
      valores,
    };
  }

  const parsed = editarPreguntaSchema.safeParse({
    preguntaId: formData.get("preguntaId"),
    enunciado: formData.get("enunciado"),
    correcta: formData.get("correcta"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { preguntaId, enunciado, correcta } = parsed.data;

  // Misma convención que `agregarPreguntaQuiz`: opcion0..opcion3; vacías se descartan
  // para admitir tanto preguntas de 4 opciones como Verdadero/Falso de 2 opciones.
  const opciones = [0, 1, 2, 3]
    .map((indice) => ({
      indice,
      texto: String(formData.get(`opcion${indice}`) ?? "").trim(),
    }))
    .filter((opcion) => opcion.texto.length > 0);

  if (opciones.length < 2) {
    return {
      success: false,
      error: "Escribe al menos dos opciones de respuesta.",
      valores,
    };
  }

  if (!opciones.some((opcion) => opcion.indice === correcta)) {
    return {
      success: false,
      error: "Marca cuál de las opciones que escribiste es la correcta.",
      valores,
    };
  }

  const pregunta = await prisma.preguntasQuiz.findUnique({
    where: { id: preguntaId },
    include: {
      quiz: {
        include: { course: true },
      },
    },
  });

  if (!pregunta || pregunta.quiz.course.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Esta pregunta no existe o no te pertenece.",
      valores,
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.preguntasQuiz.update({
        where: { id: preguntaId },
        data: { enunciado },
      });

      await tx.opcionesQuiz.deleteMany({
        where: { preguntaId },
      });

      await tx.opcionesQuiz.createMany({
        data: opciones.map((opcion, posicion) => ({
          preguntaId,
          texto: opcion.texto,
          esCorrecta: opcion.indice === correcta,
          orden: posicion,
        })),
      });
    });

    revalidatePath(`/tutor/cursos/${pregunta.quiz.courseId}/quizzes/${pregunta.quizId}`);
    revalidatePath(`/estudiante/cursos/${pregunta.quiz.courseId}/quizzes/${pregunta.quizId}`);

    return { success: true };
  } catch (error) {
    console.error("Error editando pregunta del quiz:", error);
    return {
      success: false,
      error: "No se pudo guardar los cambios de la pregunta. Intenta de nuevo.",
      valores,
    };
  }
}

export async function eliminarPreguntaQuiz(
  _prevState: ResultadoEliminarPregunta | null,
  formData: FormData
): Promise<ResultadoEliminarPregunta> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "Debes iniciar sesión para realizar esta acción.",
    };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return {
      success: false,
      error: "Solo un tutor puede eliminar preguntas de una evaluación.",
    };
  }

  const parsed = eliminarPreguntaSchema.safeParse({
    preguntaId: formData.get("preguntaId"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Pregunta inválida.",
    };
  }

  const { preguntaId } = parsed.data;

  const pregunta = await prisma.preguntasQuiz.findUnique({
    where: { id: preguntaId },
    include: {
      quiz: {
        include: { course: true },
      },
    },
  });

  if (!pregunta || pregunta.quiz.course.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Esta pregunta no existe o no te pertenece.",
    };
  }

  const totalPreguntas = await prisma.preguntasQuiz.count({
    where: { quizId: pregunta.quizId },
  });

  // Invariante de US40: una evaluación publicada nunca puede quedarse sin preguntas.
  if (pregunta.quiz.visible && totalPreguntas <= 1) {
    return {
      success: false,
      error:
        "No puedes eliminar la única pregunta de una evaluación publicada. Ocúltala primero o agrega otra pregunta.",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.opcionesQuiz.deleteMany({
        where: { preguntaId },
      });

      await tx.preguntasQuiz.delete({
        where: { id: preguntaId },
      });

      const restantes = await tx.preguntasQuiz.findMany({
        where: { quizId: pregunta.quizId },
        orderBy: { orden: "asc" },
        select: { id: true },
      });

      await Promise.all(
        restantes.map((item, idx) =>
          tx.preguntasQuiz.update({
            where: { id: item.id },
            data: { orden: idx },
          })
        )
      );
    });

    revalidatePath(`/tutor/cursos/${pregunta.quiz.courseId}/quizzes/${pregunta.quizId}`);
    revalidatePath(`/estudiante/cursos/${pregunta.quiz.courseId}/quizzes/${pregunta.quizId}`);
    revalidatePath(`/tutor/cursos/${pregunta.quiz.courseId}`);

    return { success: true };
  } catch (error) {
    console.error("Error eliminando pregunta del quiz:", error);
    return {
      success: false,
      error: "No se pudo eliminar la pregunta. Intenta de nuevo.",
    };
  }
}
