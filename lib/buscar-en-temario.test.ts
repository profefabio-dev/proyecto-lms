import { describe, expect, it } from "vitest";
import { coincideEnTemario, filtrarBloquePorBusqueda } from "./buscar-en-temario";

const BLOQUE = {
  titulo: "Diseño web con HTML y CSS",
  lecciones: [
    { id: "l1", titulo: "Estructura semántica", descripcion: "Etiquetas header y main" },
    { id: "l2", titulo: "Colores y tipografía", descripcion: "Variables CSS" },
  ],
  actividades: [
    { id: "a1", titulo: "Construye tu primera página", descripcion: "Portafolio personal" },
  ],
  quizzes: [{ id: "q1", titulo: "Evaluación de etiquetas" }],
};

describe("buscar-en-temario (US73)", () => {
  it("pliega tildes y ñ al comparar (Regla 21)", () => {
    expect(coincideEnTemario("diseno", "Diseño gráfico")).toBe(true);
    expect(coincideEnTemario("semantica", "Estructura semántica")).toBe(true);
    expect(coincideEnTemario("robotica", "Diseño web")).toBe(false);
  });

  it("muestra el bloque completo cuando la búsqueda coincide con el título del tema", () => {
    const res = filtrarBloquePorBusqueda(BLOQUE, "diseno web");
    expect(res.coincide).toBe(true);
    expect(res.coincidePorTituloBloque).toBe(true);
    expect(res.lecciones).toHaveLength(2);
    expect(res.actividades).toHaveLength(1);
    expect(res.quizzes).toHaveLength(1);
  });

  it("filtra únicamente los subtemas, tareas o evaluaciones que coinciden", () => {
    const res = filtrarBloquePorBusqueda(BLOQUE, "tipografia");
    expect(res.coincide).toBe(true);
    expect(res.coincidePorTituloBloque).toBe(false);
    expect(res.lecciones.map((l) => l.id)).toEqual(["l2"]);
    expect(res.actividades).toHaveLength(0);
    expect(res.quizzes).toHaveLength(0);
  });

  it("indica que no coincide cuando ningún texto del bloque empata", () => {
    const res = filtrarBloquePorBusqueda(BLOQUE, "fotosintesis");
    expect(res.coincide).toBe(false);
  });
});
