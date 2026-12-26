/**
 * Paso 3 (Ola 1) — diagnóstico compacto de «Salud del curso» para el Taller
 * del Tutor.
 *
 * Permite ver en un golpe de vista si quedaron temas vacíos, subtemas ocultos
 * o temas sin tarea ni evaluación antes de publicar el curso a los estudiantes.
 */

export type BloqueParaSalud = {
  estado: "DISPONIBLE" | "NO_DISPONIBLE";
  lecciones: { visible: boolean }[];
  actividades: unknown[];
  quizzes: { visible: boolean }[];
};

export type SueltosParaSalud = {
  lecciones: { visible: boolean }[];
  actividades: unknown[];
  quizzes: { visible: boolean }[];
};

export type SaludCurso = {
  totalTemas: number;
  totalSubtemas: number;
  totalTareas: number;
  totalEvaluaciones: number;
  temasOcultos: number;
  subtemasOcultos: number;
  evaluacionesOcultas: number;
  temasVacios: number;
  temasSinEvaluacion: number;
  listoParaEstudiantes: boolean;
};

export function calcularSaludCurso(
  bloques: BloqueParaSalud[],
  sueltos: SueltosParaSalud
): SaludCurso {
  let totalSubtemas = sueltos.lecciones.length;
  let totalTareas = sueltos.actividades.length;
  let totalEvaluaciones = sueltos.quizzes.length;
  let temasOcultos = 0;
  let subtemasOcultos = sueltos.lecciones.filter((l) => !l.visible).length;
  let evaluacionesOcultas = sueltos.quizzes.filter((q) => !q.visible).length;
  let temasVacios = 0;
  let temasSinEvaluacion = 0;

  for (const bloque of bloques) {
    totalSubtemas += bloque.lecciones.length;
    totalTareas += bloque.actividades.length;
    totalEvaluaciones += bloque.quizzes.length;

    if (bloque.estado === "NO_DISPONIBLE") {
      temasOcultos += 1;
    }

    subtemasOcultos += bloque.lecciones.filter((l) => !l.visible).length;
    evaluacionesOcultas += bloque.quizzes.filter((q) => !q.visible).length;

    const sinNada =
      bloque.lecciones.length === 0 &&
      bloque.actividades.length === 0 &&
      bloque.quizzes.length === 0;
    if (sinNada) {
      temasVacios += 1;
    } else if (bloque.actividades.length === 0 && bloque.quizzes.length === 0) {
      temasSinEvaluacion += 1;
    }
  }

  const totalTemas = bloques.length;
  const listoParaEstudiantes =
    totalTemas > 0 &&
    totalSubtemas > 0 &&
    temasVacios === 0 &&
    temasOcultos === 0 &&
    subtemasOcultos === 0 &&
    evaluacionesOcultas === 0;

  return {
    totalTemas,
    totalSubtemas,
    totalTareas,
    totalEvaluaciones,
    temasOcultos,
    subtemasOcultos,
    evaluacionesOcultas,
    temasVacios,
    temasSinEvaluacion,
    listoParaEstudiantes,
  };
}
