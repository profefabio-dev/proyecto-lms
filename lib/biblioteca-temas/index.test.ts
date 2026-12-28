import { describe, expect, it } from "vitest";
import { esColorBloque, esIconoBloque } from "@/lib/bloques";
import {
  AREAS_BIBLIOTECA,
  BIBLIOTECA_TEMAS,
  buscarTemaPorId,
  filtrarTemasBiblioteca,
} from "./index";

describe("Biblioteca de Temas Modulares (US68)", () => {
  it("contiene al menos 34 temas con ids únicos, colores e íconos válidos de US64", () => {
    // Eran 36 hasta el 27/12/2026, cuando se quitaron los dos temas que
    // repetían a otro para el mismo rango de grados (US89, detectados por
    // `parecidos.test.ts`). El número bajó porque la biblioteca siempre tuvo
    // 34 temas distintos: dos venían por duplicado.
    expect(BIBLIOTECA_TEMAS.length).toBeGreaterThanOrEqual(34);

    const ids = new Set<string>();
    for (const tema of BIBLIOTECA_TEMAS) {
      expect(ids.has(tema.id)).toBe(false);
      ids.add(tema.id);

      expect(esColorBloque(tema.colorBloque)).toBe(true);
      expect(esIconoBloque(tema.iconoBloque)).toBe(true);
      expect(tema.lecciones.length).toBeGreaterThanOrEqual(1);
      expect(tema.glosario.length).toBeGreaterThanOrEqual(1);

      if (tema.quiz) {
        expect(tema.quiz.preguntas.length).toBeGreaterThanOrEqual(1);
        for (const pregunta of tema.quiz.preguntas) {
          expect(pregunta.opciones.length).toBeGreaterThanOrEqual(2);
          expect(pregunta.opciones.some((o) => o.esCorrecta)).toBe(true);
        }
      }
    }
  });

  it("cubre todas las áreas declaradas en AREAS_BIBLIOTECA", () => {
    const areasPresentes = new Set(BIBLIOTECA_TEMAS.map((t) => t.area));
    for (const area of AREAS_BIBLIOTECA) {
      expect(areasPresentes.has(area)).toBe(true);
    }
  });

  it("encuentra temas por id y devuelve null para ids inexistentes", () => {
    const python = buscarTemaPorId("python-variables-condicionales");
    expect(python?.titulo).toContain("Python");
    expect(buscarTemaPorId("tema-inventado")).toBeNull();
  });

  it("filtra plegando tildes y ñ (Regla 21), por área y por grado", () => {
    // "diseno" sin ñ debe encontrar "Diseño web básico" y "Teoría del color"
    const conDiseno = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { consulta: "diseno" });
    expect(conDiseno.some((t) => t.id === "diseno-web-html-css")).toBe(true);

    // Los nuevos temas de ampliación también se encuentran sin tildes
    const conRobotica = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { consulta: "robotica" });
    expect(conRobotica.some((t) => t.id === "robotica-sensores-arduino")).toBe(true);
    const conEstadistica = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { consulta: "estadistica" });
    expect(conEstadistica.some((t) => t.id === "estadistica-graficos-medidas")).toBe(true);
    const conAlgebra = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { consulta: "algebra" });
    expect(conAlgebra.some((t) => t.id === "algebra-ecuaciones-lineales")).toBe(true);
    const conCiberseguridad = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, {
      consulta: "ciberseguridad",
    });
    expect(conCiberseguridad.some((t) => t.id === "etica-digital-ciberseguridad")).toBe(true);

    // Filtro por área exacta
    const soloMate = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { area: "Matemáticas" });
    expect(soloMate.length).toBeGreaterThanOrEqual(4);
    expect(soloMate.every((t) => t.area === "Matemáticas")).toBe(true);

    // Filtro por grado incluye temas del grado + "Todos (6.° - 11.°)"
    const sextoSeptimo = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, { grado: "6.° - 7.°" });
    expect(sextoSeptimo.some((t) => t.grados === "6.° - 7.°")).toBe(true);
    expect(sextoSeptimo.some((t) => t.grados === "Todos (6.° - 11.°)")).toBe(true);
    expect(sextoSeptimo.some((t) => t.grados === "10.° - 11.°")).toBe(false);
  });
});
