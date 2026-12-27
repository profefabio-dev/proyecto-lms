"use client";

import { useState } from "react";
import { Check, Contrast, Monitor, Moon, Palette, Pipette, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  AMBIENTES_UI,
  CLAVE_TEMAS_CURSOS_UI,
  EVENTO_CAMBIO_TEMA_UI,
  PALETAS_ACENTO_UI,
  actualizarTemaDeCurso,
  buscarPaletaAcento,
  calcularTokensColorLibre,
  normalizarColorHex,
  type ColorAcentoUI,
  type TemaUI,
} from "@/lib/tema-ui";
import { useMapaTemasCursos } from "@/components/course-theme-scope";
import { cn } from "@/lib/utils";

/**
 * US75 + US90 — Selector de apariencia propio de cada curso (Ambiente + 8
 * tonos rápidos neutrales + selector libre `#HEX` a gusto del dueño del curso,
 * sin amarrar colores a temáticas ni materias).
 */
export function CourseAppearanceCard({
  courseId,
  cursoTitulo,
}: {
  courseId: string;
  cursoTitulo: string;
}) {
  const mapa = useMapaTemasCursos();
  const temaCurso = mapa[courseId] ?? {};
  const ambienteActual: TemaUI | "heredar" = temaCurso.ambiente ?? "heredar";
  const acentoActual: ColorAcentoUI | "heredar" = temaCurso.acento ?? "heredar";
  const colorLibreActual: string | null = temaCurso.colorLibre ?? null;
  const personalizado =
    ambienteActual !== "heredar" || acentoActual !== "heredar" || colorLibreActual !== null;

  const [borradorHex, setBorradorHex] = useState<string>(() => colorLibreActual ?? "#0D9488");

  const guardarCambio = (cambio: {
    ambiente?: TemaUI | "heredar";
    acento?: ColorAcentoUI | "heredar";
    colorLibre?: string | null | "heredar";
  }) => {
    const siguiente = actualizarTemaDeCurso(mapa, courseId, cambio);
    try {
      window.localStorage.setItem(CLAVE_TEMAS_CURSOS_UI, JSON.stringify(siguiente));
    } catch {
      // Sin almacenamiento disponible.
    }
    window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA_UI));
  };

  const aplicarColorLibre = (valor: string) => {
    setBorradorHex(valor);
    const hex = normalizarColorHex(valor);
    if (hex) {
      guardarCambio({ colorLibre: hex });
    }
  };

  const tokensPreview = colorLibreActual
    ? calcularTokensColorLibre(
        colorLibreActual,
        ambienteActual === "heredar" ? "oscuro" : ambienteActual
      )
    : null;

  return (
    <div className="space-y-5 rounded-2xl border border-border/80 bg-muted/15 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Palette className="size-4" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-base font-bold text-foreground">
              Colores y ambiente propios de este curso
            </h3>
            <Badge variant={personalizado ? "default" : "secondary"} className="text-[11px]">
              {personalizado ? "Personalizado en este navegador" : "Hereda del espacio"}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Dale a <strong>{cursoTitulo}</strong> el ambiente (Oscuro, Intermedio o Claro) y el
            color predominante que más te guste — sin depender de la materia ni afectar otros
            cursos.
          </p>
          {/* US75, fase 1: el tema vive en `localStorage`, o sea en ESTE
              navegador. Decirlo no es un detalle — sin esta línea el docente
              elige un color, cree que sus estudiantes lo ven, y no lo ve nadie
              más que él, ni siquiera él desde el celular. Se quita cuando la
              fase 2 lo guarde en la base. */}
          <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
            <Monitor className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              Por ahora el cambio se guarda <strong>solo en este navegador</strong>: tus estudiantes
              siguen viendo el curso con los colores del espacio, y tú también si entras desde otro
              equipo.
            </span>
          </p>
        </div>

        {personalizado && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              guardarCambio({ ambiente: "heredar", acento: "heredar", colorLibre: "heredar" })
            }
            className="gap-1.5 text-xs font-semibold"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Volver a heredar del espacio
          </Button>
        )}
      </div>

      {/* Selector de Ambiente del curso */}
      <div className="space-y-2">
        <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
          Ambiente de este curso
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => guardarCambio({ ambiente: "heredar" })}
            aria-pressed={ambienteActual === "heredar"}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
              ambienteActual === "heredar"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            Heredar del espacio
          </button>

          {AMBIENTES_UI.map((amb) => {
            const activo = ambienteActual === amb.id;
            return (
              <button
                key={amb.id}
                type="button"
                onClick={() => guardarCambio({ ambiente: amb.id })}
                aria-pressed={activo}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                  activo
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {amb.id === "oscuro" ? (
                  <Moon className="size-3.5" aria-hidden="true" />
                ) : amb.id === "intermedio" ? (
                  <Contrast className="size-3.5" aria-hidden="true" />
                ) : (
                  <Sun className="size-3.5" aria-hidden="true" />
                )}
                {amb.nombre}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selector de Color predominante del curso: tonos rápidos + color libre */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
            Color predominante del curso (a tu gusto)
          </p>
          <span className="text-xs font-semibold text-primary">
            {colorLibreActual
              ? `Personalizado ${colorLibreActual}`
              : acentoActual === "heredar"
                ? "Hereda del espacio"
                : buscarPaletaAcento(acentoActual).nombre}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => guardarCambio({ acento: "heredar", colorLibre: "heredar" })}
            aria-pressed={acentoActual === "heredar" && colorLibreActual === null}
            className={cn(
              "flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2.5 text-left text-xs font-semibold transition-all",
              acentoActual === "heredar" && colorLibreActual === null
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border/80 bg-card text-muted-foreground hover:border-primary/40"
            )}
          >
            <span>Heredar</span>
            {acentoActual === "heredar" && colorLibreActual === null && (
              <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            )}
          </button>

          {PALETAS_ACENTO_UI.map((paleta) => {
            const activo = colorLibreActual === null && acentoActual === paleta.id;
            return (
              <button
                key={paleta.id}
                type="button"
                onClick={() => guardarCambio({ acento: paleta.id })}
                aria-pressed={activo}
                className={cn(
                  "flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left transition-all",
                  activo
                    ? "border-primary bg-primary/10"
                    : "border-border/80 bg-card hover:border-primary/40"
                )}
              >
                <span
                  className="flex size-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: paleta.muestraOscuro }}
                  aria-hidden="true"
                >
                  {activo && <Check className="size-3 text-white" />}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-bold text-foreground">
                  {paleta.nombre}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selector libre #HEX para este curso */}
        <div
          className={cn(
            "flex flex-wrap items-center gap-2.5 rounded-xl border-2 px-3.5 py-2.5 transition-colors",
            colorLibreActual ? "border-primary bg-primary/8" : "border-border/70 bg-card/70"
          )}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
            <Pipette className="size-3.5 text-primary" aria-hidden="true" />
            Color libre:
          </span>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border/80 bg-background px-2 py-1 text-xs font-semibold text-foreground">
            <input
              type="color"
              value={colorLibreActual ?? normalizarColorHex(borradorHex) ?? "#0D9488"}
              onChange={(e) => aplicarColorLibre(e.target.value)}
              aria-label={`Color libre para ${cursoTitulo}`}
              className="size-6 cursor-pointer rounded border-0 bg-transparent p-0"
            />
            <span>Elegir tono</span>
          </label>

          <Input
            type="text"
            value={colorLibreActual ?? borradorHex}
            maxLength={7}
            onChange={(e) => aplicarColorLibre(e.target.value)}
            placeholder="#0D9488"
            aria-label={`Código hexadecimal personalizado para ${cursoTitulo}`}
            className="h-9 w-28 font-mono text-xs uppercase"
          />

          {tokensPreview && (
            <span
              className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold"
              style={{
                backgroundColor: tokensPreview.primary,
                color: tokensPreview.primaryForeground,
              }}
            >
              Muestra
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
