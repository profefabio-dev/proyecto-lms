import { describe, expect, it } from "vitest";
import { BIBLIOTECA_TEMAS } from "./index";
import { partirEnBloques } from "@/lib/bloques-de-leccion";
import { terminoParaComparar } from "@/lib/glosario";

/**
 * Auditoría automatizada de calidad pedagógica sobre los 36 temas modulares.
 *
 * Comprueba que ninguna cápsula de la Biblioteca contenga bloques interactivos
 * US56-B mal cerrados (que aparecerían como `:::` crudo al estudiante), términos
 * de glosario repetidos o vacíos, títulos duplicados ni preguntas inválidas.
 */
describe("Auditoría de calidad pedagógica de la Biblioteca (36 temas)", () => {
  it("todos los temas tienen títulos únicos y resúmenes con sustancia", () => {
    const titulos = new Set<string>();
    for (const tema of BIBLIOTECA_TEMAS) {
      const clave = terminoParaComparar(tema.titulo);
      expect(titulos.has(clave), `Título duplicado: ${tema.titulo}`).toBe(false);
      titulos.add(clave);
      expect(tema.resumen.trim().length, `Resumen muy corto en ${tema.id}`).toBeGreaterThanOrEqual(
        30
      );
      expect(tema.duracionMinutos, `Duración inválida en ${tema.id}`).toBeGreaterThanOrEqual(15);
    }
  });

  it("ninguna lección de texto tiene bloques `:::` sin cerrar o mal escritos", () => {
    for (const tema of BIBLIOTECA_TEMAS) {
      for (const leccion of tema.lecciones) {
        if (leccion.tipo !== "TEXTO") continue;

        const bloques = partirEnBloques(leccion.contenido);
        expect(bloques.length, `Lección vacía en ${tema.id}/${leccion.titulo}`).toBeGreaterThan(0);

        for (const bloque of bloques) {
          if (bloque.tipo === "markdown") {
            // Si queda un `:::` suelto dentro de markdown, el parser rechazó un bloque mal formado.
            expect(
              bloque.texto,
              `Bloque ::: sin cerrar o inválido en ${tema.id} → ${leccion.titulo}`
            ).not.toMatch(/^:::/m);
          }

          if (bloque.tipo === "pregunta") {
            expect(
              bloque.opciones.length,
              `Menos de 2 opciones en pregunta de ${tema.id}`
            ).toBeGreaterThanOrEqual(2);
            expect(
              bloque.opciones.some((o) => o.correcta),
              `Sin respuesta correcta marcada en pregunta de ${tema.id}`
            ).toBe(true);
          }
        }
      }
    }
  });

  it("todos los glosarios tienen términos únicos dentro de su tema y definiciones completas", () => {
    for (const tema of BIBLIOTECA_TEMAS) {
      const vistos = new Set<string>();
      for (const entrada of tema.glosario) {
        const clave = terminoParaComparar(entrada.termino);
        expect(clave.length, `Término vacío en ${tema.id}`).toBeGreaterThan(0);
        expect(
          vistos.has(clave),
          `Término repetido "${entrada.termino}" en ${tema.id}`
        ).toBe(false);
        vistos.add(clave);

        expect(
          entrada.definicion.trim().length,
          `Definición muy corta para "${entrada.termino}" en ${tema.id}`
        ).toBeGreaterThanOrEqual(15);
      }
    }
  });

  it("todas las actividades y evaluaciones de los temas cumplen las validaciones del servidor", () => {
    for (const tema of BIBLIOTECA_TEMAS) {
      if (tema.actividad) {
        expect(tema.actividad.titulo.trim().length).toBeGreaterThanOrEqual(3);
        expect(tema.actividad.instrucciones.trim().length).toBeGreaterThanOrEqual(20);
        expect(tema.actividad.puntajeMaximo).toBeGreaterThanOrEqual(1);
        expect(tema.actividad.puntajeMaximo).toBeLessThanOrEqual(1000);
      }

      if (tema.quiz) {
        expect(tema.quiz.titulo.trim().length).toBeGreaterThanOrEqual(3);
        expect(tema.quiz.preguntas.length).toBeGreaterThanOrEqual(1);
        for (const p of tema.quiz.preguntas) {
          expect(p.enunciado.trim().length).toBeGreaterThanOrEqual(5);
          expect(p.opciones.length).toBeGreaterThanOrEqual(2);
          expect(p.opciones.length).toBeLessThanOrEqual(4);
          expect(p.opciones.filter((o) => o.esCorrecta).length).toBe(1);
        }
      }
    }
  });
});
