import { describe, expect, it } from "vitest";

import { BIBLIOTECA_TEMAS } from "./index";

/**
 * Guarda contra **temas casi iguales** dentro de la Biblioteca.
 *
 * **De dónde sale (27/12/2026).** `calidad-pedagogica.test.ts` ya exige
 * títulos únicos, pero compara el título normalizado completo: para esa
 * prueba, «…inferencial y crítica» y «…inferencial y crítico» son dos cosas
 * distintas. Probando US68 en producción aparecieron cuatro pares de temas
 * que son, a ojos de un docente, el mismo tema dos veces.
 *
 * **Por qué importa más de lo que parece.** `temaYaEstaEnCurso` impide
 * insertar dos veces el mismo tema comparando **títulos** — el del bloque y
 * los de las lecciones. Dos temas que cubren lo mismo con títulos distintos
 * se le escapan por diseño, así que entran los dos y el curso termina con
 * contenido repetido. Es exactamente la basura que hubo que limpiar a mano
 * en «Robótica educativa con Tinkercad» ese mismo día.
 *
 * **Qué hace esta prueba y qué no.** No decide cuál de los dos sobra: eso es
 * criterio del docente. Congela los pares que hoy existen y **falla cuando
 * aparece uno nuevo**, para que una próxima tanda de temas no vuelva a
 * meterlos sin que nadie se dé cuenta. Si un par se resuelve, se borra de la
 * lista y la prueba sigue pasando — la lista es un techo, no un mínimo.
 *
 * **Dos de los cuatro pares esperan una decisión**, y se distinguen por los
 * grados: `estadistica-*` y `habitos-estudio-*` cubren **el mismo rango**,
 * así que son el mismo tema repetido. Los otros dos (`*-celula-*`,
 * `*-regiones-colombia`) existen en versión básica (6.°-7.°) y ampliada
 * (6.°-9.°), que sí es una diferencia real aunque el título no la cante.
 */

/** Palabras vacías: sin quitarlas, dos títulos largos cualesquiera se parecen. */
const PALABRAS_VACIAS = new Set([
  "de", "y", "en", "el", "la", "los", "las", "un", "una", "del",
  "para", "con", "a", "su", "sus", "que", "como", "vs", "mi", "tu",
]);

function palabrasDe(texto: string): Set<string> {
  const plegado = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return new Set((plegado.match(/[a-z0-9]+/g) ?? []).filter((p) => !PALABRAS_VACIAS.has(p)));
}

/** Jaccard sobre las palabras con carga: 1 = mismas palabras, 0 = ninguna en común. */
function parecido(a: string, b: string): number {
  const pa = palabrasDe(a);
  const pb = palabrasDe(b);
  if (pa.size === 0 || pb.size === 0) return 0;
  const comunes = [...pa].filter((p) => pb.has(p)).length;
  return comunes / new Set([...pa, ...pb]).size;
}

/**
 * Umbrales elegidos midiendo sobre los 36 temas y las 48 lecciones reales:
 * con estos valores salen los cuatro pares de temas y el único par de
 * lecciones que un docente llamaría repetidos, y nada más.
 */
const UMBRAL_TEMAS = 0.34;
const UMBRAL_LECCIONES = 0.6;

function clave(a: string, b: string): string {
  return [a, b].sort().join(" ↔ ");
}

/** Pares que ya existían al escribir esta prueba. Resolver uno = borrarlo de aquí. */
const PARES_TEMAS_CONOCIDOS = new Set([
  // Mismo rango de grados: el mismo tema dos veces. Pendiente de decisión.
  clave("estadistica-promedio-mediana-moda", "estadistica-graficos-medidas"),
  clave("habitos-estudio-manejo-tiempo", "habitos-estudio-gestion-tiempo"),
  // Versión básica (6.°-7.°) y ampliada (6.°-9.°) del mismo contenido.
  clave("la-celula-y-sus-organelos", "biologia-celular-organelos"),
  clave("regiones-naturales-colombia", "geografia-regiones-colombia"),
]);

const PARES_LECCIONES_CONOCIDOS = new Set([
  // Difieren en una letra: «crítico» / «crítica».
  clave("comprension-lectora-idea-principal", "comprension-lectora-critica"),
]);

describe("Temas casi iguales en la Biblioteca", () => {
  it("no aparece ningún par nuevo de temas parecidos dentro de un área", () => {
    const nuevos: string[] = [];

    for (let i = 0; i < BIBLIOTECA_TEMAS.length; i += 1) {
      for (let j = i + 1; j < BIBLIOTECA_TEMAS.length; j += 1) {
        const uno = BIBLIOTECA_TEMAS[i];
        const otro = BIBLIOTECA_TEMAS[j];
        // Dos áreas distintas pueden tocar palabras iguales sin ser lo mismo.
        if (uno.area !== otro.area) continue;
        if (parecido(uno.titulo, otro.titulo) < UMBRAL_TEMAS) continue;
        if (PARES_TEMAS_CONOCIDOS.has(clave(uno.id, otro.id))) continue;
        nuevos.push(`«${uno.titulo}» (${uno.id}) ≈ «${otro.titulo}» (${otro.id})`);
      }
    }

    expect(
      nuevos,
      "Hay temas nuevos que parecen repetir uno existente. Si de verdad son " +
        "distintos, agrégalos a PARES_TEMAS_CONOCIDOS explicando en qué se " +
        "diferencian; si no, quita uno de los dos:\n" +
        nuevos.join("\n")
    ).toEqual([]);
  });

  it("no aparece ningún par nuevo de lecciones parecidas entre temas distintos", () => {
    const lecciones = BIBLIOTECA_TEMAS.flatMap((tema) =>
      tema.lecciones.map((leccion) => ({ temaId: tema.id, titulo: leccion.titulo }))
    );
    const nuevos: string[] = [];

    for (let i = 0; i < lecciones.length; i += 1) {
      for (let j = i + 1; j < lecciones.length; j += 1) {
        const uno = lecciones[i];
        const otro = lecciones[j];
        // Dentro de un mismo tema ya hay otra prueba que exige títulos únicos.
        if (uno.temaId === otro.temaId) continue;
        if (parecido(uno.titulo, otro.titulo) < UMBRAL_LECCIONES) continue;
        if (PARES_LECCIONES_CONOCIDOS.has(clave(uno.temaId, otro.temaId))) continue;
        nuevos.push(`«${uno.titulo}» (${uno.temaId}) ≈ «${otro.titulo}» (${otro.temaId})`);
      }
    }

    expect(
      nuevos,
      "Dos temas traen la misma lección con títulos casi iguales. La guarda " +
        "de duplicados compara títulos, así que no la va a detectar y el " +
        "docente terminará con la lección repetida:\n" + nuevos.join("\n")
    ).toEqual([]);
  });

  it("la lista de pares conocidos no se queda con entradas muertas", () => {
    const idsReales = new Set(BIBLIOTECA_TEMAS.map((tema) => tema.id));
    const huerfanos = [...PARES_TEMAS_CONOCIDOS, ...PARES_LECCIONES_CONOCIDOS].filter((par) =>
      par.split(" ↔ ").some((id) => !idsReales.has(id))
    );

    expect(
      huerfanos,
      "Estos pares nombran temas que ya no existen; bórralos de la lista:\n" +
        huerfanos.join("\n")
    ).toEqual([]);
  });
});
