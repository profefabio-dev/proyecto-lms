import type { CeldaPlanilla, ColumnaPlanilla } from "@/lib/gradebook";
import { notaSobreCinco } from "@/lib/grades";
import { terminoParaComparar } from "@/lib/glosario";

/**
 * US76 (26/12/2026) — Exportación de la planilla de notas a CSV compatible con
 * Microsoft Excel en español/Colombia.
 *
 * Decisiones clave:
 * - **UTF-8 BOM (`\uFEFF`)** al inicio para que Excel en Windows abra tildes y
 *   `ñ` correctamente sin caracteres rotos.
 * - **Separador `;`** (estándar de Excel en configuración regional es-CO).
 * - **Protección contra inyección de fórmulas CSV:** cualquier celda que empiece
 *   por `=`, `+`, `-` o `@` se antepone con `'` para que Excel nunca la ejecute
 *   como fórmula.
 * - Incluye tanto el **promedio porcentual** como la **escala 1.0–5.0** usada en
 *   boletines escolares colombianos (`notaSobreCinco` de `lib/grades.ts`).
 */

export type FilaExportablePlanilla = {
  nombre: string;
  grado: string | null;
  avanceTexto: string;
  celdas: CeldaPlanilla[];
  promedio: number | null;
  sinEntregar: number;
};

const PREFIJO_FORMULA = /^[=+\-@]/;

export function escaparCeldaCsv(valor: string): string {
  const seguro = PREFIJO_FORMULA.test(valor) ? `'${valor}` : valor;
  if (/[;"\r\n]/.test(seguro)) {
    return `"${seguro.replace(/"/g, '""')}"`;
  }
  return seguro;
}

export function textoCeldaPlanilla(celda: CeldaPlanilla): string {
  if (celda.estado === "sin_entregar") return "Sin entregar";
  if (celda.estado === "sin_calificar") return "Por calificar";
  return `${celda.porcentaje}%`;
}

export function construirCsvPlanilla({
  columnas,
  filas,
}: {
  columnas: readonly ColumnaPlanilla[];
  filas: readonly FilaExportablePlanilla[];
}): string {
  const encabezados = [
    "Estudiante",
    "Grado",
    "Avance lecciones",
    ...columnas.map((c) => `${c.tipo === "ACTIVIDAD" ? "Tarea" : "Evaluación"}: ${c.titulo}`),
    "Promedio (%)",
    "Nota (1.0-5.0)",
    "Sin entregar",
  ];

  const lineas: string[] = [encabezados.map(escaparCeldaCsv).join(";")];

  for (const fila of filas) {
    const valores = [
      fila.nombre,
      fila.grado ?? "",
      fila.avanceTexto,
      ...fila.celdas.map(textoCeldaPlanilla),
      fila.promedio === null ? "" : `${fila.promedio}%`,
      fila.promedio === null ? "" : notaSobreCinco(fila.promedio),
      String(fila.sinEntregar),
    ];
    lineas.push(valores.map(escaparCeldaCsv).join(";"));
  }

  return `\uFEFF${lineas.join("\r\n")}`;
}

export function nombreArchivoPlanilla(tituloCurso: string, grupo?: string): string {
  const base = terminoParaComparar(tituloCurso)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const sufijoGrupo = grupo
    ? `-${terminoParaComparar(grupo).replace(/[^a-z0-9]+/g, "-")}`
    : "";

  return `planilla-${base || "curso"}${sufijoGrupo}.csv`;
}
