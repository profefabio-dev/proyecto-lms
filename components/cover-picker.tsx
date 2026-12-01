"use client";

import { useState } from "react";
import { Check, ImageUp } from "lucide-react";
import { AREAS_DE_PORTADA, PORTADAS, portadaPorId, rutaDePortada } from "@/lib/portadas";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * US58 — elegir la portada del curso de la biblioteca (01/12/2026).
 *
 * **La preselección no se guarda en estado.** El padre pasa `sugerido`, que
 * sale del título que el docente va escribiendo, y aquí solo se guarda lo
 * que el docente **eligió a mano**. Mientras no toque nada, `elegida` es
 * `null` y manda la sugerencia; en cuanto elige, su decisión se queda
 * aunque siga escribiendo el título. Así no hace falta sincronizar estado
 * con props en un efecto — que además sería el error de eslint con el que
 * este proyecto ya tropezó cuatro veces.
 *
 * La galería va dentro de un `<details>` y no de un diálogo: son 43
 * portadas, y abrir una ventana encima de otra ventana (el formulario ya
 * vive en una) es más confuso que desplegar una sección.
 */
export function CoverPicker({
  sugerido,
  conEtiqueta = true,
}: {
  sugerido: string;
  /**
   * `false` cuando quien llama ya puso un título encima (01/12/2026): en la
   * pantalla del curso salía "Portada del curso" dos veces, el título de la
   * sección y esta etiqueta.
   */
  conEtiqueta?: boolean;
}) {
  const [elegida, setElegida] = useState<string | null>(null);
  const activa = elegida ?? sugerido;
  const portadaActiva = portadaPorId(activa);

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
          className="w-40 rounded-2xl border border-border/80"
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

      <details className="rounded-2xl border border-border/80 bg-muted/20">
        <summary className="min-h-11 cursor-pointer list-none px-4 py-3 text-sm font-semibold text-foreground select-none">
          Elegir otra portada
          <span className="ml-1 font-normal text-muted-foreground">
            ({PORTADAS.length} disponibles)
          </span>
        </summary>

        <div className="max-h-[32rem] space-y-5 overflow-y-auto border-t border-border/80 p-4">
          {AREAS_DE_PORTADA.map((area) => (
            <section key={area} className="space-y-2">
              <h4 className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
                {area}
              </h4>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PORTADAS.filter((portada) => portada.area === area).map((portada) => {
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
                      <img src={rutaDePortada(portada.id)} alt="" className="block w-full" />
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
          ))}
        </div>
      </details>

      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <ImageUp className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span>
          Si prefieres una imagen tuya, súbela abajo: reemplaza a la de la biblioteca.
        </span>
      </p>
    </div>
  );
}
