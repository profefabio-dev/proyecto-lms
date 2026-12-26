import { describe, expect, it } from "vitest";
import { calcularSaludCurso } from "./salud-curso";

const SUELTOS_VACIOS = { lecciones: [], actividades: [], quizzes: [] };

describe("calcularSaludCurso (Paso 3)", () => {
  it("marca un curso completo, visible y con evaluaciones como listo para estudiantes", () => {
    const salud = calcularSaludCurso(
      [
        {
          estado: "DISPONIBLE",
          lecciones: [{ visible: true }, { visible: true }],
          actividades: [{ id: "a1" }],
          quizzes: [{ visible: true }],
        },
      ],
      SUELTOS_VACIOS
    );

    expect(salud).toEqual({
      totalTemas: 1,
      totalSubtemas: 2,
      totalTareas: 1,
      totalEvaluaciones: 1,
      temasOcultos: 0,
      subtemasOcultos: 0,
      evaluacionesOcultas: 0,
      temasVacios: 0,
      temasSinEvaluacion: 0,
      listoParaEstudiantes: true,
    });
  });

  it("detecta temas vacíos, temas ocultos, subtemas ocultos y temas sin evaluación", () => {
    const salud = calcularSaludCurso(
      [
        {
          estado: "DISPONIBLE",
          lecciones: [{ visible: true }, { visible: false }],
          actividades: [],
          quizzes: [],
        },
        {
          estado: "NO_DISPONIBLE",
          lecciones: [],
          actividades: [],
          quizzes: [],
        },
      ],
      { lecciones: [{ visible: false }], actividades: [], quizzes: [{ visible: false }] }
    );

    expect(salud.totalTemas).toBe(2);
    expect(salud.totalSubtemas).toBe(3);
    expect(salud.temasOcultos).toBe(1);
    expect(salud.subtemasOcultos).toBe(2);
    expect(salud.evaluacionesOcultas).toBe(1);
    expect(salud.temasVacios).toBe(1);
    expect(salud.temasSinEvaluacion).toBe(1);
    expect(salud.listoParaEstudiantes).toBe(false);
  });

  it("un curso sin temas nunca está listo para estudiantes", () => {
    const salud = calcularSaludCurso([], SUELTOS_VACIOS);
    expect(salud.listoParaEstudiantes).toBe(false);
  });
});
