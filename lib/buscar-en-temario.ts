import { terminoParaComparar } from "@/lib/glosario";

/**
 * US73 — Filtrado instantáneo dentro del temario de un curso (Tutor y Estudiante).
 *
 * Reutiliza `terminoParaComparar` (Regla 21: pliega tildes y `ñ`, así "diseno"
 * encuentra "Diseño" y "robotica" encuentra "Robótica").
 *
 * Comportamiento intencional: si el título del Tema coincide con la búsqueda,
 * se muestra el Tema entero con todos sus subtemas, tareas y evaluaciones; si no
 * coincide el título del Tema, se filtran únicamente los ítems que coinciden.
 */
export function coincideEnTemario(
  consulta: string,
  ...textos: (string | null | undefined)[]
): boolean {
  const aguja = terminoParaComparar(consulta);
  if (aguja.length === 0) return true;

  for (const texto of textos) {
    if (texto && terminoParaComparar(texto).includes(aguja)) {
      return true;
    }
  }
  return false;
}

export type ItemConTexto = {
  titulo: string;
  descripcion?: string | null;
};

export function filtrarBloquePorBusqueda<
  L extends ItemConTexto,
  A extends ItemConTexto,
  Q extends ItemConTexto,
>(
  bloque: {
    titulo: string;
    lecciones: L[];
    actividades: A[];
    quizzes: Q[];
  },
  consulta: string
): {
  coincide: boolean;
  coincidePorTituloBloque: boolean;
  lecciones: L[];
  actividades: A[];
  quizzes: Q[];
} {
  const aguja = terminoParaComparar(consulta);
  if (aguja.length === 0) {
    return {
      coincide: true,
      coincidePorTituloBloque: false,
      lecciones: bloque.lecciones,
      actividades: bloque.actividades,
      quizzes: bloque.quizzes,
    };
  }

  if (coincideEnTemario(aguja, bloque.titulo)) {
    return {
      coincide: true,
      coincidePorTituloBloque: true,
      lecciones: bloque.lecciones,
      actividades: bloque.actividades,
      quizzes: bloque.quizzes,
    };
  }

  const lecciones = bloque.lecciones.filter((l) =>
    coincideEnTemario(aguja, l.titulo, l.descripcion)
  );
  const actividades = bloque.actividades.filter((a) =>
    coincideEnTemario(aguja, a.titulo, a.descripcion)
  );
  const quizzes = bloque.quizzes.filter((q) => coincideEnTemario(aguja, q.titulo, q.descripcion));

  return {
    coincide: lecciones.length + actividades.length + quizzes.length > 0,
    coincidePorTituloBloque: false,
    lecciones,
    actividades,
    quizzes,
  };
}
