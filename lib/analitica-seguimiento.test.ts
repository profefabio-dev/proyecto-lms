import { describe, expect, it } from "vitest";
import { calcularAnaliticaSeguimiento, nivelDesempeno1290 } from "./analitica-seguimiento";

describe("analitica-seguimiento (US79 — Decreto 1290 y alertas tempranas)", () => {
  it("clasifica correctamente las franjas del Decreto 1290", () => {
    expect(nivelDesempeno1290(96)).toBe("superior");
    expect(nivelDesempeno1290(85)).toBe("alto");
    expect(nivelDesempeno1290(65)).toBe("basico");
    expect(nivelDesempeno1290(45)).toBe("bajo");
    expect(nivelDesempeno1290(null)).toBe("sin_nota");
  });

  it("calcula distribución de desempeño y alertas de rezago del grupo", () => {
    const res = calcularAnaliticaSeguimiento(
      [
        { vistas: 5, promedio: 95, sinEntregar: 0, entregadas: 2, calificadas: 2 },
        { vistas: 4, promedio: 82, sinEntregar: 0, entregadas: 2, calificadas: 1 },
        { vistas: 2, promedio: 68, sinEntregar: 1, entregadas: 1, calificadas: 1 },
        { vistas: 0, promedio: 40, sinEntregar: 3, entregadas: 0, calificadas: 0 },
        { vistas: 0, promedio: null, sinEntregar: 2, entregadas: 0, calificadas: 0 },
      ],
      5
    );

    expect(res.distribucion).toEqual({
      superior: 1,
      alto: 1,
      basico: 1,
      bajo: 1,
      sinNota: 1,
    });
    expect(res.alertas).toEqual({
      sinAvance: 2,
      enRiesgo: 1,
      conRezagoEntregas: 2,
      pendientesPorCalificar: 1,
    });
  });
});
