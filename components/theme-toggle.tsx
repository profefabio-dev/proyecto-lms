"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Contrast, Moon, Palette, Pipette, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  AMBIENTES_UI,
  CLAVE_ACENTO_UI,
  CLAVE_COLOR_LIBRE_UI,
  CLAVE_TEMA_UI,
  EVENTO_CAMBIO_TEMA_UI,
  PALETAS_ACENTO_UI,
  alternarClaroOscuro,
  buscarPaletaAcento,
  calcularTokensColorLibre,
  normalizarAcentoUI,
  normalizarColorHex,
  normalizarTemaUI,
  type ColorAcentoUI,
  type TemaUI,
} from "@/lib/tema-ui";
import { cn } from "@/lib/utils";

const PROPIEDADES_COLOR_LIBRE = [
  "--primary",
  "--primary-foreground",
  "--ring",
  "--sidebar-primary",
  "--sidebar-ring",
] as const;

function suscribirApariencia(callback: () => void) {
  window.addEventListener(EVENTO_CAMBIO_TEMA_UI, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENTO_CAMBIO_TEMA_UI, callback);
    window.removeEventListener("storage", callback);
  };
}

function leerTemaCliente(): TemaUI {
  if (typeof window === "undefined") return "oscuro";
  try {
    const guardado = window.localStorage.getItem(CLAVE_TEMA_UI);
    if (guardado) return normalizarTemaUI(guardado);
  } catch {
    // Algunos navegadores restringidos bloquean localStorage.
  }
  const cl = document.documentElement.classList;
  if (!cl.contains("dark")) return "claro";
  if (cl.contains("intermedio")) return "intermedio";
  return "oscuro";
}

function leerTemaServidor(): TemaUI {
  return "oscuro";
}

function leerAcentoCliente(): ColorAcentoUI {
  if (typeof window === "undefined") return "indigo";
  try {
    const guardado = window.localStorage.getItem(CLAVE_ACENTO_UI);
    if (guardado) return normalizarAcentoUI(guardado);
  } catch {
    // Sin acceso a localStorage.
  }
  return normalizarAcentoUI(document.documentElement.getAttribute("data-acento"));
}

function leerAcentoServidor(): ColorAcentoUI {
  return "indigo";
}

function leerColorLibreCliente(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return normalizarColorHex(window.localStorage.getItem(CLAVE_COLOR_LIBRE_UI));
  } catch {
    return null;
  }
}

function leerColorLibreServidor(): string | null {
  return null;
}

function limpiarEstilosColorLibre(root: HTMLElement) {
  for (const prop of PROPIEDADES_COLOR_LIBRE) {
    root.style.removeProperty(prop);
  }
}

function inyectarEstilosColorLibre(root: HTMLElement, hex: string, ambiente: TemaUI) {
  const tokens = calcularTokensColorLibre(hex, ambiente);
  if (!tokens) {
    limpiarEstilosColorLibre(root);
    return;
  }
  root.style.setProperty("--primary", tokens.primary);
  root.style.setProperty("--primary-foreground", tokens.primaryForeground);
  root.style.setProperty("--ring", tokens.ring);
  root.style.setProperty("--sidebar-primary", tokens.sidebarPrimary);
  root.style.setProperty("--sidebar-ring", tokens.sidebarRing);
}

export function aplicarAmbienteGlobal(ambiente: TemaUI) {
  const root = document.documentElement;
  if (ambiente === "claro") {
    root.classList.remove("dark", "intermedio");
  } else if (ambiente === "intermedio") {
    root.classList.add("dark", "intermedio");
  } else {
    root.classList.add("dark");
    root.classList.remove("intermedio");
  }

  try {
    window.localStorage.setItem(CLAVE_TEMA_UI, ambiente);
  } catch {
    // Igual aplica en memoria durante la sesión actual.
  }

  // Si hay un color libre activo, recalibramos su contraste para la nueva superficie.
  const colorLibre = leerColorLibreCliente();
  if (colorLibre) {
    inyectarEstilosColorLibre(root, colorLibre, ambiente);
  }

  window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA_UI));
}

