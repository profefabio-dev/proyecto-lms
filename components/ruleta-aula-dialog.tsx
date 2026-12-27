"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Dices,
  RotateCcw,
  Shuffle,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  armarEquiposEquilibrados,
  formatearEquiposParaCopiar,
  sortearSiguienteEstudiante,
  type EquipoGenerado,
  type EstudianteRuleta,
} from "@/lib/ruleta-aula";
import { cn } from "@/lib/utils";

/**
 * US82 (27/12/2026) — Dinámica de aula para el Tutor (sin BD):
 *   1. Ruleta aleatoria de participación sin repetir estudiantes en la ronda.
 *   2. Armador equilibrado de equipos (parejas, tríos, grupos de 4 o 5) listo
 *      para proyectar en el tablero o copiar al portapapeles.
 */
export function RuletaAulaDialog({
  cursoTitulo,
  estudiantes,
}: {
  cursoTitulo: string;
  estudiantes: EstudianteRuleta[];
}) {
  const [modo, setModo] = useState<"ruleta" | "equipos">("ruleta");
  const [elegidosIds, setElegidosIds] = useState<string[]>([]);
  const [seleccionado, setSeleccionado] = useState<EstudianteRuleta | null>(null);
  const [girando, setGirando] = useState(false);

  const [tamanoEquipo, setTamanoEquipo] = useState<number>(3);
  const [equipos, setEquipos] = useState<EquipoGenerado[]>(() =>
    armarEquiposEquilibrados(estudiantes, 3)
  );
  const [copiado, setCopiado] = useState(false);

  const setElegidos = new Set(elegidosIds);
  const pendientes = estudiantes.length - elegidosIds.length;

  const girarRuleta = () => {
    if (girando || estudiantes.length === 0) return;
    const siguiente = sortearSiguienteEstudiante(estudiantes, setElegidos);
    if (!siguiente) return;

    setGirando(true);
    let ticks = 0;
    const intervalo = window.setInterval(() => {
      ticks += 1;
      const muestra = estudiantes[ticks % estudiantes.length];
      setSeleccionado(muestra);
      if (ticks >= 10) {
        window.clearInterval(intervalo);
        setSeleccionado(siguiente);
        setElegidosIds((prev) => [...prev, siguiente.id]);
        setGirando(false);
      }
    }, 65);
  };

  const reiniciarRonda = () => {
    setElegidosIds([]);
    setSeleccionado(null);
  };

  const regenerarEquipos = (tamano: number) => {
    setTamanoEquipo(tamano);
    setEquipos(armarEquiposEquilibrados(estudiantes, tamano));
    setCopiado(false);
  };

  const copiarEquipos = async () => {
    if (equipos.length === 0) return;
    try {
      await navigator.clipboard.writeText(formatearEquiposParaCopiar(equipos));
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Portapapeles no disponible.
    }
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={estudiantes.length === 0}
            className="min-h-10 gap-1.5 font-semibold"
          >
            <Dices className="size-4 text-primary" aria-hidden="true" />
            Ruleta y equipos
          </Button>
        }
      />

      <DialogContent
        titulo={`Dinámica de aula · ${cursoTitulo}`}
        descripcion="Elige participantes al azar sin repetir o arma equipos balanceados para proyectar en clase."
        className="sm:max-w-2xl"
      >
        <div className="space-y-5">
          {/* Selector Ruleta / Equipos */}
          <div className="flex flex-wrap gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={modo === "ruleta"}
              onClick={() => setModo("ruleta")}
              className={cn(
                "inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-4 text-xs font-bold transition-colors",
                modo === "ruleta"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              <Dices className="size-4" aria-hidden="true" />
              Ruleta de participación
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modo === "equipos"}
              onClick={() => {
                setModo("equipos");
                if (equipos.length === 0) {
                  setEquipos(armarEquiposEquilibrados(estudiantes, tamanoEquipo));
                }
              }}
              className={cn(
                "inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-4 text-xs font-bold transition-colors",
                modo === "equipos"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              <Users className="size-4" aria-hidden="true" />
              Armador de equipos
            </button>
          </div>

          {modo === "ruleta" ? (
            <div className="space-y-4">
              <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-primary/35 bg-primary/5 p-6 text-center">
                <p className="text-xs font-bold tracking-wider text-primary uppercase">
                  {girando
                    ? "Girando la ruleta..."
                    : seleccionado
                      ? "¡Le toca participar a!"
                      : "Listos para girar"}
                </p>
                <p className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {seleccionado ? seleccionado.nombre : `${estudiantes.length} estudiantes en juego`}
                </p>
                {seleccionado?.grado && (
                  <Badge variant="secondary" className="text-xs">
                    Grupo {seleccionado.grado}
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {pendientes > 0
                    ? `Quedan ${pendientes} de ${estudiantes.length} sin participar en esta ronda.`
                    : "¡Ya participaron todos! Reinicia para una nueva ronda."}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {elegidosIds.length > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={girando}
                      onClick={reiniciarRonda}
                      className="gap-1.5"
                    >
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      Reiniciar ronda
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    disabled={girando || pendientes === 0}
                    onClick={girarRuleta}
                    className="min-h-10 gap-1.5 px-5 font-bold"
                  >
                    <Sparkles className="size-4" aria-hidden="true" />
                    {girando ? "Sorteando..." : "Girar ruleta"}
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => regenerarEquipos(n)}
                      className={cn(
                        "rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors",
                        tamanoEquipo === n
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {n === 2 ? "Parejas (2)" : n === 3 ? "Tríos (3)" : `De ${n}`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => regenerarEquipos(tamanoEquipo)}
                    className="gap-1.5 text-xs"
                  >
                    <Shuffle className="size-3.5" aria-hidden="true" />
                    Mezclar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={copiarEquipos}
                    className="gap-1.5 text-xs"
                  >
                    {copiado ? (
                      <>
                        <Check className="size-3.5 text-success" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copiar lista
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid max-h-80 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                {equipos.map((eq) => (
                  <div
                    key={eq.numero}
                    className="space-y-2 rounded-2xl border border-border/80 bg-muted/20 p-3.5"
                  >
                    <p className="text-xs font-extrabold tracking-wider text-primary uppercase">
                      Equipo {eq.numero} ({eq.integrantes.length})
                    </p>
                    <ul className="space-y-1 text-xs text-foreground">
                      {eq.integrantes.map((est) => (
                        <li key={est.id} className="flex items-center justify-between gap-2">
                          <span className="font-medium">{est.nombre}</span>
                          {est.grado && (
                            <span className="text-[10px] text-muted-foreground">{est.grado}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-border/60 pt-3">
            <DialogClose
              render={
                <Button type="button" variant="outline" size="sm">
                  Cerrar
                </Button>
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
