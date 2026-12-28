/**
 * US64 (23/12/2026) — el color y el icono de cada bloque de un curso.
 *
 * **Qué se guarda en la base: una clave, nunca un color.** `secciones.color`
 * guarda `"cian"`, no `oklch(...)` ni `#22b8cf`. Si mañana el tema cambia,
 * los tonos se corrigen en `globals.css` y todos los cursos del colegio se
 * corrigen con él. Guardar el valor convertiría cada bloque en una copia
 * congelada del diseño del día en que se creó, y eso ya pasó en este
 * proyecto con los verdes fijos de Tailwind que no cambiaban en oscuro
 * (ver el comentario de `--color-success` en `globals.css`).
 *
 * **Los tonos viven en CSS, no acá.** Cada clave tiene una clase
 * (`bloque-cian`) que declara tres variables locales: el color, su versión
 * suave para el fondo de la cabecera y una apagada para la línea del
 * recorrido. El componente pone la clase y usa las variables; no conoce
 * ningún tono. Por eso esta tabla no tiene colores: tiene nombres.
 *
 * **Seis colores y no más.** Con doce, dos bloques seguidos terminan
 * pareciéndose y el color deja de informar. Los seis están separados al
 * menos 40° de matiz entre sí. El más cercano al índigo de marca es el
 * violeta, a 33°, que es la única adyacencia que queda y se acepta: el
 * índigo aparece en botones y enlaces, no en cabeceras de bloque.
 *
 * **El color por defecto rota con la posición.** Un bloque nuevo no nace
 * del mismo color que el anterior: `colorPorPosicion` recorre la paleta
 * según el orden del bloque dentro del curso. Así un docente que nunca
 * toque el selector igual obtiene un curso donde los bloques se
 * distinguen, que es justo el problema que esta historia vino a resolver.
 * Elegir el color es una mejora, no un requisito.
 */

export const COLORES_BLOQUE = [
  { clave: "cian", nombre: "Cian" },
  { clave: "ambar", nombre: "Ámbar" },
  { clave: "violeta", nombre: "Violeta" },
  { clave: "verde", nombre: "Verde" },
  { clave: "rosa", nombre: "Rosa" },
  { clave: "lima", nombre: "Lima" },
] as const;

export type ColorBloque = (typeof COLORES_BLOQUE)[number]["clave"];

/**
 * Los iconos son de `lucide-react` y se eligieron pensando en las áreas que
 * el docente dicta. La clave es castellana y estable; el icono concreto al
 * que apunta puede cambiarse sin tocar la base.
 */
export const ICONOS_BLOQUE = [
  { clave: "libro", nombre: "Teoría" },
  { clave: "idea", nombre: "Conceptos" },
  { clave: "circuito", nombre: "Electrónica" },
  { clave: "hardware", nombre: "Hardware" },
  { clave: "codigo", nombre: "Programación" },
  { clave: "robot", nombre: "Robótica" },
  { clave: "herramienta", nombre: "Práctica" },
  { clave: "construir", nombre: "Construcción" },
  { clave: "experimento", nombre: "Experimento" },
  { clave: "diseno", nombre: "Diseño" },
  { clave: "web", nombre: "Internet" },
  { clave: "datos", nombre: "Datos" },
] as const;

export type IconoBloque = (typeof ICONOS_BLOQUE)[number]["clave"];

export const COLOR_BLOQUE_POR_DEFECTO: ColorBloque = "cian";
export const ICONO_BLOQUE_POR_DEFECTO: IconoBloque = "libro";

const CLAVES_COLOR = new Set<string>(COLORES_BLOQUE.map((c) => c.clave));
const CLAVES_ICONO = new Set<string>(ICONOS_BLOQUE.map((i) => i.clave));

export function esColorBloque(valor: unknown): valor is ColorBloque {
  return typeof valor === "string" && CLAVES_COLOR.has(valor);
}

