import { describe, expect, it } from "vitest";
import {
  AMBIENTES_UI,
  PALETAS_ACENTO_UI,
  actualizarTemaDeCurso,
  alternarTemaUI,
  buscarPaletaAcento,
  normalizarAcentoUI,
  normalizarTemaUI,
  parsearTemasCursos,
  scriptInicialDeTema,
} from "./tema-ui";

describe("tema-ui (Ambientes Oscuro/Intermedio/Claro + 8 líneas cromáticas + por curso)", () => {
  it("usa oscuro por defecto ante valores vacíos o desconocidos (OP09)", () => {
    expect(normalizarTemaUI(null)).toBe("oscuro");
    expect(normalizarTemaUI(undefined)).toBe("oscuro");
    expect(normalizarTemaUI("sepia")).toBe("oscuro");
  });

  it("reconoce los tres ambientes y rota oscuro -> intermedio -> claro -> oscuro", () => {
    expect(normalizarTemaUI("claro")).toBe("claro");
    expect(normalizarTemaUI("intermedio")).toBe("intermedio");
    expect(normalizarTemaUI("oscuro")).toBe("oscuro");

    expect(alternarTemaUI("oscuro")).toBe("intermedio");
    expect(alternarTemaUI("intermedio")).toBe("claro");
    expect(alternarTemaUI("claro")).toBe("oscuro");
    expect(AMBIENTES_UI).toHaveLength(3);
  });

  it("ofrece 8 paletas de color predominante únicas y vuelve a indigo por defecto", () => {
    expect(PALETAS_ACENTO_UI).toHaveLength(8);
    const ids = new Set(PALETAS_ACENTO_UI.map((p) => p.id));
    expect(ids.size).toBe(8);

    expect(normalizarAcentoUI(null)).toBe("indigo");
    expect(normalizarAcentoUI("neon-invalido")).toBe("indigo");
    expect(normalizarAcentoUI("esmeralda")).toBe("esmeralda");
    expect(buscarPaletaAcento("cian").nombre).toContain("Cian");
  });

  it("parsea y actualiza temas específicos por curso con herencia limpia", () => {
    const inicial = parsearTemasCursos(
      JSON.stringify({
        c1: { ambiente: "intermedio", acento: "cian" },
        c2: { ambiente: "invalido", acento: "no-existe" },
      })
    );
    expect(inicial).toEqual({ c1: { ambiente: "intermedio", acento: "cian" } });

    const actualizado = actualizarTemaDeCurso(inicial, "c1", { ambiente: "heredar" });
    expect(actualizado).toEqual({ c1: { acento: "cian" } });

    const vaciado = actualizarTemaDeCurso(actualizado, "c1", { acento: "heredar" });
    expect(vaciado).toEqual({});
  });

  it("genera el script anti-parpadeo incluyendo los tres ambientes y las claves", () => {
    const script = scriptInicialDeTema();
    expect(script).toContain("lms-tema");
    expect(script).toContain("lms-acento");
    expect(script).toContain("intermedio");
    expect(script).toContain("data-acento");
  });
});
