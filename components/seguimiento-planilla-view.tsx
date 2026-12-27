"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, BarChart3, Download, Search, Users, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { DataTable, Td, Th } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import type { CeldaPlanilla, ColumnaPlanilla } from "@/lib/gradebook";
import { notaSobreCinco } from "@/lib/grades";
import { terminoParaComparar } from "@/lib/glosario";
import {
  construirCsvPlanilla,
  nombreArchivoPlanilla,
  type FilaExportablePlanilla,
} from "@/lib/exportar-planilla";
import { calcularAnaliticaSeguimiento } from "@/lib/analitica-seguimiento";
import { cn } from "@/lib/utils";

export type FilaSeguimientoCombinada = {
  id: string;
  userId: string;
  nombre: string;
  grado: string | null;
  vistas: number;
  avance: number;
  entregadas: number;
  calificadas: number;
  promedio: number | null;
  celdas: CeldaPlanilla[];
  sinEntregar: number;
};

type FiltroSeguimiento = "todos" | "por_calificar" | "en_riesgo" | "con_pendientes" | "sin_avance";

/**
 * US76 — Vista interactiva de Seguimiento y Planilla de notas del curso.
 *
 * Permite filtrar en vivo por estudiante, por grado/salón y por estado
 * (*Por calificar · En riesgo < 60% · Con entregas pendientes*) y exportar la
 * planilla (completa o del grupo filtrado) a **CSV compatible con Excel**
 * incluyendo porcentajes y escala colombiana 1.0–5.0.
 */
