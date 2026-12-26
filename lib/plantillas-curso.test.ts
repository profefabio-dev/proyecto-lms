import { describe, expect, it } from "vitest";
import { PLANTILLAS_CURSO, buscarPlantillaCurso, seccionesDePlantilla } from "./plantillas-curso";
import { esColorBloque, esIconoBloque } from "./bloques";

describe("plantillas-curso (Paso 5)", () => {
  it("ofrece libro en blanco sin secciones y 3 plantillas con temas listos", () => {
    expect(PLANTILLAS_CURSO).toHaveLength(4);
    expect(seccionesDePlantilla("en_blanco")).toEqual([]);
    expect(seccionesDePlantilla("periodos_4")).toHaveLength(4);
    expect(seccionesDePlantilla("proyecto_steam")).toHaveLength(4);
    expect(seccionesDePlantilla("unidad_practica")).toHaveLength(3);
  });

  it("todas las plantillas usan claves válidas de color e ícono de bloque (US64)", () => {
    for (const plantilla of PLANTILLAS_CURSO) {
      for (const seccion of plantilla.secciones) {
        expect(esColorBloque(seccion.color)).toBe(true);
        expect(esIconoBloque(seccion.icono)).toBe(true);
      }
    }
  });

  it("una plantilla desconocida o nula cae limpiamente en libro en blanco", () => {
    expect(buscarPlantillaCurso("inventada")).toBeUndefined();
    expect(seccionesDePlantilla("inventada")).toEqual([]);
    expect(seccionesDePlantilla(null)).toEqual([]);
  });
});
