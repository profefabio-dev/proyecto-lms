"use client";

import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import {
  Award,
  BookA,
  BookOpen,
  ClipboardList,
  Clock,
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
  BIBLIOTECA_TEMAS,
  GRADOS_BIBLIOTECA,
  filtrarTemasBiblioteca,
  type AreaTema,
  type NivelGrado,
  type TemaBiblioteca,
} from "@/lib/biblioteca-temas";
import { ICONO_POR_TIPO } from "@/lib/content-type-icon";
import { cn } from "@/lib/utils";

function TarjetaTemaArrastrable({
  tema,
  seccionesDestino,
  insertandoId,
  onInsertar,
}: {
  tema: TemaBiblioteca;
  seccionesDestino: { id: string; titulo: string }[];
  insertandoId: string | null;
  onInsertar: (temaId: string, seccionDestinoId: string | null) => void;
}) {
  const [destino, setDestino] = useState<string>("");
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `tema-biblioteca:${tema.id}`,
    data: { tipo: "tema-biblioteca", temaId: tema.id, titulo: tema.titulo },
  });

  const ocupada = insertandoId === tema.id;
  const algunaOcupada = insertandoId !== null;

  return (
    <article
      ref={setNodeRef}
      className={cn(
        claseColorBloque(tema.colorBloque),
        "space-y-3 rounded-2xl border border-border/80 bg-background p-4 transition-all hover:border-[var(--bloque)]/50",
        isDragging && "opacity-45 ring-2 ring-primary/40"
      )}
    >
      <div
        aria-label={`Arrastrar tema ${tema.titulo} al temario`}
        title="Arrastra esta tarjeta al temario o a un bloque"
        className="group flex cursor-grab items-start gap-2.5 rounded-xl p-1 -m-1 transition-colors hover:bg-muted/35 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <span
          className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors group-hover:text-foreground"
          aria-hidden="true"
        >
          <GripVertical className="size-4" />
        </span>

        <span
          className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-2xl border border-[var(--bloque)]/25 bg-[var(--bloque-suave)] text-[var(--bloque)]"
          aria-hidden="true"
        >
          <BloqueIcono icono={tema.iconoBloque} className="size-4" />
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                {tema.area}
              </span>
              <span className="text-[10px] text-muted-foreground">· {tema.grados}</span>
            </div>
            <span className="text-[10px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              Arrastra
            </span>
          </div>
          <h4 className="font-heading text-sm font-bold leading-snug text-foreground">
            {tema.titulo}
          </h4>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {tema.resumen}
          </p>
        </div>
      </div>

      {/* Qué incluye esta cápsula */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5 font-medium">
          <BookOpen className="size-3" aria-hidden="true" />
          {tema.lecciones.length} {tema.lecciones.length === 1 ? "lección" : "lecciones"}
        </span>
        {tema.actividad && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tipo-actividad-suave)] px-2 py-0.5 font-medium text-[var(--tipo-actividad)]">
            <ClipboardList className="size-3" aria-hidden="true" />
            1 tarea
          </span>
        )}
        {tema.quiz && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tipo-examen-suave)] px-2 py-0.5 font-medium text-[var(--tipo-examen)]">
            <Award className="size-3" aria-hidden="true" />
            1 evaluación
          </span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full bg-muted/60 px-2 py-0.5 font-medium">
          <BookA className="size-3" aria-hidden="true" />
          {tema.glosario.length} glosario
        </span>
        <span className="inline-flex items-center gap-1 text-[10px]">
          <Clock className="size-3" aria-hidden="true" />
          ~{tema.duracionMinutos} min
        </span>
      </div>

      {/* Selector rápido de destino (bloque nuevo o bloque existente) + Vista previa + 1 clic */}
      <div className="space-y-2 border-t border-border/50 pt-2.5">
        {seccionesDestino.length > 0 && (
          <Select
            aria-label={`Destino para ${tema.titulo}`}
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            className="h-9 text-xs"
          >
            <option value="">Crear como bloque nuevo</option>
            {seccionesDestino.map((s) => (
              <option key={s.id} value={s.id}>
                Insertar dentro de: {s.titulo}
              </option>
            ))}
          </Select>
        )}

        <div className="flex items-center justify-between gap-2">
          <VistaPreviaTemaDialog
            tema={tema}
            ocupada={algunaOcupada}
            onInsertar={() => onInsertar(tema.id, destino || null)}
          />

          <Button
            type="button"
            size="sm"
            disabled={algunaOcupada}
            onClick={() => onInsertar(tema.id, destino || null)}
            className="min-h-9 flex-1 gap-1.5 text-xs font-bold"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            {ocupada ? "Insertando…" : "Agregar al curso"}
          </Button>
        </div>
      </div>
    </article>
  );
}

