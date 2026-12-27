"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  CLAVE_TEMA_UI,
  CLAVE_TEMAS_CURSOS_UI,
  EVENTO_CAMBIO_TEMA_UI,
  calcularTokensColorLibre,
  normalizarTemaUI,
  parsearTemasCursos,
  type MapaTemasCursos,
  type TemaUI,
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

function leerTemaGlobalCliente(): TemaUI {
  if (typeof window === "undefined") return "oscuro";
  try {
    return normalizarTemaUI(window.localStorage.getItem(CLAVE_TEMA_UI));
  } catch {
    return "oscuro";
  }
}

function leerTemaGlobalServidor(): TemaUI {
  return "oscuro";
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
 * US75 + US90 — Aplica el ambiente y color predominante (tono rápido o color
 * libre `#HEX` con contraste WCAG) propios de un curso cuando el docente lo
 * personalizó, heredando el tema del espacio en caso contrario.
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
  const temaGlobal = useSyncExternalStore(
    suscribirTemasCursos,
    leerTemaGlobalCliente,
    leerTemaGlobalServidor
  );
  const temaCurso = mapa[courseId];

  const ambienteEfectivo: TemaUI = temaCurso?.ambiente ?? temaGlobal;
  const tokensLibres = temaCurso?.colorLibre
    ? calcularTokensColorLibre(temaCurso.colorLibre, ambienteEfectivo)
    : null;

  const tienePersonalizacion = Boolean(
    temaCurso?.ambiente || temaCurso?.acento || tokensLibres
  );

  const estiloLibre: CSSProperties | undefined = tokensLibres
    ? ({
        "--primary": tokensLibres.primary,
        "--primary-foreground": tokensLibres.primaryForeground,
        "--ring": tokensLibres.ring,
        "--sidebar-primary": tokensLibres.sidebarPrimary,
        "--sidebar-ring": tokensLibres.sidebarRing,
      } as CSSProperties)
    : undefined;

  return (
    <div
      data-superficie={temaCurso?.ambiente}
      data-acento={tokensLibres ? undefined : temaCurso?.acento}
      style={estiloLibre}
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
