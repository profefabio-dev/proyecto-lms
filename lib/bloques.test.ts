import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  COLORES_BLOQUE,
  COLOR_BLOQUE_POR_DEFECTO,
  ICONOS_BLOQUE,
  ICONO_BLOQUE_POR_DEFECTO,
  claseColorBloque,
  colorPorPosicion,
  esColorBloque,
  esIconoBloque,
  normalizarColorBloque,
  normalizarIconoBloque,
  aparienciaSinChoque,
} from "./bloques";

describe("la paleta de bloques", () => {
  it("no repite claves de color ni de icono", () => {
    const colores = COLORES_BLOQUE.map((c) => c.clave);
    const iconos = ICONOS_BLOQUE.map((i) => i.clave);
    expect(new Set(colores).size).toBe(colores.length);
    expect(new Set(iconos).size).toBe(iconos.length);
  });

  it("los valores por defecto existen en la paleta", () => {
    expect(esColorBloque(COLOR_BLOQUE_POR_DEFECTO)).toBe(true);
    expect(esIconoBloque(ICONO_BLOQUE_POR_DEFECTO)).toBe(true);
  });

  // Si alguien agrega un septimo color, esta prueba avisa: la rotacion por
  // posicion pierde sentido si la paleta crece sin pensarlo.
  it("tiene seis colores, que es la decision de la historia", () => {
    expect(COLORES_BLOQUE).toHaveLength(6);
  });
});

describe("esColorBloque / esIconoBloque", () => {
  it("acepta una clave de la paleta", () => {
    expect(esColorBloque("cian")).toBe(true);
    expect(esIconoBloque("robot")).toBe(true);
  });

  it("rechaza cualquier otra cosa, incluido un color de verdad", () => {
    expect(esColorBloque("#22b8cf")).toBe(false);
    expect(esColorBloque("oklch(0.72 0.14 215)")).toBe(false);
    expect(esColorBloque("CIAN")).toBe(false);
    expect(esColorBloque("")).toBe(false);
    expect(esColorBloque(null)).toBe(false);
    expect(esColorBloque(3)).toBe(false);
    expect(esIconoBloque("Robot")).toBe(false);
    expect(esIconoBloque(undefined)).toBe(false);
  });
});

describe("colorPorPosicion", () => {
  it("le da un color distinto a cada uno de los seis primeros bloques", () => {
    const asignados = [0, 1, 2, 3, 4, 5].map(colorPorPosicion);
    expect(new Set(asignados).size).toBe(6);
  });

  it("vuelve a empezar en el septimo", () => {
    expect(colorPorPosicion(6)).toBe(colorPorPosicion(0));
    expect(colorPorPosicion(13)).toBe(colorPorPosicion(1));
  });

  it("no se cae con una posicion negativa, decimal o absurda", () => {
    expect(esColorBloque(colorPorPosicion(-1))).toBe(true);
    expect(esColorBloque(colorPorPosicion(-7))).toBe(true);
    expect(esColorBloque(colorPorPosicion(2.9))).toBe(true);
    expect(esColorBloque(colorPorPosicion(Number.NaN))).toBe(true);
    expect(esColorBloque(colorPorPosicion(Number.POSITIVE_INFINITY))).toBe(true);
  });

  it("2.9 cuenta como la posicion 2, no como la 3", () => {
    expect(colorPorPosicion(2.9)).toBe(colorPorPosicion(2));
  });
});

describe("normalizar", () => {
  it("deja pasar lo valido", () => {
    expect(normalizarColorBloque("violeta")).toBe("violeta");
    expect(normalizarIconoBloque("codigo")).toBe("codigo");
  });

  // Un color retirado de la paleta no puede dejar un bloque sin pintar.
  it("cae al valor por defecto cuando la clave ya no existe", () => {
    expect(normalizarColorBloque("turquesa")).toBe(COLOR_BLOQUE_POR_DEFECTO);
    expect(normalizarIconoBloque("nave")).toBe(ICONO_BLOQUE_POR_DEFECTO);
    expect(normalizarColorBloque(null)).toBe(COLOR_BLOQUE_POR_DEFECTO);
  });
});

