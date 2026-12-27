"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * US74 — Edición de los datos principales de una evaluación ya creada (26/12/2026).
 *
 * Hasta hoy una evaluación solo dejaba cambiar su visibilidad y gestionar sus
 * preguntas (US72), pero no corregir el título, la descripción ni el límite de
 * intentos (`intentosMaximos`, OP08). Misma validación de rango (1..20 o vacío
 * para sin límite) que `crearQuiz`, autorización estricta en servidor (Regla 9)
 * y conservación de lo escrito ante error (Regla 22).
 */
const editarQuizSchema = z.object({
  quizId: z.string().min(1, "Evaluación inválida"),
  titulo: z.string().trim().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().trim().optional(),
  intentosMaximos: z
    .union([
      z.literal(""),
      z.coerce
        .number()
        .int("El límite de intentos debe ser un número entero")
        .min(1, "El mínimo es 1 intento")
        .max(20, "El máximo es 20 intentos"),
    ])
    .optional(),
});

const CAMPOS = ["titulo", "descripcion", "intentosMaximos"] as const;

export type ResultadoEditarQuiz = ResultadoDeFormulario;

export async function editarQuiz(
  _prevState: ResultadoEditarQuiz | null,
  formData: FormData
): Promise<ResultadoEditarQuiz> {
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
      error: "Solo un tutor puede editar evaluaciones.",
      valores,
    };
  }

  const rawIntentos = formData.get("intentosMaximos");
  const intentosNormalizado =
    typeof rawIntentos === "string" ? rawIntentos.trim() : rawIntentos ?? "";

  const parsed = editarQuizSchema.safeParse({
    quizId: formData.get("quizId"),
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    intentosMaximos: intentosNormalizado,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { quizId, titulo, descripcion, intentosMaximos } = parsed.data;

  const quiz = await prisma.quizzes.findUnique({
    where: { id: quizId },
    include: { course: true },
  });

  if (!quiz || quiz.course.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Esta evaluación no existe o no te pertenece.",
      valores,
    };
  }

  try {
    await prisma.quizzes.update({
      where: { id: quizId },
      data: {
        titulo,
        descripcion: descripcion || null,
        intentosMaximos:
          typeof intentosMaximos === "number" && Number.isFinite(intentosMaximos)
            ? intentosMaximos
            : null,
      },
    });

    revalidatePath(`/tutor/cursos/${quiz.courseId}/quizzes/${quizId}`);
    revalidatePath(`/tutor/cursos/${quiz.courseId}`);
    revalidatePath(`/tutor/cursos/${quiz.courseId}/estudio`);
    revalidatePath(`/estudiante/cursos/${quiz.courseId}`);
    revalidatePath(`/estudiante/cursos/${quiz.courseId}/quizzes/${quizId}`);

    return { success: true };
  } catch (error) {
    console.error("Error editando la evaluación:", error);
    return {
      success: false,
      error: "No se pudieron guardar los cambios de la evaluación. Intenta de nuevo.",
      valores,
    };
  }
}
