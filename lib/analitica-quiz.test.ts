import { describe, expect, it } from "vitest";
import { analizarPreguntasQuiz, clasificarDificultad } from "./analitica-quiz";

const PREGUNTAS = [
  {
    id: "p1",
    enunciado: "¿Qué es un algoritmo?",
    opciones: [
      { id: "o1a", texto: "Secuencia ordenada de pasos", esCorrecta: true },
      { id: "o1b", texto: "Un cable USB", esCorrecta: false },
    ],
  },
  {
    id: "p2",
    enunciado: "¿Qué hace un bucle for?",
    opciones: [
      { id: "o2a", texto: "Repite un bloque un número de veces", esCorrecta: true },
      { id: "o2b", texto: "Apaga el equipo", esCorrecta: false },
      { id: "o2c", texto: "Borra las variables", esCorrecta: false },
    ],
  },
];

describe("analitica-quiz (US79 — Mapa de dificultad)", () => {
  it("calcula porcentaje de acierto, distractor principal y preguntas a reforzar", () => {
    const resumen = analizarPreguntasQuiz(PREGUNTAS, [
      { puntaje: 100, respuestas: { p1: "o1a", p2: "o2a" } },
      { puntaje: 50, respuestas: { p1: "o1a", p2: "o2c" } },
      { puntaje: 50, respuestas: { p1: "o1a", p2: "o2c" } },
      { puntaje: 50, respuestas: { p1: "o1a", p2: "o2b" } },
    ]);

    expect(resumen.totalIntentos).toBe(4);
    expect(resumen.promedioPuntaje).toBe(63);

    const a1 = resumen.porPregunta.get("p1");
    expect(a1?.porcentajeAcierto).toBe(100);
    expect(a1?.nivel).toBe("facil");
    expect(a1?.distractorPrincipal).toBeNull();

    const a2 = resumen.porPregunta.get("p2");
    expect(a2?.porcentajeAcierto).toBe(25);
    expect(a2?.nivel).toBe("dificil");
    expect(a2?.distractorPrincipal).toEqual({ texto: "Borra las variables", veces: 2 });

    expect(resumen.paraReforzar.map((p) => p.preguntaId)).toEqual(["p2"]);
  });

  it("tolera intentos sin mapa de respuestas sin lanzar errores", () => {
    const resumen = analizarPreguntasQuiz(PREGUNTAS, [{ puntaje: 80, respuestas: null }]);
    expect(resumen.porPregunta.get("p1")?.porcentajeAcierto).toBeNull();
    expect(clasificarDificultad(null)).toBe("sin_datos");
    expect(resumen.paraReforzar).toHaveLength(0);
  });
});
