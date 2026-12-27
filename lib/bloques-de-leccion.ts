/**
 * US56, capa B — los bloques que convierten una lección en algo que se
 * **hace** (02/12/2026).
 *
 * La capa A dejó una lección bien compuesta, pero seguía siendo un
 * documento que se lee de corrido. Lo que pidió el docente el 27/11/2026
 * fue otra cosa: *"se requiere algo más interactivo, moderno, fresco y
 * lúdico"*. Un estudiante de 12 años no abandona una lección porque la
 * tipografía esté mal; la abandona porque en diez minutos no hizo nada.
 *
 * **La decisión de fondo: se escribe, no se programa.** El docente ya sabe
 * Markdown y lo usa todos los días. Un editor visual de bloques sería otra
 * herramienta que aprender, otra pantalla que mantener y otro formato
 * guardado. Acá los bloques se escriben **dentro del mismo texto**, con una
 * marca que se parece a la cerca de código que Markdown ya tiene:
 *
 * ```
 * ::: pregunta ¿Qué hace el bloque "repetir"?
 * - [ ] Suma dos números
 * - [x] Repite instrucciones
 * - [ ] Borra el proyecto
 * > Repetir ahorra escribir veinte veces lo mismo.
 * :::
 *
 * ::: intentalo Calcula el promedio de 10, 20 y 30
 * Hazlo en el cuaderno antes de mirar.
 * ---
 * Suma 60 y divide entre 3: el promedio es 20.
 * :::
 *
 * ::: dato La primera programadora
 * Ada Lovelace escribió un algoritmo para una máquina que nunca se
 * construyó.
 * :::
 * ```
 *
 * **Lo que esta función hace y lo que no.** Parte el texto de la lección en
 * tramos y reconoce esos tres bloques; todo lo demás queda como Markdown
 * de siempre, intacto. No dibuja nada: el dibujo es de los componentes, y
 * así esto se prueba sin navegador.
 *
 * **La regla más importante: ante la duda, texto.** Un bloque sin cerrar,
 * con un nombre que no existe o sin opciones **no se traga la lección**, se
 * devuelve tal cual lo escribió el docente. Equivocarse al escribir una
 * marca tiene que costar un bloque feo, nunca una lección en blanco.
 *
 * ---
 *
 * **Por qué acá sí viaja la respuesta correcta al navegador, y en los
 * quizzes no.** En `OpcionesQuiz` la respuesta **jamás** sale del servidor:
 * un quiz pone nota, y una nota que el estudiante puede leer en el código
 * fuente no vale nada. Una pregunta rápida es lo contrario: **no se
 * guarda y no se califica**, existe para que el estudiante se compruebe a
 * sí mismo a mitad de la lección. Si algún día se quisiera calificar,
 * dejaría de poder vivir en el texto y tendría que pasar al modelo de
 * US40 — eso no es un detalle de implementación, es la frontera entre las
 * dos cosas.
 */

import { esUrlDeYoutubeValida } from "@/lib/youtube";

export type OpcionDePregunta = {
  texto: string;
  correcta: boolean;
};

export type ParRelacionar = {
  izquierda: string;
  derecha: string;
};

export type SegmentoCompletar =
  | { tipo: "texto"; valor: string }
  | { tipo: "hueco"; respuesta: string; indice: number };

export type CategoriaClasificar = {
  nombre: string;
  elementos: string[];
};

export type AfirmacionVf = {
  enunciado: string;
  esVerdadero: boolean;
  explicacion: string | null;
};

export type ProveedorSimulador =
  | "PhET Colorado"
  | "Scratch"
  | "Tinkercad"
  | "Wokwi"
  | "GeoGebra";

export type BloqueDeLeccion =
  | { tipo: "markdown"; texto: string }
  | {
      tipo: "pregunta";
      enunciado: string;
      opciones: OpcionDePregunta[];
      explicacion: string | null;
    }
  | { tipo: "intentalo"; enunciado: string; reto: string; solucion: string | null }
  | { tipo: "dato"; titulo: string | null; cuerpo: string }
  | { tipo: "video"; titulo: string | null; url: string }
  | { tipo: "relacionar"; titulo: string; pares: ParRelacionar[] }
  | {
      tipo: "completar";
      titulo: string;
      segmentos: SegmentoCompletar[];
      respuestas: string[];
    }
  | { tipo: "ordenar"; titulo: string; pasos: string[] }
  | { tipo: "clasificar"; titulo: string; categorias: CategoriaClasificar[] }
  | { tipo: "vf"; titulo: string; afirmaciones: AfirmacionVf[] }
  | {
      tipo: "simulador";
      titulo: string;
      url: string;
      proveedor: ProveedorSimulador;
    };

