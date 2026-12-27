import type { TerminoDelGlosario } from "@/lib/glosario";

/**
 * US72 — Máquina de estado pura para practicar el glosario con tarjetas
 * (Flashcards) del lado del estudiante (26/12/2026).
 *
 * Funciona 100 % en memoria del navegador (sin migraciones de BD) y permite
 * repasar en rondas: lo que el estudiante marca como "Ya me la sé" sale del
 * mazo; lo que marca como "Repasar luego" vuelve en la siguiente ronda hasta
 * dominar todos los términos del curso.
 */
export type EstadoBarajaFlashcards = {
  cola: string[];
  dominados: string[];
  repasarDespues: string[];
  ronda: number;
  totalOriginal: number;
};

/**
 * Mezcla una copia del arreglo usando Fisher-Yates. Acepta un generador
 * opcional para pruebas deterministas.
 */
export function mezclarIds(ids: string[], aleatorio: () => number = Math.random): string[] {
  const copia = [...ids];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia;
}

export function crearBarajaFlashcards(
  terminos: Pick<TerminoDelGlosario, "id">[],
  opciones?: { mezclar?: boolean; aleatorio?: () => number }
): EstadoBarajaFlashcards {
  const ids = terminos.map((t) => t.id);
  const cola = opciones?.mezclar ? mezclarIds(ids, opciones.aleatorio) : ids;

  return {
    cola,
    dominados: [],
    repasarDespues: [],
    ronda: 1,
    totalOriginal: ids.length,
  };
}

function avanzarRondaSiHaceFalta(
  colaRestante: string[],
  dominados: string[],
  repasarDespues: string[],
  ronda: number,
  totalOriginal: number
): EstadoBarajaFlashcards {
  if (colaRestante.length > 0 || repasarDespues.length === 0) {
    return {
      cola: colaRestante,
      dominados,
      repasarDespues,
      ronda,
      totalOriginal,
    };
  }

  return {
    cola: [...repasarDespues],
    dominados,
    repasarDespues: [],
    ronda: ronda + 1,
    totalOriginal,
  };
}

export function marcarTarjetaDominada(estado: EstadoBarajaFlashcards): EstadoBarajaFlashcards {
  if (estado.cola.length === 0) return estado;
  const [actual, ...resto] = estado.cola;
  const dominados = estado.dominados.includes(actual)
    ? estado.dominados
    : [...estado.dominados, actual];

  return avanzarRondaSiHaceFalta(
    resto,
    dominados,
    estado.repasarDespues,
    estado.ronda,
    estado.totalOriginal
  );
}

export function marcarTarjetaParaRepasar(estado: EstadoBarajaFlashcards): EstadoBarajaFlashcards {
  if (estado.cola.length === 0) return estado;
  const [actual, ...resto] = estado.cola;
  const repasarDespues = estado.repasarDespues.includes(actual)
    ? estado.repasarDespues
    : [...estado.repasarDespues, actual];

  return avanzarRondaSiHaceFalta(
    resto,
    estado.dominados,
    repasarDespues,
    estado.ronda,
    estado.totalOriginal
  );
}

export function porcentajeDominio(estado: EstadoBarajaFlashcards): number {
  if (estado.totalOriginal === 0) return 0;
  return Math.round((estado.dominados.length / estado.totalOriginal) * 100);
}

export function barajaCompletada(estado: EstadoBarajaFlashcards): boolean {
  return (
    estado.totalOriginal > 0 &&
    estado.cola.length === 0 &&
    estado.repasarDespues.length === 0
  );
}
