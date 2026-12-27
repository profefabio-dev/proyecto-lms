"use client";

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  GripVertical,
  Inbox,
  LayoutList,
  Library,
  ListTree,
  Loader2,
  Plus,
  Search,
  Settings2,
  Sparkles,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BloqueIcono } from "@/components/bloque-icono";
import { EmptyState } from "@/components/empty-state";
import { TutorContentItem, type TutorContentItemData } from "@/components/tutor-content-item";
import { CreateSectionForm } from "@/components/create-section-form";
import { CreateTextContentForm } from "@/components/create-text-content-form";
import { CreateVideoContentForm } from "@/components/create-video-content-form";
import { UploadDocumentForm } from "@/components/upload-document-form";
import { CreateLinkContentForm } from "@/components/create-link-content-form";
import { CreateCodeContentForm } from "@/components/create-code-content-form";
import { CreateActivityForm } from "@/components/create-activity-form";
import { CreateQuizForm } from "@/components/create-quiz-form";
import { RenameSectionForm } from "@/components/rename-section-form";
import { SectionAppearanceForm } from "@/components/section-appearance-form";
import { SectionControls } from "@/components/section-controls";
import {
  DuplicateSectionControls,
  type CursoDestinoResumen,
} from "@/components/duplicate-section-controls";
import { DeleteEvaluacionForm } from "@/components/delete-evaluacion-form";
import { claseColorBloque } from "@/lib/bloques";
import { ESTILO_HITO } from "@/lib/content-type-icon";
import {
  moverYReordenarLeccion,
  reordenarBloques,
} from "@/lib/actions/reordenar-temario";
import { crearSeccion } from "@/lib/actions/create-section";
import { crearContenidoTexto } from "@/lib/actions/create-text-content";
import { detectarColisionTemario, resolverDestinoTema } from "@/lib/dnd-temario";
import { filtrarBloquePorBusqueda } from "@/lib/buscar-en-temario";
import { calcularSaludCurso } from "@/lib/salud-curso";
import { cn } from "@/lib/utils";

export type TutorActividadItem = {
  id: string;
  seccionId: string | null;
  titulo: string;
  puntajeMaximo: number;
  fechaLimiteTexto: string | null;
  entregasCount: number;
};

export type TutorQuizItem = {
  id: string;
  seccionId: string | null;
  titulo: string;
  visible: boolean;
  preguntasCount: number;
  intentosCount: number;
  intentosMaximos: number | null;
};

export type TutorBloqueData = {
  id: string;
  titulo: string;
  estado: "DISPONIBLE" | "NO_DISPONIBLE";
  esActual: boolean;
  color: string;
  icono: string;
  lecciones: TutorContentItemData[];
  actividades: TutorActividadItem[];
  quizzes: TutorQuizItem[];
};

export type InsercionTemaEnCurso = {
  temaTitulo: string;
  seccionDestinoId: string | null;
  posicionBloque: number | null;
};

type ItemArrastrado =
  | { tipo: "bloque"; titulo: string }
  | { tipo: "leccion"; titulo: string; seccionId: string }
  | { tipo: "tema"; titulo: string }
  | null;

function firmaDeBloques(bloques: TutorBloqueData[]): string {
  return bloques
    .map(
      (b) =>
        `${b.id}:${b.titulo}:${b.estado}:${b.esActual}:${b.color}:${b.icono}:` +
        `${b.lecciones
          .map(
            (l) =>
              `${l.id}:${l.titulo}:${l.descripcion ?? ""}:${l.contenido.length}:${l.contenido.slice(0, 40)}:${l.visible}:${l.vistas}`
          )
          .join(",")}|` +
        `${b.actividades
          .map((a) => `${a.id}:${a.titulo}:${a.entregasCount}:${a.fechaLimiteTexto ?? ""}`)
          .join(",")}|` +
        `${b.quizzes
          .map((q) => `${q.id}:${q.titulo}:${q.visible}:${q.preguntasCount}:${q.intentosCount}`)
          .join(",")}`
    )
    .join("||");
}

function resumenBloque(bloque: TutorBloqueData): string {
  const partes: string[] = [];
  if (bloque.lecciones.length > 0) {
    partes.push(
      `${bloque.lecciones.length} ${bloque.lecciones.length === 1 ? "subtema" : "subtemas"}`
    );
  }
  if (bloque.actividades.length > 0) {
    partes.push(
      `${bloque.actividades.length} ${bloque.actividades.length === 1 ? "tarea" : "tareas"}`
    );
  }
  if (bloque.quizzes.length > 0) {
    partes.push(
      `${bloque.quizzes.length} ${bloque.quizzes.length === 1 ? "evaluación" : "evaluaciones"}`
    );
  }
  return partes.length > 0 ? partes.join(" · ") : "Tema vacío";
}

function TarjetaInsercionProvisional({
  tituloTema,
  numeroTema,
}: {
  tituloTema: string;
  numeroTema: number;
}) {
  const numTxt = String(numeroTema).padStart(2, "0");
  return (
    <div
      role="status"
      className="my-2 flex items-center gap-3 rounded-2xl border-2 border-primary bg-primary/10 px-5 py-4 text-sm font-semibold text-foreground"
    >
      <Loader2 className="size-5 shrink-0 animate-spin text-primary" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
          Tema {numTxt} · Agregando al curso…
        </p>
        <p className="truncate font-heading text-base font-bold text-foreground">{tituloTema}</p>
      </div>
    </div>
  );
}

/**
 * Paso 3 (Ola 1) — bosquejo rápido de un nuevo Tema en una sola línea (estilo
 * Notion / Teachable): escribe el título y pulsa Enter sin abrir modales.
 */
