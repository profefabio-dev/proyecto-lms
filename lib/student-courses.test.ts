import { describe, it, expect } from "vitest";
import { clasificarCursoEstudiante, contarCursosEstudiante } from "./student-courses";

describe("clasificarCursoEstudiante (03/12/2026)", () => {
  it("marca un curso archivado como finalizado aunque su progreso no llegue al 100%", () => {
    expect(clasificarCursoEstudiante({ archivado: true, completado: false })).toBe("finalizado");
  });

  it("marca un curso activo al 100% como completado", () => {
    expect(clasificarCursoEstudiante({ archivado: false, completado: true })).toBe("completado");
  });

  it("marca un curso activo incompleto como en_curso", () => {
    expect(clasificarCursoEstudiante({ archivado: false, completado: false })).toBe("en_curso");
  });

  it("mantiene conteos mutuamente excluyentes cuya suma iguala al total", () => {
    const conteos = contarCursosEstudiante([
      { archivado: false, completado: false },
      { archivado: false, completado: true },
      { archivado: true, completado: false },
      { archivado: true, completado: true },
    ]);

    expect(conteos).toEqual({
      total: 4,
      enProgreso: 1,
      completados: 1,
      finalizados: 2,
    });
    expect(conteos.enProgreso + conteos.completados + conteos.finalizados).toBe(conteos.total);
  });
});
