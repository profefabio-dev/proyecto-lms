"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { debeMostrarProgresoNavegacion } from "@/lib/navegacion-progreso";

/**
 * Barra superior discreta de navegación (2 px, estilo YouTube / GitHub).
 *
 * Reemplaza las pantallas intermedias `loading.tsx` que ocultaban la vista
 * actual al cambiar rápido entre secciones:
 *   - Mantiene visible la pantalla actual hasta que la nueva está lista.
 *   - Espera 180 ms antes de aparecer, así que las navegaciones rápidas no
 *     generan ningún destello visual.
 *   - Opera directamente sobre un `ref` (sin `setState` dentro de `useEffect`,
 *     Regla 2 de AGENTS.md) y respeta `prefers-reduced-motion`.
 */
export function NavigationProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const claveRuta = `${pathname}?${searchParams.toString()}`;

  const barraRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const limpiarTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  // Al cambiar de ruta, completar suavemente si la barra alcanzó a mostrarse.
  useEffect(() => {
    limpiarTimers();
    const el = barraRef.current;
    if (!el) return;

    if (visibleRef.current) {
      visibleRef.current = false;
      el.style.transform = "scaleX(1)";
      const ocultar = window.setTimeout(() => {
        el.style.opacity = "0";
        const reiniciar = window.setTimeout(() => {
          if (!visibleRef.current) {
            el.style.transform = "scaleX(0)";
          }
        }, 200);
        timersRef.current.push(reiniciar);
      }, 120);
      timersRef.current.push(ocultar);
    } else {
      el.style.opacity = "0";
      el.style.transform = "scaleX(0)";
    }

    return limpiarTimers;
  }, [claveRuta]);

  // Escuchar clics en enlaces internos sin interferir con el flujo de Next.js.
  useEffect(() => {
    const manejarClic = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const objetivo = event.target;
      if (!(objetivo instanceof Element)) return;
      const enlace = objetivo.closest("a[href]");
      if (!(enlace instanceof HTMLAnchorElement)) return;

      const activar = debeMostrarProgresoNavegacion({
        href: enlace.getAttribute("href"),
        target: enlace.getAttribute("target"),
        tieneDownload: enlace.hasAttribute("download"),
        urlActual: window.location.href,
      });

      if (!activar) return;

      limpiarTimers();
      const el = barraRef.current;
      if (!el) return;

      // Retraso de 180 ms: navegaciones instantáneas no parpadean nunca.
      const tMostrar = window.setTimeout(() => {
        visibleRef.current = true;
        el.style.opacity = "1";
        el.style.transform = "scaleX(0.32)";
      }, 180);

      const tAvance1 = window.setTimeout(() => {
        if (visibleRef.current) el.style.transform = "scaleX(0.64)";
      }, 550);

      const tAvance2 = window.setTimeout(() => {
        if (visibleRef.current) el.style.transform = "scaleX(0.84)";
      }, 1400);

      // Resguardo de seguridad por si el servidor devuelve descarga o cancela.
      const tResguardo = window.setTimeout(() => {
        visibleRef.current = false;
        el.style.opacity = "0";
        el.style.transform = "scaleX(0)";
      }, 10000);

      timersRef.current.push(tMostrar, tAvance1, tAvance2, tResguardo);
    };

    document.addEventListener("click", manejarClic);
    return () => {
      document.removeEventListener("click", manejarClic);
      limpiarTimers();
    };
  }, []);

  return (
    <div
      ref={barraRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-primary opacity-0 transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
