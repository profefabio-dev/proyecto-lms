/**
 * US62 (22/12/2026) — un solo formato para los nombres.
 *
 * Los casos que importan no son los fáciles: son **la mayúscula sostenida
 * que llega del sistema de origen**, las partículas españolas, y la
 * promesa de **no inventar tildes** — que es la que distingue normalizar
 * de adivinar.
 */
import { describe, it, expect } from "vitest";
import { normalizarNombre, plegarNombre } from "./nombres";

describe("normalizarNombre (US62)", () => {
  it("baja la MAYÚSCULA SOSTENIDA que emite el sistema de origen", () => {
    expect(normalizarNombre("CARLOS ANDRES GAVIRIA")).toBe("Carlos Andres Gaviria");
  });

  it("sube lo que viene en minúscula", () => {
    expect(normalizarNombre("carlos andres gaviria")).toBe("Carlos Andres Gaviria");
  });

  it("NO inventa tildes: JOSE se guarda Jose, no José", () => {
    // La plataforma no puede adivinar cómo se escribe el nombre de alguien.
    // Que el origen pierda las tildes es problema del origen; para eso está
    // la corrección a mano del docente.
    expect(normalizarNombre("JOSE")).toBe("Jose");
  });

  it("respeta las tildes y la ñ que sí vienen", () => {
    expect(normalizarNombre("josé muñoz peña")).toBe("José Muñoz Peña");
    expect(normalizarNombre("JOSÉ MUÑOZ")).toBe("José Muñoz");
  });

  it("deja las partículas en minúscula, pero no cuando abren", () => {
    expect(normalizarNombre("MARIA DE LOS ANGELES DEL RIO")).toBe(
      "Maria de los Angeles del Rio"
    );
    // En una columna de apellidos el nombre empieza por la partícula.
    expect(normalizarNombre("DE LA CRUZ")).toBe("De la Cruz");
  });

  it("capitaliza los dos lados de un nombre compuesto con guion o apóstrofo", () => {
    expect(normalizarNombre("ANA-MARIA")).toBe("Ana-Maria");
    expect(normalizarNombre("d'angelo")).toBe("D'Angelo");
  });

  it("colapsa los espacios de sobra y recorta los extremos", () => {
    expect(normalizarNombre("  CARLOS   ANDRES  ")).toBe("Carlos Andres");
  });

  it("no se rompe con una cadena vacía o de solo espacios", () => {
    expect(normalizarNombre("")).toBe("");
    expect(normalizarNombre("   ")).toBe("");
  });

  it("es idempotente: normalizar lo ya normalizado no lo cambia", () => {
    // Importa porque el archivo se vuelve a cargar y las filas vuelven a pasar.
    const una = normalizarNombre("MARIA DE LOS ANGELES DEL RIO");
    expect(normalizarNombre(una)).toBe(una);
  });
});

describe("plegarNombre (US62)", () => {
  it("pliega mayúsculas, tildes y la ñ, que es lo que hace falta para comparar", () => {
    expect(plegarNombre("José Muñoz")).toBe("jose munoz");
    expect(plegarNombre("JOSE MUNOZ")).toBe("jose munoz");
  });

  it("hace que el mismo estudiante escrito de dos formas dé la misma clave", () => {
    // La falla real que esto cierra: `José` y `Jose` entraban dos veces.
    expect(plegarNombre("José")).toBe(plegarNombre("JOSE"));
    expect(plegarNombre("Muñoz")).toBe(plegarNombre("Munoz"));
  });

  it("distingue a dos personas distintas", () => {
    expect(plegarNombre("Gaviria")).not.toBe(plegarNombre("Gavidia"));
  });

  it("colapsa los espacios antes de comparar", () => {
    expect(plegarNombre("  Carlos   Andres ")).toBe("carlos andres");
  });
});