describe("claseColorBloque", () => {
  it("arma la clase de la paleta", () => {
    expect(claseColorBloque("rosa")).toBe("bloque-rosa");
  });

  it("nunca devuelve una clase inventada", () => {
    expect(claseColorBloque("javascript:alert(1)")).toBe(`bloque-${COLOR_BLOQUE_POR_DEFECTO}`);
    expect(claseColorBloque(undefined)).toBe(`bloque-${COLOR_BLOQUE_POR_DEFECTO}`);
  });
});

/**
 * La migracion `20261223040000_add_color_icono_seccion` reparte los colores
 * de los bloques que ya existian rotando por posicion, con la paleta escrita
 * a mano en SQL. Si alguien agrega, quita o reordena un color en
 * `COLORES_BLOQUE` y no toca el SQL, los cursos viejos y los nuevos quedan
 * pintados con dos paletas distintas, y nadie lo nota hasta verlo en
 * pantalla. Esta prueba no necesita base de datos: lee el texto del archivo.
 */
describe("la paleta del SQL y la del codigo son la misma", () => {
  it("el ARRAY de la migracion coincide con COLORES_BLOQUE, en el mismo orden", () => {
    const sql = readFileSync(
      join(process.cwd(), "prisma/migrations/20261223040000_add_color_icono_seccion/migration.sql"),
      "utf8",
    );

    const encontrado = sql.match(/ARRAY\[([^\]]+)\]/);
    expect(encontrado, "la migracion ya no trae el ARRAY de colores").not.toBeNull();

    const enSql = encontrado![1].split(",").map((t) => t.trim().replace(/^'|'$/g, ""));
    expect(enSql).toEqual(COLORES_BLOQUE.map((c) => c.clave));
  });

  it("el modulo de la division es el tamano de la paleta", () => {
    const sql = readFileSync(
      join(process.cwd(), "prisma/migrations/20261223040000_add_color_icono_seccion/migration.sql"),
      "utf8",
    );
    expect(sql).toContain(`% ${COLORES_BLOQUE.length})`);
  });
});

describe("aparienciaSinChoque (US88)", () => {
  it("respeta el color y el ícono del tema cuando no choca con nada", () => {
    const r = aparienciaSinChoque(
      { color: "violeta", icono: "codigo" },
      [{ color: "cian", icono: "libro" }]
    );
    expect(r).toEqual({ color: "violeta", icono: "codigo" });
  });

  it("cambia solo el color cuando solo el color choca", () => {
    const r = aparienciaSinChoque(
      { color: "cian", icono: "codigo" },
      [{ color: "cian", icono: "libro" }]
    );
    expect(r.color).not.toBe("cian");
    expect(r.icono).toBe("codigo");
  });

  it("el caso real de Robótica: el tema de la biblioteca venía en cian con bombilla", () => {
    const r = aparienciaSinChoque(
      { color: "cian", icono: "idea" },
      [
        { color: "cian", icono: "libro" },
        { color: "ambar", icono: "herramienta" },
        { color: "violeta", icono: "idea" },
      ]
    );
    expect(["verde", "rosa", "lima"]).toContain(r.color);
    expect(r.icono).not.toBe("idea");
  });

  it("toma el primer libre de la paleta, no uno al azar", () => {
    const r = aparienciaSinChoque({ color: "cian", icono: "libro" }, [{ color: "cian", icono: "libro" }]);
    expect(r.color).toBe("ambar");
    expect(r.icono).toBe("idea");
  });

  it("si ya se usaron los seis colores, repite el preferido en vez de inventar uno", () => {
    const todos = COLORES_BLOQUE.map((c) => ({ color: c.clave, icono: "libro" }));
    const r = aparienciaSinChoque({ color: "rosa", icono: "libro" }, todos);
    expect(r.color).toBe("rosa");
  });

  it("un curso sin temas deja pasar la apariencia del tema tal cual", () => {
    expect(aparienciaSinChoque({ color: "lima", icono: "robot" }, [])).toEqual({
      color: "lima",
      icono: "robot",
    });
  });

  it("normaliza valores basura en vez de confiar en ellos", () => {
    const r = aparienciaSinChoque({ color: "turquesa", icono: "nave" }, []);
    expect(r).toEqual({ color: COLOR_BLOQUE_POR_DEFECTO, icono: ICONO_BLOQUE_POR_DEFECTO });
  });
});
