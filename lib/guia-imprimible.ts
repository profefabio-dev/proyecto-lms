import { partirEnBloques } from "@/lib/bloques-de-leccion";
import type { TipoContenidoConIcono } from "@/lib/content-type-icon";
import { ordenarTerminos, terminoParaComparar, type TerminoDelGlosario } from "@/lib/glosario";
import { construirUrlWatch } from "@/lib/youtube";

/**
 * US55 — lógica pura para construir la guía imprimible de una lección (26/12/2026).
 *
 * Sin Prisma y sin DOM, igual que `lib/glosario.ts` y `lib/bloques-curso-estudiante.ts`:
 * toda la selección de datos que va a la hoja —términos de glosario relevantes,
 * recurso escaneable con QR, clave de respuestas de bloques interactivos y título
 * sugerido del PDF— vive acá y se prueba sola.
 *
 * **Privacidad (decisión del docente, 22/12/2026):** ninguna función de este módulo
 * recibe ni formatea datos del estudiante. La guía impresa es idéntica para todo el
 * grupo y no lleva impreso el nombre de ningún menor.
 */

export type SeleccionGlosarioGuia<T extends TerminoDelGlosario = TerminoDelGlosario> = {
  /** `"leccion"` si al menos un término aparece citado en el texto; `"curso"` como apoyo general. */
  origen: "leccion" | "curso";
  terminos: T[];
  totalCurso: number;
};

export type RecursoQr = {
  url: string;
  etiqueta: string;
  textoCorto: string;
};

export type ClaveDeRespuesta =
  | {
      tipo: "pregunta";
      numero: number;
      enunciado: string;
      letrasCorrectas: string[];
      textosCorrectos: string[];
      explicacion: string | null;
    }
  | {
      tipo: "intentalo";
      numero: number;
      enunciado: string;
      solucion: string;
    };

function escaparRegex(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function terminoApareceEnTexto(termino: string, textoNormalizado: string): boolean {
  const clave = terminoParaComparar(termino);
  if (clave.length === 0) return false;

  // Permitimos plural simple ("algoritmo" -> "algoritmos", "red" queda exacto
  // para evitar falsos positivos en palabras cortas).
  const sufijoPlural = clave.length >= 4 ? "(?:e?s)?" : "";
  const patron = new RegExp(`(?<![a-z0-9])${escaparRegex(clave)}${sufijoPlural}(?![a-z0-9])`);

  return patron.test(textoNormalizado);
}

/**
 * Elige los términos del glosario del curso que van en el margen de la guía.
 *
 * Primero busca cuáles términos se mencionan realmente en esta lección (título,
 * descripción o cuerpo), plegando acentos y `ñ` igual que `lib/glosario.ts`
 * (Regla 21). Si ninguno coincide —por ejemplo en una lección de solo video sin
 * descripción larga—, ofrece una muestra breve del glosario del curso para que
 * el margen siga siendo útil.
 */
export function seleccionarTerminosParaGuia<T extends TerminoDelGlosario>(
  terminos: T[],
  textoLeccion: string,
  limite = 6
): SeleccionGlosarioGuia<T> {
  if (terminos.length === 0 || limite <= 0) {
    return { origen: "curso", terminos: [], totalCurso: terminos.length };
  }

  const ordenados = ordenarTerminos(terminos);
  const textoNormalizado = terminoParaComparar(textoLeccion);

  const mencionados =
    textoNormalizado.length > 0
      ? ordenados.filter((item) => terminoApareceEnTexto(item.termino, textoNormalizado))
      : [];

  if (mencionados.length > 0) {
    return {
      origen: "leccion",
      terminos: mencionados.slice(0, limite),
      totalCurso: terminos.length,
    };
  }

  return {
    origen: "curso",
    terminos: ordenados.slice(0, Math.min(4, limite)),
    totalCurso: terminos.length,
  };
}

/**
 * Extrae la clave de comprobación de los bloques interactivos (US56-B) de una
 * lección de texto. En el cuerpo impreso las preguntas muestran círculos vacíos
 * y los retos muestran renglones para escribir; las respuestas quedan agrupadas
 * aparte al pie, y el usuario decide si incluirlas o no antes de imprimir.
 */
export function extraerClaveDeRespuestas(contenido: string): ClaveDeRespuesta[] {
  const bloques = partirEnBloques(contenido);
  const claves: ClaveDeRespuesta[] = [];
  let numPregunta = 0;
  let numReto = 0;

  for (const bloque of bloques) {
    if (bloque.tipo === "pregunta") {
      numPregunta += 1;
      const letrasCorrectas: string[] = [];
      const textosCorrectos: string[] = [];

      bloque.opciones.forEach((opcion, indice) => {
        if (opcion.correcta) {
          letrasCorrectas.push(String.fromCharCode(65 + indice));
          textosCorrectos.push(opcion.texto);
        }
      });

      claves.push({
        tipo: "pregunta",
        numero: numPregunta,
        enunciado: bloque.enunciado,
        letrasCorrectas,
        textosCorrectos,
        explicacion: bloque.explicacion,
      });
      continue;
    }

    if (bloque.tipo === "intentalo" && bloque.solucion) {
      numReto += 1;
      claves.push({
        tipo: "intentalo",
        numero: numReto,
        enunciado: bloque.enunciado,
        solucion: bloque.solucion,
      });
    }
  }

  return claves;
}

const REGEX_YOUTUBE_EN_TEXTO =
  /https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?[^\s)\]>]+|shorts\/[^\s)\]>]+|embed\/[^\s)\]>]+)|youtu\.be\/[^\s)\]>]+)/i;

