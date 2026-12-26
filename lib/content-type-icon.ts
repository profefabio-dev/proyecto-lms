import {
  Award,
  BookOpen,
  ClipboardList,
  Code2,
  ExternalLink,
  FileText,
  PlayCircle,
} from "lucide-react";

/**
 * US66 (26/12/2026) — identidad visual instantánea por tipo de recurso.
 *
 * Evolución aprobada de la Regla 3 de `DESIGN.md`: en OP09 (21/11/2026) se
 * retiraron los colores saturados `duo-*` y todo pasó a gris neutro, lo que
 * volvió lento distinguir de un vistazo lecturas, videos, código, entregas y
 * exámenes. Ahora cada tipo combina **ícono reconocible + etiqueta clara +
 * tinte suave controlado** (tokens `--tipo-*` y `--tipo-*-suave` en
 * `app/globals.css`), manteniendo la calma visual y la accesibilidad.
 *
 * Un solo lugar gobierna las filas del estudiante, el temario lateral, el
 * reproductor y el taller del tutor.
 */
export const ICONO_POR_TIPO = {
  VIDEO: {
    Icon: PlayCircle,
    clase:
      "bg-[var(--tipo-video-suave)] text-[var(--tipo-video)] border border-[var(--tipo-video)]/25",
    badgeClase:
      "bg-[var(--tipo-video-suave)] text-[var(--tipo-video)] border-[var(--tipo-video)]/30",
    etiqueta: "Video",
    verbo: "Ver video",
  },
  DOCUMENTO: {
    Icon: FileText,
    clase:
      "bg-[var(--tipo-documento-suave)] text-[var(--tipo-documento)] border border-[var(--tipo-documento)]/25",
    badgeClase:
      "bg-[var(--tipo-documento-suave)] text-[var(--tipo-documento)] border-[var(--tipo-documento)]/30",
    etiqueta: "Documento",
    verbo: "Abrir documento",
  },
  TEXTO: {
    Icon: BookOpen,
    clase:
      "bg-[var(--tipo-lectura-suave)] text-[var(--tipo-lectura)] border border-[var(--tipo-lectura)]/25",
    badgeClase:
      "bg-[var(--tipo-lectura-suave)] text-[var(--tipo-lectura)] border-[var(--tipo-lectura)]/30",
    etiqueta: "Lectura",
    verbo: "Leer lección",
  },
  ENLACE: {
    Icon: ExternalLink,
    clase:
      "bg-[var(--tipo-enlace-suave)] text-[var(--tipo-enlace)] border border-[var(--tipo-enlace)]/25",
    badgeClase:
      "bg-[var(--tipo-enlace-suave)] text-[var(--tipo-enlace)] border-[var(--tipo-enlace)]/30",
    etiqueta: "Recurso web",
    verbo: "Explorar enlace",
  },
  CODIGO: {
    Icon: Code2,
    clase:
      "bg-[var(--tipo-codigo-suave)] text-[var(--tipo-codigo)] border border-[var(--tipo-codigo)]/25",
    badgeClase:
      "bg-[var(--tipo-codigo-suave)] text-[var(--tipo-codigo)] border-[var(--tipo-codigo)]/30",
    etiqueta: "Código",
    verbo: "Ver código",
  },
} as const;

export type TipoContenidoConIcono = keyof typeof ICONO_POR_TIPO;

/**
 * Identidad visual para las dos familias evaluativas (Entregar / Evaluar),
 * diferenciadas del consumo de lecciones con una franja lateral sutil y su
 * propia insignia.
 */
export const ESTILO_HITO = {
  ACTIVIDAD: {
    Icon: ClipboardList,
    etiqueta: "Tarea · Entrega",
    iconoClase:
      "bg-[var(--tipo-actividad-suave)] text-[var(--tipo-actividad)] border border-[var(--tipo-actividad)]/25",
    bordeIzquierdo: "border-l-[3px] border-l-[var(--tipo-actividad)]",
    etiquetaClase: "text-[var(--tipo-actividad)]",
  },
  EXAMEN: {
    Icon: Award,
    etiqueta: "Evaluación · Nota automática",
    iconoClase:
      "bg-[var(--tipo-examen-suave)] text-[var(--tipo-examen)] border border-[var(--tipo-examen)]/25",
    bordeIzquierdo: "border-l-[3px] border-l-[var(--tipo-examen)]",
    etiquetaClase: "text-[var(--tipo-examen)]",
  },
} as const;

/**
 * Estima minutos de lectura para una lección de texto (promedio escolar:
 * ~180 palabras/minuto). Ignora cercas de bloques `:::` y marcas Markdown.
 */
export function estimarMinutosLectura(texto: string): number | null {
  const limpio = texto
    .replace(/^:::.*$/gm, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\-\[\]()|]/g, " ")
    .trim();

  if (!limpio) return null;

  const palabras = limpio.split(/\s+/).filter((p) => p.length > 0).length;
  if (palabras < 20) return null;

  return Math.max(1, Math.round(palabras / 180));
}

/**
 * Etiqueta corta y útil de duración/tamaño de una lección sin pedirle datos
 * extra al docente.
 */
export function etiquetaDuracionLeccion(
  tipo: TipoContenidoConIcono,
  contenido: string
): string | null {
  if (tipo === "TEXTO") {
    const minutos = estimarMinutosLectura(contenido);
    return minutos ? `~${minutos} min de lectura` : null;
  }

  if (tipo === "CODIGO") {
    const lineas = contenido
      .replace(/^lenguaje:.*\r?\n?/i, "")
      .trim()
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0).length;
    return lineas > 0 ? `${lineas} ${lineas === 1 ? "línea" : "líneas"}` : null;
  }

  return null;
}
