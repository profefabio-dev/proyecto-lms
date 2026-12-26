"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * US55 — barra superior de la vista previa de guía imprimible (26/12/2026).
 *
 * Desaparece por completo al imprimir (`guia-no-imprimir`). Ofrece volver a la
 * lección, activar o desactivar la hoja de comprobación al final (útil cuando
 * el docente quiere imprimir la guía como taller de aula sin respuestas), y
 * lanzar el diálogo de impresión / "Guardar como PDF" del navegador.
 */
export function GuiaImprimibleToolbar({
  hrefVolver,
  tieneRespuestas,
  incluirRespuestas,
  onCambiarIncluirRespuestas,
}: {
  hrefVolver: string;
  tieneRespuestas: boolean;
  incluirRespuestas: boolean;
  onCambiarIncluirRespuestas: (valor: boolean) => void;
}) {
  return (
    <div className="guia-toolbar guia-no-imprimir flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-xs">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={hrefVolver}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "min-h-11 gap-2 text-xs font-semibold"
          )}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver a la lección
        </Link>

        <div className="hidden sm:block">
          <p className="text-xs font-semibold text-foreground">
            Guía imprimible · Hoja Carta
          </p>
          <p className="text-[11px] text-muted-foreground">
            Al imprimir, elige <span className="font-semibold text-foreground">Guardar como PDF</span> si deseas descargarla.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {tieneRespuestas && (
          <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border border-border/80 bg-muted/30 px-3 py-1.5 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={incluirRespuestas}
              onChange={(e) => onCambiarIncluirRespuestas(e.target.checked)}
              className="size-4 accent-primary"
            />
            <span>Incluir respuestas al final</span>
          </label>
        )}

        <Button
          type="button"
          onClick={() => window.print()}
          className="min-h-11 gap-2 px-4 text-xs font-bold"
        >
          <Printer className="size-4" aria-hidden="true" />
          Guardar PDF / Imprimir
        </Button>
      </div>
    </div>
  );
}
