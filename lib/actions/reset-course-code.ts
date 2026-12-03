"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { conCodigoLibre } from "@/lib/codigo-unico";
import { formatearCodigoCurso } from "@/lib/course-code";

/**
 * US51 (03/12/2026) — el docente cambia el código de clase de su curso.
 *
 * **Por qué existe.** Hasta hoy el código se derivaba del id del curso, así
 * que era para siempre: si se filtraba al grupo de otro colegio, la única
 * salida era rehacer el curso. Google Classroom permite restablecerlo y
 * Moodle cambiar la clave de inscripción precisamente porque esto pasa, y
 * acá hay menores de edad del otro lado.
 *
 * **Lo que no hace, y es a propósito: no desinscribe a nadie.** Cambiar el
 * código cierra la puerta a quien todavía no ha entrado; los que ya están
 * dentro siguen dentro. Son dos problemas distintos y mezclarlos sería una
 * sorpresa muy cara — "cambié el código y perdí a mi grupo". Para sacar a
 * alguien ya existe la lista de inscritos del curso.
 */
const esquema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
});

export type ResultadoRestablecerCodigo =
  | { success: true; codigo: string }
  | { success: false; error: string };

export async function restablecerCodigoCurso(
  _prevState: ResultadoRestablecerCodigo | null,
  formData: FormData
): Promise<ResultadoRestablecerCodigo> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede cambiar el código de un curso." };
  }

  const parsed = esquema.safeParse({ courseId: formData.get("courseId") });

  if (!parsed.success) {
    return { success: false, error: "Curso inválido." };
  }

  const curso = await prisma.courses.findUnique({
    where: { id: parsed.data.courseId },
    select: { id: true, tutorId: true },
  });

  // La comprobación que sostiene la historia: el código de un curso lo
  // cambia su dueño. Sin esto, conocer un id bastaría para dejar fuera a los
  // estudiantes de otro docente.
  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no existe o no te pertenece." };
  }

  try {
    const actualizado = await conCodigoLibre(async (codigo) =>
      prisma.courses.update({
        where: { id: curso.id },
        data: { codigo },
        select: { codigo: true },
      })
    );

    revalidatePath(`/tutor/cursos/${curso.id}`);

    return { success: true, codigo: formatearCodigoCurso(actualizado.codigo) };
  } catch (error) {
    console.error("Error restableciendo el código del curso:", error);

    return { success: false, error: "No se pudo cambiar el código. Intenta de nuevo." };
  }
}