export function aplicarAcentoGlobal(acento: ColorAcentoUI) {
  const root = document.documentElement;
  limpiarEstilosColorLibre(root);
  if (acento === "indigo") {
    root.removeAttribute("data-acento");
  } else {
    root.setAttribute("data-acento", acento);
  }

  try {
    window.localStorage.removeItem(CLAVE_COLOR_LIBRE_UI);
    window.localStorage.setItem(CLAVE_ACENTO_UI, acento);
  } catch {
    // Igual aplica en memoria durante la sesión actual.
  }
  window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA_UI));
}

export function aplicarColorLibreGlobal(hexCrudo: string) {
  const hex = normalizarColorHex(hexCrudo);
  if (!hex) return;
  const root = document.documentElement;
  const ambiente = leerTemaCliente();

  root.removeAttribute("data-acento");
  inyectarEstilosColorLibre(root, hex, ambiente);

  try {
    window.localStorage.setItem(CLAVE_COLOR_LIBRE_UI, hex);
  } catch {
    // Igual aplica en memoria durante la sesión actual.
  }
  window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA_UI));
}

function IconoAmbiente({ ambiente, className }: { ambiente: TemaUI; className?: string }) {
  if (ambiente === "claro") return <Sun className={className} aria-hidden="true" />;
  if (ambiente === "intermedio") return <Contrast className={className} aria-hidden="true" />;
  return <Moon className={className} aria-hidden="true" />;
}

/**
 * Panel completo de Apariencia del espacio (solo para Super Administrador,
 * Administrador y Tutor). Incluye 3 ambientes, 8 tonos rápidos neutrales (sin
 * atarlos a materias) y selector de **color libre `#HEX`** con protección
 * automática de contraste WCAG.
 */
