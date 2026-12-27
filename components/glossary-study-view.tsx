"use client";

import { useState } from "react";
import {
  BookA,
  CheckCircle2,
  CircleDot,
  Grid3X3,
  Keyboard,
  Layers,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { TerminoDelGlosario } from "@/lib/glosario";
import {
  barajaCompletada,
  crearBarajaFlashcards,
  marcarTarjetaDominada,
  marcarTarjetaParaRepasar,
  porcentajeDominio,
  type EstadoBarajaFlashcards,
} from "@/lib/flashcards-glosario";
import {
  celdasEnLinea,
  crearCartasMemoria,
  generarSopaDeLetras,
  verificarSeleccionSopa,
  type CartaMemoria,
  type CoordenadaSopa,
  type TableroSopaDeLetras,
} from "@/lib/juegos-glosario";
import { GlossaryList } from "@/components/glossary-list";
import {
  JuegoAdivinaGlosario,
  JuegoRoscoGlosario,
} from "@/components/glossary-extra-games";
import { MarkdownContent } from "@/components/markdown-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ModoGlosario = "lista" | "tarjetas" | "memoria" | "sopa" | "adivina" | "rosco";

/**
 * US72 + US80 + US82 (27/12/2026) — Sala de Estudio y Juegos del Glosario.
 *
 * Con 2 o más términos en el glosario del curso, ofrece automáticamente 6 modos:
 *   1. **Lista A–Z** (consulta clásica)
 *   2. **Flashcards** (tarjetas de repaso por rondas)
 *   3. **Memoria de parejas** (término ↔ definición)
 *   4. **Sopa de letras** (cuadrícula interactiva con pistas de definición)
 *   5. **Adivina la palabra** (Ahorcado amigable con teclado A–Z + Ñ)
 *   6. **Rosco de palabras** (estilo Pasapalabra con botón «Pasapalabra»)
 */
export function GlossaryStudyView({ terminos }: { terminos: TerminoDelGlosario[] }) {
  const [modo, setModo] = useState<ModoGlosario>("lista");

  if (terminos.length < 2) {
    return <GlossaryList terminos={terminos} />;
  }

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Modo de estudio y juegos del glosario"
        className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border/80 bg-muted/40 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={modo === "lista"}
          onClick={() => setModo("lista")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "lista"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <BookA className="size-4" aria-hidden="true" />
          Lista A–Z
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "tarjetas"}
          onClick={() => setModo("tarjetas")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "tarjetas"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Layers className="size-4 text-primary" aria-hidden="true" />
          Flashcards
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "memoria"}
          onClick={() => setModo("memoria")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "memoria"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Puzzle className="size-4 text-primary" aria-hidden="true" />
          Memoria
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "sopa"}
          onClick={() => setModo("sopa")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "sopa"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Grid3X3 className="size-4 text-primary" aria-hidden="true" />
          Sopa de letras
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "adivina"}
          onClick={() => setModo("adivina")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "adivina"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Keyboard className="size-4 text-primary" aria-hidden="true" />
          Adivina
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "rosco"}
          onClick={() => setModo("rosco")}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors sm:text-sm",
            modo === "rosco"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <CircleDot className="size-4 text-primary" aria-hidden="true" />
          Rosco
        </button>
      </div>

      {modo === "lista" && <GlossaryList terminos={terminos} />}
      {modo === "tarjetas" && (
        <PracticaFlashcards terminos={terminos} onVolverLista={() => setModo("lista")} />
      )}
      {modo === "memoria" && <JuegoMemoriaGlosario terminos={terminos} />}
      {modo === "sopa" && <JuegoSopaDeLetras terminos={terminos} />}
      {modo === "adivina" && <JuegoAdivinaGlosario terminos={terminos} />}
      {modo === "rosco" && <JuegoRoscoGlosario terminos={terminos} />}
    </div>
  );
}