/** Los nombres que se reconocen después de `:::`. */
const NOMBRES = [
  "pregunta",
  "intentalo",
  "dato",
  "video",
  "relacionar",
  "completar",
  "ordenar",
  "clasificar",
  "vf",
  "simulador",
] as const;

type Nombre = (typeof NOMBRES)[number];

const APERTURA = /^:::[ \t]*([a-záéíóúñ]+)[ \t]*(.*)$/i;
const CIERRE = /^:::[ \t]*$/;

/** Sin acentos y en minúsculas, para que `::: Inténtalo` también valga. */
function nombreNormalizado(bruto: string): Nombre | null {
  const limpio = bruto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

  return (NOMBRES as readonly string[]).includes(limpio) ? (limpio as Nombre) : null;
}

/**
 * Una línea de opción: `- [x] texto` o `- [ ] texto`. Es la sintaxis de
 * lista de tareas que GitHub ya usa y que el docente tiene a la vista en
 * cualquier editor de Markdown, así que no hay nada nuevo que recordar.
 */
const OPCION = /^[-*][ \t]+\[([ xX])\][ \t]*(.*)$/;

function leerPregunta(enunciado: string, cuerpo: string[]): BloqueDeLeccion | null {
  const opciones: OpcionDePregunta[] = [];
  const explicacion: string[] = [];

  for (const linea of cuerpo) {
    const opcion = OPCION.exec(linea);

    if (opcion) {
      opciones.push({
        texto: opcion[2].trim(),
        correcta: opcion[1].toLowerCase() === "x",
      });
      continue;
    }

    // Una línea de cita (`> …`) después de las opciones es lo que se
    // muestra cuando el estudiante responde.
    if (linea.trim().startsWith(">")) {
      explicacion.push(linea.trim().replace(/^>[ \t]?/, ""));
    }
  }

  const conTexto = opciones.filter((o) => o.texto.length > 0);

  // Sin enunciado, sin dos opciones o sin ninguna correcta no es una
  // pregunta: es texto que se parece a una. Se devuelve como texto.
  if (enunciado.length === 0 || conTexto.length < 2 || !conTexto.some((o) => o.correcta)) {
    return null;
  }

  return {
    tipo: "pregunta",
    enunciado,
    opciones: conTexto,
    explicacion: explicacion.length > 0 ? explicacion.join("\n") : null,
  };
}

function leerIntentalo(enunciado: string, cuerpo: string[]): BloqueDeLeccion | null {
  if (enunciado.length === 0) {
    return null;
  }

  // `---` separa el reto de la solución plegada. Dentro del bloque lo
  // decidimos nosotros, así que no choca con la línea horizontal de
  // Markdown de afuera.
  const corte = cuerpo.findIndex((l) => /^-{3,}[ \t]*$/.test(l));
  const reto = (corte === -1 ? cuerpo : cuerpo.slice(0, corte)).join("\n").trim();
  const solucion = corte === -1 ? null : cuerpo.slice(corte + 1).join("\n").trim();

  return {
    tipo: "intentalo",
    enunciado,
    reto,
    solucion: solucion && solucion.length > 0 ? solucion : null,
  };
}

function leerDato(titulo: string, cuerpo: string[]): BloqueDeLeccion | null {
  const texto = cuerpo.join("\n").trim();

  if (texto.length === 0) {
    return null;
  }

  return { tipo: "dato", titulo: titulo.length > 0 ? titulo : null, cuerpo: texto };
}

/**
 * Permite incrustar un video de YouTube dentro de una lección de texto
 * (combinando explicación + video + código + ejercicios en un solo subtema).
 * Solo acepta URLs válidas de YouTube (`esUrlDeYoutubeValida`): si el enlace
 * está mal escrito o es de otro dominio, vuelve a texto plano.
 */