function acortarUrlParaPapel(url: string): string {
  const sinProtocolo = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return sinProtocolo.length > 48 ? `${sinProtocolo.slice(0, 45)}…` : sinProtocolo;
}

/**
 * Determina si la guía debe incluir un código QR en el margen y a qué URL apunta.
 *
 * - `VIDEO`: enlace normalizado `youtube.com/watch?v=...` para abrir desde celular.
 * - `ENLACE`: URL externa validada (solo http/https).
 * - `TEXTO`: si el cuerpo menciona un video de YouTube, ofrece el QR como apoyo.
 * - `DOCUMENTO` / `CODIGO`: `null`. Los documentos usan URLs firmadas efímeras de
 *   Supabase Storage que caducan en minutos; imprimirlas en un QR produciría un
 *   código roto al día siguiente.
 */
export function resolverRecursoQr(
  tipo: TipoContenidoConIcono,
  contenido: string
): RecursoQr | null {
  if (tipo === "VIDEO") {
    const urlWatch = construirUrlWatch(contenido.trim());
    if (!urlWatch) return null;

    return {
      url: urlWatch,
      etiqueta: "Escanea para ver el video",
      textoCorto: acortarUrlParaPapel(urlWatch),
    };
  }

  if (tipo === "ENLACE") {
    try {
      const parsed = new URL(contenido.trim());
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return null;
      }
      const url = parsed.toString();
      return {
        url,
        etiqueta: "Escanea para abrir el recurso",
        textoCorto: acortarUrlParaPapel(url),
      };
    } catch {
      return null;
    }
  }

  if (tipo === "TEXTO") {
    const coincidencia = REGEX_YOUTUBE_EN_TEXTO.exec(contenido);
    if (!coincidencia) return null;

    const urlWatch = construirUrlWatch(coincidencia[0].replace(/[.,;:]+$/, ""));
    if (!urlWatch) return null;

    return {
      url: urlWatch,
      etiqueta: "Video citado en la lección",
      textoCorto: acortarUrlParaPapel(urlWatch),
    };
  }

  return null;
}

/**
 * Título del documento HTML de la guía: los navegadores lo usan como nombre de
 * archivo sugerido cuando el estudiante o docente elige "Guardar como PDF".
 */
export function tituloDocumentoGuia({
  tituloCurso,
  numeroLeccion,
  tituloLeccion,
}: {
  tituloCurso: string;
  numeroLeccion: number;
  tituloLeccion: string;
}): string {
  const num = String(Math.max(1, Math.trunc(numeroLeccion))).padStart(2, "0");
  return `Guía L${num} — ${tituloLeccion} · ${tituloCurso}`;
}

export function extraerDominioLimpio(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
