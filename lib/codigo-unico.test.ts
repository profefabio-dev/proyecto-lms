/**
 * US51 (03/12/2026) — pedirle a la base un código de clase libre.
 *
 * Lo que se prueba es el reintento: que una colisión del índice único no
 * tumbe la creación de un curso, y que **cualquier otro error sí salga**, en
 * vez de quedarse dando vueltas cinco veces por algo que no tiene que ver
 * con el código.
 */
import { describe, it, expect, vi } from "vitest";
import { INTENTOS_DE_CODIGO, conCodigoLibre, esCodigoRepetido } from "./codigo-unico";

/** Un error de Prisma como el que llega cuando se repite el código. */
function colision() {
  return { code: "P2002", meta: { target: ["codigo"] } };
}

describe("esCodigoRepetido", () => {
  it("reconoce la colisión del código", () => {
    expect(esCodigoRepetido(colision())).toBe(true);
  });

  it("NO confunde otra restricción única con la del código", () => {
    // Si otra cosa única del curso fallara, reintentar con un código nuevo
    // no arreglaría nada: se repetiría cinco veces y se perdería el error.
    expect(esCodigoRepetido({ code: "P2002", meta: { target: ["titulo"] } })).toBe(false);
    expect(esCodigoRepetido({ code: "P2003", meta: { target: ["codigo"] } })).toBe(false);
  });

  it("no se rompe con lo que no es un error de Prisma", () => {
    expect(esCodigoRepetido(new Error("se cayó la red"))).toBe(false);
    expect(esCodigoRepetido(null)).toBe(false);
    expect(esCodigoRepetido("P2002")).toBe(false);
  });
});

describe("conCodigoLibre", () => {
  it("usa el primer código cuando no hay colisión", async () => {
    const operacion = vi.fn(async (codigo: string) => ({ codigo }));

    const resultado = await conCodigoLibre(operacion);

    expect(operacion).toHaveBeenCalledTimes(1);
    expect(resultado.codigo).toMatch(/^[A-Z2-9]{8}$/);
  });

  it("reintenta con otro código cuando la base rechaza el primero", async () => {
    const operacion = vi
      .fn<(codigo: string) => Promise<{ codigo: string }>>()
      .mockRejectedValueOnce(colision())
      .mockImplementation(async (codigo) => ({ codigo }));

    const resultado = await conCodigoLibre(operacion);

    expect(operacion).toHaveBeenCalledTimes(2);
    // Y el segundo intento no repite el código del primero.
    expect(operacion.mock.calls[0][0]).not.toBe(operacion.mock.calls[1][0]);
    expect(resultado.codigo).toBe(operacion.mock.calls[1][0]);
  });

  it("deja salir cualquier otro error de una vez", async () => {
    const caida = new Error("se cayó la base");
    const operacion = vi.fn(async () => {
      throw caida;
    });

    await expect(conCodigoLibre(operacion)).rejects.toBe(caida);
    expect(operacion).toHaveBeenCalledTimes(1);
  });

  it("si se agotan los intentos, falla ruidosamente", async () => {
    // Mejor que fallar es imposible acá: un curso sin código o con uno
    // repetido sería peor que un error que el docente ve.
    const operacion = vi.fn(async () => {
      throw colision();
    });

    await expect(conCodigoLibre(operacion)).rejects.toMatchObject({ code: "P2002" });
    expect(operacion).toHaveBeenCalledTimes(INTENTOS_DE_CODIGO);
  });
});