function leerVideo(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const primeraLineaCuerpo = cuerpo.map((l) => l.trim()).find((l) => l.length > 0) ?? "";

  if (esUrlDeYoutubeValida(primeraLineaCuerpo)) {
    return {
      tipo: "video",
      titulo: cabecera.length > 0 ? cabecera : null,
      url: primeraLineaCuerpo,
    };
  }

  // También admite escribir la URL directo en la cabecera: `::: video https://youtu.be/...`
  if (esUrlDeYoutubeValida(cabecera)) {
    return {
      tipo: "video",
      titulo: primeraLineaCuerpo.length > 0 ? primeraLineaCuerpo : null,
      url: cabecera,
    };
  }

  return null;
}

/**
 * US81 (Fase A3) — bloque tipo Hot Potatoes JMatch (`::: relacionar`).
 * Cada línea lleva `Concepto = Definición` (o `Concepto -> Definición`).
 * Exige al menos 2 parejas válidas; ante la duda vuelve a texto plano.
 */
function leerRelacionar(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const pares: ParRelacionar[] = [];

  for (const linea of cuerpo) {
    const limpia = linea.trim().replace(/^[-*•]\s+/, "");
    if (limpia.length === 0) continue;

    const match = /^(.+?)\s*(?:->|=)\s*(.+)$/.exec(limpia);
    if (!match) continue;

    const izquierda = match[1].trim();
    const derecha = match[2].trim();
    if (izquierda.length > 0 && derecha.length > 0) {
      pares.push({ izquierda, derecha });
    }
  }

  if (pares.length < 2) {
    return null;
  }

  return {
    tipo: "relacionar",
    titulo: cabecera.length > 0 ? cabecera : "Relaciona las columnas",
    pares,
  };
}

/**
 * US81 (Fase A3) — bloque tipo Hot Potatoes JCloze (`::: completar`).
 * Los huecos se marcan entre corchetes `[palabra]` dentro del texto.
 * Exige al menos 1 hueco no vacío; ante la duda vuelve a texto plano.
 */
function leerCompletar(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const texto = cuerpo.join("\n").trim();
  if (texto.length === 0) return null;

  const segmentos: SegmentoCompletar[] = [];
  const respuestas: string[] = [];
  const regex = /\[([^\[\]\n]+?)\]/g;

  let ultimoIndice = 0;
  let match: RegExpExecArray | null = regex.exec(texto);

  while (match !== null) {
    const respuesta = match[1].trim();
    if (respuesta.length > 0) {
      if (match.index > ultimoIndice) {
        segmentos.push({ tipo: "texto", valor: texto.slice(ultimoIndice, match.index) });
      }
      segmentos.push({ tipo: "hueco", respuesta, indice: respuestas.length });
      respuestas.push(respuesta);
      ultimoIndice = match.index + match[0].length;
    }
    match = regex.exec(texto);
  }

  if (respuestas.length === 0) {
    return null;
  }

  if (ultimoIndice < texto.length) {
    segmentos.push({ tipo: "texto", valor: texto.slice(ultimoIndice) });
  }

  return {
    tipo: "completar",
    titulo: cabecera.length > 0 ? cabecera : "Completa los espacios",
    segmentos,
    respuestas,
  };
}

/**
 * US81 (Fase A3) — bloque tipo Hot Potatoes JMix (`::: ordenar`).
 * El docente escribe la secuencia en orden correcto (con o sin numeración);
 * el estudiante la recibe desordenada de forma determinista y la ordena.
 * Exige al menos 3 pasos.
 */
function leerOrdenar(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const pasos: string[] = [];

  for (const linea of cuerpo) {
    const limpia = linea
      .trim()
      .replace(/^(?:\d+[.)]\s+|[-*•]\s+)/, "")
      .trim();
    if (limpia.length > 0) {
      pasos.push(limpia);
    }
  }

  if (pasos.length < 3) {
    return null;
  }

  return {
    tipo: "ordenar",
    titulo: cabecera.length > 0 ? cabecera : "Ordena la secuencia",
    pasos,
  };
}

/**
 * US81 (Fase A3) — bloque tipo Educaplay / Wordwall (`::: clasificar`).
 * Cada línea define una categoría y sus elementos separados por coma o punto y coma:
 * `Hardware: Teclado, Monitor, Memoria RAM`
 * Exige al menos 2 categorías y 3 elementos en total.
 */