export function SeguimientoPlanillaView({
  courseId,
  tituloCurso,
  totalContenidos,
  totalActividades,
  columnas,
  filas,
}: {
  courseId: string;
  tituloCurso: string;
  totalContenidos: number;
  totalActividades: number;
  columnas: ColumnaPlanilla[];
  filas: FilaSeguimientoCombinada[];
}) {
  const [filtro, setFiltro] = useState<FiltroSeguimiento>("todos");
  const [gradoSeleccionado, setGradoSeleccionado] = useState<string>("todos");
  const [busqueda, setBusqueda] = useState("");

  if (filas.length === 0) {
    return <EmptyState icon={Users} message="Este curso todavía no tiene estudiantes inscritos." />;
  }

  const gradosDisponibles = Array.from(
    new Set(filas.map((f) => f.grado).filter((g): g is string => Boolean(g && g.trim().length > 0)))
  ).sort((a, b) => a.localeCompare(b, "es"));

  const porCalificarCount = filas.filter((f) => f.entregadas > f.calificadas).length;
  const enRiesgoCount = filas.filter((f) => f.promedio !== null && f.promedio < 60).length;
  const conPendientesCount = filas.filter((f) => f.sinEntregar > 0).length;
  const analitica = calcularAnaliticaSeguimiento(filas, totalContenidos);

  const aguja = terminoParaComparar(busqueda);
  const filasVisibles = filas.filter((fila) => {
    if (gradoSeleccionado !== "todos" && fila.grado !== gradoSeleccionado) return false;
    if (filtro === "por_calificar" && fila.entregadas <= fila.calificadas) return false;
    if (filtro === "en_riesgo" && (fila.promedio === null || fila.promedio >= 60)) return false;
    if (filtro === "con_pendientes" && fila.sinEntregar === 0) return false;
    if (filtro === "sin_avance" && fila.vistas > 0) return false;

    if (aguja.length > 0) {
      const bolsa = terminoParaComparar(`${fila.nombre} ${fila.grado ?? ""}`);
      if (!bolsa.includes(aguja)) return false;
    }

    return true;
  });

  const exportarCsv = () => {
    const datosExportables: FilaExportablePlanilla[] = filasVisibles.map((f) => ({
      nombre: f.nombre,
      grado: f.grado,
      avanceTexto: `${f.vistas}/${totalContenidos} (${f.avance}%)`,
      celdas: f.celdas,
      promedio: f.promedio,
      sinEntregar: f.sinEntregar,
    }));

    const csv = construirCsvPlanilla({
      columnas,
      filas: datosExportables,
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivoPlanilla(
      tituloCurso,
      gradoSeleccionado !== "todos" ? gradoSeleccionado : undefined
    );
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* US79: Distribución Decreto 1290 + Alertas tempranas de rezago */}
      <section
        aria-label="Desempeño del grupo y alertas tempranas"
        className="grid gap-4 lg:grid-cols-12"
      >
        <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground">
              <BarChart3 className="size-4 text-primary" aria-hidden="true" />
              Desempeño del grupo (Decreto 1290)
            </h3>
            <span className="text-xs text-muted-foreground tabular-nums">
              {analitica.totalEstudiantes}{" "}
              {analitica.totalEstudiantes === 1 ? "estudiante" : "estudiantes"}
            </span>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
            {analitica.distribucion.superior > 0 && (
              <div
                className="bg-emerald-500"
                style={{
                  width: `${(analitica.distribucion.superior / analitica.totalEstudiantes) * 100}%`,
                }}
                title={`Superior: ${analitica.distribucion.superior}`}
              />
            )}
            {analitica.distribucion.alto > 0 && (
              <div
                className="bg-sky-500"
                style={{
                  width: `${(analitica.distribucion.alto / analitica.totalEstudiantes) * 100}%`,
                }}
                title={`Alto: ${analitica.distribucion.alto}`}
              />
            )}
            {analitica.distribucion.basico > 0 && (
              <div
                className="bg-amber-500"
                style={{
                  width: `${(analitica.distribucion.basico / analitica.totalEstudiantes) * 100}%`,
                }}
                title={`Básico: ${analitica.distribucion.basico}`}
              />
            )}
            {analitica.distribucion.bajo > 0 && (
              <div
                className="bg-destructive"
                style={{
                  width: `${(analitica.distribucion.bajo / analitica.totalEstudiantes) * 100}%`,
                }}
                title={`Bajo: ${analitica.distribucion.bajo}`}
              />
            )}
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Superior (4.6–5.0):{" "}
              <strong className="text-foreground">{analitica.distribucion.superior}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-sky-500" aria-hidden="true" />
              Alto (4.0–4.5):{" "}
              <strong className="text-foreground">{analitica.distribucion.alto}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-amber-500" aria-hidden="true" />
              Básico (3.0–3.9):{" "}
              <strong className="text-foreground">{analitica.distribucion.basico}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive" aria-hidden="true" />
              Bajo (&lt; 3.0):{" "}
              <strong className="text-foreground">{analitica.distribucion.bajo}</strong>
            </span>
            {analitica.distribucion.sinNota > 0 && (
              <span>Sin nota: {analitica.distribucion.sinNota}</span>
            )}
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-5 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground">
            <AlertTriangle className="size-4 text-warning" aria-hidden="true" />
            Alertas tempranas
          </h3>
          <div className="flex flex-wrap gap-2">
            {analitica.alertas.enRiesgo > 0 && (
              <button
                type="button"
                onClick={() => setFiltro("en_riesgo")}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-destructive/30 bg-destructive/10 px-3 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/15"
              >
                {analitica.alertas.enRiesgo} en desempeño Bajo
              </button>
            )}
            {analitica.alertas.sinAvance > 0 && (
              <button
                type="button"
                onClick={() => setFiltro("sin_avance")}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-warning/40 bg-warning/10 px-3 text-xs font-semibold text-foreground transition-colors hover:bg-warning/20"
              >
                {analitica.alertas.sinAvance} sin iniciar lecciones
              </button>
            )}
            {analitica.alertas.conRezagoEntregas > 0 && (
              <button
                type="button"
                onClick={() => setFiltro("con_pendientes")}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border/80 bg-muted/40 px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/40"
              >
                {analitica.alertas.conRezagoEntregas} con 2+ entregas faltantes
              </button>
            )}
            {analitica.alertas.enRiesgo === 0 &&
              analitica.alertas.sinAvance === 0 &&
              analitica.alertas.conRezagoEntregas === 0 && (
                <p className="text-xs text-muted-foreground">
                  Sin alertas de rezago: el grupo avanza al día.
                </p>
              )}
          </div>
        </div>
      </section>

      {/* Barra de filtros + botón de exportación a Excel/CSV */}
      <div className="space-y-3 rounded-2xl border border-border/80 bg-card/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filtrar estudiantes del seguimiento"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { id: "todos", etiqueta: `Todos (${filas.length})` },
                ...(porCalificarCount > 0
                  ? [
                      {
                        id: "por_calificar" as const,
                        etiqueta: `Por calificar (${porCalificarCount})`,
                      },
                    ]
                  : []),
                ...(enRiesgoCount > 0
                  ? [{ id: "en_riesgo" as const, etiqueta: `En riesgo < 60% (${enRiesgoCount})` }]
                  : []),
                ...(conPendientesCount > 0
                  ? [
                      {
                        id: "con_pendientes" as const,
                        etiqueta: `Sin entregar (${conPendientesCount})`,
                      },
                    ]
                  : []),
              ] as const
            ).map((opcion) => {
              const activo = filtro === opcion.id;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  onClick={() => setFiltro(opcion.id)}
                  aria-pressed={activo}
                  className={cn(
                    "min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors",
                    activo
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/80 bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  {opcion.etiqueta}
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            size="sm"
            onClick={exportarCsv}
            disabled={filasVisibles.length === 0}
            className="min-h-10 gap-2 font-semibold"
          >
            <Download className="size-4" aria-hidden="true" />
            Exportar planilla (Excel / CSV)
          </Button>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar estudiante por nombre, apellido o grado…"
              aria-label="Buscar estudiante en el seguimiento"
              className="h-10 rounded-xl bg-background pr-9 pl-9 text-sm"
            />
            {busqueda.length > 0 && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Limpiar búsqueda de seguimiento"
                className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {gradosDisponibles.length >= 2 && (
            <label className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">Grado:</span>
              <select
                value={gradoSeleccionado}
                onChange={(e) => setGradoSeleccionado(e.target.value)}
                aria-label="Filtrar por grado"
                className="h-10 rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <option value="todos">Todos los grados</option>
                {gradosDisponibles.map((grado) => (
                  <option key={grado} value={grado}>
                    {grado}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      {filasVisibles.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-8 text-center">
          <p className="text-sm font-semibold text-foreground">
            Ningún estudiante coincide con este filtro.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setFiltro("todos");
              setGradoSeleccionado("todos");
              setBusqueda("");
            }}
          >
            Ver todos los estudiantes
          </Button>
        </div>
      ) : (
        <>
          {/* Tabla resumen por estudiante */}
          <DataTable anchoMinimo="44rem">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40">
                <Th primera>Estudiante</Th>
                <Th>Avance en lecciones</Th>
                <Th>Actividades</Th>
                <Th ultima>Promedio</Th>
              </tr>
            </thead>
            <tbody>
              {filasVisibles.map((fila) => (
                <tr key={fila.id} className="border-b border-border/40 last:border-0">
                  <Td primera>
                    <span className="font-medium text-foreground">{fila.nombre}</span>
                    {fila.grado && (
                      <span className="ml-2 text-xs text-muted-foreground">{fila.grado}</span>
                    )}
                  </Td>

                  <Td>
                    <div className="flex items-center gap-3">
                      <Progress value={fila.avance} className="w-28" />
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {fila.vistas}/{totalContenidos}
                      </span>
                    </div>
                  </Td>

                  <Td>
                    <span className="tabular-nums text-foreground">
                      {fila.entregadas}/{totalActividades}
                    </span>
                    {fila.entregadas > fila.calificadas && (
                      <Badge variant="warning" className="ml-2 font-semibold">
                        {fila.entregadas - fila.calificadas} por calificar
                      </Badge>
                    )}
                  </Td>

                  <Td ultima>
                    {fila.promedio === null ? (
                      <span className="text-muted-foreground">—</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={fila.promedio >= 60 ? "success" : "destructive"}
                          className="font-semibold tabular-nums"
                        >
                          {fila.promedio.toFixed(0)}%
                        </Badge>
                        <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                          ({notaSobreCinco(fila.promedio)})
                        </span>
                      </div>
                    )}
                  </Td>
                </tr>
              ))}
            </tbody>
          </DataTable>

          {/* PLANILLA DE NOTAS (22/11/2026) */}
          {columnas.length > 0 && (
            <section className="space-y-3">
              <div className="space-y-1">
                <h2 className="font-heading text-xl font-bold text-foreground">Planilla de notas</h2>
                <p className="text-sm text-muted-foreground">
                  Una columna por actividad y evaluación. Toca el título de una columna para
                  calificarla.
                </p>
              </div>

              <DataTable anchoMinimo={`${16 + columnas.length * 12}rem`}>
                <thead>
                  <tr className="border-b border-border/60 bg-muted/40">
                    <Th primera>Estudiante</Th>
                    {columnas.map((columna) => (
                      <Th key={columna.id}>
                        <Link
                          href={
                            columna.tipo === "ACTIVIDAD"
                              ? `/tutor/cursos/${courseId}/actividades/${columna.id}`
                              : `/tutor/cursos/${courseId}/quizzes/${columna.id}`
                          }
                          className="block max-w-44 normal-case underline-offset-4 hover:text-foreground hover:underline"
                        >
                          <span className="block text-xs font-semibold text-muted-foreground">
                            {columna.tipo === "ACTIVIDAD" ? "Actividad" : "Evaluación"}
                          </span>
                          <span className="block whitespace-normal text-sm leading-snug text-foreground">
                            {columna.titulo}
                          </span>
                        </Link>
                      </Th>
                    ))}
                    <Th ultima>Promedio</Th>
                  </tr>
                </thead>
                <tbody>
                  {filasVisibles.map((fila) => (
                    <tr
                      key={fila.userId}
                      className="border-b border-border/40 last:border-0"
                    >
                      <Td primera>
                        <span className="font-medium text-foreground">{fila.nombre}</span>
                      </Td>

                      {fila.celdas.map((celda, indice) => (
                        <Td key={columnas[indice].id}>
                          {celda.estado === "sin_entregar" && (
                            <span
                              className="text-muted-foreground"
                              title="Todavía no ha entregado"
                            >
                              —
                            </span>
                          )}
                          {celda.estado === "sin_calificar" && (
                            <Badge variant="warning" className="font-semibold">
                              Por calificar
                            </Badge>
                          )}
                          {celda.estado === "calificada" && (
                            <span className="font-semibold tabular-nums text-foreground">
                              {celda.porcentaje}%
                            </span>
                          )}
                        </Td>
                      ))}

                      <Td ultima>
                        {fila.promedio === null ? (
                          <span className="text-muted-foreground">—</span>
                        ) : (
                          <Badge
                            variant={fila.promedio >= 60 ? "success" : "destructive"}
                            className="font-semibold tabular-nums"
                          >
                            {fila.promedio}% · {notaSobreCinco(fila.promedio)}
                          </Badge>
                        )}
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>

              <p className="text-xs text-muted-foreground">
                — sin entregar · <span className="font-semibold">Por calificar</span> espera tu
                revisión · el porcentaje es la nota sobre el puntaje máximo (y entre paréntesis la
                escala 1.0–5.0).
              </p>
            </section>
          )}
        </>
      )}
    </div>
  );
}
