import { describe, expect, it } from "vitest";
import {
  contarEntregasPorEstado,
  filtrarYOrdenarEntregas,
  type EntregaFiltrable,
} from "./filtrar-entregas";

const ENTREGAS: EntregaFiltrable[] = [
  {
    id: "e1",
    nombreEstudiante: "Sofía Muñoz",
    entregadaEnMs: 1_000,
    fueraDePlazo: false,
    nota: 95,
  },
  {
    id: "e2",
    nombreEstudiante: "Andrés Ramírez",
    entregadaEnMs: 3_000,
    fueraDePlazo: true,
    nota: null,
  },
  {
    id: "e3",
    nombreEstudiante: "Camila Gómez",
    entregadaEnMs: 2_000,
    fueraDePlazo: false,
    nota: null,
  },
];

describe("filtrar-entregas (US74)", () => {
  it("calcula los conteos de estado correctamente", () => {
    expect(contarEntregasPorEstado(ENTREGAS)).toEqual({
      total: 3,
      sinCalificar: 2,
      calificadas: 1,
      fueraDePlazo: 1,
    });
  });

  it("filtra por sin_calificar, calificadas y fuera_de_plazo", () => {
    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "sin_calificar",
        busqueda: "",
        orden: "recientes",
      }).map((e) => e.id)
    ).toEqual(["e2", "e3"]);

    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "calificadas",
        busqueda: "",
        orden: "recientes",
      }).map((e) => e.id)
    ).toEqual(["e1"]);

    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "fuera_de_plazo",
        busqueda: "",
        orden: "recientes",
      }).map((e) => e.id)
    ).toEqual(["e2"]);
  });

  it("busca por nombre plegando tildes y ñ (Regla 21)", () => {
    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "todas",
        busqueda: "sofia munoz",
        orden: "recientes",
      }).map((e) => e.id)
    ).toEqual(["e1"]);
  });

  it("ordena alfabéticamente y poniendo sin calificar primero", () => {
    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "todas",
        busqueda: "",
        orden: "nombre_az",
      }).map((e) => e.id)
    ).toEqual(["e2", "e3", "e1"]);

    expect(
      filtrarYOrdenarEntregas(ENTREGAS, {
        filtro: "todas",
        busqueda: "",
        orden: "sin_calificar_primero",
      }).map((e) => e.id)
    ).toEqual(["e2", "e3", "e1"]);
  });
});
