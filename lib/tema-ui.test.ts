import { describe, expect, it } from "vitest";
import {
  AMBIENTES_UI,
  PALETAS_ACENTO_UI,
  actualizarTemaDeCurso,
  alternarClaroOscuro,
  alternarTemaUI,
  buscarPaletaAcento,
  calcularTokensColorLibre,
  normalizarAcentoUI,
  normalizarColorHex,
  normalizarTemaUI,
  parsearTemasCursos,
  puedePersonalizarColores,
  scriptInicialDeTema,
} from "./tema-ui";

describe("tema-ui (Control por rol + Ambientes + 8 tonos neutrales + Color libre #HEX)", () => {
  it("usa oscuro por defecto ante valores vacíos o desconocidos (OP09)", () => {
    expect(normalizarTemaUI(null)).toBe("oscuro");
    expect(normalizarTemaUI(undefined)).toBe("oscuro");
    expect(normalizarTemaUI("sepia")).toBe("oscuro");
  });

  it("reconoce los tres ambientes, rota completo y alterna simple Claro/Oscuro", () => {
    expect(normalizarTemaUI("claro")).toBe("claro");
    expect(normalizarTemaUI("intermedio")).toBe("intermedio");
    expect(normalizarTemaUI("oscuro")).toBe("oscuro");

    expect(alternarTemaUI("oscuro")).toBe("intermedio");
    expect(alternarTemaUI("intermedio")).toBe("claro");
    expect(alternarTemaUI("claro")).toBe("oscuro");

    expect(alternarClaroOscuro("oscuro")).toBe("claro");
    expect(alternarClaroOscuro("intermedio")).toBe("claro");
    expect(alternarClaroOscuro("claro")).toBe("oscuro");
    expect(AMBIENTES_UI).toHaveLength(3);
  });

  it("restringe personalización de colores a SUPERADMIN, ADMINISTRADOR y TUTOR (US90)", () => {
    expect(puedePersonalizarColores("SUPERADMIN")).toBe(true);
    expect(puedePersonalizarColores("ADMINISTRADOR")).toBe(true);
    expect(puedePersonalizarColores("TUTOR")).toBe(true);
    expect(puedePersonalizarColores("ESTUDIANTE")).toBe(false);
    expect(puedePersonalizarColores(null)).toBe(false);
    expect(puedePersonalizarColores(undefined)).toBe(false);
  });

  it("ofrece 8 colores rápidos neutrales sin amarrarlos a materias y vuelve a indigo por defecto", () => {
    expect(PALETAS_ACENTO_UI).toHaveLength(8);
    const ids = new Set(PALETAS_ACENTO_UI.map((p) => p.id));
    expect(ids.size).toBe(8);

    // Ninguna etiqueta de paleta amarra el color a Robótica, Biología o Humanidades
    for (const paleta of PALETAS_ACENTO_UI) {
      expect(paleta.nombre).not.toMatch(/Robótica|Ciencia|Humanidades|Arte|Tecnológico/i);
    }

    expect(normalizarAcentoUI(null)).toBe("indigo");
    expect(normalizarAcentoUI("neon-invalido")).toBe("indigo");
    expect(normalizarAcentoUI("esmeralda")).toBe("esmeralda");
    expect(buscarPaletaAcento("cian").nombre).toBe("Cian");
  });

  it("valida #HEX libre y protege automáticamente el contraste WCAG en oscuro y claro", () => {
    expect(normalizarColorHex("#0d9488")).toBe("#0D9488");
    expect(normalizarColorHex("#abc")).toBe("#AABBCC");
    expect(normalizarColorHex("red; background:url(x)")).toBeNull();
    expect(normalizarColorHex("#12345")).toBeNull();

    // Un azul marino muy oscuro sobre fondo oscuro se aclara automáticamente
    const oscuroAjustado = calcularTokensColorLibre("#0A1535", "oscuro");
    expect(oscuroAjustado).not.toBeNull();
    expect(oscuroAjustado?.ajustadoPorContraste).toBe(true);
    expect(oscuroAjustado?.primary).not.toBe("#0A1535");

    // Un amarillo muy pálido sobre fondo claro se oscurece automáticamente
    const claroAjustado = calcularTokensColorLibre("#FFF59D", "claro");
    expect(claroAjustado).not.toBeNull();
    expect(claroAjustado?.ajustadoPorContraste).toBe(true);
    expect(claroAjustado?.primary).not.toBe("#FFF59D");

    // Un vinotinto profundo en modo claro mantiene texto blanco encima
    const vinotinto = calcularTokensColorLibre("#8B1E3F", "claro");
    expect(vinotinto?.primaryForeground).toBe("#FFFFFF");
  });

  it("parsea y actualiza temas específicos por curso incluyendo colorLibre #HEX y herencia", () => {
    const inicial = parsearTemasCursos(
      JSON.stringify({
        c1: { ambiente: "intermedio", acento: "cian" },
        c2: { ambiente: "invalido", acento: "no-existe", colorLibre: "malo" },
        c3: { colorLibre: "#0d9488" },
      })
    );
    expect(inicial).toEqual({
      c1: { ambiente: "intermedio", acento: "cian" },
      c3: { colorLibre: "#0D9488" },
    });

    const conLibre = actualizarTemaDeCurso(inicial, "c1", { colorLibre: "#8b1e3f" });
    expect(conLibre.c1).toEqual({ ambiente: "intermedio", colorLibre: "#8B1E3F" });

    const vaciado = actualizarTemaDeCurso(conLibre, "c1", {
      ambiente: "heredar",
      acento: "heredar",
    });
    expect(vaciado.c1).toBeUndefined();
  });

  it("genera el script anti-parpadeo incluyendo los tres ambientes, paletas y color libre", () => {
    const script = scriptInicialDeTema();
    expect(script).toContain("lms-tema");
    expect(script).toContain("lms-acento");
    expect(script).toContain("lms-color-libre");
    expect(script).toContain("intermedio");
    expect(script).toContain("data-acento");
  });
});
