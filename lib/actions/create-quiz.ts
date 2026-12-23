"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { resolverBloqueDelMaterial } from "@/lib/bloque-para-material";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * El Tutor crea un quiz vacío dentro de un curso suyo (19/11/2026); las
 * preguntas se agregan después, una por una, desde la pantalla del quiz
 * (`agregarPreguntaQuiz`).
 *
 * Nace invisible para los estudiantes a propósito: un quiz sin preguntas no
 * tiene sentido, así que el Tutor lo publica cuando ya lo armó.
 */
const crearQuizSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  seccionId: z.string().optional(),
  titulo: z.string().trim().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().trim().optional(),
  // OP08 (21/11/2026): vacío significa "sin límite", el comportamiento de
  // siempre. Un límite de 0 no tendría sentido (nadie podría responder) y
  // más de 20 equivale a no tener límite, así que se acota el rango.
  intentosMaximos: z
    .union([z.literal(""), z.coerce.number().int().min(1, "El mínimo es 1 intento").max(20, "El máximo es 20 intentos")])
    .optional(),
});

/** Lo que se le devuelve al usuario si algo falla — ver `lib/formulario.ts`. */
const CAMPOS = [
  "titulo",
  "descripcion",
  "intentosMaximos",
  "seccionId",
] as const;

type ResultadoCrearQuiz = ResultadoDeFormulario<{ quizId: string }>;

export async function crearQuiz(
  _prevState: ResultadoCrearQuiz | null,
  formData: FormData
): Promise<ResultadoCrearQuiz> {
  // Si algo falla, el formulario vuelve con lo escrito (02/12/2026).
  const valores = loQueEscribio(formData, CAMPOS);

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
      error: "Solo un tutor puede crear evaluaciones.",
      valores,
    };
  }

  const parsed = crearQuizSchema.safeParse({
    courseId: formData.get("courseId"),
    seccionId: formData.get("seccionId") || undefined,
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    intentosMaximos: formData.get("intentosMaximos") ?? undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { courseId, seccionId, titulo, descripcion, intentosMaximos } = parsed.data;

  const curso = await prisma.courses.findUnique({ where: { id: courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Este curso no existe o no te pertenece.",
      valores,
    };
  }

  // US64: la evaluación va dentro de un bloque, siempre. Si el docente no
  // eligió uno se resuelve solo, y una sección ajena al curso sigue sin
  // poder colarse por el formulario. Ver lib/bloque-para-material.ts
  const bloque = await resolverBloqueDelMaterial(courseId, seccionId);

  if (!bloque.ok) {
    return { success: false, error: bloque.error, valores };
  }

  try {
    const total = await prisma.quizzes.count({ where: { courseId } });

    const quiz = await prisma.quizzes.create({
      data: {
        courseId,
        seccionId: bloque.seccionId,
        titulo,
        descripcion: descripcion || null,
        intentosMaximos:
          typeof intentosMaximos === "number" && Number.isFinite(intentosMaximos)
            ? intentosMaximos
            : null,
        visible: false,
        orden: total,
      },
    });

    revalidatePath(`/tutor/cursos/${courseId}`);

    return { success: true, quizId: quiz.id };
  } catch (error) {
    console.error("Error creando el quiz:", error);
    return {
      success: false,
      error: "No se pudo crear la evaluación. Intenta de nuevo.",
      valores,
    };
  }
}