function PracticaFlashcards({
  terminos,
  onVolverLista,
}: {
  terminos: TerminoDelGlosario[];
  onVolverLista: () => void;
}) {
  // Mapa tipado explícitamente (Regla 1 de AGENTS.md).
  const terminosPorId = new Map<string, TerminoDelGlosario>(
    terminos.map((t: TerminoDelGlosario) => [t.id, t])
  );

  const [baraja, setBaraja] = useState<EstadoBarajaFlashcards>(() =>
    crearBarajaFlashcards(terminos, { mezclar: false })
  );
  const [volteada, setVolteada] = useState(false);

  const completada = barajaCompletada(baraja);
  const porcentaje = porcentajeDominio(baraja);
  const idActual = baraja.cola[0] ?? null;
  const tarjetaActual = idActual ? (terminosPorId.get(idActual) ?? null) : null;

  const reiniciar = (mezclar: boolean) => {
    setBaraja(crearBarajaFlashcards(terminos, { mezclar }));
    setVolteada(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-semibold">
              Ronda {baraja.ronda}
            </Badge>
            <span className="text-sm font-semibold text-foreground tabular-nums">
              {baraja.dominados.length} de {baraja.totalOriginal} dominados ({porcentaje}%)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => reiniciar(true)}
              className="min-h-9 gap-1.5 text-xs font-semibold"
            >
              <Shuffle className="size-3.5" aria-hidden="true" />
              Mezclar
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => reiniciar(false)}
              className="min-h-9 gap-1.5 text-xs font-semibold text-muted-foreground"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reiniciar
            </Button>
          </div>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={porcentaje}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso de términos dominados"
        >
          <div
            className="h-full rounded-full bg-success transition-all duration-300"
            style={{ width: `${porcentaje}%` }}
          />
        </div>
      </div>

      {completada || !tarjetaActual ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-success-border bg-success-soft px-6 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-success/15 text-success">
            <Trophy className="size-7" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="font-heading text-2xl font-extrabold text-foreground">
              ¡Dominaste los {baraja.totalOriginal} términos del glosario!
            </h2>
            <p className="text-sm text-muted-foreground">
              Completado en {baraja.ronda} {baraja.ronda === 1 ? "ronda" : "rondas"}.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button type="button" onClick={() => reiniciar(true)} className="min-h-11 gap-2 font-bold">
              <Shuffle className="size-4" aria-hidden="true" />
              Practicar de nuevo (mezcladas)
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onVolverLista}
              className="min-h-11 gap-2 font-semibold"
            >
              <BookA className="size-4" aria-hidden="true" />
              Ver lista A–Z
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setVolteada((v) => !v)}
            aria-pressed={volteada}
            className={cn(
              "group flex min-h-72 w-full flex-col items-center justify-between rounded-3xl border-2 p-6 text-center transition-all sm:p-10",
              volteada
                ? "border-primary/50 bg-primary/5 shadow-sm"
                : "border-border/80 bg-card hover:border-primary/40 hover:shadow-sm"
            )}
          >
            <div className="flex w-full items-center justify-between text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/80 px-3 py-1">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                {volteada ? "Definición" : "Término"}
              </span>
              <span className="tabular-nums">Quedan {baraja.cola.length} en esta ronda</span>
            </div>

            <div className="my-6 max-w-2xl">
              {!volteada ? (
                <p className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  {tarjetaActual.termino}
                </p>
              ) : (
                <div className="space-y-3 text-left">
                  <p className="text-center text-xs font-bold tracking-wider text-primary uppercase">
                    {tarjetaActual.termino}
                  </p>
                  <div className="rounded-2xl border border-border/60 bg-card/90 p-5 text-base leading-relaxed">
                    <MarkdownContent contenido={tarjetaActual.definicion} />
                  </div>
                </div>
              )}
            </div>

            <p className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
              {volteada
                ? "Toca la tarjeta para volver al término, o elige abajo si ya la dominas."
                : "Piensa qué significa y toca la tarjeta para ver la definición."}
            </p>
          </button>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setBaraja((prev) => marcarTarjetaParaRepasar(prev));
                setVolteada(false);
              }}
              className="min-h-12 gap-2 rounded-2xl border-warning/40 text-sm font-bold hover:bg-warning/10"
            >
              <RotateCcw className="size-4 text-warning" aria-hidden="true" />
              Repasar luego
            </Button>
            <Button
              type="button"
              size="lg"
              onClick={() => {
                setBaraja((prev) => marcarTarjetaDominada(prev));
                setVolteada(false);
              }}
              className="min-h-12 gap-2 rounded-2xl bg-success text-sm font-bold text-white hover:bg-success/90"
            >
              <CheckCircle2 className="size-4" aria-hidden="true" />
              ¡Ya me la sé!
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * US80 — Juego interactivo de Memoria de parejas (término ↔ definición).
 */
