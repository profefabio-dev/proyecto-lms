import { describe, expect, it } from "vitest";
import {
  analizarLecturaEnVivo,
  aplicarAccionEditor,
  insertarVideoEnTexto,
} from "./editor-lectura";
import { partirEnBloques } from "./bloques-de-leccion";

describe("editor-lectura (barra visual de 1 clic)", () => {
  it("envuelve el texto seleccionado en negrita y mantiene la selección interior", () => {
    const res = aplicarAccionEditor("Hola mundo real", 5, 10, "negrita");

    expect(res.texto).toBe("Hola **mundo** real");
    expect(res.texto.slice(res.seleccionInicio, res.seleccionFin)).toBe("mundo");
  });

  it("inserta una pregunta rápida válida que el parser reconoce de inmediato", () => {
    const res = aplicarAccionEditor("Introducción corta.", 19, 19, "pregunta");
    const bloques = partirEnBloques(res.texto);

    expect(bloques.some((b) => b.tipo === "pregunta")).toBe(true);
    expect(res.texto.slice(res.seleccionInicio, res.seleccionFin)).toBe(
      "¿Qué aprendimos en esta parte?"
    );
  });

  it("inserta un reto Inténtalo tú y un Dato curioso válidos", () => {
    const conReto = aplicarAccionEditor("", 0, 0, "intentalo");
    const conDato = aplicarAccionEditor(
      conReto.texto,
      conReto.texto.length,
      conReto.texto.length,
      "dato"
    );
    const bloques = partirEnBloques(conDato.texto);

    expect(bloques.map((b) => b.tipo)).toEqual(["intentalo", "dato"]);
  });

  it("inserta un bloque de video YouTube válido y el analizador lo cuenta en vivo", () => {
    const res = insertarVideoEnTexto(
      "Primero lee esto.",
      17,
      17,
      "https://youtu.be/dQw4w9WgXcQ",
      "Video explicativo"
    );
    const stats = analizarLecturaEnVivo(res.texto);

    const bloques = partirEnBloques(res.texto);
    expect(stats.videos).toBe(1);
    expect(bloques).toHaveLength(2);
    expect(bloques[0]).toMatchObject({ tipo: "markdown" });
    expect(bloques[1]).toEqual({
      tipo: "video",
      titulo: "Video explicativo",
      url: "https://youtu.be/dQw4w9WgXcQ",
    });
  });

  it("convierte varias líneas seleccionadas en lista de viñetas", () => {
    const res = aplicarAccionEditor("Paso uno\nPaso dos", 0, 17, "lista");
    expect(res.texto.trim()).toBe("- Paso uno\n- Paso dos");
  });

  it("inserta los 4 juegos interactivos (relacionar, completar, ordenar, clasificar) listos para jugar y los cuenta en vivo", () => {
    let texto = "";
    for (const accion of ["relacionar", "completar", "ordenar", "clasificar"] as const) {
      const res = aplicarAccionEditor(texto, texto.length, texto.length, accion);
      texto = res.texto;
    }

    const bloques = partirEnBloques(texto);
    expect(bloques.map((b) => b.tipo)).toEqual([
      "relacionar",
      "completar",
      "ordenar",
      "clasificar",
    ]);

    const stats = analizarLecturaEnVivo(texto);
    expect(stats.juegos).toBe(4);
  });
});