function leerClasificar(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const categorias: CategoriaClasificar[] = [];
  let totalElementos = 0;

  for (const linea of cuerpo) {
    const limpia = linea.trim().replace(/^[-*•]\s+/, "");
    if (limpia.length === 0) continue;

    const match = /^(.+?)\s*(?::|\|)\s*(.+)$/.exec(limpia);
    if (!match) continue;

    const nombre = match[1].trim();
    const elementos = match[2]
      .split(/[,;]/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (nombre.length > 0 && elementos.length > 0) {
      categorias.push({ nombre, elementos });
      totalElementos += elementos.length;
    }
  }

  if (categorias.length < 2 || totalElementos < 3) {
    return null;
  }

  return {
    tipo: "clasificar",
    titulo: cabecera.length > 0 ? cabecera : "Clasifica los elementos",
    categorias,
  };
}

/**
 * US82 — bloque «Mito o Realidad» (`::: vf`): racha rápida de afirmaciones
 * Verdadero / Falso con explicación opcional tras `|`.
 * Formato: `[V] Afirmación | Explicación` o `[F] Afirmación` (mínimo 2).
 */
function leerVf(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const afirmaciones: AfirmacionVf[] = [];

  for (const linea of cuerpo) {
    const limpia = linea.trim().replace(/^[-*•]\s+/, "");
    if (limpia.length === 0) continue;

    const match = /^\[(v|f|verdadero|falso)\]\s+(.+)$/i.exec(limpia);
    if (!match) continue;

    const esVerdadero = match[1].toLowerCase().startsWith("v");
    const resto = match[2];
    const [enunciadoCrudo, ...explicacionPartes] = resto.split("|");
    const enunciado = enunciadoCrudo.trim();
    const explicacion = explicacionPartes.join("|").trim();

    if (enunciado.length > 0) {
      afirmaciones.push({
        enunciado,
        esVerdadero,
        explicacion: explicacion.length > 0 ? explicacion : null,
      });
    }
  }

  if (afirmaciones.length < 2) {
    return null;
  }

  return {
    tipo: "vf",
    titulo: cabecera.length > 0 ? cabecera : "¿Mito o Realidad?",
    afirmaciones,
  };
}

/**
 * Lista blanca estricta de simuladores educativos STEAM permitidos en `::: simulador`
 * (seguridad escolar para menores: ningún dominio ajeno se incrusta en iframe).
 */
export function detectarProveedorSimulador(urlCruda: string): ProveedorSimulador | null {
  const limpia = urlCruda.trim();
  if (limpia.length === 0) return null;

  let parsed: URL;
  try {
    parsed = new URL(limpia);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") return null;
  const host = parsed.hostname.toLowerCase();

  if (host === "phet.colorado.edu") return "PhET Colorado";
  if (host === "scratch.mit.edu") return "Scratch";
  if (host === "tinkercad.com" || host === "www.tinkercad.com") return "Tinkercad";
  if (host === "wokwi.com" || host === "www.wokwi.com") return "Wokwi";
  if (host === "geogebra.org" || host === "www.geogebra.org") return "GeoGebra";

  return null;
}

function leerSimulador(cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const primeraLinea = cuerpo.map((l) => l.trim()).find((l) => l.length > 0) ?? "";

  const provCuerpo = detectarProveedorSimulador(primeraLinea);
  if (provCuerpo) {
    return {
      tipo: "simulador",
      titulo: cabecera.length > 0 ? cabecera : `Laboratorio interactivo · ${provCuerpo}`,
      url: primeraLinea,
      proveedor: provCuerpo,
    };
  }

  const provCabecera = detectarProveedorSimulador(cabecera);
  if (provCabecera) {
    return {
      tipo: "simulador",
      titulo:
        primeraLinea.length > 0 ? primeraLinea : `Laboratorio interactivo · ${provCabecera}`,
      url: cabecera,
      proveedor: provCabecera,
    };
  }

  return null;
}

function construir(nombre: Nombre, cabecera: string, cuerpo: string[]): BloqueDeLeccion | null {
  const enunciado = cabecera.trim();

  if (nombre === "pregunta") return leerPregunta(enunciado, cuerpo);
  if (nombre === "intentalo") return leerIntentalo(enunciado, cuerpo);
  if (nombre === "video") return leerVideo(enunciado, cuerpo);
  if (nombre === "relacionar") return leerRelacionar(enunciado, cuerpo);
  if (nombre === "completar") return leerCompletar(enunciado, cuerpo);
  if (nombre === "ordenar") return leerOrdenar(enunciado, cuerpo);
  if (nombre === "clasificar") return leerClasificar(enunciado, cuerpo);
  if (nombre === "vf") return leerVf(enunciado, cuerpo);
  if (nombre === "simulador") return leerSimulador(enunciado, cuerpo);
  return leerDato(enunciado, cuerpo);
}

/**
 * Permutación determinista de `0..longitud-1` basada en una semilla textual.
 * Garantiza que SSR y cliente hidraten exactamente el mismo orden inicial
 * (sin `Math.random()`) y que con 2+ elementos nunca salga ya resuelto.
 */
export function ordenDesordenadoDeterminista(longitud: number, semilla: string): number[] {
  const indices = Array.from({ length: longitud }, (_, i) => i);
  if (longitud <= 1) return indices;

  let hash = 2166136261;
  for (let i = 0; i < semilla.length; i += 1) {
    hash ^= semilla.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let estado = (hash >>> 0) || 1337;

  for (let i = indices.length - 1; i > 0; i -= 1) {
    estado = (Math.imul(estado, 1664525) + 1013904223) >>> 0;
    const j = estado % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  const quedoOrdenado = indices.every((valor, idx) => valor === idx);
  if (quedoOrdenado) {
    const primero = indices.shift()!;
    indices.push(primero);
  }

  return indices;
}

/**
 * Parte el texto de una lección en los tramos que hay que dibujar.
 *
 * Un texto sin bloques devuelve un solo tramo de Markdown idéntico al
 * original — que es el caso de **todas** las lecciones que ya existen.
 */
export function partirEnBloques(texto: string): BloqueDeLeccion[] {
  // **Los saltos de línea se normalizan primero, y esto no es cosmético.**
  // Un `<textarea>` envía los saltos como `\r\n` (lo manda el estándar de
  // HTML), así que el texto guardado trae un `\r` al final de cada línea y
  // la línea de cierre llega como `":::\r"`, que no es `":::"`. Resultado:
  // ningún bloque cerraba y la lección entera se dibujaba en crudo, con los
  // `:::` a la vista. Se vio el 03/12/2026 al publicar la primera lección
  // de prueba en producción — las pruebas usaban `\n` y pasaban todas.
  const lineas = texto.replace(/\r\n?/g, "\n").split("\n");
  const bloques: BloqueDeLeccion[] = [];
  let sueltas: string[] = [];

  const volcarTexto = () => {
    const junto = sueltas.join("\n");
    if (junto.trim().length > 0) {
      bloques.push({ tipo: "markdown", texto: junto });
    }
    sueltas = [];
  };

  for (let i = 0; i < lineas.length; i += 1) {
    const apertura = APERTURA.exec(lineas[i]);
    const nombre = apertura ? nombreNormalizado(apertura[1]) : null;

    if (!apertura || !nombre) {
      sueltas.push(lineas[i]);
      continue;
    }

    // Se busca el cierre. Si no aparece, esto no era un bloque: la línea
    // vuelve a ser texto y se sigue leyendo normal desde la siguiente.
    const fin = lineas.findIndex((l, j) => j > i && CIERRE.test(l));

    if (fin === -1) {
      sueltas.push(lineas[i]);
      continue;
    }

    const bloque = construir(nombre, apertura[2], lineas.slice(i + 1, fin));

    if (!bloque) {
      // Mal escrito: se devuelve tal cual, marcas incluidas, para que el
      // docente vea qué puso y lo pueda corregir.
      sueltas.push(...lineas.slice(i, fin + 1));
      i = fin;
      continue;
    }

    volcarTexto();
    bloques.push(bloque);
    i = fin;
  }

  volcarTexto();

  return bloques;
}

/** Si una lección usa bloques. Sirve para no cambiar nada donde no los hay. */
export function tieneBloques(texto: string): boolean {
  return partirEnBloques(texto).some((b) => b.tipo !== "markdown");
}