function JuegoMemoriaGlosario({ terminos }: { terminos: TerminoDelGlosario[] }) {
  const [cartas, setCartas] = useState<CartaMemoria[]>(() =>
    crearCartasMemoria(terminos, { maxPares: 6 })
  );
  const [abiertasIds, setAbiertasIds] = useState<string[]>([]);
  const [encontradosPares, setEncontradosPares] = useState<string[]>([]);
  const [movimientos, setMovimientos] = useState(0);

  const totalPares = Math.floor(cartas.length / 2);
  const ganado = totalPares > 0 && encontradosPares.length === totalPares;

  const reiniciar = () => {
    setCartas(crearCartasMemoria(terminos, { maxPares: 6 }));
    setAbiertasIds([]);
    setEncontradosPares([]);
    setMovimientos(0);
  };

  const tocarCarta = (carta: CartaMemoria) => {
    if (encontradosPares.includes(carta.parId)) return;
    if (abiertasIds.includes(carta.cartaId)) return;

    // Si ya había 2 cartas distintas abiertas, el nuevo clic inicia un nuevo intento.
    if (abiertasIds.length >= 2) {
      setAbiertasIds([carta.cartaId]);
      return;
    }

    const nuevasAbiertas = [...abiertasIds, carta.cartaId];
    setAbiertasIds(nuevasAbiertas);

    if (nuevasAbiertas.length === 2) {
      setMovimientos((m) => m + 1);
      const primera = cartas.find((c) => c.cartaId === nuevasAbiertas[0]);
      if (primera && primera.parId === carta.parId) {
        setEncontradosPares((prev) => [...prev, carta.parId]);
        setAbiertasIds([]);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-bold text-foreground">
            Memoria de parejas · encuentra cada término con su definición
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Parejas encontradas: <strong className="text-foreground">{encontradosPares.length}</strong>{" "}
            de {totalPares} · Intentos: <strong className="text-foreground">{movimientos}</strong>
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={reiniciar}
          className="min-h-9 gap-1.5 text-xs font-semibold"
        >
          <Shuffle className="size-3.5" aria-hidden="true" />
          Nueva partida
        </Button>
      </div>

      {ganado ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-success-border bg-success-soft px-6 py-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-success/15 text-success">
            <Trophy className="size-7" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="font-heading text-2xl font-extrabold text-foreground">
              ¡Completaste todas las parejas!
            </h2>
            <p className="text-sm text-muted-foreground">
              Encontraste los {totalPares} pares en {movimientos} intentos.
            </p>
          </div>
          <Button type="button" onClick={reiniciar} className="min-h-11 gap-2 font-bold">
            <Shuffle className="size-4" aria-hidden="true" />
            Jugar otra vez
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {cartas.map((carta, idx) => {
            const resuelta = encontradosPares.includes(carta.parId);
            const visible = resuelta || abiertasIds.includes(carta.cartaId);

            return (
              <button
                key={carta.cartaId}
                type="button"
                onClick={() => tocarCarta(carta)}
                disabled={resuelta}
                aria-pressed={visible}
                className={cn(
                  "flex min-h-32 flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-all",
                  resuelta
                    ? "border-success-border bg-success-soft text-foreground"
                    : visible
                      ? "border-primary bg-primary/10 text-foreground shadow-xs"
                      : "border-border/80 bg-card hover:border-primary/40 hover:bg-muted/30"
                )}
              >
                {!visible ? (
                  <div className="flex flex-col items-center gap-1 text-muted-foreground">
                    <Puzzle className="size-5 text-primary/70" aria-hidden="true" />
                    <span className="font-mono text-xs font-bold">#{idx + 1}</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold tracking-wider text-primary uppercase">
                      {carta.tipo === "termino" ? "Término" : "Definición"}
                    </span>
                    <p
                      className={cn(
                        "leading-snug",
                        carta.tipo === "termino"
                          ? "font-heading text-sm font-extrabold"
                          : "text-xs text-foreground/90"
                      )}
                    >
                      {carta.texto}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * US80 — Sopa de letras interactiva generada desde el glosario del curso.
 * Selección en 2 toques (primera letra -> última letra) cómoda en celular y PC.
 */
function JuegoSopaDeLetras({ terminos }: { terminos: TerminoDelGlosario[] }) {
  const [tablero, setTablero] = useState<TableroSopaDeLetras>(() =>
    generarSopaDeLetras(terminos, { maxPalabras: 6 })
  );
  const [inicio, setInicio] = useState<CoordenadaSopa | null>(null);
  const [encontradasIds, setEncontradasIds] = useState<string[]>([]);
  const [ultimoHallazgo, setUltimoHallazgo] = useState<{
    termino: string;
    definicion: string;
  } | null>(null);

  const reiniciar = () => {
    setTablero(generarSopaDeLetras(terminos, { maxPalabras: 6 }));
    setInicio(null);
    setEncontradasIds([]);
    setUltimoHallazgo(null);
  };

  if (tablero.palabras.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 text-center text-sm text-muted-foreground">
        No hay suficientes términos cortos en el glosario para armar una sopa de letras.
      </div>
    );
  }

  const celdasEncontradas = new Set<string>();
  for (const p of tablero.palabras) {
    if (!encontradasIds.includes(p.id)) continue;
    for (const c of p.celdas) {
      celdasEncontradas.add(`${c.fila},${c.col}`);
    }
  }

  const completada = encontradasIds.length === tablero.palabras.length;

  const tocarCelda = (fila: number, col: number) => {
    if (completada) return;

    if (!inicio) {
      setInicio({ fila, col });
      return;
    }

    if (inicio.fila === fila && inicio.col === col) {
      setInicio(null);
      return;
    }

    const tramo = celdasEnLinea(inicio, { fila, col });
    if (!tramo) {
      // Si tocó una diagonal, reinicia el punto de inicio ahí para no frustrar.
      setInicio({ fila, col });
      return;
    }

    const hallada = verificarSeleccionSopa(tablero.palabras, encontradasIds, tramo);
    if (hallada) {
      setEncontradasIds((prev) => [...prev, hallada.id]);
      setUltimoHallazgo({ termino: hallada.terminoOriginal, definicion: hallada.definicion });
      setInicio(null);
    } else {
      setInicio({ fila, col });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-bold text-foreground">
            Sopa de letras · toca la primera letra y luego la última de cada palabra
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Encontradas: <strong className="text-foreground">{encontradasIds.length}</strong> de{" "}
            {tablero.palabras.length} (en horizontal o vertical)
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={reiniciar}
          className="min-h-9 gap-1.5 text-xs font-semibold"
        >
          <Shuffle className="size-3.5" aria-hidden="true" />
          Nueva sopa
        </Button>
      </div>

      {ultimoHallazgo && (
        <div
          role="status"
          className="rounded-2xl border border-success-border bg-success-soft px-4 py-3 text-xs text-foreground"
        >
          <strong className="text-success">¡Encontraste «{ultimoHallazgo.termino}»!</strong>{" "}
          {ultimoHallazgo.definicion}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Cuadrícula de letras */}
        <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card p-4 lg:col-span-7">
          <div
            className="mx-auto grid gap-1"
            style={{
              gridTemplateColumns: `repeat(${tablero.tamano}, minmax(1.8rem, 2.5rem))`,
              width: "fit-content",
            }}
          >
            {tablero.cuadricula.map((fila, fIdx) =>
              fila.map((letra, cIdx) => {
                const clave = `${fIdx},${cIdx}`;
                const esInicio = inicio?.fila === fIdx && inicio?.col === cIdx;
                const esHallada = celdasEncontradas.has(clave);

                return (
                  <button
                    key={clave}
                    type="button"
                    onClick={() => tocarCelda(fIdx, cIdx)}
                    aria-label={`Fila ${fIdx + 1}, columna ${cIdx + 1}, letra ${letra}`}
                    className={cn(
                      "flex aspect-square items-center justify-center rounded-lg border font-mono text-xs font-extrabold transition-colors sm:text-sm",
                      esInicio
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : esHallada
                          ? "border-success-border bg-success-soft text-success"
                          : "border-border/60 bg-background text-foreground hover:border-primary/50 hover:bg-primary/10"
                    )}
                  >
                    {letra}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Lista de palabras por encontrar */}
        <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-5 lg:col-span-5">
          <h3 className="font-heading text-sm font-bold text-foreground">
            Palabras a encontrar ({encontradasIds.length}/{tablero.palabras.length})
          </h3>

          <ul className="space-y-2">
            {tablero.palabras.map((p) => {
              const lista = encontradasIds.includes(p.id);
              return (
                <li
                  key={p.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs",
                    lista
                      ? "border-success-border bg-success-soft text-success"
                      : "border-border/70 bg-background text-foreground"
                  )}
                >
                  <span className={cn("font-mono font-bold tracking-wide", lista && "line-through")}>
                    {p.palabra}
                  </span>
                  {lista ? (
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="truncate text-[11px] text-muted-foreground">
                      {p.terminoOriginal}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          {completada && (
            <div className="space-y-2 rounded-2xl border border-success-border bg-success-soft p-4 text-center">
              <p className="font-heading text-sm font-extrabold text-success">
                ¡Sopa completada al 100 %!
              </p>
              <Button type="button" size="sm" onClick={reiniciar} className="gap-1.5 font-bold">
                <Shuffle className="size-3.5" aria-hidden="true" />
                Generar otra sopa
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
