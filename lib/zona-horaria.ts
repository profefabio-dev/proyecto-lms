/**
 * La zona horaria del colegio, y todo lo que dependa de ella (01/12/2026).
 *
 * **Por qué existe este archivo.** El día de comprobaciones apareció que las
 * fechas de una actividad **se corrían cinco horas cada vez que el docente
 * abría "Cambiar las fechas" y guardaba**, sin tocar nada y sin avisar. Se
 * reprodujo así en producción: una actividad con vencimiento a las 11:59 p.
 * m. mostraba 6:59 p. m. en el campo de edición, y al guardar la cabecera
 * pasaba a decir 6:59 p. m. Otra vez, 1:59 p. m. Acumulativo.
 *
 * **La causa.** En ningún sitio se decía en qué zona horaria vive la
 * plataforma, así que cada pieza usaba la del computador donde corría:
 *
 *   · `new Date("2026-12-10T23:59")` sin zona lo interpreta en la **hora
 *     local del proceso**. En el computador del docente eso es Colombia; en
 *     el servidor de Vercel es **UTC**. La misma cadena guardaba dos
 *     instantes distintos según dónde corriera.
 *   · `toLocaleDateString("es-CO", …)` sin `timeZone` **formatea en la hora
 *     local del proceso**, no en la de Colombia: el servidor pintaba UTC y
 *     el navegador Bogotá, cinco horas de diferencia en la misma pantalla.
 *   · El campo `datetime-local` se armaba con `getHours()`, que en el
 *     servidor devuelve la hora UTC.
 *
 * Del lado del docente las tres cosas coincidían —su computador está en
 * Colombia— y por eso no se vio nunca en local. **Salió el primer día que
 * se probó contra un servidor de verdad.**
 *
 * **Por qué las pruebas no lo atraparon.** Las que había usaban la hora
 * local en los dos extremos: construían la fecha con `new Date(2026, 11, 4,
 * 23, 0)` y esperaban `"2026-12-04T23:00"`. Eso pasa en cualquier máquina
 * porque se compara consigo misma — una prueba coherente y ciega. Las de
 * abajo fijan **instantes absolutos** y lo que debe mostrarse en Colombia,
 * así que fallan si alguien vuelve a usar la hora local del proceso.
 *
 * **La regla, de aquí en adelante:** la plataforma vive en la hora de
 * Colombia. Lo que el docente escribe es hora de Colombia y lo que se le
 * muestra es hora de Colombia, corra donde corra el código.
 */

/** La zona del colegio. Todo lo que se muestre o se lea pasa por aquí. */
export const ZONA_DEL_COLEGIO = "America/Bogota";

/**
 * El desfase de Colombia, fijo.
 *
 * Colombia **no tiene horario de verano** desde 1993, así que un desfase
 * constante es correcto y evita cargar una librería de zonas horarias solo
 * para esto. Si algún día volviera a tenerlo —o si la plataforma saliera
 * del país— este es el único sitio que hay que cambiar, y el camino sería
 * calcular el desfase de cada fecha con `Intl` en vez de fijarlo.
 */
export const DESFASE_DEL_COLEGIO = "-05:00";

/**
 * Convierte lo que manda un `<input type="datetime-local">` —que viaja sin
 * zona, como `"2026-12-10T23:59"`— al instante correcto, leyéndolo **como
 * hora de Colombia**.
 *
 * Devuelve `null` si viene vacío (un campo en blanco quita la fecha) y
 * `"invalida"` si no se entiende, para que quien llame decida qué decir.
 */
export function fechaDesdeCampoLocal(valor: string): Date | null | "invalida" {
  const limpio = valor.trim();

  if (limpio.length === 0) {
    return null;
  }

  // El navegador manda "YYYY-MM-DDTHH:mm" y a veces con segundos. Se
  // normaliza a minutos y se le pega el desfase, que es lo que convierte
  // una hora suelta en un instante.
  const sinSegundos = limpio.slice(0, 16);

  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(sinSegundos)) {
    return "invalida";
  }

  const convertida = new Date(`${sinSegundos}:00${DESFASE_DEL_COLEGIO}`);

  return Number.isNaN(convertida.getTime()) ? "invalida" : convertida;
}

/**
 * El valor que hay que poner en un `<input type="datetime-local">` para que
 * muestre **la hora de Colombia** de ese instante, o cadena vacía si no hay
 * fecha.
 *
 * No usa `getHours()` ni `toISOString()`: el primero depende de la máquina
 * y el segundo devuelve UTC. Usa `Intl` con la zona explícita, que da el
 * mismo resultado en el servidor y en el navegador — eso último importa
 * tanto como lo demás, porque este valor se calcula en los dos sitios y si
 * no coinciden React lo reemplaza al hidratar.
 */
export function valorParaCampoDeFecha(fecha: Date | null): string {
  if (!fecha) {
    return "";
  }

  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_DEL_COLEGIO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(fecha);

  const de = (tipo: Intl.DateTimeFormatPartTypes) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "";

  // Algunos motores devuelven "24" para la medianoche en vez de "00".
  const hora = de("hour") === "24" ? "00" : de("hour");

  return `${de("year")}-${de("month")}-${de("day")}T${hora}:${de("minute")}`;
}

/** El día, en hora de Colombia: `4/12/2026`. */
export function formatearFecha(
  fecha: Date,
  opciones: Intl.DateTimeFormatOptions = {}
): string {
  return new Intl.DateTimeFormat("es-CO", {
    timeZone: ZONA_DEL_COLEGIO,
    ...opciones,
  }).format(fecha);
}

/** El día y la hora, en hora de Colombia: `4 dic 2026, 11:59 p. m.`. */
export function formatearFechaHora(fecha: Date): string {
  return formatearFecha(fecha, { dateStyle: "medium", timeStyle: "short" });
}
