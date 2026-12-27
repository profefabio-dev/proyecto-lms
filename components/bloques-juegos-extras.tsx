"use client";

import { useState } from "react";
import {
  Check,
  ExternalLink,
  FlaskConical,
  Play,
  RotateCcw,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { AfirmacionVf, ProveedorSimulador } from "@/lib/bloques-de-leccion";
import { cn } from "@/lib/utils";

/**
 * US82 (27/12/2026) — Dos bloques interactivos adicionales dentro de lecciones:
 *   1. `BloqueVf`: racha rápida «Mito o Realidad» (Verdadero / Falso).
 *   2. `BloqueSimulador`: laboratorio STEAM seguro (PhET, Scratch, Tinkercad,
 *      Wokwi, GeoGebra) con carga bajo demanda para no frenar la lección.
 */

export function BloqueVf({
  titulo,
  afirmaciones,
}: {
  titulo: string;
  afirmaciones: AfirmacionVf[];
}) {
  // respuestas[indice] = true (Verdadero) | false (Falso)
  const [respuestas, setRespuestas] = useState<Record<number, boolean>>({});

  const respondidas = Object.keys(respuestas).length;
  const aciertos = afirmaciones.reduce(
    (acc, af, idx) =>
      acc + (respuestas[idx] !== undefined && respuestas[idx] === af.esVerdadero ? 1 : 0),
    0
  );
  const terminado = respondidas === afirmaciones.length;

  return (
    <section className="not-prose my-8 rounded-2xl border border-primary/35 bg-primary/5 p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
          <Zap className="size-4" aria-hidden="true" />
          Mito o Realidad · Verdadero / Falso
        </p>
        <span className="text-[11px] font-medium text-muted-foreground">
          {respondidas}/{afirmaciones.length} respondidas
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground sm:text-lg">{titulo}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Decide si cada afirmación es verdadera o falsa para ver la explicación al instante.
      </p>

      <div className="mt-4 space-y-3">
        {afirmaciones.map((af, idx) => {
          const eleccion = respuestas[idx];
          const yaRespondida = eleccion !== undefined;
          const acerto = yaRespondida && eleccion === af.esVerdadero;

          return (
            <div
              key={`vf-${idx}-${af.enunciado.slice(0, 24)}`}
              className={cn(
                "space-y-2.5 rounded-xl border p-3.5 transition-colors",
                !yaRespondida && "border-border/70 bg-card/85",
                yaRespondida && acerto && "border-success/65 bg-success/10",
                yaRespondida && !acerto && "border-destructive/55 bg-destructive/10"
              )}
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-foreground">
                  <span className="mr-1.5 font-mono text-xs font-bold text-muted-foreground">
                    {idx + 1}.
                  </span>
                  {af.enunciado}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={yaRespondida}
                    onClick={() => setRespuestas((prev) => ({ ...prev, [idx]: true }))}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1 rounded-xl border px-3 text-xs font-bold transition-colors",
                      !yaRespondida &&
                        "border-border bg-background text-foreground hover:border-primary hover:bg-primary/10",
                      yaRespondida &&
                        eleccion === true &&
                        (acerto
                          ? "border-success bg-success text-white"
                          : "border-destructive bg-destructive text-white"),
                      yaRespondida && eleccion !== true && "border-border/50 bg-muted/40 opacity-60"
                    )}
                  >
                    Verdadero
                  </button>
                  <button
                    type="button"
                    disabled={yaRespondida}
                    onClick={() => setRespuestas((prev) => ({ ...prev, [idx]: false }))}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1 rounded-xl border px-3 text-xs font-bold transition-colors",
                      !yaRespondida &&
                        "border-border bg-background text-foreground hover:border-primary hover:bg-primary/10",
                      yaRespondida &&
                        eleccion === false &&
                        (acerto
                          ? "border-success bg-success text-white"
                          : "border-destructive bg-destructive text-white"),
                      yaRespondida &&
                        eleccion !== false &&
                        "border-border/50 bg-muted/40 opacity-60"
                    )}
                  >
                    Falso
                  </button>
                </div>
              </div>

              {yaRespondida && (
                <p
                  className={cn(
                    "flex items-start gap-1.5 text-xs font-medium",
                    acerto ? "text-success" : "text-destructive"
                  )}
                >
                  {acerto ? (
                    <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <X className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    <strong>
                      {acerto
                        ? "¡Correcto!"
                        : `Era ${af.esVerdadero ? "Verdadero" : "Falso"}.`}
                    </strong>
                    {af.explicacion ? ` ${af.explicacion}` : ""}
                  </span>
                </p>
              )}
            </div>
          );
        })}
      </div>

      {terminado && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/20 pt-3">
          <p
            aria-live="polite"
            className={cn(
              "text-sm font-bold",
              aciertos === afirmaciones.length ? "text-success" : "text-foreground"
            )}
          >
            Resultado: {aciertos} de {afirmaciones.length} aciertos.
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setRespuestas({})}
            className="gap-1.5"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Volver a jugar
          </Button>
        </div>
      )}
    </section>
  );
}

export function BloqueSimulador({
  titulo,
  url,
  proveedor,
}: {
  titulo: string;
  url: string;
  proveedor: ProveedorSimulador;
}) {
  const [cargado, setCargado] = useState(false);

  return (
    <section className="not-prose my-8 space-y-3 rounded-2xl border border-[var(--tipo-codigo)]/35 bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--tipo-codigo)] uppercase">
            <FlaskConical className="size-4" aria-hidden="true" />
            Laboratorio interactivo STEAM
          </p>
          <h3 className="text-base font-bold text-foreground">{titulo}</h3>
        </div>
        <Badge variant="outline" className="gap-1 text-xs font-semibold">
          <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
          {proveedor}
        </Badge>
      </div>

      {!cargado ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/20 px-4 py-8 text-center">
          <p className="max-w-md text-xs text-muted-foreground">
            Este simulador verificado de <strong>{proveedor}</strong> se carga solo cuando decides
            abrirlo, para mantener la lección rápida en cualquier equipo.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={() => setCargado(true)}
              className="min-h-10 gap-1.5 font-bold"
            >
              <Play className="size-4" aria-hidden="true" />
              Abrir laboratorio aquí
            </Button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Abrir en pestaña nueva
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="overflow-hidden rounded-xl border border-border bg-background">
            <iframe
              src={url}
              title={titulo}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="h-[460px] w-full"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>¿No se ajusta bien a tu pantalla?</span>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              Abrir en pantalla completa en {proveedor}
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
