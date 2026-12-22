/**
 * US62 (22/12/2026) — un solo formato para los nombres de los estudiantes.
 *
 * **De dónde sale.** Los listados que alimentan la plataforma se descargan
 * de otro sistema que los emite en **MAYÚSCULA SOSTENIDA**, y al lado está
 * la carga manual, donde cada quien escribe como quiere. Sin una regla, en
 * la misma lista conviven `CARLOS ANDRES GAVIRIA`, `Carlos Andrés Gaviria`
 * y `carlos andres gaviria`.
 *
 * **La decisión: se guarda capitalizado, nunca en mayúscula sostenida.**
 * El motivo no es estético: **subir a mayúscula es gratis en cualquier
 * momento y bajar es adivinar**. De `Carlos` sale `CARLOS` cuando un
 * listado oficial lo pida; de `CARLOS` no hay forma de saber qué era. Y en
 * pantalla la mayúscula sostenida se lee más lento, con estos nombres
 * apareciendo en las listas, en las notas y en Seguimiento.
 *
 * **No se inventan tildes.** Si el archivo trae `JOSE`, acá se guarda
 * `Jose`, no `José`. Que el sistema de origen pierda las tildes es un
 * problema del origen; la plataforma no puede inventar cómo se escribe el
 * nombre de una persona. Para eso está la corrección a mano del docente,
 * que es la que sí sabe.
 */

/**
 * Las partículas que van en minúscula dentro de un nombre, salvo cuando
 * abren: `María de los Ángeles del Río`, pero `De la Cruz, Ana`. Sin esto
 * la capitalización ingenua produce `Maria De Los Angeles Del Rio`, que se
 * ve peor que la mayúscula sostenida de la que veníamos.
 */
const PARTICULAS = new Set([
  "de", "del", "la", "las", "lo", "los", "y", "e", "da", "das", "do", "dos",
  "van", "von", "di", "der", "den", "el", "al", "bin", "ibn", "san", "santa",
]);

/** Una palabra con su primera letra en mayúscula y el resto en minúscula. */
function capitalizarPalabra(palabra: string): string {
  if (palabra.length === 0) return palabra;

  // Un guion une dos nombres que se capitalizan por separado
  // (`Ana-María`), y lo mismo una comilla (`D'Angelo`).
  if (palabra.includes("-") || palabra.includes("'") || palabra.includes("’")) {
    return palabra.replace(/[^-'’]+/g, (trozo) => capitalizarPalabra(trozo));
  }

  return palabra[0].toLocaleUpperCase("es") + palabra.slice(1).toLocaleLowerCase("es");
}

/**
 * El nombre **como se guarda y como se muestra**: capitalizado, con las
 * partículas en minúscula, sin espacios de sobra y respetando las tildes y
 * la ñ que vengan — sin agregar las que no.
 *
 * Por acá pasan **los dos caminos de entrada**, la carga manual y la del
 * archivo. Que haya una sola puerta es el punto: con dos lugares que
 * normalicen, en seis meses son dos reglas distintas.
 */
export function normalizarNombre(texto: string): string {
  const limpio = texto.normalize("NFC").trim().replace(/\s+/g, " ");

  if (limpio.length === 0) return "";

  return limpio
    .split(" ")
    .map((palabra, indice) => {
      const minuscula = palabra.toLocaleLowerCase("es");

      // La primera palabra siempre se capitaliza, aunque sea una partícula:
      // en una columna de apellidos, "De la Cruz" empieza por "De".
      if (indice > 0 && PARTICULAS.has(minuscula)) return minuscula;

      return capitalizarPalabra(palabra);
    })
    .join(" ");
}

/**
 * El nombre reducido **solo para buscar y comparar**: minúsculas, sin
 * tildes y con la ñ plegada a n. Nunca se muestra ni se guarda.
 *
 * La ñ se pliega acá y se respeta al guardar, que es la regla 21 de
 * `AGENTS.md` y el mismo criterio de `terminoParaComparar` en el glosario:
 * quien escribe `Muñoz` y quien escribe `Munoz` son la misma persona, y
 * tratarlos como dos deja al docente con el estudiante duplicado.
 */
export function plegarNombre(texto: string): string {
  return texto
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
