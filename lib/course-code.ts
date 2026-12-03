/**
 * US51 — el código de clase de un curso.
 *
 * Es el mecanismo de Google Classroom (código de clase) y de Moodle (clave
 * de inscripción): el docente comparte ocho caracteres y sus estudiantes se
 * inscriben solos, sin archivo del colegio y sin buscar a nadie en un
 * listado de menores.
 *
 * ---
 *
 * **Lo que cambió el 03/12/2026, y por qué era la deuda más vieja abierta.**
 *
 * Hasta hoy el código **se derivaba del id del curso**: los primeros ocho
 * caracteres de su UUID. Era cómodo —todos los cursos tenían código desde el
 * primer día, sin columna ni migración— y tenía una consecuencia que no se
 * puede dejar en producción con menores de edad: **no se podía revocar**. Si
 * el código se filtraba al grupo de WhatsApp de otro colegio, el docente no
 * tenía ninguna forma de cambiarlo salvo rehacer el curso entero. Classroom
 * y Moodle dejan restablecerlo **precisamente porque esto pasa**.
 *
 * Ahora el código es **una columna propia**: aleatoria, única, indexada y
 * reemplazable. Lo que eso permite es `restablecerCodigoCurso`, y lo que
 * cuesta es una migración — que además **rellenó los cursos que ya existían
 * con su código de siempre**, para no invalidar los que el docente ya haya
 * compartido.
 *
 * **La otra consecuencia, que se va sola:** buscar por código ya no es
 * traerse todos los cursos publicados para filtrarlos en memoria, porque un
 * prefijo de un id no se puede indexar y una columna sí. Es una igualdad
 * exacta contra un índice único.
 */

/** Cuántos caracteres tiene el código, sin contar el guion. */
export const LARGO_CODIGO_CURSO = 8;

/**
 * El alfabeto de los códigos **nuevos**: sin `O`/`0` ni `I`/`1`/`L`, que es
 * lo que se confunde cuando alguien copia un código de un tablero o lo dicta
 * en voz alta. No es una preocupación teórica: el código se proyecta en el
 * salón y se escribe a mano.
 *
 * Los códigos **viejos** son hexadecimales (salían de un UUID) y sí pueden
 * tener `0` y `1`. Siguen siendo válidos: lo que se normaliza para comparar
 * acepta cualquier carácter alfanumérico, no solo los de este alfabeto.
 */
const ALFABETO_CODIGO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/**
 * Un código nuevo, al azar.
 *
 * `crypto.getRandomValues` y no `Math.random()`: un código adivinable es una
 * puerta a un curso con menores dentro. Con 31 caracteres y 8 posiciones son
 * unas 850 000 millones de combinaciones, así que la colisión es remota —
 * pero quien lo use **tiene que reintentar** si el índice único la rechaza,
 * que es lo que hace `restablecerCodigoCurso`.
 */
export function generarCodigoCurso(): string {
  const valores = new Uint32Array(LARGO_CODIGO_CURSO);
  crypto.getRandomValues(valores);

  return Array.from(valores, (v) => ALFABETO_CODIGO[v % ALFABETO_CODIGO.length]).join("");
}

/**
 * Normaliza lo que escribió alguien —con guiones o sin ellos, en mayúsculas
 * o en minúsculas— para poder compararlo.
 *
 * Ejemplo: `"c8e1-4b2d"` o `"C8E14B2D"` → `"c8e14b2d"`.
 */
export function normalizarCodigoCurso(codigo: string): string {
  return codigo.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}

/**
 * El código como se le muestra al docente: `XXXX-XXXX`, en mayúsculas.
 *
 * **Recibe el código, no el id del curso.** Antes del 03/12/2026 recibía el
 * id y lo derivaba; si alguien le pasa un id ahora, verá los primeros ocho
 * caracteres de ese id y no el código real.
 */
export function formatearCodigoCurso(codigo: string): string {
  const limpio = normalizarCodigoCurso(codigo).slice(0, LARGO_CODIGO_CURSO).toUpperCase();

  return limpio.length >= LARGO_CODIGO_CURSO
    ? `${limpio.slice(0, 4)}-${limpio.slice(4)}`
    : limpio;
}

/**
 * Si lo que escribió alguien tiene **la forma** de un código de clase. No
 * dice que el curso exista, solo que vale la pena buscarlo por código — es
 * lo que usa el buscador del campus para no hacerle una consulta de más a la
 * base de datos por cada búsqueda de texto.
 *
 * **Mira el alfabeto y no solo el largo** (03/12/2026). Contar ocho
 * caracteres daba por código cualquier palabra de ocho letras: `"robotica"`
 * entraba. Un código nuevo sale del alfabeto sin `O`/`I`/`L`, y uno viejo es
 * hexadecimal; casi ninguna palabra del español de ocho letras cumple lo uno
 * ni lo otro, justamente porque le faltan esas vocales. No es infalible
 * —`"database"` pasaría— y no tiene que serlo: el costo de un falso positivo
 * es una consulta de más que no encuentra nada.
 */
export function esFormaDeCodigo(texto: string): boolean {
  const limpio = normalizarCodigoCurso(texto);

  if (limpio.length !== LARGO_CODIGO_CURSO) {
    return false;
  }

  const delAlfabetoNuevo = [...limpio].every((c) =>
    ALFABETO_CODIGO.toLowerCase().includes(c)
  );

  return delAlfabetoNuevo || /^[0-9a-f]+$/.test(limpio);
}

/**
 * El fragmento de consulta que encuentra un curso por su código.
 *
 * Igualdad exacta contra la columna `codigo`, que tiene índice único, y
 * `insensitive` porque el código se guarda en mayúsculas y el estudiante lo
 * escribe como quiera. **Ya no hay nada que confirmar después en memoria:**
 * el índice garantiza que hay cero cursos o uno.
 */
export function filtroPorCodigoCurso(codigoLimpio: string) {
  return { equals: codigoLimpio, mode: "insensitive" as const };
}
