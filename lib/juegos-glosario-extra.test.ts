import { describe, expect, it } from "vitest";
import {
  evaluarAdivina,
  normalizarParaTeclado,
  prepararRetosAdivina,
  prepararRosco,
  respuestaRoscoEsCorrecta,
} from "./juegos-glosario-extra";

const MUESTRA = [
  { id: "1", termino: "Algoritmo", definicion: "Secuencia ordenada de **pasos**." },
  { id: "2", termino: "Diseño", definicion: "Planificación visual de un producto." },
  { id: "3", termino: "Variable", definicion: "Espacio en memoria que guarda un dato." },
  { id: "4", termino: "Árbol", definicion: "Estructura jerárquica de nodos." },
];

describe("lib/juegos-glosario-extra (Adivina + Rosco Pasapalabra, US82)", () => {
  it("normaliza respetando Ñ en el teclado y retirando tildes", () => {
    expect(normalizarParaTeclado("Diseño")).toBe("DISEÑO");
    expect(normalizarParaTeclado("Árbol binario")).toBe("ARBOL BINARIO");
  });

  it("evaluarAdivina detecta aciertos, errores, victoria y derrota al sexto error", () => {
    const retos = prepararRetosAdivina(MUESTRA);
    expect(retos.length).toBe(4);

    const ganada = evaluarAdivina("DISEÑO", new Set(["D", "I", "S", "E", "Ñ", "O"]));
    expect(ganada.ganado).toBe(true);
    expect(ganada.errores).toBe(0);

    const perdida = evaluarAdivina("ALGORITMO", new Set(["X", "Y", "Z", "W", "K", "J"]));
    expect(perdida.perdido).toBe(true);
    expect(perdida.errores).toBe(6);
  });

  it("prepararRosco agrupa una palabra por letra inicial y valida plegando tildes y ñ (Regla 21)", () => {
    const rosco = prepararRosco(MUESTRA);
    // Algoritmo y Árbol comparten inicial A -> queda 1 por letra (A, D, V)
    expect(rosco.map((r) => r.letra)).toEqual(["A", "D", "V"]);

    expect(respuestaRoscoEsCorrecta("diseno", "Diseño")).toBe(true);
    expect(respuestaRoscoEsCorrecta("  DISEÑO  ", "Diseño")).toBe(true);
    expect(respuestaRoscoEsCorrecta("algoritmos", "Algoritmo")).toBe(false);
  });
});
