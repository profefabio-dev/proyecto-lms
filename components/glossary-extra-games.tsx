"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Flame,
  HelpCircle,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import type { TerminoDelGlosario } from "@/lib/glosario";
import {
  ALFABETO_ESPANOL,
  MAX_ERRORES_ADIVINA,
  evaluarAdivina,
  prepararRetosAdivina,
  prepararRosco,
  respuestaRoscoEsCorrecta,
  type ItemRosco,
  type RetoAdivina,
} from "@/lib/juegos-glosario-extra";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * US82 (27/12/2026) — Dos juegos automáticos adicionales del Glosario del curso
 * (sin IA ni migraciones):
 *   1. `JuegoAdivinaGlosario`: Ahorcado amigable (A–Z + Ñ, 6 intentos).
 *   2. `JuegoRoscoGlosario`: Rosco de palabras estilo Pasapalabra con botón
 *      «Pasapalabra» para dejar una letra para segunda vuelta.
 */

function mezclarLista<T>(lista: readonly T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function JuegoAdivinaGlosario({ terminos }: { terminos: TerminoDelGlosario[] }) {
  const [retos, setRetos] = useState<RetoAdivina[]>(() =>
    mezclarLista(prepararRetosAdivina(terminos))
  );
  const [indice, setIndice] = useState(0);
  const [letrasProbadas, setLetrasProbadas] = useState<string[]>([]);
  const [ganadas, setGanadas] = useState(0);
  const [jugadas, setJugadas] = useState(0);

  if (retos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 text-center text-sm text-muted-foreground">
        Este glosario aún no tiene términos adecuados para «Adivina la palabra» (deben tener entre
        3 y 22 letras).
      </div>
    );
  }

  const retoActual = retos[indice] ?? retos[0];
  const conjuntoLetras = new Set<string>(letrasProbadas);
  const estado = evaluarAdivina(retoActual.palabraObjetivo, conjuntoLetras);
  const vidasRestantes = Math.max(0, MAX_ERRORES_ADIVINA - estado.errores);
  const rondaTerminada = estado.ganado || estado.perdido;
  const esUltima = indice + 1 >= retos.length;

  const probarLetra = (letra: string) => {
    if (rondaTerminada || conjuntoLetras.has(letra)) return;
    const siguientes = [...letrasProbadas, letra];
    setLetrasProbadas(siguientes);

    const nuevoEstado = evaluarAdivina(retoActual.palabraObjetivo, new Set<string>(siguientes));
    if (nuevoEstado.ganado) {
      setGanadas((g) => g + 1);
      setJugadas((j) => j + 1);
    } else if (nuevoEstado.perdido) {
      setJugadas((j) => j + 1);
    }
  };

  const siguientePalabra = () => {
    if (esUltima) {
      setRetos(mezclarLista(prepararRetosAdivina(terminos)));
      setIndice(0);
      setLetrasProbadas([]);
      setGanadas(0);
      setJugadas(0);
      return;
    }
    setIndice((i) => i + 1);
    setLetrasProbadas([]);
  };

  const reiniciarTodo = () => {
    setRetos(mezclarLista(prepararRetosAdivina(terminos)));
    setIndice(0);
    setLetrasProbadas([]);
    setGanadas(0);
    setJugadas(0);
  };

  return (
    <div className="space-y-5">
      {/* Cabecera de marcador y vidas */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-bold text-foreground">
            Adivina la palabra · destapa letras usando la pista del glosario
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Palabra <strong className="text-foreground">{indice + 1}</strong> de {retos.length} ·
            Acertadas: <strong className="text-success">{ganadas}</strong>/{jugadas}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-muted/30 px-3 py-1.5 text-xs font-bold"
            aria-label={`Intentos restantes: ${vidasRestantes} de ${MAX_ERRORES_ADIVINA}`}
          >
            <Flame
              className={cn(
                "size-4",
                vidasRestantes <= 2 ? "text-destructive" : "text-duo-gold"
              )}
              aria-hidden="true"
            />
            <span className="tabular-nums">
              {vidasRestantes}/{MAX_ERRORES_ADIVINA} intentos
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={reiniciarTodo}
            className="min-h-9 gap-1.5 text-xs font-semibold"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Nueva partida
          </Button>
        </div>
      </div>

      {/* Tarjeta principal del reto */}
      <div className="space-y-6 rounded-3xl border border-border/80 bg-card p-5 sm:p-7">
        {/* Pista */}
        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4">
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-primary uppercase">
            <HelpCircle className="size-3.5" aria-hidden="true" />
            Pista del glosario
          </p>
          <p className="text-sm leading-relaxed text-foreground">{retoActual.pista}</p>
        </div>

        {/* Barra de energía de intentos */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: MAX_ERRORES_ADIVINA }).map((_, idx) => (
            <div
              key={`vida-${idx}`}
              className={cn(
                "h-2 flex-1 rounded-full transition-colors",
                idx < vidasRestantes
                  ? vidasRestantes <= 2
                    ? "bg-destructive"
                    : "bg-primary"
                  : "bg-muted"
              )}
            />
          ))}
        </div>

        {/* Casillas de la palabra */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 py-2"
          aria-live="polite"
        >
          {estado.mascara.map((caracter, idx) =>
            caracter === " " ? (
              <span key={`esp-${idx}`} className="w-4 sm:w-6" aria-hidden="true" />
            ) : (
              <span
                key={`casilla-${idx}`}
                className={cn(
                  "flex h-11 w-9 items-center justify-center rounded-xl border-2 font-mono text-lg font-extrabold sm:h-12 sm:w-11 sm:text-xl",
                  estado.ganado
                    ? "border-success bg-success-soft text-success"
                    : estado.perdido
                      ? "border-destructive/50 bg-destructive/10 text-destructive"
                      : caracter !== "_"
                        ? "border-primary/60 bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground"
                )}
              >
                {estado.perdido ? retoActual.palabraObjetivo[idx] : caracter === "_" ? "" : caracter}
              </span>
            )
          )}
        </div>

        {/* Resultado de la palabra o teclado español A–Z + Ñ */}
        {rondaTerminada ? (
          <div
            role="status"
            className={cn(
              "flex flex-col items-center gap-3 rounded-2xl border p-5 text-center",
              estado.ganado
                ? "border-success-border bg-success-soft"
                : "border-destructive/40 bg-destructive/10"
            )}
          >
            {estado.ganado ? (
              <CheckCircle2 className="size-8 text-success" aria-hidden="true" />
            ) : (
              <XCircle className="size-8 text-destructive" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <p className="font-heading text-lg font-extrabold text-foreground">
                {estado.ganado
                  ? `¡Excelente! Era «${retoActual.terminoOriginal}»`
                  : `Se acabaron los intentos · Era «${retoActual.terminoOriginal}»`}
              </p>
              <p className="text-xs text-muted-foreground">
                {esUltima
                  ? `Terminaste el recorrido con ${ganadas} de ${retos.length} palabras descubiertas.`
                  : "Continúa con la siguiente palabra del glosario."}
              </p>
            </div>
            <Button
              type="button"
              onClick={siguientePalabra}
              className="min-h-10 gap-2 font-bold"
            >
              {esUltima ? (
                <>
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Jugar otra ronda
                </>
              ) : (
                <>
                  Siguiente palabra
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        ) : (
          <div
            className="mx-auto flex max-w-2xl flex-wrap justify-center gap-1.5"
            role="group"
            aria-label="Teclado de letras del abecedario español"
          >
            {ALFABETO_ESPANOL.map((letra) => {
              const usada = conjuntoLetras.has(letra);
              const estaEnPalabra = usada && retoActual.palabraObjetivo.includes(letra);
              return (
                <button
                  key={letra}
                  type="button"
                  disabled={usada}
                  onClick={() => probarLetra(letra)}
                  className={cn(
                    "flex h-10 w-9 items-center justify-center rounded-xl border font-mono text-sm font-extrabold transition-colors sm:w-10",
                    !usada &&
                      "border-border bg-background text-foreground hover:border-primary hover:bg-primary/10",
                    estaEnPalabra && "border-success bg-success-soft text-success",
                    usada &&
                      !estaEnPalabra &&
                      "border-border/50 bg-muted/50 text-muted-foreground/50 line-through"
                  )}
                >
                  {letra}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

type EstadoLetraRosco = "pendiente" | "pasada" | "correcta" | "incorrecta";

export function JuegoRoscoGlosario({ terminos }: { terminos: TerminoDelGlosario[] }) {
  const [items] = useState<ItemRosco[]>(() => prepararRosco(terminos));
  const [estados, setEstados] = useState<Record<string, EstadoLetraRosco>>({});
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [respuesta, setRespuesta] = useState("");
  const [mensaje, setMensaje] = useState<{ tipo: "ok" | "error" | "paso"; texto: string } | null>(
    null
  );

  if (items.length < 2) {
    return (
      <div className="rounded-2xl border border-dashed border-border/80 bg-card/60 p-8 text-center text-sm text-muted-foreground">
        El Rosco necesita al menos 2 términos que empiecen con letras distintas en el glosario.
      </div>
    );
  }

  const estadoDe = (id: string): EstadoLetraRosco => estados[id] ?? "pendiente";

  const buscarSiguientePendiente = (
    desde: number,
    mapa: Record<string, EstadoLetraRosco>
  ): number => {
    for (let paso = 1; paso <= items.length; paso += 1) {
      const candidato = (desde + paso) % items.length;
      const st = mapa[items[candidato].id] ?? "pendiente";
      if (st === "pendiente" || st === "pasada") return candidato;
    }
    return -1;
  };

  const correctas = items.filter((it) => estadoDe(it.id) === "correcta").length;
  const incorrectas = items.filter((it) => estadoDe(it.id) === "incorrecta").length;
  const resueltas = correctas + incorrectas;
  const terminado = resueltas === items.length;
  const itemActual = items[indiceActivo] ?? items[0];

  const enviarRespuesta = (e: React.FormEvent) => {
    e.preventDefault();
    if (terminado || respuesta.trim().length === 0) return;

    const acierto = respuestaRoscoEsCorrecta(respuesta, itemActual.terminoOriginal);
    const nuevoEstado: EstadoLetraRosco = acierto ? "correcta" : "incorrecta";
    const siguienteMapa: Record<string, EstadoLetraRosco> = {
      ...estados,
      [itemActual.id]: nuevoEstado,
    };

    setEstados(siguienteMapa);
    setRespuesta("");
    setMensaje(
      acierto
        ? { tipo: "ok", texto: `¡Correcto con la ${itemActual.letra}! «${itemActual.terminoOriginal}».` }
        : {
            tipo: "error",
            texto: `Con la ${itemActual.letra} era «${itemActual.terminoOriginal}».`,
          }
    );

    const siguienteIdx = buscarSiguientePendiente(indiceActivo, siguienteMapa);
    if (siguienteIdx !== -1) {
      setIndiceActivo(siguienteIdx);
    }
  };

  const pasarPalabra = () => {
    if (terminado) return;
    const siguienteMapa: Record<string, EstadoLetraRosco> = {
      ...estados,
      [itemActual.id]: "pasada",
    };
    setEstados(siguienteMapa);
    setRespuesta("");
    setMensaje({
      tipo: "paso",
      texto: `Pasapalabra en la letra ${itemActual.letra}: volverá en la siguiente vuelta.`,
    });
    const siguienteIdx = buscarSiguientePendiente(indiceActivo, siguienteMapa);
    if (siguienteIdx !== -1) {
      setIndiceActivo(siguienteIdx);
    }
  };

  const reiniciar = () => {
    setEstados({});
    setIndiceActivo(0);
    setRespuesta("");
    setMensaje(null);
  };

  return (
    <div className="space-y-5">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card p-4">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-bold text-foreground">
            Rosco de palabras · responde cada concepto por su letra inicial
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            Aciertos: <strong className="text-success">{correctas}</strong> · Fallos:{" "}
            <strong className="text-destructive">{incorrectas}</strong> · Restantes:{" "}
            <strong className="text-foreground">{items.length - resueltas}</strong>
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={reiniciar}
          className="min-h-9 gap-1.5 text-xs font-semibold"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reiniciar rosco
        </Button>
      </div>

      {/* Corona visual de letras */}
      <div
        className="flex flex-wrap items-center justify-center gap-2 rounded-3xl border border-border/80 bg-card p-5"
        aria-label="Letras del rosco"
      >
        {items.map((it, idx) => {
          const st = estadoDe(it.id);
          const activa = !terminado && idx === indiceActivo;
          const seleccionable = st === "pendiente" || st === "pasada";

          return (
            <button
              key={it.id}
              type="button"
              disabled={!seleccionable}
              onClick={() => {
                if (!seleccionable) return;
                setIndiceActivo(idx);
                setRespuesta("");
              }}
              aria-current={activa ? "step" : undefined}
              className={cn(
                "flex size-10 items-center justify-center rounded-full border-2 font-heading text-sm font-extrabold transition-all sm:size-11",
                st === "correcta" && "border-success bg-success text-white",
                st === "incorrecta" && "border-destructive bg-destructive text-white",
                st === "pasada" &&
                  !activa &&
                  "border-duo-gold bg-duo-gold/15 text-foreground hover:border-primary",
                st === "pendiente" &&
                  !activa &&
                  "border-border bg-background text-foreground hover:border-primary/60",
                activa &&
                  "scale-110 border-primary bg-primary text-primary-foreground shadow-sm ring-4 ring-primary/20"
              )}
            >
              {it.letra}
            </button>
          );
        })}
      </div>

      {mensaje && (
        <div
          role="status"
          className={cn(
            "rounded-2xl border px-4 py-2.5 text-xs font-semibold",
            mensaje.tipo === "ok" && "border-success-border bg-success-soft text-success",
            mensaje.tipo === "error" && "border-destructive/40 bg-destructive/10 text-destructive",
            mensaje.tipo === "paso" && "border-duo-gold/40 bg-duo-gold/10 text-foreground"
          )}
        >
          {mensaje.texto}
        </div>
      )}

      {terminado ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-success-border bg-success-soft px-6 py-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-success/15 text-success">
            <Trophy className="size-7" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="font-heading text-2xl font-extrabold text-foreground">
              ¡Rosco completado! {correctas} de {items.length} aciertos
            </h2>
            <p className="text-sm text-muted-foreground">
              {correctas === items.length
                ? "¡Puntuación perfecta! Dominas todo el vocabulario del curso."
                : "Puedes reiniciar el rosco para mejorar tu puntaje."}
            </p>
          </div>
          <Button type="button" onClick={reiniciar} className="min-h-11 gap-2 font-bold">
            <RotateCcw className="size-4" aria-hidden="true" />
            Jugar de nuevo
          </Button>
        </div>
      ) : (
        <form
          onSubmit={enviarRespuesta}
          className="space-y-4 rounded-3xl border border-border/80 bg-card p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1 bg-primary text-xs font-bold text-primary-foreground">
              <CircleDot className="size-3.5" aria-hidden="true" />
              Empieza por la {itemActual.letra}
            </Badge>
            <span className="text-xs text-muted-foreground">
              No te preocupes por tildes o mayúsculas.
            </span>
          </div>

          <p className="text-base leading-relaxed font-medium text-foreground">
            {itemActual.pista}
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              type="text"
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
              placeholder={`Escribe el término que empieza por ${itemActual.letra}...`}
              aria-label={`Respuesta para la letra ${itemActual.letra}`}
              autoComplete="off"
              className="h-11 flex-1 text-sm"
            />
            <div className="flex gap-2">
              <Button type="submit" className="min-h-11 gap-1.5 px-5 font-bold">
                <Sparkles className="size-4" aria-hidden="true" />
                Responder
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={pasarPalabra}
                className="min-h-11 gap-1.5 font-semibold"
              >
                <SkipForward className="size-4" aria-hidden="true" />
                Pasapalabra
              </Button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
