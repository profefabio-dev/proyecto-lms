/**
 * US79 (Fase A1, 26/12/2026) — Distribución de desempeño Decreto 1290 (Colombia)
 * y radar de alertas tempranas en el panel de Seguimiento del Tutor.
 *
 * Franjas estándar del Decreto 1290 (escala 1.0–5.0 equivalente a 0–100 %):
 * - Superior: >= 92 % (4.6 – 5.0)
 * - Alto:     80 – 91 % (4.0 – 4.5)
 * - Básico:   60 – 79 % (3.0 – 3.9)
 * - Bajo:     < 60 % (1.0 – 2.9)
 */

export type NivelDesempeno1290 = "superior" | "alto" | "basico" | "bajo" | "sin_nota";

export type FilaParaAnaliticaSeguimiento = {
  vistas: number;
  promedio: number | null;
  sinEntregar: number;
  entregadas: number;
  calificadas: number;
};

export type AnaliticaSeguimiento = {
  totalEstudiantes: number;
  distribucion: {
    superior: number;
    alto: number;
    basico: number;
    bajo: number;
    sinNota: number;
  };
  alertas: {
    sinAvance: number;
    enRiesgo: number;
    conRezagoEntregas: number;
    pendientesPorCalificar: number;
  };
};

export function nivelDesempeno1290(promedio: number | null): NivelDesempeno1290 {
  if (promedio === null) return "sin_nota";
  if (promedio >= 92) return "superior";
  if (promedio >= 80) return "alto";
  if (promedio >= 60) return "basico";
  return "bajo";
}

export function calcularAnaliticaSeguimiento(
  filas: readonly FilaParaAnaliticaSeguimiento[],
  totalContenidos: number
): AnaliticaSeguimiento {
  const distribucion = {
    superior: 0,
    alto: 0,
    basico: 0,
    bajo: 0,
    sinNota: 0,
  };

  let sinAvance = 0;
  let enRiesgo = 0;
  let conRezagoEntregas = 0;
  let pendientesPorCalificar = 0;

  for (const fila of filas) {
    const nivel = nivelDesempeno1290(fila.promedio);
    if (nivel === "superior") distribucion.superior += 1;
    else if (nivel === "alto") distribucion.alto += 1;
    else if (nivel === "basico") distribucion.basico += 1;
    else if (nivel === "bajo") {
      distribucion.bajo += 1;
      enRiesgo += 1;
    } else {
      distribucion.sinNota += 1;
    }

    if (totalContenidos > 0 && fila.vistas === 0) {
      sinAvance += 1;
    }
    if (fila.sinEntregar >= 2) {
      conRezagoEntregas += 1;
    }
    if (fila.entregadas > fila.calificadas) {
      pendientesPorCalificar += fila.entregadas - fila.calificadas;
    }
  }

  return {
    totalEstudiantes: filas.length,
    distribucion,
    alertas: {
      sinAvance,
      enRiesgo,
      conRezagoEntregas,
      pendientesPorCalificar,
    },
  };
}
