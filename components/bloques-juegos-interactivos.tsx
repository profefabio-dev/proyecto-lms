"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Columns3,
  Link2,
  ListOrdered,
  Puzzle,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ordenDesordenadoDeterminista,
  type CategoriaClasificar,
  type ParRelacionar,
  type SegmentoCompletar,
} from "@/lib/bloques-de-leccion";
import { cn } from "@/lib/utils";

/**
 * US81 (Fase A3) — 4 bloques interactivos tipo Hot Potatoes / Educaplay
 * embebidos dentro de cualquier lección de texto:
 *   1. `BloqueRelacionar` (JMatch): emparejar columna izquierda y derecha.
 *   2. `BloqueCompletar` (JCloze): completar huecos con banco de palabras.
 *   3. `BloqueOrdenar` (JMix): ordenar pasos de un proceso o secuencia.
 *   4. `BloqueClasificar` (Wordwall / Educaplay): ubicar fichas en categorías.
 *
 * Igual que `BloquePregunta` (US56-B), son actividades formativas de práctica
 * inmediata dentro de la lectura: no ponen nota ni sustituyen a `Quizzes`,
 * por eso son 100% locales en el navegador y se pueden reintentar cuantas veces
 * quiera el estudiante.
 */

export function BloqueRelacionar({
  titulo,
  pares,
}: {
  titulo: string;
  pares: ParRelacionar[];
}) {
  const ordenDerecha = ordenDesordenadoDeterminista(
    pares.length,
    `rel:${titulo}:${pares.map((p) => p.derecha).join("|")}`
  );

  const [izquierdaActiva, setIzquierdaActiva] = useState<number | null>(null);
  // emparejados[indiceIzquierda] = indiceDerechaOriginal
  const [emparejados, setEmparejados] = useState<Record<number, number>>({});
  const [comprobado, setComprobado] = useState(false);

  const totalEmparejados = Object.keys(emparejados).length;
  const aciertos = pares.reduce(
    (acc, _, idx) => acc + (emparejados[idx] === idx ? 1 : 0),
    0
  );
  const perfecto = comprobado && aciertos === pares.length;

  const elegirDerecha = (indiceDerechaOriginal: number) => {
    if (comprobado || izquierdaActiva === null) return;

    setEmparejados((prev) => {
      const siguiente: Record<number, number> = {};
      for (const [k, v] of Object.entries(prev)) {
        const izq = Number(k);
        // Liberamos esa opción derecha si ya estaba asignada a otro término
        if (v !== indiceDerechaOriginal) {
          siguiente[izq] = v;
        }
      }
      siguiente[izquierdaActiva] = indiceDerechaOriginal;
      return siguiente;
    });
    setIzquierdaActiva(null);
  };

  const reiniciar = () => {
    setIzquierdaActiva(null);
    setEmparejados({});
    setComprobado(false);
  };

  // Mapa inverso: qué número izquierdo (1..N) está unido a cada opción derecha
  const izquierdaPorDerecha = new Map<number, number>();
  for (const [izqStr, der] of Object.entries(emparejados)) {
    izquierdaPorDerecha.set(der, Number(izqStr));
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[var(--tipo-lectura)]/35 bg-[var(--tipo-lectura)]/5 p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--tipo-lectura)] uppercase">
          <Link2 className="size-4" aria-hidden="true" />
          Relacionar columnas · JMatch
        </p>
        <span className="text-[11px] font-medium text-muted-foreground">
          {totalEmparejados}/{pares.length} parejas
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground sm:text-lg">{titulo}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Toca un concepto a la izquierda y luego su pareja correspondiente a la derecha.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {/* Columna izquierda */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
            Conceptos
          </p>
          {pares.map((par, idx) => {
            const seleccionado = izquierdaActiva === idx;
            const asignado = emparejados[idx] !== undefined;
            const esCorrecto = comprobado && emparejados[idx] === idx;
            const esIncorrecto = comprobado && emparejados[idx] !== idx;

            return (
              <button
                key={`izq-${idx}-${par.izquierda}`}
                type="button"
                disabled={comprobado}
                onClick={() => setIzquierdaActiva(seleccionado ? null : idx)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                  "border-border/70 bg-card/80 text-foreground",
                  !comprobado && "hover:border-primary/60",
                  seleccionado && "border-primary bg-primary/15 ring-2 ring-primary/30",
                  asignado && !seleccionado && !comprobado && "border-primary/40 bg-primary/5",
                  esCorrecto && "border-success/70 bg-success/10",
                  esIncorrecto && "border-destructive/60 bg-destructive/10"
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold",
                    esCorrecto
                      ? "bg-success text-white"
                      : esIncorrecto
                        ? "bg-destructive text-white"
                        : seleccionado || asignado
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                  )}
                >
                  {idx + 1}
                </span>
                <span className="flex-1 font-medium">{par.izquierda}</span>
                {asignado && !comprobado && (
                  <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                    Unido
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Columna derecha desordenada */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
            Definiciones / Parejas
          </p>
          {ordenDerecha.map((indiceOriginal, posVisual) => {
            const par = pares[indiceOriginal];
            const letra = String.fromCharCode(65 + posVisual);
            const unidoCon = izquierdaPorDerecha.get(indiceOriginal);
            const esCorrecto = comprobado && unidoCon === indiceOriginal;
            const esIncorrecto =
              comprobado && unidoCon !== undefined && unidoCon !== indiceOriginal;

            return (
              <button
                key={`der-${indiceOriginal}-${par.derecha}`}
                type="button"
                disabled={comprobado || izquierdaActiva === null}
                onClick={() => elegirDerecha(indiceOriginal)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors",
                  "border-border/70 bg-card/80 text-foreground",
                  !comprobado && izquierdaActiva !== null && "cursor-pointer hover:border-primary",
                  !comprobado && izquierdaActiva === null && "cursor-default",
                  unidoCon !== undefined && !comprobado && "border-primary/45 bg-primary/5",
                  esCorrecto && "border-success/70 bg-success/10",
                  esIncorrecto && "border-destructive/60 bg-destructive/10"
                )}
              >
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold",
                    esCorrecto
                      ? "bg-success text-white"
                      : esIncorrecto
                        ? "bg-destructive text-white"
                        : unidoCon !== undefined
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                  )}
                >
                  {unidoCon !== undefined ? unidoCon + 1 : letra}
                </span>
                <span className="flex-1">{par.derecha}</span>
                {esCorrecto && <Check className="size-4 shrink-0 text-success" />}
                {esIncorrecto && <X className="size-4 shrink-0 text-destructive" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!comprobado ? (
          <Button
            type="button"
            size="sm"
            disabled={totalEmparejados < pares.length}
            onClick={() => setComprobado(true)}
          >
            Comprobar parejas
          </Button>
        ) : (
          <Button type="button" size="sm" variant="outline" onClick={reiniciar}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Intentar de nuevo
          </Button>
        )}

        <p
          aria-live="polite"
          className={cn(
            "text-sm font-semibold",
            perfecto && "text-success",
            comprobado && !perfecto && "text-warning"
          )}
        >
          {comprobado
            ? perfecto
              ? `¡Excelente! Acertaste las ${pares.length} parejas.`
              : `Acertaste ${aciertos} de ${pares.length}. Revisa las marcadas en rojo e intenta de nuevo.`
            : ""}
        </p>
      </div>
    </section>
  );
}

export function BloqueCompletar({
  titulo,
  segmentos,
  respuestas,
}: {
  titulo: string;
  segmentos: SegmentoCompletar[];
  respuestas: string[];
}) {
  const ordenBanco = ordenDesordenadoDeterminista(
    respuestas.length,
    `cloze:${titulo}:${respuestas.join("|")}`
  );

  // elegidas[indiceHueco] = indiceOriginalEnRespuestas | null
  const [elegidas, setElegidas] = useState<(number | null)[]>(() =>
    Array.from({ length: respuestas.length }, () => null)
  );
  const [huecoActivo, setHuecoActivo] = useState<number>(0);
  const [comprobado, setComprobado] = useState(false);

  const llenos = elegidas.filter((v) => v !== null).length;
  const aciertos = elegidas.reduce<number>((acc, indiceBanco, idxHueco) => {
    if (indiceBanco === null) return acc;
    const palabraElegida = respuestas[indiceBanco];
    return (
      acc +
      (palabraElegida.toLowerCase() === respuestas[idxHueco].toLowerCase() ? 1 : 0)
    );
  }, 0);
  const perfecto = comprobado && aciertos === respuestas.length;

  const elegirPalabraDelBanco = (indiceBanco: number) => {
    if (comprobado) return;
    const destino =
      elegidas[huecoActivo] === null
        ? huecoActivo
        : elegidas.findIndex((v) => v === null);
    if (destino === -1) return;

    const siguientes = [...elegidas];
    siguientes[destino] = indiceBanco;
    setElegidas(siguientes);

    const proximoVacio = siguientes.findIndex((v) => v === null);
    if (proximoVacio !== -1) {
      setHuecoActivo(proximoVacio);
    }
  };

  const limpiarHueco = (indiceHueco: number) => {
    if (comprobado) return;
    if (elegidas[indiceHueco] !== null) {
      const siguientes = [...elegidas];
      siguientes[indiceHueco] = null;
      setElegidas(siguientes);
    }
    setHuecoActivo(indiceHueco);
  };

  const reiniciar = () => {
    setElegidas(Array.from({ length: respuestas.length }, () => null));
    setHuecoActivo(0);
    setComprobado(false);
  };

  return (
    <section className="not-prose my-8 rounded-2xl border border-primary/35 bg-primary/5 p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
          <Puzzle className="size-4" aria-hidden="true" />
          Completar huecos · JCloze
        </p>
        <span className="text-[11px] font-medium text-muted-foreground">
          {llenos}/{respuestas.length} completados
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground sm:text-lg">{titulo}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Toca una palabra del banco para llenar el espacio resaltado. Toca un espacio lleno si
        quieres cambiarlo.
      </p>

      {/* Texto con huecos interactivos */}
      <div className="mt-4 rounded-xl border border-border/70 bg-card/90 p-4 text-sm leading-8 text-foreground whitespace-pre-line">
        {segmentos.map((seg, idx) => {
          if (seg.tipo === "texto") {
            return <span key={`txt-${idx}`}>{seg.valor}</span>;
          }

          const valorIdx = elegidas[seg.indice];
          const palabra = valorIdx !== null ? respuestas[valorIdx] : null;
          const esActivo = !comprobado && huecoActivo === seg.indice;
          const correcto =
            comprobado &&
            palabra !== null &&
            palabra.toLowerCase() === seg.respuesta.toLowerCase();
          const incorrecto = comprobado && !correcto;

          return (
            <button
              key={`hueco-${seg.indice}`}
              type="button"
              disabled={comprobado}
              onClick={() => limpiarHueco(seg.indice)}
              aria-label={`Espacio ${seg.indice + 1}${palabra ? `: ${palabra}` : " vacío"}`}
              className={cn(
                "mx-1 inline-flex min-h-7 min-w-24 items-center justify-center rounded-lg border-2 border-dashed px-2.5 py-0.5 align-baseline text-sm font-bold transition-colors",
                !palabra && !esActivo && "border-border bg-muted/40 text-muted-foreground",
                !palabra && esActivo && "border-primary bg-primary/15 text-primary",
                palabra && !comprobado && "border-solid border-primary/70 bg-primary/10 text-foreground",
                correcto && "border-solid border-success bg-success/15 text-success",
                incorrecto && "border-solid border-destructive bg-destructive/15 text-destructive"
              )}
            >
              {palabra ?? `___ (${seg.indice + 1})`}
            </button>
          );
        })}
      </div>

      {/* Banco de palabras */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
          Banco:
        </span>
        {ordenBanco.map((indiceOriginal) => {
          const usada = elegidas.includes(indiceOriginal);
          return (
            <button
              key={`banco-${indiceOriginal}`}
              type="button"
              disabled={comprobado || usada}
              onClick={() => elegirPalabraDelBanco(indiceOriginal)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors",
                usada
                  ? "border-border/50 bg-muted/30 text-muted-foreground/50 line-through"
                  : "border-primary/40 bg-card text-foreground hover:border-primary hover:bg-primary/10"
              )}
            >
              {respuestas[indiceOriginal]}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!comprobado ? (
          <Button
            type="button"
            size="sm"
            disabled={llenos < respuestas.length}
            onClick={() => setComprobado(true)}
          >
            Comprobar
          </Button>
        ) : (
          <Button type="button" size="sm" variant="outline" onClick={reiniciar}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Intentar de nuevo
          </Button>
        )}

        <p
          aria-live="polite"
          className={cn(
            "text-sm font-semibold",
            perfecto && "text-success",
            comprobado && !perfecto && "text-warning"
          )}
        >
          {comprobado
            ? perfecto
              ? "¡Perfecto! Completaste todo correctamente."
              : `Acertaste ${aciertos} de ${respuestas.length}. Respuestas: ${respuestas.join(" · ")}.`
            : ""}
        </p>
      </div>
    </section>
  );
}

export function BloqueOrdenar({
  titulo,
  pasos,
}: {
  titulo: string;
  pasos: string[];
}) {
  const ordenInicial = ordenDesordenadoDeterminista(
    pasos.length,
    `jmix:${titulo}:${pasos.join("|")}`
  );

  const [ordenActual, setOrdenActual] = useState<number[]>(() => ordenInicial);
  const [comprobado, setComprobado] = useState(false);

  const aciertos = ordenActual.reduce(
    (acc, pasoOriginal, pos) => acc + (pasoOriginal === pos ? 1 : 0),
    0
  );
  const perfecto = comprobado && aciertos === pasos.length;

  const mover = (posicion: number, delta: -1 | 1) => {
    if (comprobado) return;
    const destino = posicion + delta;
    if (destino < 0 || destino >= ordenActual.length) return;
    const copia = [...ordenActual];
    const tmp = copia[posicion];
    copia[posicion] = copia[destino];
    copia[destino] = tmp;
    setOrdenActual(copia);
  };

  const reiniciar = () => {
    setOrdenActual(ordenInicial);
    setComprobado(false);
  };

  return (
    <section className="not-prose my-8 rounded-2xl border border-[var(--tipo-actividad)]/35 bg-[var(--tipo-actividad)]/5 p-5 sm:p-6">
      <p className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--tipo-actividad)] uppercase">
        <ListOrdered className="size-4" aria-hidden="true" />
        Ordenar secuencia · JMix
      </p>
      <h3 className="text-base font-semibold text-foreground sm:text-lg">{titulo}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Usa las flechas para subir o bajar cada paso hasta dejar el proceso en orden correcto.
      </p>

      <ol className="mt-4 space-y-2">
        {ordenActual.map((indiceOriginal, pos) => {
          const correcto = comprobado && indiceOriginal === pos;
          const incorrecto = comprobado && indiceOriginal !== pos;

          return (
            <li
              key={`paso-${indiceOriginal}`}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors",
                "border-border/70 bg-card/85 text-foreground",
                correcto && "border-success/70 bg-success/10",
                incorrecto && "border-destructive/60 bg-destructive/10"
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold",
                  correcto
                    ? "bg-success text-white"
                    : incorrecto
                      ? "bg-destructive text-white"
                      : "bg-muted text-muted-foreground"
                )}
              >
                {pos + 1}
              </span>
              <span className="flex-1 font-medium">{pasos[indiceOriginal]}</span>

              {!comprobado ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={pos === 0}
                    onClick={() => mover(pos, -1)}
                    aria-label={`Subir paso: ${pasos[indiceOriginal]}`}
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background text-foreground transition-colors hover:border-primary disabled:opacity-35"
                  >
                    <ArrowUp className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={pos === ordenActual.length - 1}
                    onClick={() => mover(pos, 1)}
                    aria-label={`Bajar paso: ${pasos[indiceOriginal]}`}
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background text-foreground transition-colors hover:border-primary disabled:opacity-35"
                  >
                    <ArrowDown className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : correcto ? (
                <Check className="size-4 shrink-0 text-success" />
              ) : (
                <span className="text-[11px] font-bold text-destructive">
                  Va en #{indiceOriginal + 1}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!comprobado ? (
          <Button type="button" size="sm" onClick={() => setComprobado(true)}>
            Comprobar orden
          </Button>
        ) : (
          <Button type="button" size="sm" variant="outline" onClick={reiniciar}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Mezclar de nuevo
          </Button>
        )}

        <p
          aria-live="polite"
          className={cn(
            "text-sm font-semibold",
            perfecto && "text-success",
            comprobado && !perfecto && "text-warning"
          )}
        >
          {comprobado
            ? perfecto
              ? "¡Secuencia perfecta! Todos los pasos están en su lugar."
              : `${aciertos} de ${pasos.length} pasos en la posición correcta.`
            : ""}
        </p>
      </div>
    </section>
  );
}

type FichaClasificar = {
  id: number;
  texto: string;
  categoriaCorrecta: number;
};

export function BloqueClasificar({
  titulo,
  categorias,
}: {
  titulo: string;
  categorias: CategoriaClasificar[];
}) {
  const fichas: FichaClasificar[] = [];
  categorias.forEach((cat, idxCat) => {
    cat.elementos.forEach((texto) => {
      fichas.push({ id: fichas.length, texto, categoriaCorrecta: idxCat });
    });
  });

  const ordenFichas = ordenDesordenadoDeterminista(
    fichas.length,
    `clas:${titulo}:${fichas.map((f) => f.texto).join("|")}`
  );

  // asignaciones[fichaId] = indiceCategoria
  const [asignaciones, setAsignaciones] = useState<Record<number, number>>({});
  const [fichaActiva, setFichaActiva] = useState<number | null>(null);
  const [comprobado, setComprobado] = useState(false);

  const sinClasificar = ordenFichas.filter((id) => asignaciones[id] === undefined);
  const totalClasificadas = fichas.length - sinClasificar.length;
  const aciertos = fichas.reduce(
    (acc, f) => acc + (asignaciones[f.id] === f.categoriaCorrecta ? 1 : 0),
    0
  );
  const perfecto = comprobado && aciertos === fichas.length;

  const asignarACategoria = (indiceCategoria: number) => {
    if (comprobado) return;
    const objetivo = fichaActiva ?? sinClasificar[0] ?? null;
    if (objetivo === null) return;

    setAsignaciones((prev) => ({ ...prev, [objetivo]: indiceCategoria }));
    setFichaActiva(null);
  };

  const devolverABandeja = (fichaId: number) => {
    if (comprobado) return;
    setAsignaciones((prev) => {
      const copia = { ...prev };
      delete copia[fichaId];
      return copia;
    });
    setFichaActiva(fichaId);
  };

  const reiniciar = () => {
    setAsignaciones({});
    setFichaActiva(null);
    setComprobado(false);
  };

  return (
    <section className="not-prose my-8 rounded-2xl border border-duo-gold/40 bg-duo-gold/5 p-5 sm:p-6">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-duo-gold uppercase">
          <Columns3 className="size-4" aria-hidden="true" />
          Clasificar en grupos · Educaplay
        </p>
        <span className="text-[11px] font-medium text-muted-foreground">
          {totalClasificadas}/{fichas.length} ubicadas
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground sm:text-lg">{titulo}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Selecciona una ficha de la bandeja y toca la categoría donde pertenece.
      </p>

      {/* Bandeja de fichas pendientes */}
      {sinClasificar.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 rounded-xl border border-dashed border-border/80 bg-card/60 p-3">
          {sinClasificar.map((fichaId) => {
            const ficha = fichas[fichaId];
            const activa = (fichaActiva ?? sinClasificar[0]) === fichaId;
            return (
              <button
                key={`ficha-${fichaId}`}
                type="button"
                disabled={comprobado}
                onClick={() => setFichaActiva(fichaId)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors",
                  activa
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border/80 bg-card text-foreground hover:border-primary/60"
                )}
              >
                {ficha.texto}
              </button>
            );
          })}
        </div>
      )}

      {/* Columnas de categorías */}
      <div
        className={cn(
          "mt-4 grid gap-3",
          categorias.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
        )}
      >
        {categorias.map((cat, idxCat) => {
          const enEsta = ordenFichas.filter((id) => asignaciones[id] === idxCat);
          return (
            <div
              key={`cat-${idxCat}-${cat.nombre}`}
              className="flex flex-col rounded-xl border border-border/80 bg-card/85 p-3"
            >
              <button
                type="button"
                disabled={comprobado || sinClasificar.length === 0}
                onClick={() => asignarACategoria(idxCat)}
                className={cn(
                  "mb-2 flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-extrabold transition-colors",
                  !comprobado && sinClasificar.length > 0
                    ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                    : "border-border/60 bg-muted/30 text-foreground"
                )}
              >
                <span>{cat.nombre}</span>
                {!comprobado && sinClasificar.length > 0 && (
                  <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>

              {enEsta.length === 0 ? (
                <p className="py-3 text-center text-[11px] text-muted-foreground">
                  Toca el título para colocar aquí
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {enEsta.map((fichaId) => {
                    const ficha = fichas[fichaId];
                    const ok = comprobado && ficha.categoriaCorrecta === idxCat;
                    const mal = comprobado && ficha.categoriaCorrecta !== idxCat;

                    return (
                      <button
                        key={`asig-${fichaId}`}
                        type="button"
                        disabled={comprobado}
                        onClick={() => devolverABandeja(fichaId)}
                        title={comprobado ? undefined : "Toca para devolver a la bandeja"}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                          !comprobado &&
                            "border-border/70 bg-background text-foreground hover:border-destructive/50",
                          ok && "border-success/70 bg-success/15 text-success",
                          mal && "border-destructive/70 bg-destructive/15 text-destructive"
                        )}
                      >
                        <span>{ficha.texto}</span>
                        {ok && <Check className="size-3" aria-hidden="true" />}
                        {mal && <X className="size-3" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!comprobado ? (
          <Button
            type="button"
            size="sm"
            disabled={sinClasificar.length > 0}
            onClick={() => setComprobado(true)}
          >
            Comprobar clasificación
          </Button>
        ) : (
          <Button type="button" size="sm" variant="outline" onClick={reiniciar}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Intentar de nuevo
          </Button>
        )}

        <p
          aria-live="polite"
          className={cn(
            "text-sm font-semibold",
            perfecto && "text-success",
            comprobado && !perfecto && "text-warning"
          )}
        >
          {comprobado
            ? perfecto
              ? `¡Impecable! Clasificaste los ${fichas.length} elementos correctamente.`
              : `Acertaste ${aciertos} de ${fichas.length}. Revisa los marcados en rojo.`
            : ""}
        </p>
      </div>
    </section>
  );
}
