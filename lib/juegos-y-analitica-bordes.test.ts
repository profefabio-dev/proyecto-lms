import { describe, expect, it } from "vitest";
import { analizarPreguntasQuiz } from "@/lib/analitica-quiz";
import { calcularAnaliticaSeguimiento } from "@/lib/analitica-seguimiento";
import {
  celdasEnLinea,
  crearCartasMemoria,
  generarSopaDeLetras,
  normalizarPalabraSopa,
} from "@/lib/juegos-glosario";
import {
  ordenDesordenadoDeterminista,
  partirEnBloques,
} from "@/lib/bloques-de-leccion";

/**
 * Pruebas de estrés y casos borde para US79, US80 y US81 (27/12/2026):
 * cursos vacíos, intentos sin respuestas, caracteres en español (ñ y tildes),
 * tamaños pequeños y grandes de permutaciones y marcas mal cerradas.
 */
describe("Casos borde en analítica, juegos de glosario y bloques Hot Potatoes", () => {
  it("analizarPreguntasQuiz soporta un quiz sin intentos sin dividir por cero", () => {
    const res = analizarPreguntasQuiz(
      [
        {
          id: "p1",
          enunciado: "¿Qué es un bit?",
          opciones: [
            { id: "o1", texto: "Unidad mínima", esCorrecta: true },
            { id: "o2", texto: "Un cable", esCorrecta: false },
          ],
        },
      ],
      []
    );

    const p1 = res.porPregunta.get("p1");
    expect(res.totalIntentos).toBe(0);
    expect(res.promedioPuntaje).toBeNull();
    expect(p1?.porcentajeAcierto).toBeNull();
    expect(p1?.nivel).toBe("sin_datos");
    expect(res.paraReforzar).toEqual([]);
  });

  it("analizarPreguntasQuiz detecta el distractor principal cuando el 100 % falla", () => {
    const res = analizarPreguntasQuiz(
      [
        {
          id: "p1",
          enunciado: "Pregunta trampa",
          opciones: [
            { id: "ok", texto: "Correcta", esCorrecta: true },
            { id: "mal1", texto: "Distractor A", esCorrecta: false },
            { id: "mal2", texto: "Distractor B", esCorrecta: false },
          ],
        },
      ],
      [
        { respuestas: { p1: "mal2" }, puntaje: 0 },
        { respuestas: { p1: "mal2" }, puntaje: 0 },
        { respuestas: { p1: "mal1" }, puntaje: 0 },
      ]
    );

    const p1 = res.porPregunta.get("p1");
    expect(p1?.porcentajeAcierto).toBe(0);
    expect(p1?.nivel).toBe("dificil");
    expect(p1?.distractorPrincipal?.texto).toBe("Distractor B");
    expect(p1?.distractorPrincipal?.veces).toBe(2);
    expect(res.paraReforzar).toHaveLength(1);
  });

  it("calcularAnaliticaSeguimiento devuelve ceros limpios en un curso sin estudiantes inscritos", () => {
    const res = calcularAnaliticaSeguimiento([], 10);
    expect(res.totalEstudiantes).toBe(0);
    expect(res.distribucion.superior).toBe(0);
    expect(res.distribucion.bajo).toBe(0);
    expect(res.distribucion.sinNota).toBe(0);
    expect(res.alertas.enRiesgo).toBe(0);
    expect(res.alertas.sinAvance).toBe(0);
  });

  it("juegos de glosario maneja 0 o 1 término, tildes y ñ sin lanzar excepciones", () => {
    expect(crearCartasMemoria([])).toEqual([]);
    expect(crearCartasMemoria([{ id: "1", termino: "CPU", definicion: "Procesador" }])).toHaveLength(
      2
    );

    expect(normalizarPalabraSopa("Diseño Web")).toBe("DISENOWEB");
    // Cuando la frase supera el largo cómodo de la cuadrícula, toma la palabra más larga
    expect(normalizarPalabraSopa("Árbol binario")).toBe("BINARIO");

    const sopaUnTermino = generarSopaDeLetras([
      { id: "1", termino: "Ñandú", definicion: "Ave corredora" },
    ]);
    expect(sopaUnTermino.palabras.length).toBeGreaterThanOrEqual(1);
    expect(sopaUnTermino.cuadricula.length).toBe(sopaUnTermino.tamano);
  });

  it("celdasEnLinea rechaza diagonales/L y acepta tramos rectos horizontales o verticales en ambos sentidos", () => {
    expect(celdasEnLinea({ fila: 0, col: 0 }, { fila: 2, col: 1 })).toBeNull();
    expect(celdasEnLinea({ fila: 1, col: 1 }, { fila: 3, col: 3 })).toBeNull();
    expect(celdasEnLinea({ fila: 2, col: 3 }, { fila: 2, col: 1 })).toEqual([
      { fila: 2, col: 3 },
      { fila: 2, col: 2 },
      { fila: 2, col: 1 },
    ]);
    expect(celdasEnLinea({ fila: 0, col: 4 }, { fila: 2, col: 4 })).toEqual([
      { fila: 0, col: 4 },
      { fila: 1, col: 4 },
      { fila: 2, col: 4 },
    ]);
  });

  it("ordenDesordenadoDeterminista cumple biyección y no-identidad para tamaños 0..15", () => {
    expect(ordenDesordenadoDeterminista(0, "s")).toEqual([]);
    expect(ordenDesordenadoDeterminista(1, "s")).toEqual([0]);

    for (let n = 2; n <= 15; n += 1) {
      const perm = ordenDesordenadoDeterminista(n, `semilla-${n}`);
      const repetida = ordenDesordenadoDeterminista(n, `semilla-${n}`);
      expect(perm).toEqual(repetida);
      expect([...perm].sort((a, b) => a - b)).toEqual(Array.from({ length: n }, (_, i) => i));
      expect(perm.every((v, i) => v === i)).toBe(false);
    }
  });

  it("bloques interactivos con errores de formato o sin cierre jamás borran el resto de la lección", () => {
    const texto = [
      "Párrafo inicial.",
      "",
      "::: relacionar Sin cierre",
      "A = B",
      "C = D",
      "",
      "Párrafo final que siempre debe verse.",
    ].join("\n");

    const bloques = partirEnBloques(texto);
    expect(bloques).toEqual([{ tipo: "markdown", texto }]);
  });
});
