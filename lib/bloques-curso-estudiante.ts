/**
 * US64, paso 3 (25/12/2026) — arma los bloques temáticos del curso del
 * estudiante juntando en cada bloque sus lecciones, sus actividades y sus
 * evaluaciones, sin tocar Prisma para poder probarlo en aislamiento.
 *
 * Decisiones que fija este módulo:
 *
 * 1. **Un bloque `NO_DISPONIBLE` no expone ni cuenta su material.** Aunque una
 *    actividad o evaluación tenga `visible: true`, si vive dentro de un bloque
 *    cerrado por el docente queda oculta al estudiante hasta que el bloque se
 *    habilite — mismo criterio que `filtrarContenidosAccesibles` aplica a las
 *    lecciones desde US30.
 * 2. **El avance del bloque incluye sus hitos.** El anillo de la cabecera
 *    cuenta lecciones vistas + actividades entregadas + evaluaciones con al
 *    menos un intento sobre el total de ítems del bloque: así el estudiante ve
 *    de un vistazo si le falta una entrega o un quiz para cerrar la temática.
 * 3. **Solo abre un bloque por defecto:** el marcado `esActual` si está
 *    disponible, o el primer bloque disponible. Nunca abre por defecto un
 *    bloque `NO_DISPONIBLE`.
 * 4. **Respaldo para material huérfano (`seccionId: null`).** Paso 2 impide
 *    crear material suelto nuevo y la migración reasignó el existente, pero si
 *    un curso antiguo o una prueba trae ítems sin bloque, se devuelven aparte
 *    en `sueltos` para no perderlos nunca en pantalla.
 */
import { calcularProgreso } from "@/lib/course-progress";

export type SeccionBloqueBase = {
  id: string;
  estado: string;
  esActual: boolean;
};

export type LeccionBloqueBase = {
  id: string;
  seccionId: string | null;
};

export type ActividadBloqueBase = {
  id: string;
  seccionId: string | null;
  entregas: readonly unknown[];
};

export type QuizBloqueBase = {
  id: string;
  seccionId: string | null;
  intentos: readonly unknown[];
};

export type BloqueAgrupado<
  S extends SeccionBloqueBase,
  L extends LeccionBloqueBase,
  A extends ActividadBloqueBase,
  Q extends QuizBloqueBase,
> = {
  seccion: S;
  numeroBloque: number;
  disponible: boolean;
  lecciones: L[];
  actividades: A[];
  quizzes: Q[];
  completados: number;
  total: number;
  porcentaje: number;
  siguienteLeccionId: string | null;
};

/**
 * Excluye actividades o evaluaciones que pertenezcan a una sección marcada
 * como `NO_DISPONIBLE`. Los ítems sin sección o en secciones disponibles se
 * conservan tal cual.
 */
export function filtrarPorSeccionesDisponibles<
  T extends { seccionId: string | null },
  S extends { id: string; estado: string },
>(items: readonly T[], secciones: readonly S[]): T[] {
  const cerradas = new Set(
    secciones.filter((s) => s.estado === "NO_DISPONIBLE").map((s) => s.id)
  );
  return items.filter((item) => item.seccionId === null || !cerradas.has(item.seccionId));
}

export function agruparBloquesDelCurso<
  S extends SeccionBloqueBase,
  L extends LeccionBloqueBase,
  A extends ActividadBloqueBase,
  Q extends QuizBloqueBase,
>({
  secciones,
  lecciones,
  actividades,
  quizzes,
  idsVistos,
}: {
  secciones: readonly S[];
  lecciones: readonly L[];
  actividades: readonly A[];
  quizzes: readonly Q[];
  idsVistos: ReadonlySet<string>;
}): {
  bloques: BloqueAgrupado<S, L, A, Q>[];
  sueltos: { lecciones: L[]; actividades: A[]; quizzes: Q[] };
} {
  const idsSecciones = new Set(secciones.map((s) => s.id));

  const bloques: BloqueAgrupado<S, L, A, Q>[] = secciones.map((seccion, idx) => {
    const disponible = seccion.estado !== "NO_DISPONIBLE";
    if (!disponible) {
      return {
        seccion,
        numeroBloque: idx + 1,
        disponible: false,
        lecciones: [],
        actividades: [],
        quizzes: [],
        completados: 0,
        total: 0,
        porcentaje: 0,
        siguienteLeccionId: null,
      };
    }

    const leccionesBloque = lecciones.filter((l) => l.seccionId === seccion.id);
    const actividadesBloque = actividades.filter((a) => a.seccionId === seccion.id);
    const quizzesBloque = quizzes.filter((q) => q.seccionId === seccion.id);

    const leccionesVistas = leccionesBloque.filter((l) => idsVistos.has(l.id)).length;
    const actividadesEntregadas = actividadesBloque.filter((a) => a.entregas.length > 0).length;
    const quizzesRespondidos = quizzesBloque.filter((q) => q.intentos.length > 0).length;

    const completados = leccionesVistas + actividadesEntregadas + quizzesRespondidos;
    const total = leccionesBloque.length + actividadesBloque.length + quizzesBloque.length;
    const siguiente = leccionesBloque.find((l) => !idsVistos.has(l.id)) ?? null;

    return {
      seccion,
      numeroBloque: idx + 1,
      disponible: true,
      lecciones: leccionesBloque,
      actividades: actividadesBloque,
      quizzes: quizzesBloque,
      completados,
      total,
      porcentaje: calcularProgreso(completados, total),
      siguienteLeccionId: siguiente ? siguiente.id : null,
    };
  });

  const esSuelto = (seccionId: string | null) =>
    seccionId === null || !idsSecciones.has(seccionId);

  const sueltos = {
    lecciones: lecciones.filter((l) => esSuelto(l.seccionId)),
    actividades: actividades.filter((a) => esSuelto(a.seccionId)),
    quizzes: quizzes.filter((q) => esSuelto(q.seccionId)),
  };

  return { bloques, sueltos };
}

/**
 * Qué bloque abre por defecto al entrar al curso:
 *   1. El bloque marcado `esActual` si está disponible.
 *   2. Si ninguno cumple, el primer bloque disponible.
 *   3. Si no hay ninguno disponible, ninguno (`null`).
 */
export function bloqueAbiertoPorDefecto(
  bloques: readonly { id: string; disponible: boolean; esActual: boolean }[]
): string | null {
  const actual = bloques.find((b) => b.disponible && b.esActual);
  if (actual) return actual.id;

  const primeroDisponible = bloques.find((b) => b.disponible);
  return primeroDisponible ? primeroDisponible.id : null;
}