function VistaPreviaTemaDialog({
  tema,
  ocupada,
  onInsertar,
}: {
  tema: TemaBiblioteca;
  ocupada: boolean;
  onInsertar: () => void;
}) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="min-h-9 gap-1.5 text-xs">
            <Eye className="size-3.5" aria-hidden="true" />
            Ver
          </Button>
        }
      />

      <DialogContent
        titulo={tema.titulo}
        descripcion={`${tema.area} · ${tema.grados} · ~${tema.duracionMinutos} min — Todo queda editable al insertarlo en tu curso.`}
      >
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{tema.resumen}</p>

          <div className="space-y-2">
            <h4 className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
              Lecciones incluidas ({tema.lecciones.length})
            </h4>
            <ul className="space-y-2">
              {tema.lecciones.map((lec) => {
                const { Icon, clase, etiqueta } = ICONO_POR_TIPO[lec.tipo];
                return (
                  <li
                    key={lec.titulo}
                    className="flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/20 p-3"
                  >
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
                      <p className="text-xs font-bold text-foreground">{lec.titulo}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {etiqueta} · {lec.descripcion}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {tema.actividad && (
            <div className="rounded-2xl border border-border/70 border-l-[3px] border-l-[var(--tipo-actividad)] bg-muted/20 p-3">
              <p className="text-[10px] font-bold tracking-wider text-[var(--tipo-actividad)] uppercase">
                Tarea evaluable · {tema.actividad.puntajeMaximo} pts
              </p>
              <p className="text-xs font-bold text-foreground">{tema.actividad.titulo}</p>
              <p className="text-[11px] text-muted-foreground">{tema.actividad.descripcion}</p>
            </div>
          )}

          {tema.quiz && (
            <div className="rounded-2xl border border-border/70 border-l-[3px] border-l-[var(--tipo-examen)] bg-muted/20 p-3">
              <p className="text-[10px] font-bold tracking-wider text-[var(--tipo-examen)] uppercase">
                Evaluación automática · {tema.quiz.preguntas.length} preguntas
              </p>
              <p className="text-xs font-bold text-foreground">{tema.quiz.titulo}</p>
              <p className="text-[11px] text-muted-foreground">{tema.quiz.descripcion}</p>
            </div>
          )}

          {tema.glosario.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="font-heading text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Términos que se suman al glosario ({tema.glosario.length})
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {tema.glosario.map((g) => (
                  <Badge key={g.termino} variant="secondary" className="text-xs">
                    {g.termino}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cerrar
                </Button>
              }
            />
            <DialogClose
              render={
                <Button type="button" disabled={ocupada} onClick={onInsertar}>
                  <Plus className="size-4" aria-hidden="true" />
                  Insertar tema en mi curso
                </Button>
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * US68 (26/12/2026) — Panel lateral de la Biblioteca de Temas Modulares.
 *
 * Permite buscar por palabra clave (plegando tildes y ñ), filtrar por área y
 * grado, previsualizar qué incluye cada cápsula, e insertarla en el curso
 * arrastrando la tarjeta al temario o con un solo clic.
 */
export function BibliotecaTemasPanel({
  seccionesDestino,
  insertandoId,
  onInsertar,
  onCerrar,
}: {
  seccionesDestino: { id: string; titulo: string }[];
  insertandoId: string | null;
  onInsertar: (temaId: string, seccionDestinoId: string | null) => void;
  onCerrar: () => void;
}) {
  const [consulta, setConsulta] = useState("");
  const [area, setArea] = useState<AreaTema | "todas">("todas");
  const [grado, setGrado] = useState<NivelGrado | "todos">("todos");

  const filtrados = filtrarTemasBiblioteca(BIBLIOTECA_TEMAS, {
    consulta,
    area,
    grado,
  });

  return (
    <section
      aria-label="Biblioteca de temas listos para usar"
      className="space-y-4 rounded-2xl border border-primary/35 bg-card p-5 shadow-xs"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Biblioteca de Temas
          </p>
          <h3 className="font-heading text-base font-bold text-foreground">
            Arrastra o haz clic para insertar
          </h3>
          <p className="text-[11px] text-muted-foreground">
            {BIBLIOTECA_TEMAS.length} temas curados con lecturas, actividades, evaluaciones y glosario.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCerrar}
          aria-label="Cerrar biblioteca de temas"
          className="size-9 shrink-0 p-0"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {/* Buscador + Filtros */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Buscar tema (ej. Python, fracciones, célula...)"
            className="pl-9 text-xs"
            aria-label="Buscar temas en la biblioteca"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
          <Select
            aria-label="Filtrar por área de estudio"
            value={area}
            onChange={(e) => setArea(e.target.value as AreaTema | "todas")}
            className="h-9 text-xs"
          >
            <option value="todas">Todas las áreas ({BIBLIOTECA_TEMAS.length})</option>
            {AREAS_BIBLIOTECA.map((nombreArea) => (
              <option key={nombreArea} value={nombreArea}>
                {nombreArea}
              </option>
            ))}
          </Select>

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
        </div>
      </div>

      {/* Resultados */}
      <div className="max-h-[68vh] space-y-3 overflow-y-auto pr-1">
        {filtrados.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            Ningún tema coincide con tu búsqueda. Prueba con otra palabra o cambia el área.
          </p>
        ) : (
          filtrados.map((tema) => (
            <TarjetaTemaArrastrable
              key={tema.id}
              tema={tema}
              seccionesDestino={seccionesDestino}
              insertandoId={insertandoId}
              onInsertar={onInsertar}
            />
          ))
        )}
      </div>
    </section>
  );
}
