"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Contrast, Moon, Palette, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  AMBIENTES_UI,
  CLAVE_ACENTO_UI,
  CLAVE_TEMA_UI,
  EVENTO_CAMBIO_TEMA_UI,
  PALETAS_ACENTO_UI,
  buscarPaletaAcento,
  normalizarAcentoUI,
  normalizarTemaUI,
  type ColorAcentoUI,
  type TemaUI,
} from "@/lib/tema-ui";
import { cn } from "@/lib/utils";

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
  window.dispatchEvent(new Event(EVENTO_CAMBIO_TEMA_UI));
}

export function aplicarAcentoGlobal(acento: ColorAcentoUI) {
  const root = document.documentElement;
  if (acento === "indigo") {
    root.removeAttribute("data-acento");
  } else {
    root.setAttribute("data-acento", acento);
  }

  try {
    window.localStorage.setItem(CLAVE_ACENTO_UI, acento);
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
 * Panel reutilizable de Apariencia de la plataforma/espacio (3 ambientes + 8
 * líneas de color predominante). Se usa tanto dentro del diálogo de barra
 * superior (`ThemeToggle`) como embebido en los paneles de Super Administrador
 * y Administrador para que todos los roles controlen su espacio visual.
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

  const paletaActual = buscarPaletaAcento(acento);
  const esPersonalizado = tema !== "oscuro" || acento !== "indigo";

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
              opcion.id === "claro" ? paletaActual.muestraClaro : paletaActual.muestraOscuro;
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

      {/* 2. Color predominante y líneas de espacio */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
            <Palette className="size-3.5 text-primary" aria-hidden="true" />
            2. Color predominante y líneas de espacio
          </h3>
          <span className="text-xs font-semibold text-primary">{paletaActual.nombre}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PALETAS_ACENTO_UI.map((paleta) => {
            const activo = acento === paleta.id;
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
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!esPersonalizado}
          onClick={() => {
            aplicarAmbienteGlobal("oscuro");
            aplicarAcentoGlobal("indigo");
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
 * Interruptor global de Apariencia Visual (Oscuro · Intermedio · Claro + 8 líneas
 * cromáticas), presente en portada, login, todos los roles de `AppShell` y el Estudio.
 */
export function ThemeToggle({
  className,
  etiqueta = "Apariencia",
  variante = "ghost",
}: {
  className?: string;
  etiqueta?: string;
  variante?: "ghost" | "outline";
}) {
  const [abierto, setAbierto] = useState(false);
  const tema = useSyncExternalStore(suscribirApariencia, leerTemaCliente, leerTemaServidor);
  const acento = useSyncExternalStore(suscribirApariencia, leerAcentoCliente, leerAcentoServidor);

  const paletaActual = buscarPaletaAcento(acento);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant={variante}
            size="sm"
            aria-label={`Cambiar apariencia visual (actual: ${tema}, ${paletaActual.nombre})`}
            title={`Apariencia: ${tema} · ${paletaActual.nombre}`}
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
        titulo="Apariencia y colores de la plataforma"
        descripcion="Personaliza el ambiente (Oscuro, Intermedio o Claro) y el color predominante de líneas y acentos en todos los roles."
        className="sm:max-w-2xl"
      >
        <AppearancePanel mostrarBotonCerrar />
      </DialogContent>
    </Dialog>
  );
}
