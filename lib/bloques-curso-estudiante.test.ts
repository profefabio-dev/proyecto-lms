/**
 * US64, paso 3 (25/12/2026) — pruebas del agrupamiento y avance por bloque
 * para la página del curso del estudiante.
 */
import { describe, it, expect } from "vitest";
import {
  agruparBloquesDelCurso,
  bloqueAbiertoPorDefecto,
  filtrarPorSeccionesDisponibles,
} from "./bloques-curso-estudiante";

describe("filtrarPorSeccionesDisponibles", () => {
  const secciones = [
    { id: "s1", estado: "DISPONIBLE" },
    { id: "s2", estado: "NO_DISPONIBLE" },
  ];

  it("oculta actividades y evaluaciones que pertenecen a un bloque NO_DISPONIBLE", () => {
    const items = [
      { id: "a1", seccionId: "s1" },
      { id: "a2", seccionId: "s2" },
      { id: "a3", seccionId: null },
    ];

    expect(filtrarPorSeccionesDisponibles(items, secciones).map((i) => i.id)).toEqual([
      "a1",
      "a3",
    ]);
  });
});

describe("agruparBloquesDelCurso", () => {
  const secciones = [
    { id: "s1", estado: "DISPONIBLE", esActual: false },
    { id: "s2", estado: "DISPONIBLE", esActual: true },
    { id: "s3", estado: "NO_DISPONIBLE", esActual: false },
  ];

  const lecciones = [
    { id: "l1", seccionId: "s1" },
    { id: "l2", seccionId: "s1" },
    { id: "l3", seccionId: "s2" },
    { id: "l4", seccionId: null },
  ];

  const actividades = [
    { id: "a1", seccionId: "s1", entregas: [{ id: "e1" }] },
    { id: "a2", seccionId: "s2", entregas: [] },
    { id: "a3", seccionId: "s3", entregas: [] },
    { id: "a4", seccionId: null, entregas: [] },
  ];

  const quizzes = [
    { id: "q1", seccionId: "s1", intentos: [] },
    { id: "q2", seccionId: "s2", intentos: [{ puntaje: 80 }] },
    { id: "q3", seccionId: "s3", intentos: [] },
  ];

  it("junta lecciones, actividades y evaluaciones dentro de su bloque y calcula el avance total", () => {
    const { bloques, sueltos } = agruparBloquesDelCurso({
      secciones,
      lecciones,
      actividades,
      quizzes,
      idsVistos: new Set(["l1"]),
    });

    expect(bloques).toHaveLength(3);

    // Bloque 1: l1 vista + l2 pendiente + a1 entregada + q1 sin responder = 2/4 (50%)
    expect(bloques[0].numeroBloque).toBe(1);
    expect(bloques[0].disponible).toBe(true);
    expect(bloques[0].lecciones.map((l) => l.id)).toEqual(["l1", "l2"]);
    expect(bloques[0].actividades.map((a) => a.id)).toEqual(["a1"]);
    expect(bloques[0].quizzes.map((q) => q.id)).toEqual(["q1"]);
    expect(bloques[0].completados).toBe(2);
    expect(bloques[0].total).toBe(4);
    expect(bloques[0].porcentaje).toBe(50);
    expect(bloques[0].siguienteLeccionId).toBe("l2");

    // Bloque 2: l3 pendiente + a2 pendiente + q2 respondido = 1/3 (33%)
    expect(bloques[1].completados).toBe(1);
    expect(bloques[1].total).toBe(3);
    expect(bloques[1].porcentaje).toBe(33);
    expect(bloques[1].siguienteLeccionId).toBe("l3");

    // Bloque 3 (NO_DISPONIBLE): no expone ni actividades ni quizzes ni cuenta avance
    expect(bloques[2].disponible).toBe(false);
    expect(bloques[2].lecciones).toEqual([]);
    expect(bloques[2].actividades).toEqual([]);
    expect(bloques[2].quizzes).toEqual([]);
    expect(bloques[2].total).toBe(0);

    // Sueltos: solo los que vienen con seccionId null
    expect(sueltos.lecciones.map((l) => l.id)).toEqual(["l4"]);
    expect(sueltos.actividades.map((a) => a.id)).toEqual(["a4"]);
    expect(sueltos.quizzes).toEqual([]);
  });

  it("siguienteLeccionId es null cuando todas las lecciones del bloque ya están vistas", () => {
    const { bloques } = agruparBloquesDelCurso({
      secciones: [{ id: "s1", estado: "DISPONIBLE", esActual: true }],
      lecciones: [{ id: "l1", seccionId: "s1" }],
      actividades: [],
      quizzes: [],
      idsVistos: new Set(["l1"]),
    });

    expect(bloques[0].siguienteLeccionId).toBeNull();
    expect(bloques[0].porcentaje).toBe(100);
  });
});

describe("bloqueAbiertoPorDefecto", () => {
  it("abre el bloque actual cuando está disponible", () => {
    expect(
      bloqueAbiertoPorDefecto([
        { id: "b1", disponible: true, esActual: false },
        { id: "b2", disponible: true, esActual: true },
        { id: "b3", disponible: true, esActual: false },
      ])
    ).toBe("b2");
  });

  it("si el marcado actual está NO_DISPONIBLE, cae al primer bloque disponible", () => {
    expect(
      bloqueAbiertoPorDefecto([
        { id: "b1", disponible: false, esActual: true },
        { id: "b2", disponible: true, esActual: false },
      ])
    ).toBe("b2");
  });

  it("sin ninguno marcado actual, abre el primer bloque disponible", () => {
    expect(
      bloqueAbiertoPorDefecto([
        { id: "b1", disponible: false, esActual: false },
        { id: "b2", disponible: true, esActual: false },
        { id: "b3", disponible: true, esActual: false },
      ])
    ).toBe("b2");
  });

  it("si todos están cerrados, no abre ninguno", () => {
    expect(
      bloqueAbiertoPorDefecto([{ id: "b1", disponible: false, esActual: false }])
    ).toBeNull();
  });
});