function FormularioTemaRapido({
  courseId,
  siguienteNumero,
}: {
  courseId: string;
  siguienteNumero: number;
}) {
  const [titulo, setTitulo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [creando, startTransition] = useTransition();

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const limpio = titulo.trim();
    if (limpio.length < 3) {
      setError("Escribe al menos 3 caracteres para el título del tema.");
      return;
    }

    setError(null);
    const datos = new FormData();
    datos.set("courseId", courseId);
    datos.set("titulo", limpio);

    startTransition(async () => {
      const res = await crearSeccion(null, datos);
      if (!res.success) {
        setError(res.error);
        return;
      }
      setTitulo("");
    });
  };

  const numTxt = String(siguienteNumero).padStart(2, "0");

  return (
    <form
      onSubmit={enviar}
      className="space-y-1.5 rounded-2xl border border-dashed border-border/80 bg-muted/15 p-3 transition-colors focus-within:border-primary/60 focus-within:bg-card"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="shrink-0 rounded-xl bg-muted px-2.5 py-1.5 font-mono text-[11px] font-bold text-muted-foreground">
          Tema {numTxt}
        </span>
        <Input
          type="text"
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value);
            if (error) setError(null);
          }}
          disabled={creando}
          placeholder="Bosquejo rápido: escribe el título de un nuevo tema y pulsa Enter…"
          aria-label="Título rápido para nuevo tema"
          className="h-10 min-w-0 flex-1 border-transparent bg-transparent text-sm shadow-none focus-visible:border-primary/40"
        />
        <Button
          type="submit"
          size="sm"
          variant="secondary"
          disabled={creando || titulo.trim().length < 3}
          className="min-h-10 shrink-0 gap-1.5 px-3 text-xs font-bold"
        >
          {creando ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="size-3.5 text-primary" aria-hidden="true" />
          )}
          {creando ? "Creando…" : "Agregar tema"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="px-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

/**
 * Paso 3 (Ola 1) — bosquejo rápido de un Subtema (lectura base editable) dentro
 * de un Tema con solo escribir su título y pulsar Enter.
 */
function FormularioSubtemaRapido({
  courseId,
  seccionId,
  codigoSiguiente,
}: {
  courseId: string;
  seccionId: string;
  codigoSiguiente: string;
}) {
  const [titulo, setTitulo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [creando, startTransition] = useTransition();

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const limpio = titulo.trim();
    if (limpio.length < 2) {
      setError("Escribe un título breve para el subtema.");
      return;
    }

    setError(null);
    const datos = new FormData();
    datos.set("courseId", courseId);
    datos.set("seccionId", seccionId);
    datos.set("titulo", limpio);
    datos.set(
      "contenido",
      `## ${limpio}\n\nBorrador inicial. Pulsa **Editar** para redactar el contenido o insertar videos, código y preguntas rápidas.`
    );

    startTransition(async () => {
      const res = await crearContenidoTexto(null, datos);
      if (!res.success) {
        setError(res.error);
        return;
      }
      setTitulo("");
    });
  };

  return (
    <form
      onSubmit={enviar}
      className="space-y-1 rounded-2xl border border-dashed border-border/70 bg-muted/10 px-3 py-2 transition-colors focus-within:border-primary/50 focus-within:bg-background"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="shrink-0 font-mono text-[11px] font-bold text-muted-foreground">
          {codigoSiguiente}
        </span>
        <Input
          type="text"
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value);
            if (error) setError(null);
          }}
          disabled={creando}
          placeholder="Bosquejo rápido: escribe un subtema y pulsa Enter (luego lo editas)…"
          aria-label={`Agregar subtema ${codigoSiguiente} rápido`}
          className="h-9 min-w-0 flex-1 border-transparent bg-transparent text-xs shadow-none focus-visible:border-primary/40"
        />
        <Button
          type="submit"
          size="xs"
          variant="ghost"
          disabled={creando || titulo.trim().length < 2}
          className="min-h-8 shrink-0 gap-1 px-2.5 text-xs font-bold text-primary hover:bg-primary/10"
        >
          {creando ? (
            <Loader2 className="size-3 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="size-3.5" aria-hidden="true" />
          )}
          {creando ? "Creando…" : "Subtema"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="px-1 text-[11px] text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

function SortableLeccionRow({
  courseId,
  contenido,
  codigoSubtema,
  seccionId,
  esPrimero,
  esUltimo,
  secciones,
  deshabilitado = false,
  recienAgregado = false,
}: {
  courseId: string;
  contenido: TutorContentItemData;
  codigoSubtema: string;
  seccionId: string;
  esPrimero: boolean;
  esUltimo: boolean;
  secciones: { id: string; titulo: string }[];
  deshabilitado?: boolean;
  recienAgregado?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `leccion:${contenido.id}`,
    disabled: deshabilitado,
    data: { tipo: "leccion", contentId: contenido.id, seccionId, titulo: contenido.titulo },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={cn(
        isDragging && "opacity-40",
        recienAgregado && "rounded-2xl ring-2 ring-success/55"
      )}
    >
      <div className="mb-1 flex items-center gap-2 px-1">
        <span className="text-[10px] font-bold tracking-wider text-muted-foreground tabular-nums uppercase">
          Subtema {codigoSubtema}
        </span>
        {recienAgregado && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-success uppercase">
            <CheckCircle2 className="size-3" aria-hidden="true" />
            Recién agregado
          </span>
        )}
      </div>
      <TutorContentItem
        courseId={courseId}
        contenido={contenido}
        esPrimero={esPrimero}
        esUltimo={esUltimo}
        secciones={secciones}
        arrastrando={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </li>
  );
}

/**
 * Ranura explícita de posición para insertar un tema de la Biblioteca como
 * nuevo capítulo/tema del libro exactamente donde el docente lo suelta
 * (al comienzo, entre dos temas o al final).
 *
 * Altura fija en reposo y durante el arrastre para que el temario NO salte ni
 * un píxel al empezar a arrastrar y `@dnd-kit` mida siempre la posición real.
 */
function RanuraPosicionBloque({
  posicion,
  totalBloques,
  arrastrandoTemaTitulo,
  variante,
}: {
  posicion: number;
  totalBloques: number;
  arrastrandoTemaTitulo: string | null;
  variante: "vacio" | "comienzo" | "entre" | "final";
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `drop-posicion:${posicion}`,
    data: { tipo: "posicion-bloque", posicion },
  });

  const activo = arrastrandoTemaTitulo !== null;
  const numTema = String(posicion + 1).padStart(2, "0");

  let texto = "";
  if (variante === "vacio") {
    texto =
      isOver && arrastrandoTemaTitulo
        ? `¡Suelta ahora! Se creará el Tema 01: «${arrastrandoTemaTitulo}»`
        : activo
          ? `Suelta aquí para crear el Tema 01 con «${arrastrandoTemaTitulo}»`
          : "Arrastra un tema de la biblioteca aquí para crear el Tema 01";
  } else if (variante === "comienzo") {
    texto =
      isOver && arrastrandoTemaTitulo
        ? `¡Suelta ahora! «${arrastrandoTemaTitulo}» quedará al comienzo (Tema 01)`
        : activo
          ? "Al comienzo · suelta aquí para insertar como Tema 01"
          : "Al comienzo del libro: suelta un tema aquí si quieres que sea el Tema 01";
  } else if (variante === "entre") {
    texto =
      isOver && arrastrandoTemaTitulo
        ? `¡Suelta ahora! «${arrastrandoTemaTitulo}» quedará aquí como Tema ${numTema}`
        : activo
          ? `Insertar nuevo tema aquí · será el Tema ${numTema}`
          : `Soltar aquí para agregar como Tema ${numTema}`;
  } else {
    const etiquetaFinal = totalBloques === 0 ? "Tema 01" : `Tema ${numTema} (al final)`;
    texto =
      isOver && arrastrandoTemaTitulo
        ? `¡Suelta ahora! «${arrastrandoTemaTitulo}» quedará al final (Tema ${numTema})`
        : activo
          ? `Al final del libro · suelta aquí para crear el ${etiquetaFinal}`
          : `Al final del libro: suelta un tema aquí para agregarlo como ${etiquetaFinal}`;
  }

  return (
    // El contenedor externo lleva el `ref` droppable y el espaciado como padding
    // (no margin) para que no exista ni un píxel muerto entre zonas de caída.
    <div
      ref={setNodeRef}
      className={cn(
        variante === "entre"
          ? "py-2"
          : variante === "comienzo"
            ? "pb-3"
            : variante === "final"
              ? "pt-3"
              : ""
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 text-center text-xs font-semibold transition-colors",
          variante === "entre"
            ? "h-9"
            : variante === "comienzo"
              ? "h-11"
              : variante === "final"
                ? "min-h-14 py-3"
                : "min-h-16 py-3.5",
          isOver
            ? "border-primary bg-primary/15 text-primary ring-2 ring-primary/35"
            : activo
              ? "border-primary/70 bg-primary/10 text-foreground"
              : variante === "entre"
                ? "border-border/50 bg-transparent text-muted-foreground/80"
                : "border-border/80 bg-muted/20 text-muted-foreground"
        )}
      >
        <Sparkles
          className={cn(
            "size-3.5 shrink-0",
            activo || isOver ? "text-primary" : "text-muted-foreground/75"
          )}
          aria-hidden="true"
        />
        <span className="truncate">{texto}</span>
      </div>
    </div>
  );
}

