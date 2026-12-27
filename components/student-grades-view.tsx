"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, BookOpen, ClipboardList, ListChecks, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/empty-state";
import { notaSobreCinco } from "@/lib/grades";
import { cn } from "@/lib/utils";

export type CalificacionEstudianteItem = {
  id: string;
  clase: "ACTIVIDAD" | "QUIZ";
  titulo: string;
  detalle: string;
  porcentaje: number;
  retroalimentacion: string | null;
};

export type CursoConNotasItem = {
  courseId: string;
  titulo: string;
  calificaciones: CalificacionEstudianteItem[];
  promedio: number | null;
};

type FiltroNotas = "todas" | "ACTIVIDAD" | "QUIZ" | "por_mejorar";

/**
 * US77 — Vista interactiva e imprimible de «Mis Notas» del Estudiante.
 *
 * Permite filtrar por curso y por tipo (*Todas · Tareas · Evaluaciones · Por
 * mejorar < 60%*) e imprimir o guardar un boletín limpio en PDF (`window.print()`)
 * con la escala colombiana 1.0–5.0 y los comentarios del docente.
 */
export function StudentGradesView({
  nombreEstudiante,
  cursos,
  promedioGeneral,
  totalCalificaciones,
}: {
  nombreEstudiante: string;
  cursos: CursoConNotasItem[];
  promedioGeneral: number | null;
  totalCalificaciones: number;
}) {
  const [filtro, setFiltro] = useState<FiltroNotas>("todas");
  const [cursoIdFiltro, setCursoIdFiltro] = useState<string>("todos");

  if (cursos.length === 0) {
    return (
      <EmptyState
        icon={Award}
        message="Todavía no tienes calificaciones. Entrega una actividad o responde una evaluación y aparecerán acá."
      />
    );
  }

  const cursosFiltrados = cursos
    .filter((curso) => cursoIdFiltro === "todos" || curso.courseId === cursoIdFiltro)
    .map((curso) => {
      const calificaciones = curso.calificaciones.filter((c) => {
        if (filtro === "ACTIVIDAD") return c.clase === "ACTIVIDAD";
        if (filtro === "QUIZ") return c.clase === "QUIZ";
        if (filtro === "por_mejorar") return c.porcentaje < 60;
        return true;
      });
      return { ...curso, calificaciones };
    })
    .filter((curso) => curso.calificaciones.length > 0);

  const totalPorMejorar = cursos.reduce(
    (acc, c) => acc + c.calificaciones.filter((n) => n.porcentaje < 60).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Encabezado exclusivo para impresión / boletín PDF */}
      <div className="hidden border-b border-neutral-300 pb-4 print:block">
        <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
          Boletín de calificaciones · Plataforma Educativa
        </p>
        <h2 className="text-xl font-extrabold text-black">{nombreEstudiante}</h2>
        {promedioGeneral !== null && (
          <p className="text-sm text-neutral-700">
            Promedio general: <strong>{notaSobreCinco(promedioGeneral)} / 5.0</strong> (
            {promedioGeneral}%) sobre {totalCalificaciones}{" "}
            {totalCalificaciones === 1 ? "calificación" : "calificaciones"}.
          </p>
        )}
      </div>

      {/* Tarjeta resumen de promedio general */}
      {promedioGeneral !== null && (
        <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-border border-t-4 border-t-primary bg-card p-6 print:hidden">
          <div
            className="flex size-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-primary-foreground"
            aria-hidden="true"
          >
            <span className="font-heading text-2xl font-extrabold leading-none">
              {notaSobreCinco(promedioGeneral)}
            </span>
            <span className="text-[10px] font-bold uppercase opacity-90">de 5.0</span>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <p className="font-heading text-lg font-bold text-foreground">
              Promedio general: {promedioGeneral}%
            </p>
            <Progress
              value={promedioGeneral}
              variant={promedioGeneral >= 60 ? "success" : "warning"}
              size="lg"
              aria-label="Promedio general"
            />
            <p className="text-xs text-muted-foreground">
              Sobre {totalCalificaciones}{" "}
              {totalCalificaciones === 1 ? "calificación" : "calificaciones"} en {cursos.length}{" "}
              {cursos.length === 1 ? "curso" : "cursos"}.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="min-h-10 shrink-0 gap-2 font-semibold"
          >
            <Printer className="size-4" aria-hidden="true" />
            Imprimir / PDF
          </Button>
        </div>
      )}

      {/* Barra de filtros (oculta al imprimir) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 print:hidden">
        <div
          role="group"
          aria-label="Filtrar calificaciones"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            [
              { id: "todas", etiqueta: `Todas (${totalCalificaciones})` },
              { id: "ACTIVIDAD", etiqueta: "Tareas" },
              { id: "QUIZ", etiqueta: "Evaluaciones" },
              ...(totalPorMejorar > 0
                ? [{ id: "por_mejorar" as const, etiqueta: `Por mejorar (${totalPorMejorar})` }]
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

        {cursos.length >= 2 && (
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold">Curso:</span>
            <select
              value={cursoIdFiltro}
              onChange={(e) => setCursoIdFiltro(e.target.value)}
              aria-label="Filtrar calificaciones por curso"
              className="h-9 rounded-xl border border-input bg-background px-3 text-xs font-semibold text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <option value="todos">Todos los cursos</option>
              {cursos.map((c) => (
                <option key={c.courseId} value={c.courseId}>
                  {c.titulo}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Listado de calificaciones por curso */}
      {cursosFiltrados.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-8 text-center print:hidden">
          <p className="text-sm font-semibold text-foreground">
            No hay calificaciones que coincidan con este filtro.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setFiltro("todas");
              setCursoIdFiltro("todos");
            }}
          >
            Mostrar todas mis notas
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {cursosFiltrados.map((curso) => (
            <section
              key={curso.courseId}
              className="space-y-4 rounded-2xl border border-border/80 bg-card p-6 print:break-inside-avoid print:border-neutral-300 print:bg-white print:text-black"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary print:hidden">
                    <BookOpen className="size-4" aria-hidden="true" />
                  </span>
                  <Link
                    href={`/estudiante/cursos/${curso.courseId}`}
                    className="font-heading text-lg font-bold text-foreground transition-colors hover:text-primary print:text-black"
                  >
                    {curso.titulo}
                  </Link>
                </div>

                {curso.promedio !== null && (
                  <Badge
                    variant={curso.promedio >= 60 ? "success" : "warning"}
                    className="font-semibold"
                  >
                    {notaSobreCinco(curso.promedio)} / 5.0 · {curso.promedio}%
                  </Badge>
                )}
              </div>

              <ul className="space-y-2.5">
                {curso.calificaciones.map((calificacion) => (
                  <li
                    key={calificacion.id}
                    className="space-y-2 rounded-2xl border border-border/70 bg-background p-5 print:border-neutral-300 print:bg-white"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                          {calificacion.clase === "ACTIVIDAD" ? (
                            <ClipboardList
                              className="size-3.5 text-muted-foreground"
                              aria-hidden="true"
                            />
                          ) : (
                            <ListChecks
                              className="size-3.5 text-muted-foreground"
                              aria-hidden="true"
                            />
                          )}
                          {calificacion.clase === "ACTIVIDAD" ? "Tarea" : "Evaluación"}
                        </p>
                        <p className="font-heading text-base font-bold text-foreground print:text-black">
                          {calificacion.titulo}
                        </p>
                        <p className="text-xs text-muted-foreground print:text-neutral-700">
                          {calificacion.detalle}
                        </p>
                      </div>

                      <Badge
                        variant={calificacion.porcentaje >= 60 ? "success" : "warning"}
                        className="font-semibold tabular-nums"
                      >
                        {notaSobreCinco(calificacion.porcentaje)}
                      </Badge>
                    </div>

                    {calificacion.retroalimentacion && (
                      <div className="rounded-2xl border border-success-border bg-success-soft px-3 py-2 text-sm print:border-neutral-300 print:bg-neutral-50">
                        <p className="font-semibold text-success print:text-black">
                          Comentario de tu profesor
                        </p>
                        <p className="whitespace-pre-wrap text-foreground print:text-neutral-800">
                          {calificacion.retroalimentacion}
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
