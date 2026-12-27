import { describe, expect, it } from "vitest";
import {
  celdasEnLinea,
  crearCartasMemoria,
  generarSopaDeLetras,
  normalizarPalabraSopa,
  verificarSeleccionSopa,
} from "./juegos-glosario";

const TERMINOS = [
  { id: "1", termino: "Algoritmo", definicion: "Secuencia finita de pasos para resolver un problema." },
  { id: "2", termino: "Variable", definicion: "Espacio en memoria que guarda un dato." },
  { id: "3", termino: "Sensor", definicion: "Dispositivo que percibe una magnitud física." },
  { id: "4", termino: "Diseño web", definicion: "Creación visual y estructural de sitios en internet." },
];

describe("juegos-glosario (US80 — Memoria y Sopa de letras)", () => {
  it("crea parejas válidas para Memoria con término y definición limpia", () => {
    const cartas = crearCartasMemoria(TERMINOS, { maxPares: 3, aleatorio: () => 0.3 });
    expect(cartas).toHaveLength(6);

    const porPar = new Map<string, string[]>();
    for (const c of cartas) {
      const lista = porPar.get(c.parId) ?? [];
      lista.push(c.tipo);
      porPar.set(c.parId, lista);
    }

    expect(porPar.size).toBe(3);
    for (const tipos of porPar.values()) {
      expect(tipos.sort()).toEqual(["definicion", "termino"]);
    }
  });

  it("normaliza palabras con tildes, ñ y espacios para la sopa de letras", () => {
    expect(normalizarPalabraSopa("Diseño web")).toBe("DISENOWEB");
    expect(normalizarPalabraSopa("Algoritmo")).toBe("ALGORITMO");
    expect(normalizarPalabraSopa("a")).toBeNull();
  });

  it("genera una cuadrícula válida donde cada palabra colocada coincide letra por letra", () => {
    const tablero = generarSopaDeLetras(TERMINOS, { maxPalabras: 4, aleatorio: () => 0.25 });
    expect(tablero.tamano).toBeGreaterThanOrEqual(9);
    expect(tablero.cuadricula).toHaveLength(tablero.tamano);
    expect(tablero.palabras.length).toBeGreaterThanOrEqual(3);

    for (const p of tablero.palabras) {
      const leida = p.celdas.map((c) => tablero.cuadricula[c.fila][c.col]).join("");
      expect(leida).toBe(p.palabra);
    }
  });

  it("valida selecciones horizontales/verticales en ambos sentidos y rechaza diagonales", () => {
    const tablero = generarSopaDeLetras(TERMINOS, { maxPalabras: 3, aleatorio: () => 0.1 });
    const primera = tablero.palabras[0];
    const inicio = primera.celdas[0];
    const fin = primera.celdas[primera.celdas.length - 1];

    const tramo = celdasEnLinea(inicio, fin);
    expect(tramo).not.toBeNull();
    expect(verificarSeleccionSopa(tablero.palabras, [], tramo!)).toEqual(primera);

    // En sentido inverso también debe validarse
    const inverso = celdasEnLinea(fin, inicio);
    expect(verificarSeleccionSopa(tablero.palabras, [], inverso!)).toEqual(primera);

    // Diagonal inválida
    expect(celdasEnLinea({ fila: 0, col: 0 }, { fila: 2, col: 3 })).toBeNull();
  });
});
