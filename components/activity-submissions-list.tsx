"use client";

import { useState } from "react";
import { Download, Inbox, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/empty-state";
import { GradeSubmissionForm } from "@/components/grade-submission-form";
import {
  contarEntregasPorEstado,
  filtrarYOrdenarEntregas,
  type FiltroEntregas,
  type OrdenEntregas,
} from "@/lib/filtrar-entregas";
import { cn } from "@/lib/utils";

export type EntregaRevisionItem = {
  id: string;
  nombreEstudiante: string;
  entregadaEnMs: number;
  fechaEntregaTexto: string;
  fueraDePlazo: boolean;
  texto: string | null;
  archivo: string | null;
  nombreArchivo: string | null;
  urlArchivo: string | null;
  nota: number | null;
  retroalimentacion: string | null;
};

/**
 * US74 — Bandeja interactiva de entregas de una tarea para el Tutor.
 *
 * Las fechas ya llegan formateadas desde el servidor en hora de Colombia
 * (`ZONA_DEL_COLEGIO`, Regla 19). Cuando hay 2 o más entregas, habilita
 * píldoras de filtro (*Todas · Sin calificar · Calificadas · Fuera de plazo*),
 * búsqueda por nombre del estudiante y orden rápido para agilizar jornadas de
 * calificación con grupos grandes.
 */
export function ActivitySubmissionsList({
  entregas,
  puntajeMaximo,
}: {
  entregas: EntregaRevisionItem[];
  puntajeMaximo: number;
}) {
  const [filtro, setFiltro] = useState<FiltroEntregas>("todas");
  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState<OrdenEntregas>("sin_calificar_primero");

  if (entregas.length === 0) {
    return <EmptyState icon={Inbox} message="Todavía nadie ha entregado esta actividad." />;
  }

  const conteos = contarEntregasPorEstado(entregas);
  const visibles = filtrarYOrdenarEntregas(entregas, { filtro, busqueda, orden });
  const hayFiltroActivo = filtro !== "todas" || busqueda.trim().length > 0;

  return (
    <div className="space-y-4">
      {entregas.length >= 2 && (
        <div className="space-y-3 rounded-2xl border border-border/70 bg-card/70 p-4">
          <div
            role="group"
            aria-label="Filtrar entregas por estado"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: "todas", etiqueta: `Todas (${conteos.total})` },
                { id: "sin_calificar", etiqueta: `Sin calificar (${conteos.sinCalificar})` },
                { id: "calificadas", etiqueta: `Calificadas (${conteos.calificadas})` },
                ...(conteos.fueraDePlazo > 0
                  ? [
                      {
                        id: "fuera_de_plazo" as const,
                        etiqueta: `Fuera de plazo (${conteos.fueraDePlazo})`,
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
                    "min-h-9 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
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
                placeholder="Buscar estudiante por nombre o apellido…"
                aria-label="Buscar entrega por nombre del estudiante"
                className="h-10 rounded-xl bg-background pr-9 pl-9 text-sm"
              />
              {busqueda.length > 0 && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  aria-label="Limpiar búsqueda de estudiante"
                  className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">Ordenar:</span>
              <select
                value={orden}
                onChange={(e) => setOrden(e.target.value as OrdenEntregas)}
                aria-label="Ordenar entregas"
                className="h-10 rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <option value="sin_calificar_primero">Sin calificar primero</option>
                <option value="recientes">Más recientes</option>
                <option value="nombre_az">Estudiante (A–Z)</option>
              </select>
            </label>
          </div>
        </div>
      )}

      {visibles.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-8 text-center">
          <p className="text-sm font-semibold text-foreground">
            No hay entregas que coincidan con este filtro.
          </p>
          {hayFiltroActivo && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setFiltro("todas");
                setBusqueda("");
              }}
            >
              Ver todas las entregas
            </Button>
          )}
        </div>
      ) : (
        <ul className="space-y-4">
          {visibles.map((entrega) => (
            <li
              key={entrega.id}
              className="space-y-4 rounded-2xl border border-border/80 bg-card p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-heading text-base font-bold text-foreground">
                    {entrega.nombreEstudiante}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Entregó el {entrega.fechaEntregaTexto}
                    {entrega.fueraDePlazo ? " · fuera de plazo" : ""}
                  </p>
                </div>

                <Badge
                  variant={entrega.nota === null ? "warning" : "success"}
                  className="font-semibold"
                >
                  {entrega.nota === null
                    ? "Sin calificar"
                    : `${entrega.nota} / ${puntajeMaximo}`}
                </Badge>
              </div>

              {entrega.texto && (
                <div className="rounded-2xl border border-border/60 bg-muted/30 px-3 py-2 text-sm whitespace-pre-wrap text-foreground">
                  {entrega.texto}
                </div>
              )}

              {entrega.archivo &&
                (entrega.urlArchivo ? (
                  <a
                    href={entrega.urlArchivo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary underline underline-offset-4"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    {entrega.nombreArchivo ?? "Archivo adjunto"}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {entrega.nombreArchivo ?? "Archivo adjunto"} (no se pudo generar el enlace)
                  </p>
                ))}

              <div className="border-t border-border/60 pt-4">
                <GradeSubmissionForm
                  entregaId={entrega.id}
                  puntajeMaximo={puntajeMaximo}
                  notaPrevia={entrega.nota}
                  retroalimentacionPrevia={entrega.retroalimentacion}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
