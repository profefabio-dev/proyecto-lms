"use client";

import { useState } from "react";
import {
  Check,
  Clock,
  LayoutGrid,
  Loader2,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { BloqueIcono } from "@/components/bloque-icono";
import { claseColorBloque } from "@/lib/bloques";
import {
  AREAS_BIBLIOTECA,
  GRADOS_BIBLIOTECA,
  filtrarTemasPorMeta,
  type AreaTema,
  type NivelGrado,
  type TemaBibliotecaResumen,
} from "@/lib/biblioteca-temas/resumen";
import { cn } from "@/lib/utils";

const ETIQUETA_CORTA_AREA: Record<AreaTema, string> = {
  "Tecnología e Informática": "Tecnología",
  Matemáticas: "Matemáticas",
  "Ciencias Naturales": "Ciencias",
  "Lenguaje y Comunicación": "Lenguaje",
  "Ciencias Sociales": "Sociales",
  Inglés: "Inglés",
  "Bienestar Escolar": "Bienestar",
  "Artística y Creatividad": "Artística",
};

const MAX_SELECCION_LOTE = 12;

/**
 * Paso 2 (Bloque C) — Catálogo Amplio de Temas con selección múltiple.
 *
 * Permite explorar los 24 temas modulares en una cuadrícula espaciosa con
 * su árbol completo (Subtemas 1, 2… + Tarea + Evaluación), marcar varios a la
 * vez y armar la estructura de un libro entero en un solo clic.
 */
export function CatalogoAmplioTemasDialog({
  catalogoTemas,
  totalTemasActuales,
  temasAgregadosIds,
  insertandoLote,
  onInsertarLote,
  etiquetaBoton = "Catálogo amplio (varios a la vez)",
  varianteBoton = "outline",
}: {
  catalogoTemas: readonly TemaBibliotecaResumen[];
  totalTemasActuales: number;
  temasAgregadosIds: ReadonlySet<string>;
  insertandoLote: boolean;
  onInsertarLote: (
    temaIds: string[],
    alComienzo: boolean,
    alCompletar: () => void
  ) => void;
  etiquetaBoton?: string;
  varianteBoton?: "default" | "outline" | "secondary";
}) {
  const [abierto, setAbierto] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [area, setArea] = useState<AreaTema | "todas">("todas");
  const [grado, setGrado] = useState<NivelGrado | "todos">("todos");
  const [ocultarYaEnCurso, setOcultarYaEnCurso] = useState(false);
  const [ubicacion, setUbicacion] = useState<"final" | "comienzo">("final");
  const [seleccionados, setSeleccionados] = useState<string[]>([]);

  // Limpiamos de la selección cualquier tema que ya haya entrado al curso.
  const seleccionVigente = seleccionados.filter((id) => !temasAgregadosIds.has(id));

  const filtrados = filtrarTemasPorMeta(catalogoTemas, {
    consulta,
    area,
    grado,
  }).filter((t) => (!ocultarYaEnCurso ? true : !temasAgregadosIds.has(t.id)));

  const alternarTema = (temaId: string) => {
    if (temasAgregadosIds.has(temaId) || insertandoLote) return;
    setSeleccionados((prev) => {
      if (prev.includes(temaId)) {
        return prev.filter((id) => id !== temaId);
      }
      if (prev.length >= MAX_SELECCION_LOTE) {
        return prev;
      }
      return [...prev, temaId];
    });
  };

  const temasSeleccionadosDetalle = catalogoTemas.filter((t) =>
    seleccionVigente.includes(t.id)
  );
  const totalSubtemas = temasSeleccionadosDetalle.reduce(
    (acc, t) => acc + t.lecciones.length,
    0
  );
  const totalTareas = temasSeleccionadosDetalle.filter((t) => Boolean(t.actividad)).length;
  const totalEvaluaciones = temasSeleccionadosDetalle.filter((t) => Boolean(t.quiz)).length;

  const confirmarLote = () => {
    if (seleccionVigente.length === 0 || insertandoLote) return;
    onInsertarLote(seleccionVigente, ubicacion === "comienzo", () => {
      setSeleccionados([]);
      setAbierto(false);
    });
  };

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant={varianteBoton}
            size="sm"
            className="min-h-9 w-full justify-center gap-1.5 text-xs font-bold"
          >
            <LayoutGrid className="size-3.5 text-primary" aria-hidden="true" />
            {etiquetaBoton}
          </Button>
        }
      />

      <DialogContent
        titulo="Catálogo Amplio de Temas"
        descripcion="Marca los temas que quieres incluir y arma la estructura de tu libro en un solo clic. Todo queda 100 % editable."
        className="sm:max-w-6xl"
      >
        <div className="space-y-4">
          {/* BARRA DE FILTROS */}
          <div className="space-y-3 rounded-2xl border border-border/70 bg-muted/20 p-3.5">
            <div className="grid gap-2.5 sm:grid-cols-[1fr_200px_auto]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={consulta}
                  onChange={(e) => setConsulta(e.target.value)}
                  placeholder="Buscar por tema, subtema o palabra clave (ej. Python, célula, fracciones)..."
                  aria-label="Buscar en el catálogo amplio"
                  className="h-9 pl-9 text-xs"
                />
              </div>

              <Select
                aria-label="Filtrar por grado sugerido"
                value={grado}
                onChange={(e) => setGrado(e.target.value as NivelGrado | "todos")}
                className="h-9 text-xs"
              >
                <option value="todos">Todos los grados (6.° - 11.°)</option>
                {GRADOS_BIBLIOTECA.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </Select>

              <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-2xl border border-border/70 bg-background px-3 text-xs font-semibold text-foreground select-none">
                <input
                  type="checkbox"
                  checked={ocultarYaEnCurso}
                  onChange={(e) => setOcultarYaEnCurso(e.target.checked)}
                  className="size-4 accent-primary"
                />
                <span>Solo disponibles</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por área">
              <button
                type="button"
                onClick={() => setArea("todas")}
                aria-pressed={area === "todas"}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  area === "todas"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/70 bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                Todas ({catalogoTemas.length})
              </button>
              {AREAS_BIBLIOTECA.map((nombreArea) => {
                const activa = area === nombreArea;
                return (
                  <button
                    key={nombreArea}
                    type="button"
                    onClick={() => setArea(nombreArea)}
                    aria-pressed={activa}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                      activa
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/70 bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {ETIQUETA_CORTA_AREA[nombreArea]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CUADRÍCULA AMPLIA DE TEMAS */}
          {filtrados.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Ningún tema coincide con los filtros actuales. Prueba otra área o desmarca «Solo
              disponibles».
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtrados.map((tema) => {
                const yaEnCurso = temasAgregadosIds.has(tema.id);
                const marcado = seleccionVigente.includes(tema.id);
                const ordenEnLote = marcado ? seleccionVigente.indexOf(tema.id) + 1 : null;
                const limiteAlcanzado =
                  !marcado && seleccionVigente.length >= MAX_SELECCION_LOTE;

                return (
                  <button
                    key={tema.id}
                    type="button"
                    disabled={yaEnCurso || insertandoLote || limiteAlcanzado}
                    onClick={() => alternarTema(tema.id)}
                    aria-pressed={marcado}
                    className={cn(
                      claseColorBloque(tema.colorBloque),
                      "group flex h-full flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all",
                      yaEnCurso
                        ? "cursor-default border-success-border/70 bg-muted/20 opacity-75"
                        : marcado
                          ? "border-primary bg-primary/5 ring-2 ring-primary/35"
                          : "border-border/80 bg-background hover:border-[var(--bloque)]/60",
                      limiteAlcanzado && "opacity-55"
                    )}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex size-9 shrink-0 items-center justify-center rounded-2xl border border-[var(--bloque)]/25 bg-[var(--bloque-suave)] text-[var(--bloque)]"
                            aria-hidden="true"
                          >
                            <BloqueIcono icono={tema.iconoBloque} className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[10px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                              {ETIQUETA_CORTA_AREA[tema.area]} · {tema.grados}
                            </p>
                            <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                              <Clock className="size-3" aria-hidden="true" />~{tema.duracionMinutos}{" "}
                              min
                            </p>
                          </div>
                        </div>

                        {yaEnCurso ? (
                          <Badge variant="success" className="shrink-0 text-[10px] font-bold">
                            Ya en tu curso
                          </Badge>
                        ) : (
                          <span
                            className={cn(
                              "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors",
                              marcado
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card text-muted-foreground group-hover:border-primary/60"
                            )}
                            aria-hidden="true"
                          >
                            {marcado ? ordenEnLote : <Plus className="size-3.5" />}
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="font-heading text-sm font-bold leading-snug text-foreground">
                          {tema.titulo}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {tema.resumen}
                        </p>
                      </div>

                      {/* Árbol del capítulo: subtemas + tarea + evaluación */}
                      <ul className="space-y-1 rounded-xl border border-border/60 bg-muted/20 px-3 py-2 text-[11px] text-muted-foreground">
                        {tema.lecciones.map((lec, idx) => (
                          <li key={lec.titulo} className="flex items-baseline gap-1.5">
                            <span className="shrink-0 font-mono text-[10px] font-bold text-[var(--bloque)]">
                              {idx + 1}.
                            </span>
                            <span className="line-clamp-1 text-foreground/90">{lec.titulo}</span>
                          </li>
                        ))}
                        {tema.actividad && (
                          <li className="truncate text-[var(--tipo-actividad)]">
                            <span className="font-bold">· Tarea:</span> {tema.actividad.titulo}
                          </li>
                        )}
                        {tema.quiz && (
                          <li className="truncate text-[var(--tipo-examen)]">
                            <span className="font-bold">· Evaluación:</span> {tema.quiz.titulo}
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-border/50 pt-2 text-[11px] font-medium text-muted-foreground">
                      <span>
                        {tema.lecciones.length}{" "}
                        {tema.lecciones.length === 1 ? "subtema" : "subtemas"}
                        {tema.glosarioTerminos.length > 0
                          ? ` · ${tema.glosarioTerminos.length} glosario`
                          : ""}
                      </span>
                      {yaEnCurso ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-success">
                          <Check className="size-3.5" aria-hidden="true" />
                          Incluido
                        </span>
                      ) : marcado ? (
                        <span className="font-bold text-primary">Seleccionado #{ordenEnLote}</span>
                      ) : (
                        <span className="text-muted-foreground group-hover:text-foreground">
                          Clic para elegir
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* BARRA INFERIOR FIJA DE CONFIRMACIÓN */}
          <div className="sticky bottom-0 flex flex-col gap-3 rounded-2xl border border-primary/35 bg-card/95 p-4 shadow-md backdrop-blur-xs sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <p className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                {seleccionVigente.length === 0
                  ? "Elige uno o varios temas de arriba para armar tu libro"
                  : `${seleccionVigente.length} ${seleccionVigente.length === 1 ? "tema seleccionado" : "temas seleccionados"}`}
              </p>
              {seleccionVigente.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  Sumará {totalSubtemas} {totalSubtemas === 1 ? "subtema" : "subtemas"}
                  {totalTareas > 0
                    ? ` · ${totalTareas} ${totalTareas === 1 ? "tarea" : "tareas"}`
                    : ""}
                  {totalEvaluaciones > 0
                    ? ` · ${totalEvaluaciones} ${totalEvaluaciones === 1 ? "evaluación" : "evaluaciones"}`
                    : ""}
                  .
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {totalTemasActuales > 0 && (
                <Select
                  aria-label="Dónde ubicar los temas seleccionados"
                  value={ubicacion}
                  onChange={(e) => setUbicacion(e.target.value as "final" | "comienzo")}
                  className="h-10 w-auto text-xs"
                >
                  <option value="final">
                    Al final (desde Tema {String(totalTemasActuales + 1).padStart(2, "0")})
                  </option>
                  <option value="comienzo">Al comienzo (desde Tema 01)</option>
                </Select>
              )}

              {seleccionVigente.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={insertandoLote}
                  onClick={() => setSeleccionados([])}
                  className="min-h-10 text-xs"
                >
                  Limpiar
                </Button>
              )}

              <DialogClose
                render={
                  <Button type="button" variant="outline" size="sm" disabled={insertandoLote} className="min-h-10">
                    Cerrar
                  </Button>
                }
              />

              <Button
                type="button"
                size="sm"
                disabled={seleccionVigente.length === 0 || insertandoLote}
                onClick={confirmarLote}
                className="min-h-10 gap-1.5 px-4 text-xs font-bold"
              >
                {insertandoLote ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Armando libro…
                  </>
                ) : (
                  <>
                    <Plus className="size-4" aria-hidden="true" />
                    {seleccionVigente.length <= 1
                      ? "Agregar tema al curso"
                      : `Agregar ${seleccionVigente.length} temas al curso`}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
