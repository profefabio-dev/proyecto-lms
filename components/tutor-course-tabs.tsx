"use client";

import { useState, type ReactNode } from "react";
import { GraduationCap, Layers, Megaphone, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type PestanaCursoTutor = "temario" | "estudiantes" | "comunicacion" | "ajustes";

/**
 * US67 (26/12/2026) — navegación por pestañas del Taller del Tutor.
 *
 * Reemplaza el scroll vertical único de 6 secciones apiladas en
 * `/tutor/cursos/[courseId]` por cuatro vistas limpias y enfocadas:
 *   1. Temario y Bloques (pantalla principal de trabajo)
 *   2. Estudiantes y Código
 *   3. Anuncios y Glosario
 *   4. Portada y Catálogo
 */
export function TutorCourseTabs({
  conteos,
  tabTemario,
  tabEstudiantes,
  tabComunicacion,
  tabAjustes,
}: {
  conteos: {
    bloques: number;
    materiales: number;
    estudiantes: number;
    comunicacion: number;
  };
  tabTemario: ReactNode;
  tabEstudiantes: ReactNode;
  tabComunicacion: ReactNode;
  tabAjustes: ReactNode;
}) {
  const [activa, setActiva] = useState<PestanaCursoTutor>("temario");

  const pestanas: {
    id: PestanaCursoTutor;
    etiqueta: string;
    detalle?: string;
    Icon: typeof Layers;
  }[] = [
    {
      id: "temario",
      etiqueta: "Temario y Bloques",
      detalle: `${conteos.materiales}`,
      Icon: Layers,
    },
    {
      id: "estudiantes",
      etiqueta: "Estudiantes y Código",
      detalle: `${conteos.estudiantes}`,
      Icon: GraduationCap,
    },
    {
      id: "comunicacion",
      etiqueta: "Anuncios y Glosario",
      detalle: conteos.comunicacion > 0 ? `${conteos.comunicacion}` : undefined,
      Icon: Megaphone,
    },
    {
      id: "ajustes",
      etiqueta: "Portada y Catálogo",
      Icon: Settings2,
    },
  ];

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Secciones de gestión del curso"
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/80 bg-card p-2"
      >
        {pestanas.map(({ id, etiqueta, detalle, Icon }) => {
          const seleccionada = activa === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={seleccionada}
              onClick={() => setActiva(id)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold transition-colors",
                seleccionada
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span>{etiqueta}</span>
              {detalle !== undefined && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums",
                    seleccionada
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {detalle}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" hidden={activa !== "temario"}>
        {activa === "temario" && tabTemario}
      </div>

      <div role="tabpanel" hidden={activa !== "estudiantes"}>
        {activa === "estudiantes" && tabEstudiantes}
      </div>

      <div role="tabpanel" hidden={activa !== "comunicacion"}>
        {activa === "comunicacion" && tabComunicacion}
      </div>

      <div role="tabpanel" hidden={activa !== "ajustes"}>
        {activa === "ajustes" && tabAjustes}
      </div>
    </div>
  );
}
