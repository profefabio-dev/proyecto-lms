"use client";

import { useMemo, useState } from "react";
import { Check, ImageUp, Search, X } from "lucide-react";
import {
  AREAS_DE_PORTADA,
  PORTADAS,
  normalizarTextoPortada,
  portadaPorId,
  rutaDePortada,
} from "@/lib/portadas";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * US58 — elegir la portada del curso de la biblioteca (01/12/2026).
 * US65 — buscador en vivo y filtro por área para las 116 portadas (23/12/2026).
 *
 * **La preselección no se guarda en estado.** El padre pasa `sugerido`, que
 * sale del título que el docente va escribiendo, y aquí solo se guarda lo
 * que el docente **eligió a mano**. Mientras no toque nada, `elegida` es
 * `null` y manda la sugerencia; en cuanto elige, su decisión se queda
 * aunque siga escribiendo el título. Así no hace falta sincronizar estado
 * con props en un efecto — que además sería el error de eslint con el que
 * este proyecto ya tropezó cuatro veces.
 *
 * La galería va dentro de un `<details>` y no de un diálogo: son 116
 * portadas, y abrir una ventana encima de otra ventana (el formulario ya
 * vive en una) es más confuso que desplegar una sección.
 */
export function CoverPicker({
  sugerido,
  conEtiqueta = true,
  siempreAbierta = false,
  mostrarNotaSubida = true,
}: {
  sugerido: string;
  /**
   * `false` cuando quien llama ya puso un título encima (01/12/2026): en la
   * pantalla del curso salía "Portada del curso" dos veces, el título de la
   * sección y esta etiqueta.
   */
  conEtiqueta?: boolean;
  /**
   * `true` dentro del diálogo dedicado de "Cambiar portada" (US65): ahí el
   * docente entró expresamente a explorar la biblioteca, así que esconder las
   * 116 portadas detrás de un `<details>` solo añade un clic innecesario.
   */
  siempreAbierta?: boolean;
  /**
   * `false` cuando el contenedor ya renderiza su propia sección de subida con
   * vista previa justo debajo o en otra pestaña.
   */
  mostrarNotaSubida?: boolean;
}) {
  const [elegida, setElegida] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [areaActiva, setAreaActiva] = useState<string>("TODAS");

  const activa = elegida ?? sugerido;
  const portadaActiva = portadaPorId(activa);

  const conteosPorArea = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const portada of PORTADAS) {
      mapa.set(portada.area, (mapa.get(portada.area) ?? 0) + 1);
    }
    return mapa;
  }, []);

  const portadasFiltradas = useMemo(() => {
    const q = normalizarTextoPortada(busqueda.trim());
    return PORTADAS.filter((portada) => {
      if (areaActiva !== "TODAS" && portada.area !== areaActiva) {
        return false;
      }
      if (!q) return true;
      const nombre = normalizarTextoPortada(portada.nombre);
      const area = normalizarTextoPortada(portada.area);
      return (
        nombre.includes(q) ||
        area.includes(q) ||
        portada.claves.some((clave) => clave.includes(q))
      );
    });
  }, [areaActiva, busqueda]);

  const areasVisibles = useMemo(() => {
    const presentes = new Set(portadasFiltradas.map((p) => p.area));
    return AREAS_DE_PORTADA.filter((area) => presentes.has(area));
  }, [portadasFiltradas]);

  const galeria = (
    <div className="space-y-4 p-4">
      {/* Buscador en vivo y filtros por área (US65) */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar portada por materia o tema (ej. Python, Cómic, Fútbol)..."
            aria-label="Buscar portada en la biblioteca"
            className="pr-9 pl-9 text-xs"
          />
          {busqueda && (
            <button
              type="button"
              onClick={() => setBusqueda("")}
              aria-label="Limpiar búsqueda de portadas"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtrar portadas por área"
        >
          <button
            type="button"
            onClick={() => setAreaActiva("TODAS")}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
              areaActiva === "TODAS"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            Todas ({PORTADAS.length})
          </button>
          {AREAS_DE_PORTADA.map((area) => {
            const activaArea = areaActiva === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => setAreaActiva(area)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  activaArea
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {area} ({conteosPorArea.get(area) ?? 0})
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-h-[26rem] space-y-5 overflow-y-auto pr-1">
        {areasVisibles.length === 0 ? (
          <div className="space-y-2 rounded-2xl border border-border/60 bg-card/60 p-6 text-center">
            <p className="text-xs font-semibold text-foreground">
              No hay portadas que coincidan con &quot;{busqueda.trim()}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setAreaActiva("TODAS");
              }}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Ver las {PORTADAS.length} portadas
            </button>
          </div>
        ) : (
          areasVisibles.map((area) => (
            <section key={area} className="space-y-2">
              <h4 className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
                {area}
              </h4>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {portadasFiltradas
                  .filter((portada) => portada.area === area)
                  .map((portada) => {
                    const puesta = portada.id === activa;

                    return (
                      <label
                        key={portada.id}
                        className={cn(
                          "group relative cursor-pointer overflow-hidden rounded-2xl border transition-colors",
                          puesta
                            ? "border-primary ring-2 ring-primary/40"
                            : "border-border/80 hover:border-primary/40"
                        )}
                      >
                        <input
                          type="radio"
                          name="portadaElegida"
                          value={portada.id}
                          checked={puesta}
                          onChange={() => setElegida(portada.id)}
                          className="sr-only"
                        />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={rutaDePortada(portada.id)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="block aspect-video w-full object-cover"
                        />
                        <span className="block px-2 py-1.5 text-[11px] leading-tight font-semibold text-foreground">
                          {portada.nombre}
                        </span>
                        {puesta && (
                          <span
                            className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                            aria-hidden="true"
                          >
                            <Check className="size-3" />
                          </span>
                        )}
                      </label>
                    );
                  })}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      {conEtiqueta && <Label htmlFor="portada-activa">Portada del curso</Label>}

      <div className="flex flex-wrap items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="portada-activa"
          src={rutaDePortada(activa)}
          alt=""
          width={160}
          height={90}
          className="aspect-video w-40 rounded-2xl border border-border/80 object-cover"
        />
        <div className="min-w-0 space-y-1">
          <p className="font-heading text-sm font-bold text-foreground">
            {portadaActiva?.nombre ?? "General"}
          </p>
          <p className="text-xs text-muted-foreground">
            {elegida === null
              ? "Elegida por el título. Puedes cambiarla."
              : "La elegiste tú."}
          </p>
        </div>
      </div>

      <input type="hidden" name="portadaBiblioteca" value={activa} />

      {siempreAbierta ? (
        <div className="rounded-2xl border border-border/80 bg-muted/20">{galeria}</div>
      ) : (
        <details className="rounded-2xl border border-border/80 bg-muted/20">
          <summary className="min-h-11 cursor-pointer list-none px-4 py-3 text-sm font-semibold text-foreground select-none">
            Elegir otra portada
            <span className="ml-1 font-normal text-muted-foreground">
              ({PORTADAS.length} disponibles)
            </span>
          </summary>

          <div className="border-t border-border/80">{galeria}</div>
        </details>
      )}

      {mostrarNotaSubida && (
        <p className="flex items-start gap-2 text-xs text-muted-foreground">
          <ImageUp className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>
            Si prefieres una imagen tuya, súbela abajo: reemplaza a la de la biblioteca.
          </span>
        </p>
      )}
    </div>
  );
}
