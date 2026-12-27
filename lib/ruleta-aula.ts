/**
 * US82 (27/12/2026) — Utilidades puras para la Ruleta de Participación y
 * Armador de Equipos en el aula (sin migraciones de BD, usa los estudiantes
 * ya inscritos en el curso).
 */

export type EstudianteRuleta = {
  id: string;
  nombre: string;
  grado?: string | null;
};

export type EquipoGenerado = {
  numero: number;
  integrantes: EstudianteRuleta[];
};

function mezclarConRng<T>(lista: readonly T[], rng: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia;
}

/**
 * Elige un estudiante al azar entre quienes todavía no han participado en esta
 * ronda (`yaElegidosIds`). Si todos ya pasaron, devuelve `null` para indicar
 * que la ronda se completó y se puede reiniciar.
 */
export function sortearSiguienteEstudiante(
  estudiantes: readonly EstudianteRuleta[],
  yaElegidosIds: ReadonlySet<string>,
  rng: () => number = Math.random
): EstudianteRuleta | null {
  const disponibles = estudiantes.filter((e) => !yaElegidosIds.has(e.id));
  if (disponibles.length === 0) return null;
  const indice = Math.floor(rng() * disponibles.length) % disponibles.length;
  return disponibles[indice];
}

/**
 * Reparte a todos los estudiantes en equipos balanceados según el tamaño
 * objetivo (ej. parejas de 2, tríos de 3, equipos de 4 o 5), evitando dejar a
 * 1 solo estudiante suelto cuando es posible equilibrar (distribución round-robin).
 */
export function armarEquiposEquilibrados(
  estudiantes: readonly EstudianteRuleta[],
  tamanoObjetivo: number,
  rng: () => number = Math.random
): EquipoGenerado[] {
  if (estudiantes.length === 0) return [];
  const tamano = Math.max(2, Math.min(8, Math.trunc(tamanoObjetivo)));
  if (estudiantes.length <= tamano) {
    return [{ numero: 1, integrantes: mezclarConRng(estudiantes, rng) }];
  }

  const mezclados = mezclarConRng(estudiantes, rng);
  // Math.floor evita dejar a 1 solo estudiante aislado (ej. 5 alumnos en parejas -> 3 y 2)
  const cantidadEquipos = Math.max(1, Math.floor(mezclados.length / tamano));
  const grupos: EstudianteRuleta[][] = Array.from({ length: cantidadEquipos }, () => []);

  mezclados.forEach((est, idx) => {
    grupos[idx % cantidadEquipos].push(est);
  });

  return grupos.map((integrantes, idx) => ({
    numero: idx + 1,
    integrantes,
  }));
}

export function formatearEquiposParaCopiar(equipos: readonly EquipoGenerado[]): string {
  return equipos
    .map(
      (eq) =>
        `Equipo ${eq.numero}: ${eq.integrantes
          .map((e) => (e.grado ? `${e.nombre} (${e.grado})` : e.nombre))
          .join(", ")}`
    )
    .join("\n");
}
