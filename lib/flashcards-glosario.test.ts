import { describe, expect, it } from "vitest";
import {
  barajaCompletada,
  crearBarajaFlashcards,
  marcarTarjetaDominada,
  marcarTarjetaParaRepasar,
  mezclarIds,
  porcentajeDominio,
} from "./flashcards-glosario";

const TERMINOS = [{ id: "t1" }, { id: "t2" }, { id: "t3" }];

describe("flashcards-glosario (US72)", () => {
  it("completa la baraja en una sola ronda cuando se dominan todas las tarjetas", () => {
    let estado = crearBarajaFlashcards(TERMINOS);
    expect(porcentajeDominio(estado)).toBe(0);
    expect(barajaCompletada(estado)).toBe(false);

    estado = marcarTarjetaDominada(estado);
    estado = marcarTarjetaDominada(estado);
    expect(porcentajeDominio(estado)).toBe(67);

    estado = marcarTarjetaDominada(estado);
    expect(porcentajeDominio(estado)).toBe(100);
    expect(barajaCompletada(estado)).toBe(true);
    expect(estado.ronda).toBe(1);
  });

  it("pasa las tarjetas marcadas para repasar a una ronda siguiente hasta dominarlas", () => {
    let estado = crearBarajaFlashcards(TERMINOS);

    // t1 dominada, t2 a repasar, t3 dominada -> arranca ronda 2 solo con t2
    estado = marcarTarjetaDominada(estado);
    estado = marcarTarjetaParaRepasar(estado);
    estado = marcarTarjetaDominada(estado);

    expect(estado.ronda).toBe(2);
    expect(estado.cola).toEqual(["t2"]);
    expect(estado.dominados).toEqual(["t1", "t3"]);
    expect(estado.repasarDespues).toEqual([]);
    expect(barajaCompletada(estado)).toBe(false);

    estado = marcarTarjetaDominada(estado);
    expect(barajaCompletada(estado)).toBe(true);
    expect(porcentajeDominio(estado)).toBe(100);
  });

  it("mezcla sin mutar el arreglo original ni perder elementos", () => {
    const original = ["a", "b", "c", "d"];
    const mezclados = mezclarIds(original, () => 0);

    expect(original).toEqual(["a", "b", "c", "d"]);
    expect([...mezclados].sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("maneja una lista vacía sin marcarla como completada", () => {
    const estado = crearBarajaFlashcards([]);
    expect(porcentajeDominio(estado)).toBe(0);
    expect(barajaCompletada(estado)).toBe(false);
    expect(marcarTarjetaDominada(estado)).toEqual(estado);
  });
});
