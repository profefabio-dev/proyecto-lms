"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import {
  CLAVE_TEMAS_CURSOS_UI,
  EVENTO_CAMBIO_TEMA_UI,
  parsearTemasCursos,
  type MapaTemasCursos,
} from "@/lib/tema-ui";
import { cn } from "@/lib/utils";

const MAPA_VACIO_JSON = "{}";

function suscribirTemasCursos(callback: () => void) {
  window.addEventListener(EVENTO_CAMBIO_TEMA_UI, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENTO_CAMBIO_TEMA_UI, callback);
    window.removeEventListener("storage", callback);
  };
}

function leerTemasCursosRawCliente(): string {
  if (typeof window === "undefined") return MAPA_VACIO_JSON;
  try {
    return window.localStorage.getItem(CLAVE_TEMAS_CURSOS_UI) ?? MAPA_VACIO_JSON;
  } catch {
    return MAPA_VACIO_JSON;
  }
}

function leerTemasCursosRawServidor(): string {
  return MAPA_VACIO_JSON;
}

export function useMapaTemasCursos(): MapaTemasCursos {
  const raw = useSyncExternalStore(
    suscribirTemasCursos,
    leerTemasCursosRawCliente,
    leerTemasCursosRawServidor
  );
  return parsearTemasCursos(raw);
}

/**
 * US75 (Fase 1 ampliada) — Aplica el ambiente y color predominante propios de
 * un curso cuando el docente lo personalizó (y hereda el tema del espacio en
 * caso contrario). Envuelve vistas de Tutor, Estudio y Estudiante para que cada
 * curso pueda lucir una identidad cromática propia sin afectar otros cursos.
 */
export function CourseThemeScope({
  courseId,
  className,
  children,
}: {
  courseId: string;
  className?: string;
  children: ReactNode;
}) {
  const mapa = useMapaTemasCursos();
  const temaCurso = mapa[courseId];

  const tienePersonalizacion = Boolean(temaCurso?.ambiente || temaCurso?.acento);

  return (
    <div
      data-superficie={temaCurso?.ambiente}
      data-acento={temaCurso?.acento}
      className={cn(
        tienePersonalizacion
          ? "min-h-full bg-background text-foreground border-t-2 border-t-primary/80 transition-colors"
          : "",
        className
      )}
    >
      {children}
    </div>
  );
}
