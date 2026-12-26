import type { ColorBloque, IconoBloque } from "@/lib/bloques";

/**
 * US68 (26/12/2026) — contrato de la Biblioteca de Temas Modulares.
 *
 * Cada tema es una cápsula pedagógica completa (lecciones con bloques
 * interactivos US56-B, actividad evaluable opcional, examen de opción múltiple
 * opcional y términos clave de glosario US54) que cualquier tutor puede
 * insertar en su curso con un clic o arrastrándolo al temario, quedando 100 %
 * editable como material propio.
 */

export const AREAS_BIBLIOTECA = [
  "Tecnología e Informática",
  "Matemáticas",
  "Ciencias Naturales",
  "Lenguaje y Comunicación",
  "Ciencias Sociales",
  "Inglés",
  "Bienestar Escolar",
  "Artística y Creatividad",
] as const;

export type AreaTema = (typeof AREAS_BIBLIOTECA)[number];

export const GRADOS_BIBLIOTECA = [
  "6.° - 7.°",
  "6.° - 9.°",
  "8.° - 9.°",
  "8.° - 11.°",
  "10.° - 11.°",
  "Todos (6.° - 11.°)",
] as const;

export type NivelGrado = (typeof GRADOS_BIBLIOTECA)[number];

export type TemaLeccion = {
  titulo: string;
  descripcion: string;
  tipo: "TEXTO" | "CODIGO" | "ENLACE";
  contenido: string;
};

export type TemaActividad = {
  titulo: string;
  descripcion: string;
  instrucciones: string;
  puntajeMaximo: number;
};

export type TemaQuiz = {
  titulo: string;
  descripcion: string;
  intentosMaximos: number | null;
  preguntas: {
    enunciado: string;
    opciones: { texto: string; esCorrecta: boolean }[];
  }[];
};

export type TemaBiblioteca = {
  id: string;
  titulo: string;
  resumen: string;
  area: AreaTema;
  grados: NivelGrado;
  duracionMinutos: number;
  colorBloque: ColorBloque;
  iconoBloque: IconoBloque;
  palabrasClave: string[];
  lecciones: TemaLeccion[];
  actividad?: TemaActividad;
  quiz?: TemaQuiz;
  glosario: { termino: string; definicion: string }[];
};