export function esIconoBloque(valor: unknown): valor is IconoBloque {
  return typeof valor === "string" && CLAVES_ICONO.has(valor);
}

/**
 * El color que le toca a un bloque por su posición dentro del curso.
 *
 * Acepta cualquier entero —`orden` arranca en 0 pero nada impide que un
 * reordenamiento deje huecos o valores altos— y nunca se cae: una posición
 * negativa se trata contando hacia atrás, no rompe.
 */
export function colorPorPosicion(posicion: number): ColorBloque {
  if (!Number.isFinite(posicion)) return COLORES_BLOQUE[0].clave;
  const entero = Math.trunc(posicion);
  const total = COLORES_BLOQUE.length;
  const indice = ((entero % total) + total) % total;
  return COLORES_BLOQUE[indice].clave;
}

/**
 * Normaliza lo que venga de la base o de un formulario. Un valor que ya no
 * exista en la paleta —porque se quitó un color— no debe dejar un bloque
 * sin pintar: cae al valor por defecto.
 */
export function normalizarColorBloque(valor: unknown): ColorBloque {
  return esColorBloque(valor) ? valor : COLOR_BLOQUE_POR_DEFECTO;
}

export function normalizarIconoBloque(valor: unknown): IconoBloque {
  return esIconoBloque(valor) ? valor : ICONO_BLOQUE_POR_DEFECTO;
}

/**
 * La clase CSS que lleva los tres tonos del bloque. Se pone en el contenedor
 * del bloque una sola vez; todo lo de adentro lee `var(--bloque)`,
 * `var(--bloque-suave)` y `var(--bloque-linea)`.
 */
export function claseColorBloque(valor: unknown): string {
  return `bloque-${normalizarColorBloque(valor)}`;
}

/**
 * La apariencia con la que nace un tema nuevo, **esquivando la que ya usan
 * los demás temas del curso**.
 *
 * **De dónde sale (US88, 27/12/2026).** Cada tema de la Biblioteca trae su
 * propio color e ícono, y `insertarTemaBiblioteca` los copiaba tal cual sin
 * mirar el curso. En «Robótica educativa con Tinkercad» pasó dos veces el
 * mismo día: un tema entró en cian igual que el Tema 01, y otro trajo la
 * misma bombilla que un tema que ya estaba. Con 34 temas en la Biblioteca y
 * 6 colores en la paleta, el choque es cuestión de tiempo — y un color que
 * se repite dentro del mismo curso deja de significar algo, que era justo lo
 * que US64 venía a arreglar.
 *
 * **Se respeta lo que trae el tema siempre que se pueda.** El color y el
 * ícono de la Biblioteca los eligió quien armó el tema y suelen decir algo
 * (`circuito` para electrónica, `codigo` para programación); solo se cambian
 * cuando chocan. Si ya se usaron los 6 colores o los 12 íconos, el choque es
 * inevitable y se devuelve lo preferido: inventar un séptimo color sería
 * peor que repetir uno.
 */
export function aparienciaSinChoque(
  preferida: { color: unknown; icono: unknown },
  usadas: readonly { color: unknown; icono: unknown }[]
): { color: ColorBloque; icono: IconoBloque } {
  const colorPreferido = normalizarColorBloque(preferida.color);
  const iconoPreferido = normalizarIconoBloque(preferida.icono);

  const coloresUsados = new Set(usadas.map((bloque) => normalizarColorBloque(bloque.color)));
  const iconosUsados = new Set(usadas.map((bloque) => normalizarIconoBloque(bloque.icono)));

  const color = coloresUsados.has(colorPreferido)
    ? (COLORES_BLOQUE.find((entrada) => !coloresUsados.has(entrada.clave))?.clave ?? colorPreferido)
    : colorPreferido;

  const icono = iconosUsados.has(iconoPreferido)
    ? (ICONOS_BLOQUE.find((entrada) => !iconosUsados.has(entrada.clave))?.clave ?? iconoPreferido)
    : iconoPreferido;

  return { color, icono };
}