function SortableBloqueCard({
  courseId,
  bloque,
  indiceBloque,
  totalBloques,
  totalInscritos,
  opcionesSeccion,
  abierto,
  onAlternar,
  arrastrandoTema,
  arrastrandoLeccionAjena,
  recienAgregado,
  insertandoEnEsteBloque,
  titulosRecienAgregados,
  otrosCursos,
  onAbrirBibliotecaParaBloque,
}: {
  courseId: string;
  bloque: TutorBloqueData;
  indiceBloque: number;
  totalBloques: number;
  totalInscritos: number;
  opcionesSeccion: { id: string; titulo: string }[];
  abierto: boolean;
  onAlternar: () => void;
  arrastrandoTema: boolean;
  arrastrandoLeccionAjena: boolean;
  recienAgregado: boolean;
  insertandoEnEsteBloque?: string | null;
  titulosRecienAgregados?: ReadonlySet<string>;
  otrosCursos: CursoDestinoResumen[];
  onAbrirBibliotecaParaBloque?: (seccionId: string) => void;
}) {
  const [mostrarAgregar, setMostrarAgregar] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef: setSortableRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `bloque:${bloque.id}`,
    // Deshabilitamos sortable mientras se arrastra un tema de la biblioteca
    // para que los bloques queden completamente quietos y estables al soltar.
    disabled: arrastrandoTema,
    data: { tipo: "bloque", seccionId: bloque.id, titulo: bloque.titulo },
  });

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `drop-bloque:${bloque.id}`,
    data: { tipo: "drop-bloque", seccionId: bloque.id },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const numeroFormateado = String(indiceBloque + 1).padStart(2, "0");
  const IconoActividad = ESTILO_HITO.ACTIVIDAD.Icon;
  const IconoExamen = ESTILO_HITO.EXAMEN.Icon;
  const hayHitos = bloque.actividades.length > 0 || bloque.quizzes.length > 0;
  const mostrarGuiaSoltar =
    (arrastrandoTema && isOver) || (arrastrandoLeccionAjena && isOver);

  return (
    <div id={`bloque-${bloque.id}`} ref={setDropRef} className="scroll-mt-24">
      <article
        ref={setSortableRef}
        style={style}
        className={cn(
          claseColorBloque(bloque.color),
          "overflow-hidden rounded-2xl border bg-card transition-all",
          bloque.esActual ? "border-[var(--bloque)]/50" : "border-border/80",
          recienAgregado && "border-success ring-2 ring-success/35",
          isDragging && "opacity-45 ring-2 ring-primary/40",
          isOver &&
            (arrastrandoTema || arrastrandoLeccionAjena) &&
            "border-primary ring-2 ring-primary/45"
        )}
      >
      {/* CABECERA DE BLOQUE (mismo lenguaje visual US64 que el estudiante) */}
      <div className="flex items-center gap-3 bg-[var(--bloque-suave)] p-4 sm:p-5">
        <button
          type="button"
          aria-label={`Arrastrar bloque ${bloque.titulo}`}
          title="Arrastra para cambiar el orden de los bloques"
          className="flex size-10 shrink-0 cursor-grab items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground active:cursor-grabbing touch:size-11"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="size-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onAlternar}
          aria-expanded={abierto}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--bloque)]/25 bg-card/85 text-[var(--bloque)]"
              aria-hidden="true"
            >
              <BloqueIcono icono={bloque.icono} className="size-5" />
            </span>

            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                  Tema {numeroFormateado}
                </span>
                {bloque.esActual && (
                  <Badge variant="success" className="text-[11px] font-semibold">
                    Semana actual
                  </Badge>
                )}
                {bloque.estado === "NO_DISPONIBLE" && (
                  <Badge variant="secondary" className="text-[11px]">
                    Oculto para estudiantes
                  </Badge>
                )}
                {recienAgregado && (
                  <Badge variant="success" className="text-[11px] font-semibold">
                    Recién agregado
                  </Badge>
                )}
              </div>
              <h3 className="truncate font-heading text-lg font-bold text-foreground sm:text-xl">
                {bloque.titulo}
              </h3>
              <p className="text-xs font-medium text-muted-foreground">{resumenBloque(bloque)}</p>
            </div>
          </div>

          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-2xl text-muted-foreground transition-transform duration-200",
              abierto && "rotate-180 text-foreground"
            )}
            aria-hidden="true"
          >
            <ChevronDown className="size-4" />
          </span>
        </button>
      </div>

      {/* Vista Índice compacto: cuando el tema está plegado, deja ver sus
          subtemas (1.1, 1.2...) y evaluaciones como el índice de un libro. */}
      {!abierto && (bloque.lecciones.length > 0 || hayHitos) && (
        <div className="border-t border-border/50 bg-background/60 px-5 py-3">
          <ol className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
            {bloque.lecciones.map((lec, idx) => (
              <li key={lec.id} className="flex items-baseline gap-1.5 truncate">
                <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--bloque)]">
                  {indiceBloque + 1}.{idx + 1}
                </span>
                <span className="truncate text-foreground/90">{lec.titulo}</span>
              </li>
            ))}
            {bloque.actividades.map((act) => (
              <li
                key={act.id}
                className="flex items-baseline gap-1.5 truncate text-[var(--tipo-actividad)]"
              >
                <span className="shrink-0 text-[10px] font-bold uppercase">Tarea:</span>
                <span className="truncate">{act.titulo}</span>
              </li>
            ))}
            {bloque.quizzes.map((quiz) => (
              <li
                key={quiz.id}
                className="flex items-baseline gap-1.5 truncate text-[var(--tipo-examen)]"
              >
                <span className="shrink-0 text-[10px] font-bold uppercase">Evaluación:</span>
                <span className="truncate">{quiz.titulo}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Aviso inmediato cuando se están sumando subtemas dentro de este tema */}
      {insertandoEnEsteBloque && (
        <div
          role="status"
          className="flex items-center gap-2 border-t border-primary/40 bg-primary/10 px-4 py-2.5 text-xs font-semibold text-primary"
        >
          <Loader2 className="size-3.5 shrink-0 animate-spin" aria-hidden="true" />
          <span>
            Sumando subtemas de «{insertandoEnEsteBloque}» dentro del Tema {numeroFormateado}…
          </span>
        </div>
      )}

      {/* Aviso visual de destino al arrastrar un tema o una lección de otro tema
          (visible incluso si el tema está plegado). */}
      {mostrarGuiaSoltar && (
        <div
          className={cn(
            "border-t border-dashed px-4 py-2.5 text-center text-xs font-semibold transition-colors",
            isOver
              ? "border-primary bg-primary/10 text-primary"
              : "border-[var(--bloque)]/40 bg-[var(--bloque-suave)]/60 text-foreground"
          )}
        >
          {arrastrandoTema
            ? `¡Suelta aquí! Se sumarán sus subtemas dentro del Tema ${numeroFormateado} («${bloque.titulo}»)`
            : `Suelta aquí para mover el subtema al Tema ${numeroFormateado} («${bloque.titulo}»)`}
        </div>
      )}

      {/* CUERPO DEL BLOQUE */}
      {abierto && (
        <div className="space-y-5 border-t border-border/60 p-5 sm:p-6">

          {/* Barra contextual superior del bloque: + Agregar aquí y Opciones plegadas */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant={mostrarAgregar ? "secondary" : "outline"}
              size="sm"
              onClick={() => setMostrarAgregar((v) => !v)}
              className="min-h-10 gap-1.5 text-xs font-semibold"
              aria-expanded={mostrarAgregar}
            >
              <Plus className="size-4 text-primary" aria-hidden="true" />
              {mostrarAgregar ? "Cerrar menú de creación" : "Agregar subtema a este tema"}
            </Button>

            <details className="group/opciones">
              <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-2xl px-2.5 text-xs font-semibold text-muted-foreground select-none hover:bg-muted/40 hover:text-foreground [&::-webkit-details-marker]:hidden">
                <Settings2 className="size-3.5" aria-hidden="true" />
                Opciones del tema
              </summary>

              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-muted/20 p-4">
                <RenameSectionForm seccionId={bloque.id} tituloActual={bloque.titulo} />
                <SectionAppearanceForm
                  seccionId={bloque.id}
                  titulo={bloque.titulo}
                  colorActual={bloque.color}
                  iconoActual={bloque.icono}
                />
                <SectionControls
                  seccionId={bloque.id}
                  esPrimera={indiceBloque === 0}
                  esUltima={indiceBloque === totalBloques - 1}
                  estado={bloque.estado}
                  esActual={bloque.esActual}
                />
                <DuplicateSectionControls seccionId={bloque.id} otrosCursos={otrosCursos} />
              </div>
            </details>
          </div>

          {/* Creación contextual dentro del bloque, agrupada en Material / Evaluar / Biblioteca */}
          {mostrarAgregar && (
            <div className="space-y-3 rounded-2xl border border-primary/25 bg-primary/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-foreground">
                  Agregar directo en «{bloque.titulo}»:
                </p>
                {onAbrirBibliotecaParaBloque && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => onAbrirBibliotecaParaBloque(bloque.id)}
                    className="min-h-8 gap-1.5 text-xs font-bold"
                  >
                    <Library className="size-3.5 text-primary" aria-hidden="true" />
                    Insertar desde biblioteca
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  Material:
                </span>
                <CreateTextContentForm
                  courseId={courseId}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Lectura"
                />
                <CreateVideoContentForm
                  courseId={courseId}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Video"
                />
                <UploadDocumentForm
                  courseId={courseId}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Documento"
                />
                <CreateCodeContentForm
                  courseId={courseId}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Código"
                />
                <CreateLinkContentForm
                  courseId={courseId}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Recurso web"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border/50 pt-2.5">
                <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  Evaluar:
                </span>
                <CreateActivityForm
                  courseId={courseId}
                  secciones={opcionesSeccion}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Tarea"
                  varianteBoton="outline"
                />
                <CreateQuizForm
                  courseId={courseId}
                  secciones={opcionesSeccion}
                  seccionIdPorDefecto={bloque.id}
                  etiquetaBoton="Evaluación"
                />
              </div>
            </div>
          )}

          {/* LECCIONES ORDENABLES POR DRAG & DROP */}
          <SortableContext
            items={bloque.lecciones.map((l) => `leccion:${l.id}`)}
            strategy={verticalListSortingStrategy}
          >
            {bloque.lecciones.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border/70 bg-muted/15 px-4 py-5 text-center text-xs text-muted-foreground">
                Aún no hay subtemas en este tema. Usa <strong>Agregar subtema</strong>, escribe uno
                rápido abajo o suelta un tema de la biblioteca.
              </p>
            ) : (
              <ul className="space-y-3">
                {bloque.lecciones.map((leccion, idx) => (
                  <SortableLeccionRow
                    key={leccion.id}
                    courseId={courseId}
                    contenido={leccion}
                    codigoSubtema={`${indiceBloque + 1}.${idx + 1}`}
                    seccionId={bloque.id}
                    esPrimero={idx === 0}
                    esUltimo={idx === bloque.lecciones.length - 1}
                    secciones={opcionesSeccion}
                    deshabilitado={arrastrandoTema}
                    recienAgregado={
                      recienAgregado && Boolean(titulosRecienAgregados?.has(leccion.titulo))
                    }
                  />
                ))}
              </ul>
            )}
          </SortableContext>

          <FormularioSubtemaRapido
            courseId={courseId}
            seccionId={bloque.id}
            codigoSiguiente={`${indiceBloque + 1}.${bloque.lecciones.length + 1}`}
          />

          {/* HITOS EVALUABLES INTEGRADOS EN EL MISMO BLOQUE (espejo de la vista estudiante) */}
          {hayHitos && (
            <div className="space-y-3 border-t border-border/60 pt-4">
              <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                Tareas y evaluaciones de este bloque
              </p>

              <ul className="space-y-2.5">
                {bloque.actividades.map((actividad) => {
                  const esNueva =
                    recienAgregado && Boolean(titulosRecienAgregados?.has(actividad.titulo));
                  return (
                  <li
                    key={actividad.id}
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/90 p-4 transition-colors hover:border-primary/40",
                      ESTILO_HITO.ACTIVIDAD.bordeIzquierdo,
                      esNueva && "border-success ring-2 ring-success/40"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-2xl",
                          ESTILO_HITO.ACTIVIDAD.iconoClase
                        )}
                        aria-hidden="true"
                      >
                        <IconoActividad className="size-4" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "block text-[10px] font-bold tracking-wider uppercase",
                              ESTILO_HITO.ACTIVIDAD.etiquetaClase
                            )}
                          >
                            {ESTILO_HITO.ACTIVIDAD.etiqueta}
                          </span>
                          {esNueva && (
                            <Badge variant="success" className="text-[10px] font-bold">
                              Nueva
                            </Badge>
                          )}
                        </div>
                        <Link
                          href={`/tutor/cursos/${courseId}/actividades/${actividad.id}`}
                          className="block truncate font-heading text-sm font-bold text-foreground transition-colors hover:text-primary"
                        >
                          {actividad.titulo}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {actividad.puntajeMaximo} pts
                          {actividad.fechaLimiteTexto ? ` · hasta el ${actividad.fechaLimiteTexto}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge
                        variant={actividad.entregasCount > 0 ? "success" : "secondary"}
                        className="font-semibold"
                      >
                        {actividad.entregasCount} de {totalInscritos} entregaron
                      </Badge>
                      <DeleteEvaluacionForm
                        tipo="actividad"
                        id={actividad.id}
                        titulo={actividad.titulo}
                        trabajoAsociado={actividad.entregasCount}
                      />
                    </div>
                  </li>
                  );
                })}

                {bloque.quizzes.map((quiz) => {
                  const esNuevo =
                    recienAgregado && Boolean(titulosRecienAgregados?.has(quiz.titulo));
                  return (
                  <li
                    key={quiz.id}
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/90 p-4 transition-colors hover:border-primary/40",
                      ESTILO_HITO.EXAMEN.bordeIzquierdo,
                      esNuevo && "border-success ring-2 ring-success/40"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-2xl",
                          ESTILO_HITO.EXAMEN.iconoClase
                        )}
                        aria-hidden="true"
                      >
                        <IconoExamen className="size-4" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "block text-[10px] font-bold tracking-wider uppercase",
                              ESTILO_HITO.EXAMEN.etiquetaClase
                            )}
                          >
                            {ESTILO_HITO.EXAMEN.etiqueta}
                          </span>
                          {esNuevo && (
                            <Badge variant="success" className="text-[10px] font-bold">
                              Nueva
                            </Badge>
                          )}
                        </div>
                        <Link
                          href={`/tutor/cursos/${courseId}/quizzes/${quiz.id}`}
                          className="block truncate font-heading text-sm font-bold text-foreground transition-colors hover:text-primary"
                        >
                          {quiz.titulo}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {quiz.preguntasCount}{" "}
                          {quiz.preguntasCount === 1 ? "pregunta" : "preguntas"} ·{" "}
                          {quiz.intentosCount}{" "}
                          {quiz.intentosCount === 1 ? "intento" : "intentos"}
                          {quiz.intentosMaximos ? ` · máx. ${quiz.intentosMaximos}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge
                        variant={quiz.visible ? "success" : "secondary"}
                        className="font-semibold"
                      >
                        {quiz.visible ? "Publicado" : "Oculto"}
                      </Badge>
                      <DeleteEvaluacionForm
                        tipo="evaluacion"
                        id={quiz.id}
                        titulo={quiz.titulo}
                        trabajoAsociado={quiz.intentosCount}
                      />
                    </div>
                  </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}
      </article>
    </div>
  );
}

/**
 * US67 (26/12/2026) — Taller interactivo de bloques del Tutor.
 *
 * Permite reordenar bloques, arrastrar lecciones dentro de un bloque o hacia
 * otro bloque, ver tareas y exámenes dentro de su temática y crear material
 * contextual sin perder la posición. Además expone el mismo `DndContext` para
 * que la Biblioteca de Temas (US68) se pueda arrastrar directo al temario.
 */
export function TutorBlocksWorkshop({
  courseId,
  bloquesIniciales,
  sueltos,
  totalInscritos,
  botonBiblioteca,
  panelBiblioteca,
  bloqueDestacadoId,
  titulosRecienAgregados,
  insercionEnCurso,
  otrosCursos = [],
  modoVista = "detallado",
  onCambiarModoVista,
  alSoltarTemaDeBiblioteca,
  alAbrirBibliotecaParaBloque,
  avisoExterno,
}: {
  courseId: string;
  bloquesIniciales: TutorBloqueData[];
  sueltos: {
    lecciones: TutorContentItemData[];
    actividades: TutorActividadItem[];
    quizzes: TutorQuizItem[];
  };
  totalInscritos: number;
  /** Botón compacto para abrir/cerrar la Biblioteca de Temas junto a Nuevo tema. */
  botonBiblioteca?: ReactNode;
  /** Slot para el panel lateral arrastrable de US68 (Biblioteca de Temas). */
  panelBiblioteca?: ReactNode;
  /** Id de tema recién creado o actualizado desde la biblioteca, para destacarlo y abrirlo. */
  bloqueDestacadoId?: string | null;
  /** Títulos recién agregados en la última inserción para marcarlos con "Recién agregado". */
  titulosRecienAgregados?: ReadonlySet<string>;
  /** Estado optimista inmediato al soltar o agregar un tema (evita sensación de rebote). */
  insercionEnCurso?: InsercionTemaEnCurso | null;
  /** Otros cursos propios del tutor para copiarles un tema (Paso 4). */
  otrosCursos?: CursoDestinoResumen[];
  /** Vista del libro: "indice" (capítulos compactos con 1.1, 1.2) o "detallado". */
  modoVista?: "indice" | "detallado";
  onCambiarModoVista?: (modo: "indice" | "detallado") => void;
  alSoltarTemaDeBiblioteca?: (
    temaId: string,
    destino: { seccionDestinoId: string | null; posicionBloque?: number | null }
  ) => void;
  alAbrirBibliotecaParaBloque?: (seccionId: string) => void;
  avisoExterno?: ReactNode;
}) {
  const firmaActual = firmaDeBloques(bloquesIniciales);
  const [firmaVista, setFirmaVista] = useState(firmaActual);
  const [bloques, setBloques] = useState<TutorBloqueData[]>(bloquesIniciales);
  const [errorDnd, setErrorDnd] = useState<string | null>(null);
  const [mensajeDnd, setMensajeDnd] = useState<string | null>(null);
  const [arrastrado, setArrastrado] = useState<ItemArrastrado>(null);
  const [overTemaId, setOverTemaId] = useState<string | null>(null);
  const [guardando, startTransition] = useTransition();
  const ultimoScrollRef = useRef<string | null>(null);

  // Sincroniza estado local con props del servidor al revalidar tras crear/editar
  // (patrón oficial de React sin `setState` dentro de `useEffect`, Regla 2).
  if (firmaActual !== firmaVista) {
    setFirmaVista(firmaActual);
    setBloques(bloquesIniciales);
  }

  // Lleva la pantalla suavemente al tema recién creado o actualizado una sola
  // vez por inserción (efecto puro de DOM, sin `setState`, Regla 2).
  useEffect(() => {
    if (!bloqueDestacadoId) {
      ultimoScrollRef.current = null;
      return;
    }
    const yaExiste = bloques.some((b) => b.id === bloqueDestacadoId);
    if (!yaExiste || ultimoScrollRef.current === bloqueDestacadoId) return;

    const nodo = document.getElementById(`bloque-${bloqueDestacadoId}`);
    if (nodo) {
      ultimoScrollRef.current = bloqueDestacadoId;
      nodo.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [bloqueDestacadoId, bloques]);

  // Overrides manuales de abrir/cerrar sobre el modo de vista actual (índice vs detallado).
  const [modoVistaPrevio, setModoVistaPrevio] = useState(modoVista);
  const [overridesAbiertos, setOverridesAbiertos] = useState<Record<string, boolean>>({});
  if (modoVista !== modoVistaPrevio) {
    setModoVistaPrevio(modoVista);
    setOverridesAbiertos({});
  }

  const estaBloqueAbierto = (bloqueId: string): boolean => {
    if (bloqueId in overridesAbiertos) {
      return overridesAbiertos[bloqueId];
    }
    if (bloqueId === bloqueDestacadoId) {
      return true;
    }
    return modoVista === "detallado";
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const opcionesSeccion = bloques.map((b) => ({ id: b.id, titulo: b.titulo }));

  const alternarBloque = (id: string) => {
    setOverridesAbiertos((prev) => ({ ...prev, [id]: !estaBloqueAbierto(id) }));
  };

  const cambiarAIndice = () => {
    setOverridesAbiertos({});
    onCambiarModoVista?.("indice");
  };

  const cambiarADetallado = () => {
    setOverridesAbiertos({});
    onCambiarModoVista?.("detallado");
  };

  const handleDragStart = (event: DragStartEvent) => {
    setMensajeDnd(null);
    setErrorDnd(null);
    setOverTemaId(null);
    const data = event.active.data.current as
      | { tipo?: string; titulo?: string; seccionId?: string }
      | undefined;

    if (data?.tipo === "bloque" && data.titulo) {
      setArrastrado({ tipo: "bloque", titulo: data.titulo });
    } else if (data?.tipo === "leccion" && data.titulo && data.seccionId) {
      setArrastrado({ tipo: "leccion", titulo: data.titulo, seccionId: data.seccionId });
    } else if (data?.tipo === "tema-biblioteca" && data.titulo) {
      setArrastrado({ tipo: "tema", titulo: data.titulo });
    } else {
      setArrastrado(null);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const data = event.active.data.current as { tipo?: string } | undefined;
    if (data?.tipo !== "tema-biblioteca") return;
    setOverTemaId(event.over ? String(event.over.id) : null);
  };

  const handleDragCancel = () => {
    setArrastrado(null);
    setOverTemaId(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setArrastrado(null);
    setOverTemaId(null);
    setErrorDnd(null);

    if (!over) return;

    const activeData = active.data.current as
      | { tipo?: string; seccionId?: string; contentId?: string; temaId?: string }
      | undefined;
    const overData = over.data.current as
      | { tipo?: string; seccionId?: string; contentId?: string }
      | undefined;

    // 1. Soltar un tema de la Biblioteca de Temas (US68):
    // SOLO inserta si el puntero soltó DENTRO de una zona explícita
    // (`drop-posicion:<n>`, `drop-tema-nuevo-bloque` o `drop-bloque:<id>`).
    if (activeData?.tipo === "tema-biblioteca" && activeData.temaId && alSoltarTemaDeBiblioteca) {
      const destino = resolverDestinoTema(over.id);
      if (!destino.valido) return;
      alSoltarTemaDeBiblioteca(activeData.temaId, {
        seccionDestinoId: destino.seccionDestinoId,
        posicionBloque: destino.posicionBloque,
      });
      return;
    }

    if (active.id === over.id) return;

    // 2. Reordenar bloques completos
    if (activeData?.tipo === "bloque" && overData?.seccionId) {
      const idxOrigen = bloques.findIndex((b) => b.id === activeData.seccionId);
      const idxDestino = bloques.findIndex((b) => b.id === overData.seccionId);
      if (idxOrigen === -1 || idxDestino === -1 || idxOrigen === idxDestino) return;

      const previos = bloques;
      const reordenados = arrayMove(bloques, idxOrigen, idxDestino);
      setBloques(reordenados);

      startTransition(async () => {
        const res = await reordenarBloques({
          courseId,
          ordenSeccionIds: reordenados.map((b) => b.id),
        });
        if (!res.success) {
          setBloques(previos);
          setErrorDnd(res.error);
          return;
        }
        setMensajeDnd("Orden de los bloques actualizado.");
      });
      return;
    }

    // 3. Reordenar o mover lección (mismo bloque u otro bloque)
    if (activeData?.tipo === "leccion" && activeData.contentId && activeData.seccionId) {
      const seccionOrigenId = activeData.seccionId;
      const seccionDestinoId = overData?.seccionId;
      if (!seccionDestinoId) return;

      const bloqueOrigen = bloques.find((b) => b.id === seccionOrigenId);
      const bloqueDestino = bloques.find((b) => b.id === seccionDestinoId);
      if (!bloqueOrigen || !bloqueDestino) return;

      const leccionMovida = bloqueOrigen.lecciones.find((l) => l.id === activeData.contentId);
      if (!leccionMovida) return;

      const previos = bloques;
      let ordenIdsEnDestino: string[] = [];

      if (seccionOrigenId === seccionDestinoId) {
        const idxOrigen = bloqueOrigen.lecciones.findIndex((l) => l.id === activeData.contentId);
        const idxDestino = overData.contentId
          ? bloqueOrigen.lecciones.findIndex((l) => l.id === overData.contentId)
          : bloqueOrigen.lecciones.length - 1;
        if (idxOrigen === -1 || idxDestino === -1 || idxOrigen === idxDestino) return;

        const nuevasLecciones = arrayMove(bloqueOrigen.lecciones, idxOrigen, idxDestino);
        ordenIdsEnDestino = nuevasLecciones.map((l) => l.id);

        setBloques(
          bloques.map((b) =>
            b.id === seccionOrigenId ? { ...b, lecciones: nuevasLecciones } : b
          )
        );
      } else {
        const leccionesOrigen = bloqueOrigen.lecciones.filter(
          (l) => l.id !== activeData.contentId
        );
        const sinMovida = bloqueDestino.lecciones.filter((l) => l.id !== activeData.contentId);
        const idxInsercion = overData.contentId
          ? sinMovida.findIndex((l) => l.id === overData.contentId)
          : sinMovida.length;
        const pos = idxInsercion === -1 ? sinMovida.length : idxInsercion;
        const actualizadasDestino = [
          ...sinMovida.slice(0, pos),
          { ...leccionMovida, seccionId: seccionDestinoId },
          ...sinMovida.slice(pos),
        ];
        ordenIdsEnDestino = actualizadasDestino.map((l) => l.id);

        setBloques(
          bloques.map((b) => {
            if (b.id === seccionOrigenId) return { ...b, lecciones: leccionesOrigen };
            if (b.id === seccionDestinoId) return { ...b, lecciones: actualizadasDestino };
            return b;
          })
        );
      }

      const cambioDeBloque = seccionOrigenId !== seccionDestinoId;
      startTransition(async () => {
        const res = await moverYReordenarLeccion({
          courseId,
          contentId: activeData.contentId!,
          seccionDestinoId,
          ordenIdsEnDestino,
        });
        if (!res.success) {
          setBloques(previos);
          setErrorDnd(res.error);
          return;
        }
        setMensajeDnd(
          cambioDeBloque
            ? `Lección «${leccionMovida.titulo}» movida a «${bloqueDestino.titulo}».`
            : "Orden de las lecciones actualizado."
        );
      });
    }
  };

  const descripcionDestinoEnVivo = (() => {
    if (arrastrado?.tipo !== "tema") return null;
    const destino = resolverDestinoTema(overTemaId);
    if (!destino.valido) {
      return {
        valido: false,
        texto: "Suéltalo en una zona punteada o sobre un tema existente",
      };
    }
    if (destino.seccionDestinoId) {
      const idx = bloques.findIndex((b) => b.id === destino.seccionDestinoId);
      const bloqueObjetivo = idx >= 0 ? bloques[idx] : null;
      const num = String(idx + 1).padStart(2, "0");
      return {
        valido: true,
        texto: bloqueObjetivo
          ? `Sumar subtemas al Tema ${num}: «${bloqueObjetivo.titulo}»`
          : "Sumar subtemas al tema seleccionado",
      };
    }
    const pos = destino.posicionBloque ?? bloques.length;
    const num = String(pos + 1).padStart(2, "0");
    if (bloques.length === 0) {
      return { valido: true, texto: "Nuevo capítulo · será el Tema 01" };
    }
    if (pos === 0) {
      return { valido: true, texto: "Nuevo tema al comienzo (Tema 01)" };
    }
    if (pos >= bloques.length) {
      return { valido: true, texto: `Nuevo tema al final (Tema ${num})` };
    }
    return { valido: true, texto: `Nuevo tema aquí (Tema ${num})` };
  })();

  const posicionInsercionProvisional =
    insercionEnCurso && insercionEnCurso.seccionDestinoId === null
      ? insercionEnCurso.posicionBloque === null
        ? bloques.length
        : Math.max(0, Math.min(insercionEnCurso.posicionBloque, bloques.length))
      : null;

  const haySueltos =
    sueltos.lecciones.length > 0 ||
    sueltos.actividades.length > 0 ||
    sueltos.quizzes.length > 0;

  const salud = calcularSaludCurso(bloques, sueltos);
  const [busquedaTemario, setBusquedaTemario] = useState("");
  const hayBusquedaTemario = busquedaTemario.trim().length > 0;
  const mostrarBuscadorTemario = bloques.length >= 2 || salud.totalSubtemas >= 4;

  const bloquesConIndice = bloques
    .map((bloque, indiceOriginal) => {
      if (!hayBusquedaTemario) {
        return { bloque, indiceOriginal, coincide: true };
      }
      const res = filtrarBloquePorBusqueda(bloque, busquedaTemario);
      return {
        bloque: {
          ...bloque,
          lecciones: res.lecciones,
          actividades: res.actividades,
          quizzes: res.quizzes,
        },
        indiceOriginal,
        coincide: res.coincide,
      };
    })
    .filter((entry) => entry.coincide);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detectarColisionTemario}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragCancel={handleDragCancel}
      onDragEnd={handleDragEnd}
    >
      <div
        className={cn(
          "grid gap-6",
          panelBiblioteca ? "grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start" : ""
        )}
      >
        <div className="min-w-0 space-y-6">
          {/* Cabecera del taller: metáfora de libro (Temas y Subtemas) */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Índice del curso (Temas y subtemas)
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Organiza tu curso como un libro: cada <strong>Tema</strong> agrupa sus{" "}
                <strong>Subtemas</strong> (lecciones), tareas y evaluaciones.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {bloques.length > 0 && onCambiarModoVista && (
                <div
                  role="group"
                  aria-label="Modo de vista del índice"
                  className="inline-flex items-center rounded-2xl border border-border/70 bg-muted/40 p-1 text-xs"
                >
                  <button
                    type="button"
                    onClick={cambiarAIndice}
                    aria-pressed={modoVista === "indice"}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1 font-semibold transition-colors",
                      modoVista === "indice"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    title="Ver todos los temas y sus subtemas de forma compacta"
                  >
                    <ListTree className="size-3.5" aria-hidden="true" />
                    Índice
                  </button>
                  <button
                    type="button"
                    onClick={cambiarADetallado}
                    aria-pressed={modoVista === "detallado"}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 py-1 font-semibold transition-colors",
                      modoVista === "detallado"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    title="Desplegar todos los temas con sus botones de edición"
                  >
                    <LayoutList className="size-3.5" aria-hidden="true" />
                    Detallado
                  </button>
                </div>
              )}
              {botonBiblioteca}
              <CreateSectionForm courseId={courseId} />
            </div>
          </div>

          {guardando && (
            <p className="text-xs font-semibold text-primary">Guardando nuevo orden…</p>
          )}

          {!guardando && mensajeDnd && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-2xl border border-success-border bg-success-soft px-4 py-2.5 text-xs font-semibold text-success"
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              {mensajeDnd}
            </p>
          )}

          {errorDnd && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive"
            >
              {errorDnd}
            </p>
          )}

          {avisoExterno}

          {/* Paso 3: Barra serena de «Salud del curso» */}
          {(salud.totalTemas > 0 || salud.totalSubtemas > 0) && (
            <div
              aria-label="Resumen de estado del curso"
              className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border/70 bg-card/70 px-4 py-2.5 text-xs"
            >
              <div className="flex flex-wrap items-center gap-2 font-medium text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {salud.totalTemas} {salud.totalTemas === 1 ? "tema" : "temas"}
                </span>
                <span>·</span>
                <span>
                  {salud.totalSubtemas} {salud.totalSubtemas === 1 ? "subtema" : "subtemas"}
                </span>
                {salud.totalTareas > 0 && (
                  <>
                    <span>·</span>
                    <span>
                      {salud.totalTareas} {salud.totalTareas === 1 ? "tarea" : "tareas"}
                    </span>
                  </>
                )}
                {salud.totalEvaluaciones > 0 && (
                  <>
                    <span>·</span>
                    <span>
                      {salud.totalEvaluaciones}{" "}
                      {salud.totalEvaluaciones === 1 ? "evaluación" : "evaluaciones"}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {salud.listoParaEstudiantes ? (
                  <Badge variant="success" className="gap-1 text-[11px] font-semibold">
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    Índice listo para estudiantes
                  </Badge>
                ) : (
                  <>
                    {salud.temasOcultos > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {salud.temasOcultos}{" "}
                        {salud.temasOcultos === 1 ? "tema oculto" : "temas ocultos"}
                      </Badge>
                    )}
                    {salud.subtemasOcultos > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {salud.subtemasOcultos}{" "}
                        {salud.subtemasOcultos === 1 ? "subtema oculto" : "subtemas ocultos"}
                      </Badge>
                    )}
                    {salud.evaluacionesOcultas > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {salud.evaluacionesOcultas}{" "}
                        {salud.evaluacionesOcultas === 1
                          ? "evaluación oculta"
                          : "evaluaciones ocultas"}
                      </Badge>
                    )}
                    {salud.temasVacios > 0 && (
                      <Badge variant="warning" className="gap-1 text-[11px]">
                        <AlertCircle className="size-3" aria-hidden="true" />
                        {salud.temasVacios}{" "}
                        {salud.temasVacios === 1 ? "tema vacío" : "temas vacíos"}
                      </Badge>
                    )}
                    {salud.temasSinEvaluacion > 0 && (
                      <Badge variant="outline" className="text-[11px] text-muted-foreground">
                        {salud.temasSinEvaluacion}{" "}
                        {salud.temasSinEvaluacion === 1
                          ? "tema sin evaluación"
                          : "temas sin evaluación"}
                      </Badge>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* US73: Buscador rápido dentro del temario del Tutor */}
          {mostrarBuscadorTemario && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-0 flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={busquedaTemario}
                  onChange={(e) => setBusquedaTemario(e.target.value)}
                  placeholder="Filtrar rápido por tema, subtema, tarea o evaluación…"
                  aria-label="Filtrar temario del curso"
                  className="h-10 rounded-2xl bg-card pr-10 pl-10 text-sm"
                />
                {hayBusquedaTemario && (
                  <button
                    type="button"
                    onClick={() => setBusquedaTemario("")}
                    aria-label="Limpiar filtro del temario"
                    className="absolute top-1/2 right-2.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              {hayBusquedaTemario && (
                <span className="text-xs font-medium text-muted-foreground">
                  {bloquesConIndice.length}{" "}
                  {bloquesConIndice.length === 1 ? "tema coincide" : "temas coinciden"} · limpia
                  para reordenar
                </span>
              )}
            </div>
          )}

          {bloques.length === 0 && !haySueltos ? (
            <div className="space-y-4">
              {posicionInsercionProvisional === 0 && insercionEnCurso ? (
                <TarjetaInsercionProvisional
                  tituloTema={insercionEnCurso.temaTitulo}
                  numeroTema={1}
                />
              ) : (
                panelBiblioteca && (
                  <RanuraPosicionBloque
                    posicion={0}
                    totalBloques={0}
                    arrastrandoTemaTitulo={arrastrado?.tipo === "tema" ? arrastrado.titulo : null}
                    variante="vacio"
                  />
                )
              )}
              <EmptyState
                icon={Inbox}
                message="Este curso aún no tiene temas ni subtemas. Crea tu primer tema o inserta uno listo de la biblioteca."
              />
              <FormularioTemaRapido courseId={courseId} siguienteNumero={1} />
              <div className="flex flex-wrap justify-center gap-2">
                <CreateTextContentForm courseId={courseId} />
                <CreateVideoContentForm courseId={courseId} />
                <UploadDocumentForm courseId={courseId} />
                <CreateCodeContentForm courseId={courseId} />
                <CreateLinkContentForm courseId={courseId} />
              </div>
            </div>
          ) : (
            <SortableContext
              items={bloques.map((b) => `bloque:${b.id}`)}
              strategy={verticalListSortingStrategy}
            >
              <div>
                {panelBiblioteca && bloques.length > 0 && !hayBusquedaTemario && (
                  <RanuraPosicionBloque
                    posicion={0}
                    totalBloques={bloques.length}
                    arrastrandoTemaTitulo={arrastrado?.tipo === "tema" ? arrastrado.titulo : null}
                    variante="comienzo"
                  />
                )}

                {posicionInsercionProvisional === 0 && insercionEnCurso && (
                  <TarjetaInsercionProvisional
                    tituloTema={insercionEnCurso.temaTitulo}
                    numeroTema={1}
                  />
                )}

                {hayBusquedaTemario && bloquesConIndice.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-8 text-center">
                    <p className="text-sm font-semibold text-foreground">
                      No encontramos temas ni subtemas que coincidan con «{busquedaTemario.trim()}».
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setBusquedaTemario("")}
                    >
                      Mostrar todo el índice
                    </Button>
                  </div>
                ) : (
                  <div className={cn(panelBiblioteca && !hayBusquedaTemario ? "space-y-0" : "space-y-5")}>
                    {bloquesConIndice.map(({ bloque, indiceOriginal }) => (
                      <div key={bloque.id}>
                        <SortableBloqueCard
                          courseId={courseId}
                          bloque={bloque}
                          indiceBloque={indiceOriginal}
                          totalBloques={bloques.length}
                          totalInscritos={totalInscritos}
                          opcionesSeccion={opcionesSeccion}
                          abierto={hayBusquedaTemario ? true : estaBloqueAbierto(bloque.id)}
                          onAlternar={() => alternarBloque(bloque.id)}
                          arrastrandoTema={arrastrado?.tipo === "tema"}
                          arrastrandoLeccionAjena={
                            arrastrado?.tipo === "leccion" && arrastrado.seccionId !== bloque.id
                          }
                          recienAgregado={bloque.id === bloqueDestacadoId}
                          insertandoEnEsteBloque={
                            insercionEnCurso?.seccionDestinoId === bloque.id
                              ? insercionEnCurso.temaTitulo
                              : null
                          }
                          titulosRecienAgregados={titulosRecienAgregados}
                          otrosCursos={otrosCursos}
                          onAbrirBibliotecaParaBloque={alAbrirBibliotecaParaBloque}
                        />

                        {!hayBusquedaTemario &&
                          posicionInsercionProvisional === indiceOriginal + 1 &&
                          indiceOriginal < bloques.length - 1 &&
                          insercionEnCurso && (
                            <TarjetaInsercionProvisional
                              tituloTema={insercionEnCurso.temaTitulo}
                              numeroTema={indiceOriginal + 2}
                            />
                          )}

                        {panelBiblioteca &&
                          !hayBusquedaTemario &&
                          indiceOriginal < bloques.length - 1 && (
                            <RanuraPosicionBloque
                              posicion={indiceOriginal + 1}
                              totalBloques={bloques.length}
                              arrastrandoTemaTitulo={
                                arrastrado?.tipo === "tema" ? arrastrado.titulo : null
                              }
                              variante="entre"
                            />
                          )}
                      </div>
                    ))}
                  </div>
                )}

                {!hayBusquedaTemario &&
                  posicionInsercionProvisional === bloques.length &&
                  bloques.length > 0 &&
                  insercionEnCurso && (
                    <TarjetaInsercionProvisional
                      tituloTema={insercionEnCurso.temaTitulo}
                      numeroTema={bloques.length + 1}
                    />
                  )}

                {panelBiblioteca && !hayBusquedaTemario && (
                  <RanuraPosicionBloque
                    posicion={bloques.length}
                    totalBloques={bloques.length}
                    arrastrandoTemaTitulo={arrastrado?.tipo === "tema" ? arrastrado.titulo : null}
                    variante={bloques.length === 0 ? "vacio" : "final"}
                  />
                )}

                <div className="mt-4">
                  <FormularioTemaRapido courseId={courseId} siguienteNumero={bloques.length + 1} />
                </div>
              </div>
            </SortableContext>
          )}

          {/* Respaldo para material heredado anterior a US64 sin bloque */}
          {haySueltos && (
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6">
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Material sin bloque asignado
                </h3>
                <p className="text-xs text-muted-foreground">
                  Puedes mover cada elemento a un bloque desde sus opciones.
                </p>
              </div>
              {sueltos.lecciones.length > 0 && (
                <ul className="space-y-2.5">
                  {sueltos.lecciones.map((leccion, idx) => (
                    <li key={leccion.id}>
                      <TutorContentItem
                        courseId={courseId}
                        contenido={leccion}
                        esPrimero={idx === 0}
                        esUltimo={idx === sueltos.lecciones.length - 1}
                        secciones={opcionesSeccion}
                      />
                    </li>
                  ))}
                </ul>
              )}
              {sueltos.actividades.map((actividad) => (
                <div
                  key={actividad.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background p-4"
                >
                  <Link
                    href={`/tutor/cursos/${courseId}/actividades/${actividad.id}`}
                    className="font-heading text-sm font-bold text-foreground hover:text-primary"
                  >
                    {actividad.titulo}
                  </Link>
                  <DeleteEvaluacionForm
                    tipo="actividad"
                    id={actividad.id}
                    titulo={actividad.titulo}
                    trabajoAsociado={actividad.entregasCount}
                  />
                </div>
              ))}
              {sueltos.quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background p-4"
                >
                  <Link
                    href={`/tutor/cursos/${courseId}/quizzes/${quiz.id}`}
                    className="font-heading text-sm font-bold text-foreground hover:text-primary"
                  >
                    {quiz.titulo}
                  </Link>
                  <DeleteEvaluacionForm
                    tipo="evaluacion"
                    id={quiz.id}
                    titulo={quiz.titulo}
                    trabajoAsociado={quiz.intentosCount}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Panel lateral de Biblioteca de Temas (US68) cuando está abierto */}
        {panelBiblioteca && (
          <aside className="xl:sticky xl:top-6">{panelBiblioteca}</aside>
        )}
      </div>

      {/* Desmontamos el DragOverlay en el mismo instante en que termina el arrastre
          (además de `dropAnimation={null}`): así su AnimationManager interno jamás
          puede clonar ni animar la tarjeta volando de regreso hacia la biblioteca. */}
      {arrastrado && (
        <DragOverlay dropAnimation={null}>
          <div className="max-w-xs space-y-1.5 rounded-2xl border border-primary bg-card px-4 py-3 text-sm font-bold text-foreground shadow-xl">
            <div className="flex items-center gap-2">
              <GripVertical className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">{arrastrado.titulo}</span>
            </div>
            {descripcionDestinoEnVivo && (
              <p
                className={cn(
                  "rounded-xl px-2.5 py-1 text-[11px] font-semibold",
                  descripcionDestinoEnVivo.valido
                    ? "bg-success-soft text-success"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {descripcionDestinoEnVivo.valido ? "✓ " : ""}
                {descripcionDestinoEnVivo.texto}
              </p>
            )}
          </div>
        </DragOverlay>
      )}
    </DndContext>
  );
}
