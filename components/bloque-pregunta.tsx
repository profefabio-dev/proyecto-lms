"use client";

import { useState } from "react";
import { Check, HelpCircle, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkdownContent } from "@/components/markdown-content";
import { cn } from "@/lib/utils";
import type { OpcionDePregunta } from "@/lib/bloques-de-leccion";

/**
 * US56 capa B — la pregunta rápida dentro de una lección (02/12/2026).
 *
 * **No es una evaluación.** No se guarda, no pone nota y nadie la mira: es
 * un alto en el camino para que el estudiante compruebe si entendió lo que
 * acaba de leer. Por eso la respuesta correcta puede vivir en el texto de
 * la lección — ver la nota larga de `lib/bloques-de-leccion.ts`, que explica
 * por qué en un quiz eso sería un fallo de seguridad y acá no.
 *
 * Dos decisiones de la pantalla:
 *
 *   · **Se puede reintentar.** Equivocarse acá no cuesta nada, y volver a
 *     intentar es justamente lo que hace que sirva.
 *   · **Fallar dice por qué.** Si el docente escribió una explicación, sale
 *     igual al acertar que al fallar: el que acertó de casualidad también
 *     necesita leerla.
 */
export function BloquePregunta({
  enunciado,
  opciones,
  explicacion,
}: {
  enunciado: string;
  opciones: OpcionDePregunta[];
  explicacion: string | null;
}) {
  const [elegidas, setElegidas] = useState<number[]>([]);
  const [comprobada, setComprobada] = useState(false);

  const correctas = opciones.filter((o) => o.correcta).length;
  const variasCorrectas = correctas > 1;

  const acerto =
    elegidas.length === correctas && elegidas.every((i) => opciones[i].correcta);

  const alternar = (indice: number) => {
    if (comprobada) return;

    setElegidas((actuales) => {
      if (!variasCorrectas) return [indice];
      return actuales.includes(indice)
        ? actuales.filter((i) => i !== indice)
        : [...actuales, indice];
    });
  };

  return (
    <section className="not-prose my-8 rounded-2xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
      <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
        <HelpCircle className="size-4" aria-hidden="true" />
        Compruébalo
      </p>

      <fieldset className="space-y-3">
        <legend className="mb-3 text-base font-semibold text-foreground sm:text-lg">
          {enunciado}
          {variasCorrectas && (
            <span className="ml-2 text-xs font-normal text-muted-foreground">
              (hay más de una)
            </span>
          )}
        </legend>

        {opciones.map((opcion, indice) => {
          const elegida = elegidas.includes(indice);
          const revelada = comprobada && (elegida || opcion.correcta);

          return (
            <label
              key={`${opcion.texto}-${indice}`}
              className={cn(
                "flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors",
                "border-border/80 bg-card hover:border-primary/50",
                elegida && !comprobada && "border-primary bg-primary/10",
                revelada && opcion.correcta && "border-success/60 bg-success/10",
                revelada && !opcion.correcta && "border-destructive/50 bg-destructive/10",
                comprobada && "cursor-default"
              )}
            >
              <input
                type={variasCorrectas ? "checkbox" : "radio"}
                name={`pregunta-${enunciado.slice(0, 24)}`}
                className="mt-0.5 size-5 accent-primary"
                checked={elegida}
                disabled={comprobada}
                onChange={() => alternar(indice)}
              />
              <span className="flex-1 text-foreground">{opcion.texto}</span>
              {revelada && (
                <span aria-hidden="true">
                  {opcion.correcta ? (
                    <Check className="size-5 text-success" />
                  ) : (
                    <X className="size-5 text-destructive" />
                  )}
                </span>
              )}
            </label>
          );
        })}
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!comprobada ? (
          <Button
            type="button"
            size="sm"
            disabled={elegidas.length === 0}
            onClick={() => setComprobada(true)}
          >
            Comprobar
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              setComprobada(false);
              setElegidas([]);
            }}
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Intentar de nuevo
          </Button>
        )}

        {/* `aria-live` para que un lector de pantalla cante el resultado:
            sin esto, quien no ve los colores no se entera de nada. */}
        <p
          aria-live="polite"
          className={cn(
            "text-sm font-medium",
            comprobada && acerto && "text-success",
            comprobada && !acerto && "text-destructive"
          )}
        >
          {comprobada ? (acerto ? "Correcto." : "Todavía no. Mira cuál era y vuelve a intentar.") : ""}
        </p>
      </div>

      {comprobada && explicacion && (
        <div className="mt-3 border-t border-primary/20 pt-3">
          <MarkdownContent contenido={explicacion} />
        </div>
      )}
    </section>
  );
}
