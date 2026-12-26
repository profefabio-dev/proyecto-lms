import { describe, expect, it } from "vitest";
import { BIBLIOTECA_TEMAS, buscarTemaPorId } from "./index";
import { idsTemasYaEnCurso, temaYaEstaEnCurso } from "./duplicados";

describe("Detección de temas duplicados en un curso (US68)", () => {
  const temaPython = buscarTemaPorId("python-variables-condicionales")!;
  const temaAlgoritmos = buscarTemaPorId("algoritmos-vida-diaria")!;

  it("detecta el tema cuando ya existe un bloque con su título (ignorando tildes y mayúsculas)", () => {
    expect(
      temaYaEstaEnCurso(temaPython, {
        titulosBloques: ["PYTHON DESDE CERO: VARIABLES Y CONDICIONALES"],
        titulosLecciones: [],
      })
    ).toBe(true);
  });

  it("detecta el tema aunque se haya insertado dentro de otro bloque, al encontrar todas sus lecciones", () => {
    expect(
      temaYaEstaEnCurso(temaPython, {
        titulosBloques: ["Unidad 1: Programación"],
        titulosLecciones: temaPython.lecciones.map((l) => l.titulo),
      })
    ).toBe(true);
  });

  it("no da falso positivo si el curso está vacío o solo coincide una de varias lecciones", () => {
    expect(
      temaYaEstaEnCurso(temaPython, {
        titulosBloques: ["Unidad 1"],
        titulosLecciones: [temaPython.lecciones[0].titulo],
      })
    ).toBe(false);

    expect(
      temaYaEstaEnCurso(temaAlgoritmos, {
        titulosBloques: [],
        titulosLecciones: [],
      })
    ).toBe(false);
  });

  it("devuelve únicamente los ids de los temas que ya existen en el curso", () => {
    const ids = idsTemasYaEnCurso(BIBLIOTECA_TEMAS, {
      titulosBloques: [temaAlgoritmos.titulo],
      titulosLecciones: temaPython.lecciones.map((l) => l.titulo),
    });

    expect(ids).toContain("algoritmos-vida-diaria");
    expect(ids).toContain("python-variables-condicionales");
    expect(ids).toHaveLength(2);
  });
});