export function AppearancePanel({
  tituloAlcance = "Apariencia del espacio",
  mostrarBotonCerrar = false,
}: {
  tituloAlcance?: string;
  mostrarBotonCerrar?: boolean;
}) {
  const tema = useSyncExternalStore(suscribirApariencia, leerTemaCliente, leerTemaServidor);
  const acento = useSyncExternalStore(suscribirApariencia, leerAcentoCliente, leerAcentoServidor);
  const colorLibre = useSyncExternalStore(
    suscribirApariencia,
    leerColorLibreCliente,
    leerColorLibreServidor
  );

  const [borradorHex, setBorradorHex] = useState<string>(() => colorLibre ?? "#0D9488");

  const paletaActual = buscarPaletaAcento(acento);
  const tokensLibres = colorLibre ? calcularTokensColorLibre(colorLibre, tema) : null;
  const esPersonalizado = tema !== "oscuro" || acento !== "indigo" || colorLibre !== null;

  const aplicarHexDesdeInput = (valor: string) => {
    setBorradorHex(valor);
    const limpio = normalizarColorHex(valor);
    if (limpio) {
      aplicarColorLibreGlobal(limpio);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Ambiente de superficie: Oscuro / Intermedio / Claro */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            1. Ambiente de superficie · {tituloAlcance}
          </h3>
          <span className="text-xs font-semibold text-primary capitalize">{tema}</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {AMBIENTES_UI.map((opcion) => {
            const activo = tema === opcion.id;
            const acentoPreview =
              colorLibre
                ? (calcularTokensColorLibre(colorLibre, opcion.id)?.primary ?? colorLibre)
                : opcion.id === "claro"
                  ? paletaActual.muestraClaro
                  : paletaActual.muestraOscuro;
            return (
              <button
                key={opcion.id}
                type="button"
                onClick={() => aplicarAmbienteGlobal(opcion.id)}
                aria-pressed={activo}
                className={cn(
                  "flex flex-col gap-2.5 rounded-2xl border-2 p-3 text-left transition-all",
                  activo
                    ? "border-primary bg-primary/8 shadow-xs"
                    : "border-border/80 bg-card hover:border-primary/40"
                )}
              >
                <div
                  className="flex h-16 w-full overflow-hidden rounded-xl border"
                  style={{
                    backgroundColor: opcion.fondoMuestra,
                    borderColor: opcion.bordeMuestra,
                  }}
                  aria-hidden="true"
                >
                  <div
                    className="w-6 shrink-0 border-r p-1.5"
                    style={{
                      backgroundColor: opcion.sidebarMuestra,
                      borderColor: opcion.bordeMuestra,
                    }}
                  >
                    <div
                      className="h-2 w-full rounded-full"
                      style={{ backgroundColor: acentoPreview }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-2">
                    <div
                      className="h-1.5 w-10 rounded-full"
                      style={{ backgroundColor: acentoPreview }}
                    />
                    <div
                      className="h-7 rounded-lg border"
                      style={{
                        backgroundColor: opcion.tarjetaMuestra,
                        borderColor: opcion.bordeMuestra,
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
                      <IconoAmbiente ambiente={opcion.id} className="size-3.5 text-primary" />
                      {opcion.nombre}
                    </span>
                    {activo && <Check className="size-4 text-primary" aria-hidden="true" />}
                  </div>
                  <p className="text-[11px] leading-snug text-muted-foreground">
                    {opcion.descripcion}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Color predominante: 8 tonos rápidos + selector libre a tu gusto */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
            <Palette className="size-3.5 text-primary" aria-hidden="true" />
            2. Color predominante (elige a tu gusto)
          </h3>
          <span className="text-xs font-semibold text-primary">
            {colorLibre ? `Personalizado ${colorLibre}` : paletaActual.nombre}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PALETAS_ACENTO_UI.map((paleta) => {
            const activo = colorLibre === null && acento === paleta.id;
            const tonoPrincipal =
              tema === "claro" ? paleta.muestraClaro : paleta.muestraOscuro;
            return (
              <button
                key={paleta.id}
                type="button"
                onClick={() => aplicarAcentoGlobal(paleta.id)}
                aria-pressed={activo}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-colors",
                  activo
                    ? "border-primary bg-primary/10 shadow-xs"
                    : "border-border/80 bg-card hover:border-primary/40"
                )}
              >
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full shadow-xs ring-2 ring-background"
                  style={{ backgroundColor: tonoPrincipal }}
                  aria-hidden="true"
                >
                  {activo && <Check className="size-4 text-white drop-shadow-xs" />}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-xs font-bold leading-tight text-foreground">
                    {paleta.nombre}
                  </p>
                  <p className="text-[11px] leading-tight text-muted-foreground">
                    {paleta.usoSugerido}
                  </p>
                </div>
                <span
                  className="hidden h-6 w-1.5 shrink-0 rounded-full opacity-85 sm:block"
                  style={{ backgroundColor: paleta.lineaMuestra }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Selector de Color Libre (#HEX) */}
        <div
          className={cn(
            "space-y-2.5 rounded-2xl border-2 p-3.5 transition-colors",
            colorLibre ? "border-primary bg-primary/8" : "border-border/80 bg-muted/20"
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
              <Pipette className="size-3.5 text-primary" aria-hidden="true" />
              O elige tu propio color libre
            </p>
            {tokensLibres?.ajustadoPorContraste && (
              <span className="text-[11px] font-medium text-muted-foreground">
                Contraste ajustado automáticamente para mantener buena lectura
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border/80 bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground">
              <input
                type="color"
                value={colorLibre ?? normalizarColorHex(borradorHex) ?? "#0D9488"}
                onChange={(e) => aplicarHexDesdeInput(e.target.value)}
                aria-label="Selector visual de color personalizado"
                className="size-7 cursor-pointer rounded border-0 bg-transparent p-0"
              />
              <span>Elegir tono</span>
            </label>

            <Input
              type="text"
              value={colorLibre ?? borradorHex}
              maxLength={7}
              onChange={(e) => aplicarHexDesdeInput(e.target.value)}
              placeholder="#0D9488"
              aria-label="Código hexadecimal del color personalizado"
              className="h-10 w-28 font-mono text-xs uppercase"
            />

            {tokensLibres && (
              <span
                className="inline-flex items-center rounded-xl px-3 py-1.5 text-xs font-bold shadow-xs"
                style={{
                  backgroundColor: tokensLibres.primary,
                  color: tokensLibres.primaryForeground,
                }}
              >
                Botón de muestra
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!esPersonalizado}
          onClick={() => {
            aplicarAcentoGlobal("indigo");
            aplicarAmbienteGlobal("oscuro");
          }}
          className="gap-1.5 text-xs text-muted-foreground"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Restablecer predeterminado
        </Button>

        {mostrarBotonCerrar && (
          <DialogClose
            render={
              <Button type="button" size="sm" className="min-h-9 px-5 font-semibold">
                Listo
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}

/**
 * Interruptor de Apariencia Visual (US75 + US90):
 * - `modo="simple"` (Portada `/`, `/login` y rol **Estudiante**): botón rápido
 *   de 1 clic para alternar únicamente **Claro ↔ Oscuro**, sin abrir el panel
 *   de paletas ni cambiar los colores institucionales.
 * - `modo="completo"` (**Super Administrador, Administrador y Tutor**): abre el
 *   panel completo de ambiente (Oscuro / Intermedio / Claro), 8 tonos rápidos y
 *   color libre `#HEX`.
 */
export function ThemeToggle({
  className,
  etiqueta = "Apariencia",
  variante = "ghost",
  modo = "completo",
}: {
  className?: string;
  etiqueta?: string;
  variante?: "ghost" | "outline";
  modo?: "simple" | "completo";
}) {
  const [abierto, setAbierto] = useState(false);
  const tema = useSyncExternalStore(suscribirApariencia, leerTemaCliente, leerTemaServidor);
  const acento = useSyncExternalStore(suscribirApariencia, leerAcentoCliente, leerAcentoServidor);
  const colorLibre = useSyncExternalStore(
    suscribirApariencia,
    leerColorLibreCliente,
    leerColorLibreServidor
  );

  if (modo === "simple") {
    const siguiente = alternarClaroOscuro(tema);
    const estaClaro = tema === "claro";
    return (
      <Button
        type="button"
        variant={variante}
        size="sm"
        onClick={() => aplicarAmbienteGlobal(siguiente)}
        aria-label={estaClaro ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
        title={estaClaro ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
        className={cn(
          "min-h-9 gap-1.5 px-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground",
          className
        )}
      >
        {estaClaro ? (
          <Moon className="size-4" aria-hidden="true" />
        ) : (
          <Sun className="size-4" aria-hidden="true" />
        )}
        <span className="hidden lg:inline">{estaClaro ? "Modo oscuro" : "Modo claro"}</span>
      </Button>
    );
  }

  const paletaActual = buscarPaletaAcento(acento);
  const etiquetaActual = colorLibre ? `Personalizado ${colorLibre}` : paletaActual.nombre;

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant={variante}
            size="sm"
            aria-label={`Cambiar apariencia visual (actual: ${tema}, ${etiquetaActual})`}
            title={`Apariencia: ${tema} · ${etiquetaActual}`}
            className={cn(
              "min-h-9 gap-1.5 px-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground",
              className
            )}
          >
            <IconoAmbiente ambiente={tema} className="size-4" />
            <span
              className="size-2.5 rounded-full bg-primary ring-2 ring-border"
              aria-hidden="true"
            />
            <span className="hidden lg:inline">{etiqueta}</span>
          </Button>
        }
      />

      <DialogContent
        titulo="Apariencia y colores del espacio"
        descripcion="Personaliza el ambiente (Oscuro, Intermedio o Claro) y elige libremente el color predominante a tu gusto."
        className="sm:max-w-2xl"
      >
        <AppearancePanel mostrarBotonCerrar />
      </DialogContent>
    </Dialog>
  );
}
