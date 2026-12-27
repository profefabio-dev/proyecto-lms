"use client";

import { useState, type ReactNode } from "react";
import { useDraggable } from "@dnd-kit/core";
import {
  Check,
  Eye,
  GripVertical,
  Plus,
  Search,
  Sparkles,
  X,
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
import { ICONO_POR_TIPO } from "@/lib/content-type-icon";
import type { SeleccionTemaBiblioteca } from "@/lib/actions/insertar-tema-biblioteca";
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

function resumenCapsula(tema: TemaBibliotecaResumen): string {
  const partes: string[] = [
    `${tema.lecciones.length} ${tema.lecciones.length === 1 ? "subtema" : "subtemas"}`,
  ];
  if (tema.actividad) partes.push("1 tarea");
  if (tema.quiz) partes.push("1 evaluación");
  if (tema.glosarioTerminos.length > 0) partes.push(`${tema.glosarioTerminos.length} glosario`);
  return partes.join(" · ");
}

const DESTINO_COMIENZO = "__COMIENZO__";

function convertirDestinoGlobal(destinoGlobal: string): {
  seccionDestinoId: string | null;
  posicionBloque: number | null;
} {
  if (!destinoGlobal) {
    return { seccionDestinoId: null, posicionBloque: null };
  }
  if (destinoGlobal === DESTINO_COMIENZO) {
    return { seccionDestinoId: null, posicionBloque: 0 };
  }
  return { seccionDestinoId: destinoGlobal, posicionBloque: null };
}

function TarjetaTemaArrastrable({
  tema,
  destinoGlobal,
  insertandoId,
  yaAgregado,
  onInsertar,
}: {
  tema: TemaBibliotecaResumen;
  destinoGlobal: string;
  insertandoId: string | null;
  yaAgregado: boolean;
  onInsertar: (
    temaId: string,
    destino: {
      seccionDestinoId: string | null;
      posicionBloque?: number | null;
      seleccion?: SeleccionTemaBiblioteca;
    }
  ) => void;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `tema-biblioteca:${tema.id}`,
    disabled: yaAgregado || insertandoId !== null,
    data: { tipo: "tema-biblioteca", temaId: tema.id, titulo: tema.titulo },
  });

  const ocupada = insertandoId === tema.id;
  const algunaOcupada = insertandoId !== null;

  return (
    <article
      ref={setNodeRef}
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      className={cn(
        claseColorBloque(tema.colorBloque),
        "space-y-2.5 rounded-2xl border bg-background p-3.5 transition-colors",
        yaAgregado
          ? "border-success-border/70 opacity-75"
          : ocupada
            ? "border-primary/60 bg-primary/5 opacity-80"
            : "border-border/80 hover:border-[var(--bloque)]/50",
        isDragging && "opacity-35 ring-2 ring-primary/40"
      )}
    >
      {/* Toda la superficie informativa de la tarjeta (cabecera + lista de subtemas)
          actúa como zona de arrastre con `select-none touch-none` y sin drag nativo
          HTML5, para evitar que Chrome cree fantasmas nativos que rebotan a la derecha. */}
      <div
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        aria-label={
          yaAgregado
            ? `${tema.titulo} ya está incluido en este curso`
            : `Arrastrar tema ${tema.titulo} al índice del curso`
        }
        title={
          yaAgregado
            ? "Ya está incluido en este curso (no se puede duplicar)"
            : "Arrastra esta tarjeta al índice o sobre un tema existente"
        }
        className={cn(
          "group -m-1 space-y-2.5 rounded-xl p-1 select-none touch-none transition-colors",
          yaAgregado || ocupada
            ? "cursor-default"
            : "cursor-grab hover:bg-muted/35 active:cursor-grabbing"
        )}
        {...(yaAgregado || ocupada ? {} : attributes)}
        {...(yaAgregado || ocupada ? {} : listeners)}
      >
        <div className="flex items-start gap-2">
          <span
            className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors group-hover:text-foreground"
            aria-hidden="true"
          >
            {yaAgregado ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <GripVertical className="size-3.5" />
            )}
          </span>

          <span
            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-2xl border border-[var(--bloque)]/25 bg-[var(--bloque-suave)] text-[var(--bloque)]"
            aria-hidden="true"
          >
            <BloqueIcono icono={tema.iconoBloque} className="size-4" />
          </span>

          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center justify-between gap-1.5">
              <span className="truncate text-[10px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                {ETIQUETA_CORTA_AREA[tema.area]} · {tema.grados}
              </span>
              {yaAgregado ? (
                <span className="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success">
                  En tu curso
                </span>
              ) : ocupada ? (
                <span className="shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary">
                  Agregando…
                </span>
              ) : (
                <span className="shrink-0 text-[10px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  Arrastra
                </span>
              )}
            </div>
            <h4 className="font-heading text-sm font-bold leading-snug text-foreground">
              {tema.titulo}
            </h4>
            <p className="line-clamp-1 text-xs text-muted-foreground">{tema.resumen}</p>
          </div>
        </div>

        {/* Árbol claro del capítulo: qué subtemas, tarea y evaluación entran al libro */}
        <ul className="space-y-0.5 rounded-xl border border-border/60 bg-muted/20 px-2.5 py-2 text-[11px] text-muted-foreground">
          {tema.lecciones.map((lec, idx) => (
            <li key={lec.titulo} className="truncate">
              <span className="font-mono text-[10px] font-bold text-[var(--bloque)]">
                {idx + 1}.
              </span>{" "}
              {lec.titulo}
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

      <div className="flex items-center justify-between gap-2 pt-0.5">
        <p className="min-w-0 truncate text-[11px] font-medium text-muted-foreground">
          {resumenCapsula(tema)}
        </p>

        <div className="flex shrink-0 items-center gap-1.5">
          <VistaPreviaTemaDialog
            tema={tema}
            ocupada={algunaOcupada}
            yaAgregado={yaAgregado}
            onInsertar={(seleccion) =>
              onInsertar(tema.id, { ...convertirDestinoGlobal(destinoGlobal), seleccion })
            }
          />

          <Button
            type="button"
            size="sm"
            variant={yaAgregado ? "outline" : "default"}
            disabled={algunaOcupada || yaAgregado}
            onClick={() => onInsertar(tema.id, convertirDestinoGlobal(destinoGlobal))}
            title={
              yaAgregado
                ? "Este tema ya está incluido en el curso y no se puede duplicar"
                : "Agregar tema al curso"
            }
            className="min-h-8 gap-1 px-2.5 text-xs font-bold"
          >
            {ocupada ? (
              "Insertando…"
            ) : yaAgregado ? (
              <>
                <Check className="size-3.5 text-success" aria-hidden="true" />
                Ya en tu curso
              </>
            ) : (
              <>
                <Plus className="size-3.5" aria-hidden="true" />
                Agregar
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}

function VistaPreviaTemaDialog({
  tema,
  ocupada,
  yaAgregado,
  onInsertar,
}: {
  tema: TemaBibliotecaResumen;
  ocupada: boolean;
  yaAgregado: boolean;
  onInsertar: (seleccion?: SeleccionTemaBiblioteca) => void;
}) {
  const [leccionesMarcadas, setLeccionesMarcadas] = useState<number[]>(() =>
    tema.lecciones.map((_, idx) => idx)
  );
  const [incluirActividad, setIncluirActividad] = useState(Boolean(tema.actividad));
  const [incluirQuiz, setIncluirQuiz] = useState(Boolean(tema.quiz));
  const [incluirGlosario, setIncluirGlosario] = useState(tema.glosarioTerminos.length > 0);

  const alternarLeccion = (idx: number) => {
    setLeccionesMarcadas((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const totalPiezasMarcadas =
    leccionesMarcadas.length +
    (tema.actividad && incluirActividad ? 1 : 0) +
    (tema.quiz && incluirQuiz ? 1 : 0);

  const todoMarcado =
    leccionesMarcadas.length === tema.lecciones.length &&
    (!tema.actividad || incluirActividad) &&
    (!tema.quiz || incluirQuiz) &&
    (tema.glosarioTerminos.length === 0 || incluirGlosario);

  const manejarConfirmar = () => {
    if (totalPiezasMarcadas === 0) return;
    if (todoMarcado) {
      onInsertar(undefined);
      return;
    }
    onInsertar({
      indicesLecciones: leccionesMarcadas,
      incluirActividad,
      incluirQuiz,
      incluirGlosario,
    });
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Ver detalle de ${tema.titulo}`}
            title="Ver y elegir qué partes insertar de este tema"
            className="min-h-8 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <Eye className="size-3.5" aria-hidden="true" />
            Ver
          </Button>
        }
      />

      <DialogContent
        titulo={tema.titulo}
        descripcion={`${tema.area} · ${tema.grados} · ~${tema.duracionMinutos} min — Desmarca lo que no necesites; todo queda editable al insertarlo.`}
      >
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{tema.resumen}</p>

          <div className="space-y-2">
            <h4 className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
              Subtemas incluidos ({leccionesMarcadas.length}/{tema.lecciones.length})
            </h4>
            <ul className="space-y-2">
              {tema.lecciones.map((lec, idx) => {
                const { Icon, clase, etiqueta } = ICONO_POR_TIPO[lec.tipo];
                const marcada = leccionesMarcadas.includes(idx);
                return (
                  <li key={lec.titulo}>
                    <label
                      className={cn(
                        "flex items-start gap-3 rounded-2xl border p-3 transition-colors",
                        yaAgregado ? "cursor-default" : "cursor-pointer",
                        marcada
                          ? "border-border/70 bg-muted/20"
                          : "border-dashed border-border/50 bg-transparent opacity-55"
                      )}
                    >
                      {!yaAgregado && (
                        <input
                          type="checkbox"
                          checked={marcada}
                          onChange={() => alternarLeccion(idx)}
                          className="mt-1.5 size-4 shrink-0 accent-primary"
                        />
                      )}
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-xl",
                          clase
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground">
                          {idx + 1}. {lec.titulo}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {etiqueta} · {lec.descripcion}
                        </p>
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {tema.actividad && (
            <label
              className={cn(
                "flex items-start gap-3 rounded-2xl border border-l-[3px] border-l-[var(--tipo-actividad)] p-3 transition-colors",
                yaAgregado ? "cursor-default" : "cursor-pointer",
                incluirActividad
                  ? "border-border/70 bg-muted/20"
                  : "border-dashed border-border/50 opacity-55"
              )}
            >
              {!yaAgregado && (
                <input
                  type="checkbox"
                  checked={incluirActividad}
                  onChange={(e) => setIncluirActividad(e.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-primary"
                />
              )}
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wider text-[var(--tipo-actividad)] uppercase">
                  Tarea evaluable · {tema.actividad.puntajeMaximo} pts
                </p>
                <p className="text-xs font-bold text-foreground">{tema.actividad.titulo}</p>
                <p className="text-[11px] text-muted-foreground">{tema.actividad.descripcion}</p>
              </div>
            </label>
          )}

          {tema.quiz && (
            <label
              className={cn(
                "flex items-start gap-3 rounded-2xl border border-l-[3px] border-l-[var(--tipo-examen)] p-3 transition-colors",
                yaAgregado ? "cursor-default" : "cursor-pointer",
                incluirQuiz
                  ? "border-border/70 bg-muted/20"
                  : "border-dashed border-border/50 opacity-55"
              )}
            >
              {!yaAgregado && (
                <input
                  type="checkbox"
                  checked={incluirQuiz}
                  onChange={(e) => setIncluirQuiz(e.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-primary"
                />
              )}
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wider text-[var(--tipo-examen)] uppercase">
                  Evaluación automática · {tema.quiz.totalPreguntas} preguntas
                </p>
                <p className="text-xs font-bold text-foreground">{tema.quiz.titulo}</p>
                <p className="text-[11px] text-muted-foreground">{tema.quiz.descripcion}</p>
              </div>
            </label>
          )}

          {tema.glosarioTerminos.length > 0 && (
            <div className="space-y-1.5">
              <label className="inline-flex cursor-pointer items-center gap-2">
                {!yaAgregado && (
                  <input
                    type="checkbox"
                    checked={incluirGlosario}
                    onChange={(e) => setIncluirGlosario(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                )}
                <span className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  Sumar términos al glosario ({tema.glosarioTerminos.length})
                </span>
              </label>
              <div className={cn("flex flex-wrap gap-1.5", !incluirGlosario && "opacity-45")}>
                {tema.glosarioTerminos.map((termino) => (
                  <Badge key={termino} variant="secondary" className="text-xs">
                    {termino}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {yaAgregado && (
            <p
              role="status"
              className="rounded-2xl border border-success-border bg-success-soft px-3.5 py-2.5 text-xs font-semibold text-success"
            >
              Este tema ya está incluido en este curso. Para evitar contenido duplicado no se puede
              agregar una segunda vez (si lo eliminas del curso, volverá a habilitarse).
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cerrar
                </Button>
              }
            />
            {!yaAgregado && (
              <DialogClose
                render={
                  <Button
                    type="button"
                    disabled={ocupada || totalPiezasMarcadas === 0}
                    onClick={manejarConfirmar}
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    {todoMarcado
                      ? "Insertar tema completo"
                      : `Insertar selección (${totalPiezasMarcadas})`}
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * US68 (26/12/2026) — Panel lateral simplificado de la Biblioteca de Temas.
 *
 * Un único selector de destino arriba (en vez de repetirlo en cada tarjeta),
 * píldoras rápidas de área en 1 clic, buscador instantáneo y tarjetas ligeras
 * con arrastre directo o botón `+ Agregar`.
 */
export function BibliotecaTemasPanel({
  catalogoTemas,
  seccionesDestino,
  destinoGlobal,
  onCambiarDestinoGlobal,
  insertandoId,
  temasAgregadosIds,
  botonCatalogoAmplio,
  onInsertar,
  onCerrar,
}: {
  catalogoTemas: readonly TemaBibliotecaResumen[];
  seccionesDestino: { id: string; titulo: string }[];
  destinoGlobal: string;
  onCambiarDestinoGlobal: (id: string) => void;
  insertandoId: string | null;
  temasAgregadosIds: ReadonlySet<string>;
  botonCatalogoAmplio?: ReactNode;
  onInsertar: (
    temaId: string,
    destino: {
      seccionDestinoId: string | null;
      posicionBloque?: number | null;
      seleccion?: SeleccionTemaBiblioteca;
    }
  ) => void;
  onCerrar: () => void;
}) {
  const [consulta, setConsulta] = useState("");
  const [area, setArea] = useState<AreaTema | "todas">("todas");
  const [grado, setGrado] = useState<NivelGrado | "todos">("todos");

  const filtrados = filtrarTemasPorMeta(catalogoTemas, {
    consulta,
    area,
    grado,
  });

  return (
    <section
      aria-label="Biblioteca de temas listos para usar"
      className="space-y-3.5 rounded-2xl border border-primary/35 bg-card p-4 shadow-xs"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-primary uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Biblioteca de Temas ({catalogoTemas.length})
          </p>
          <p className="text-xs text-muted-foreground">
            Arrastra un tema al índice (<strong>al comienzo</strong>, <strong>entre temas</strong> o{" "}
            <strong>al final</strong>) para crear un capítulo nuevo, o suéltalo sobre un tema para
            sumarle sus subtemas.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCerrar}
          aria-label="Cerrar biblioteca de temas"
          className="size-8 shrink-0 p-0"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {botonCatalogoAmplio && <div>{botonCatalogoAmplio}</div>}

      {/* Destino único arriba: aclara si se agrega como nuevo Tema o como Subtemas de un tema existente */}
      {seccionesDestino.length > 0 && (
        <div className="space-y-1 rounded-2xl border border-border/70 bg-muted/20 p-2.5">
          <label
            htmlFor="destino-global-biblioteca"
            className="block text-[10px] font-bold tracking-wider text-muted-foreground uppercase"
          >
            Al pulsar + Agregar, ubicar como:
          </label>
          <Select
            id="destino-global-biblioteca"
            value={destinoGlobal}
            onChange={(e) => onCambiarDestinoGlobal(e.target.value)}
            className="h-9 text-xs"
          >
            <option value="">
              Nuevo Tema al final (Tema {String(seccionesDestino.length + 1).padStart(2, "0")})
            </option>
            <option value={DESTINO_COMIENZO}>Nuevo Tema al comienzo (Tema 01)</option>
            {seccionesDestino.map((s, idx) => (
              <option key={s.id} value={s.id}>
                Subtemas dentro del Tema {String(idx + 1).padStart(2, "0")}: {s.titulo}
              </option>
            ))}
          </Select>
        </div>
      )}

      {/* Buscador + filtro de grado */}
      <div className="space-y-2">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Buscar (ej. Python, fracciones, célula...)"
            className="h-9 pl-9 text-xs"
            aria-label="Buscar temas en la biblioteca"
          />
        </div>

        {/* Píldoras rápidas por área en 1 clic */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por área">
          <button
            type="button"
            onClick={() => setArea("todas")}
            aria-pressed={area === "todas"}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
              area === "todas"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/70 bg-background text-muted-foreground hover:text-foreground"
            )}
          >
            Todas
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
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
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

        <Select
          aria-label="Filtrar por grado sugerido"
          value={grado}
          onChange={(e) => setGrado(e.target.value as NivelGrado | "todos")}
          className="h-8 text-xs"
        >
          <option value="todos">Todos los grados (6.° - 11.°)</option>
          {GRADOS_BIBLIOTECA.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </Select>
      </div>

      {/* Lista de tarjetas compactas */}
      <div className="max-h-[62vh] space-y-2.5 overflow-y-auto pr-1">
        {filtrados.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            Ningún tema coincide con tu búsqueda. Prueba con otra palabra o cambia el área.
          </p>
        ) : (
          filtrados.map((tema) => (
            <TarjetaTemaArrastrable
              key={tema.id}
              tema={tema}
              destinoGlobal={destinoGlobal}
              insertandoId={insertandoId}
              yaAgregado={temasAgregadosIds.has(tema.id)}
              onInsertar={onInsertar}
            />
          ))
        )}
      </div>
    </section>
  );
}
