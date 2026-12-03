/**
 * US51 — el código de clase (reescrita el 03/12/2026).
 *
 * El código dejó de derivarse del id del curso y pasó a ser una columna
 * propia, aleatoria y reemplazable. Las pruebas de la versión anterior
 * —`codigoDelCurso`, `cursosQueCoinciden`— comprobaban el emparejamiento en
 * memoria que ahora hace el índice único de la base de datos, así que se van
 * con ella.
 */
import { describe, it, expect } from "vitest";
import {
  LARGO_CODIGO_CURSO,
  esFormaDeCodigo,
  filtroPorCodigoCurso,
  formatearCodigoCurso,
  generarCodigoCurso,
  normalizarCodigoCurso,
} from "./course-code";

describe("generarCodigoCurso", () => {
  it("da ocho caracteres del alfabeto sin letras confundibles", () => {
    // Se proyecta en el salón y se copia a mano: una O que es un cero, o una
    // l que es un uno, es un estudiante que no entra y un docente que no
    // entiende por qué.
    for (let i = 0; i < 200; i += 1) {
      const codigo = generarCodigoCurso();

      expect(codigo).toHaveLength(LARGO_CODIGO_CURSO);
      expect(codigo).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{8}$/);
    }
  });

  it("no repite: doscientos códigos dan doscientos distintos", () => {
    // No prueba que sean únicos —eso lo garantiza el índice de la base—,
    // sino que hay aleatoriedad de verdad detrás. Un generador roto que
    // devolviera siempre lo mismo pasaría la prueba de arriba.
    const codigos = new Set(Array.from({ length: 200 }, () => generarCodigoCurso()));

    expect(codigos.size).toBe(200);
  });
});

describe("normalizarCodigoCurso", () => {
  it("quita guiones y mayúsculas", () => {
    expect(normalizarCodigoCurso("C8E1-4B2D")).toBe("c8e14b2d");
    expect(normalizarCodigoCurso(" c8e1 - 4b2d! ")).toBe("c8e14b2d");
    expect(normalizarCodigoCurso("c8e14b2d")).toBe("c8e14b2d");
  });
});

describe("formatearCodigoCurso", () => {
  it("parte el código en dos mitades, en mayúsculas", () => {
    expect(formatearCodigoCurso("abcd2345")).toBe("ABCD-2345");
    expect(formatearCodigoCurso("ABCD-2345")).toBe("ABCD-2345");
  });

  it("un código incompleto se muestra tal cual, sin inventar el guion", () => {
    expect(formatearCodigoCurso("ABC")).toBe("ABC");
  });

  it("recibe el código, no el id del curso", () => {
    // Antes del 03/12/2026 recibía el id y derivaba de él el código. Si
    // alguien vuelve a pasarle un id, lo que sale son los primeros ocho
    // caracteres de ese id — y ya no es el código real de nadie.
    const codigoGuardado = "HJKM7788";

    expect(formatearCodigoCurso(codigoGuardado)).toBe("HJKM-7788");
  });
});

describe("esFormaDeCodigo", () => {
  it("acepta ocho caracteres, con guion o sin él", () => {
    expect(esFormaDeCodigo("ABCD-2345")).toBe(true);
    expect(esFormaDeCodigo("abcd2345")).toBe(true);
  });

  it("rechaza lo que es una búsqueda y no un código", () => {
    // Es lo que distingue "ABCD-2345" de una búsqueda de texto en el
    // buscador del campus, sin hacerle una consulta de más a la base.
    expect(esFormaDeCodigo("ABCD")).toBe(false);
    expect(esFormaDeCodigo("")).toBe(false);
  });

  it("UNA PALABRA DE OCHO LETRAS no es un código", () => {
    // Contar ocho caracteres no alcanzaba: "robotica" entraba como código y
    // se iba a la base a buscarlo. Las vocales que el alfabeto no tiene
    // —o, i— son justamente las que casi ninguna palabra del español
    // esquiva.
    expect(esFormaDeCodigo("robotica")).toBe(false);
    expect(esFormaDeCodigo("historia")).toBe(false);
    expect(esFormaDeCodigo("quimica1")).toBe(false);
  });

  it("acepta los códigos viejos, que son hexadecimales", () => {
    // Los cursos anteriores a la migración conservaron su código derivado
    // del id, que sí puede tener ceros y unos.
    expect(esFormaDeCodigo("0011ABCD")).toBe(true);
  });
});

describe("filtroPorCodigoCurso", () => {
  it("es una igualdad exacta, no un comienzo", () => {
    // **Esta es la prueba que importa.** Mientras el código era un prefijo
    // del id, el filtro era `startsWith` y había que confirmar la
    // coincidencia después en memoria: cuatro caracteres entraban igual que
    // ocho. Con la columna propia, el índice único decide.
    expect(filtroPorCodigoCurso("abcd2345")).toEqual({
      equals: "abcd2345",
      mode: "insensitive",
    });
  });
});
