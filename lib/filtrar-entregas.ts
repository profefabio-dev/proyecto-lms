import { terminoParaComparar } from "@/lib/glosario";

/**
 * US74 — Filtros, búsqueda y orden para la bandeja de entregas de una tarea
 * (`/tutor/cursos/[courseId]/actividades/[actividadId]`).
 *
 * Facilita calificar grupos de 30–40 estudiantes mostrando en 1 clic quiénes
 * faltan por calificar, quiénes entregaron fuera de plazo o buscando por nombre
 * plegando tildes y `ñ` (Regla 21).
 */
export type FiltroEntregas = "todas" | "sin_calificar" | "calificadas" | "fuera_de_plazo";
export type OrdenEntregas = "recientes" | "sin_calificar_primero" | "nombre_az";

export type EntregaFiltrable = {
  id: string;
  nombreEstudiante: string;
  entregadaEnMs: number;
  fueraDePlazo: boolean;
  nota: number | null;
};

export function contarEntregasPorEstado(entregas: readonly EntregaFiltrable[]): {
  total: number;
  sinCalificar: number;
  calificadas: number;
  fueraDePlazo: number;
} {
  let sinCalificar = 0;
  let calificadas = 0;
  let fueraDePlazo = 0;

  for (const e of entregas) {
    if (e.nota === null) sinCalificar += 1;
    else calificadas += 1;
    if (e.fueraDePlazo) fueraDePlazo += 1;
  }

  return {
    total: entregas.length,
    sinCalificar,
    calificadas,
    fueraDePlazo,
  };
}

export function filtrarYOrdenarEntregas<T extends EntregaFiltrable>(
  entregas: readonly T[],
  opciones: {
    filtro: FiltroEntregas;
    busqueda: string;
    orden: OrdenEntregas;
  }
): T[] {
  const aguja = terminoParaComparar(opciones.busqueda);

  const filtradas = entregas.filter((entrega) => {
    if (opciones.filtro === "sin_calificar" && entrega.nota !== null) return false;
    if (opciones.filtro === "calificadas" && entrega.nota === null) return false;
    if (opciones.filtro === "fuera_de_plazo" && !entrega.fueraDePlazo) return false;

    if (aguja.length > 0 && !terminoParaComparar(entrega.nombreEstudiante).includes(aguja)) {
      return false;
    }

    return true;
  });

  const copia = [...filtradas];

  if (opciones.orden === "nombre_az") {
    copia.sort((a, b) =>
      a.nombreEstudiante.localeCompare(b.nombreEstudiante, "es", { sensitivity: "base" })
    );
  } else if (opciones.orden === "sin_calificar_primero") {
    copia.sort((a, b) => {
      const aPend = a.nota === null ? 0 : 1;
      const bPend = b.nota === null ? 0 : 1;
      if (aPend !== bPend) return aPend - bPend;
      return b.entregadaEnMs - a.entregadaEnMs;
    });
  } else {
    copia.sort((a, b) => b.entregadaEnMs - a.entregadaEnMs);
  }

  return copia;
}
