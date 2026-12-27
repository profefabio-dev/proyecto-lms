"use client";

import { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  EyeOff,
  HelpCircle,
  Loader2,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Save,
  Smartphone,
} from "lucide-react";
import type { TipoContenido } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BloqueIcono } from "@/components/bloque-icono";
import { ContentBody } from "@/components/content-body";
import { EditorLecturaVisual } from "@/components/editor-lectura-visual";
import { ThemeToggle } from "@/components/theme-toggle";
import { editarContenido } from "@/lib/actions/edit-content";
import { alternarVisibilidadContenido } from "@/lib/actions/toggle-content-visibility";
import { crearContenidoTexto } from "@/lib/actions/create-text-content";
import { crearSeccion } from "@/lib/actions/create-section";
import { claseColorBloque } from "@/lib/bloques";
import { ICONO_POR_TIPO, type TipoContenidoConIcono } from "@/lib/content-type-icon";
import { cn } from "@/lib/utils";

export type EstudioSubtemaData = {
  id: string;
  seccionId: string | null;
  titulo: string;
  descripcion: string | null;
  tipo: TipoContenido;
  contenido: string;
  visible: boolean;
  documentosConUrl: {
    id: string;
    nombre: string;
    tipo: string;
    url: string | null;
  }[];
};

export type EstudioActividadData = {
  id: string;
  seccionId: string | null;
  titulo: string;
  visible: boolean;
  totalEntregas: number;
};

export type EstudioQuizData = {
  id: string;
  seccionId: string | null;
  titulo: string;
  visible: boolean;
  totalPreguntas: number;
};

export type EstudioSeccionData = {
  id: string;
  titulo: string;
  color: string;
  icono: string;
  estado: "DISPONIBLE" | "NO_DISPONIBLE";
  subtemas: EstudioSubtemaData[];
  actividades: EstudioActividadData[];
  quizzes: EstudioQuizData[];
};

type SubtemaIndexado = {
  subtema: EstudioSubtemaData;
  codigo: string;
  temaTitulo: string;
};

/**
 * Paso 6 (Ola 3) — Estudio de Edición en Pantalla Dividida (nivel Thinkific / Platzi).
 *
 * 3 columnas fluidas:
 *   1. Índice del libro (izquierda, plegable) para saltar entre `1.1 -> 1.2 -> 2.1`
 *      sin abrir ni cerrar modales.
 *   2. Editor contextual del subtema seleccionado (centro) con barra visual de 1 clic
 *      para lecturas y visibilidad directa.
 *   3. Vista Previa en vivo del estudiante (derecha) con alternador Escritorio / Celular.
 */
export function TutorEstudioEditor({
  courseId,
  cursoTitulo,
  secciones,
  sueltos,
  subtemaInicialId,
}: {
  courseId: string;
  cursoTitulo: string;
  secciones: EstudioSeccionData[];
  sueltos: EstudioSubtemaData[];
  subtemaInicialId: string | null;
}) {
  const listaPlana: SubtemaIndexado[] = [
    ...secciones.flatMap((sec, idxSec) =>
      sec.subtemas.map((subtema, idxSub) => ({
        subtema,
        codigo: `${idxSec + 1}.${idxSub + 1}`,
        temaTitulo: `Tema ${String(idxSec + 1).padStart(2, "0")} · ${sec.titulo}`,
      }))
    ),
    ...sueltos.map((subtema, idxSub) => ({
      subtema,
      codigo: `S.${idxSub + 1}`,
      temaTitulo: "Material sin tema",
    })),
  ];

  const idInicial =
    subtemaInicialId && listaPlana.some((item) => item.subtema.id === subtemaInicialId)
      ? subtemaInicialId
      : (listaPlana[0]?.subtema.id ?? null);

  const [activoId, setActivoId] = useState<string | null>(idInicial);
  const [indiceVisible, setIndiceVisible] = useState(true);
  const [dispositivoPreview, setDispositivoPreview] = useState<"pc" | "celular">("pc");
  const [mostrarPreview, setMostrarPreview] = useState(true);

  const indiceActivo = listaPlana.findIndex((item) => item.subtema.id === activoId);
  const itemActivo = indiceActivo >= 0 ? listaPlana[indiceActivo] : (listaPlana[0] ?? null);
  const itemAnterior = indiceActivo > 0 ? listaPlana[indiceActivo - 1] : null;
  const itemSiguiente =
    indiceActivo >= 0 && indiceActivo < listaPlana.length - 1
      ? listaPlana[indiceActivo + 1]
      : null;

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      {/* BARRA SUPERIOR DEL ESTUDIO */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card/95 px-4 py-3 backdrop-blur-xs sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href={`/tutor/cursos/${courseId}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "min-h-9 shrink-0 gap-1.5 text-xs font-semibold"
            )}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Volver al curso
          </Link>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIndiceVisible((v) => !v)}
            aria-label={indiceVisible ? "Ocultar índice del libro" : "Mostrar índice del libro"}
            title={indiceVisible ? "Ocultar índice" : "Mostrar índice"}
            className="min-h-9 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
          >
            {indiceVisible ? (
              <PanelLeftClose className="size-4" aria-hidden="true" />
            ) : (
              <PanelLeftOpen className="size-4" aria-hidden="true" />
            )}
            <span className="hidden md:inline">Índice</span>
          </Button>

          <div className="min-w-0 border-l border-border/70 pl-3">
            <p className="truncate text-[11px] font-semibold text-muted-foreground">
              Estudio · {cursoTitulo}
            </p>
            <h1 className="truncate font-heading text-sm font-bold text-foreground sm:text-base">
              {itemActivo
                ? `${itemActivo.codigo} · ${itemActivo.subtema.titulo}`
                : "Sin subtemas aún"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ThemeToggle />
          {/* Alternador de Vista Previa Escritorio / Celular */}
          {itemActivo && (
            <div
              role="group"
              aria-label="Tamaño de vista previa del estudiante"
              className="inline-flex items-center rounded-xl border border-border/70 bg-muted/40 p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => {
                  setMostrarPreview(true);
                  setDispositivoPreview("pc");
                }}
                aria-pressed={mostrarPreview && dispositivoPreview === "pc"}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 font-semibold transition-colors",
                  mostrarPreview && dispositivoPreview === "pc"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Vista previa en computador"
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Escritorio</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMostrarPreview(true);
                  setDispositivoPreview("celular");
                }}
                aria-pressed={mostrarPreview && dispositivoPreview === "celular"}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 font-semibold transition-colors",
                  mostrarPreview && dispositivoPreview === "celular"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Vista previa en celular (375 px)"
              >
                <Smartphone className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Celular</span>
              </button>
              <button
                type="button"
                onClick={() => setMostrarPreview((v) => !v)}
                aria-pressed={!mostrarPreview}
                className={cn(
                  "inline-flex min-h-8 items-center gap-1 rounded-lg px-2.5 font-semibold transition-colors",
                  !mostrarPreview
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Ocultar vista previa para escribir a pantalla completa"
              >
                {mostrarPreview ? "Solo editor" : "Ver previa"}
              </button>
            </div>
          )}

          <Link
            href={
              itemActivo
                ? `/estudiante/cursos/${courseId}/lecciones/${itemActivo.subtema.id}`
                : `/estudiante/cursos/${courseId}`
            }
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "min-h-9 gap-1.5 text-xs font-semibold"
            )}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Ver como estudiante</span>
          </Link>
        </div>
      </header>

      {/* CUERPO EN PANTALLA DIVIDIDA */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* COLUMNA 1: ÍNDICE DEL LIBRO */}
        {indiceVisible && (
          <aside
            aria-label="Índice de temas y subtemas"
            className="w-full shrink-0 border-b border-border/80 bg-sidebar p-4 lg:max-h-[calc(100dvh-61px)] lg:w-72 lg:overflow-y-auto lg:border-r lg:border-b-0"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                Índice del libro ({listaPlana.length})
              </p>
            </div>

            {secciones.length === 0 && sueltos.length === 0 ? (
              <div className="space-y-3 rounded-2xl border border-dashed border-border/70 p-4 text-center text-xs text-muted-foreground">
                <p>Este curso aún no tiene temas ni subtemas.</p>
                <Link
                  href={`/tutor/cursos/${courseId}`}
                  className={cn(buttonVariants({ size: "sm" }), "w-full text-xs font-bold")}
                >
                  Ir a crear temas
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {secciones.map((sec, idxSec) => (
                  <div
                    key={sec.id}
                    className={cn(
                      claseColorBloque(sec.color),
                      "space-y-1.5 rounded-2xl border border-border/60 bg-card/60 p-2.5"
                    )}
                  >
                    <div className="flex items-center gap-2 px-1">
                      <span
                        className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-[var(--bloque-suave)] text-[var(--bloque)]"
                        aria-hidden="true"
                      >
                        <BloqueIcono icono={sec.icono} className="size-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                          Tema {String(idxSec + 1).padStart(2, "0")}
                        </p>
                        <p className="truncate text-xs font-bold text-foreground">{sec.titulo}</p>
                      </div>
                    </div>

                    <ul className="space-y-1">
                      {sec.subtemas.map((sub, idxSub) => {
                        const activo = itemActivo?.subtema.id === sub.id;
                        const { Icon, clase } = ICONO_POR_TIPO[sub.tipo as TipoContenidoConIcono];
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => setActivoId(sub.id)}
                              className={cn(
                                "flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs transition-colors",
                                activo
                                  ? "bg-primary text-primary-foreground font-bold shadow-xs"
                                  : "text-foreground/90 hover:bg-muted/60"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex size-6 shrink-0 items-center justify-center rounded-lg",
                                  activo ? "bg-primary-foreground/20 text-primary-foreground" : clase
                                )}
                                aria-hidden="true"
                              >
                                <Icon className="size-3.5" />
                              </span>
                              <span className="min-w-0 flex-1 truncate">
                                <span className="mr-1 font-mono text-[10px] opacity-80">
                                  {idxSec + 1}.{idxSub + 1}
                                </span>
                                {sub.titulo}
                              </span>
                              {!sub.visible && (
                                <EyeOff
                                  className="size-3 shrink-0 opacity-70"
                                  aria-label="Oculto"
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <CrearSubtemaEnEstudio
                      courseId={courseId}
                      seccionId={sec.id}
                      onCreado={(nuevoId) => setActivoId(nuevoId)}
                    />

                    {(sec.actividades.length > 0 || sec.quizzes.length > 0) && (
                      <div className="space-y-1 border-t border-border/50 pt-1.5">
                        {sec.actividades.map((act) => (
                          <Link
                            key={act.id}
                            href={`/tutor/cursos/${courseId}/actividades/${act.id}`}
                            className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-[11px] font-medium text-foreground/85 transition-colors hover:bg-muted/60"
                            title="Abrir tarea y calificación"
                          >
                            <span
                              className="flex size-5 shrink-0 items-center justify-center rounded-md bg-[var(--tipo-tarea-suave)] text-[var(--tipo-tarea)]"
                              aria-hidden="true"
                            >
                              <ClipboardList className="size-3" />
                            </span>
                            <span className="min-w-0 flex-1 truncate">{act.titulo}</span>
                            {!act.visible && (
                              <EyeOff className="size-3 shrink-0 opacity-60" aria-label="Oculta" />
                            )}
                          </Link>
                        ))}
                        {sec.quizzes.map((quiz) => (
                          <Link
                            key={quiz.id}
                            href={`/tutor/cursos/${courseId}/quizzes/${quiz.id}`}
                            className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-[11px] font-medium text-foreground/85 transition-colors hover:bg-muted/60"
                            title="Abrir evaluación y preguntas"
                          >
                            <span
                              className="flex size-5 shrink-0 items-center justify-center rounded-md bg-[var(--tipo-evaluacion-suave)] text-[var(--tipo-evaluacion)]"
                              aria-hidden="true"
                            >
                              <HelpCircle className="size-3" />
                            </span>
                            <span className="min-w-0 flex-1 truncate">{quiz.titulo}</span>
                            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                              {quiz.totalPreguntas}p
                            </span>
                            {!quiz.visible && (
                              <EyeOff className="size-3 shrink-0 opacity-60" aria-label="Oculta" />
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                <CrearTemaEnEstudio courseId={courseId} />

                {sueltos.length > 0 && (
                  <div className="space-y-1.5 rounded-2xl border border-border/60 bg-card/60 p-2.5">
                    <p className="px-1 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      Material sin tema
                    </p>
                    <ul className="space-y-1">
                      {sueltos.map((sub) => {
                        const activo = itemActivo?.subtema.id === sub.id;
                        const { Icon, clase } = ICONO_POR_TIPO[sub.tipo as TipoContenidoConIcono];
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => setActivoId(sub.id)}
                              className={cn(
                                "flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs transition-colors",
                                activo
                                  ? "bg-primary text-primary-foreground font-bold"
                                  : "text-foreground/90 hover:bg-muted/60"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex size-6 shrink-0 items-center justify-center rounded-lg",
                                  activo ? "bg-primary-foreground/20 text-primary-foreground" : clase
                                )}
                                aria-hidden="true"
                              >
                                <Icon className="size-3.5" />
                              </span>
                              <span className="min-w-0 flex-1 truncate">{sub.titulo}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </aside>
        )}

        {/* COLUMNAS 2 Y 3: EDITOR + VISTA PREVIA EN VIVO */}
        {itemActivo ? (
          <PanelEditorConPrevia
            key={itemActivo.subtema.id}
            item={itemActivo}
            anterior={itemAnterior}
            siguiente={itemSiguiente}
            mostrarPreview={mostrarPreview}
            dispositivoPreview={dispositivoPreview}
            onSeleccionar={setActivoId}
          />
        ) : (
          <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="font-heading text-lg font-bold text-foreground">
              Crea tu primer tema o subtema para empezar a editar en el Estudio
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              Puedes volver al curso para insertar temas desde la Biblioteca o bosquejarlos con Enter.
            </p>
            <Link href={`/tutor/cursos/${courseId}`} className={buttonVariants({ size: "default" })}>
              Volver al curso
            </Link>
          </main>
        )}
      </div>
    </div>
  );
}

function CrearTemaEnEstudio({ courseId }: { courseId: string }) {
  const [abierto, setAbierto] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [creando, startTransition] = useTransition();

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-border/80 bg-card/40 px-3 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:bg-muted/40 hover:text-foreground"
      >
        <Plus className="size-3.5 text-primary" aria-hidden="true" />
        Nuevo tema en el libro
      </button>
    );
  }

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const limpio = titulo.trim();
    if (limpio.length < 3) {
      setError("Escribe al menos 3 caracteres.");
      return;
    }

    setError(null);
    const datos = new FormData();
    datos.set("courseId", courseId);
    datos.set("titulo", limpio);

    startTransition(async () => {
      const res = await crearSeccion(null, datos);
      if (res.success) {
        setTitulo("");
        setAbierto(false);
      } else {
        setError(res.error);
      }
    });
  };

  return (
    <form
      onSubmit={enviar}
      className="space-y-2 rounded-2xl border border-primary/40 bg-card p-3"
    >
      <p className="text-[11px] font-bold text-foreground">Nuevo tema</p>
      <Input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título del tema y Enter…"
        disabled={creando}
        autoFocus
        className="h-8 text-xs"
      />
      {error && (
        <p role="alert" className="text-[11px] text-destructive">
          {error}
        </p>
      )}
      <div className="flex items-center justify-end gap-1">
        <Button
          type="button"
          variant="ghost"
          size="xs"
          disabled={creando}
          onClick={() => {
            setAbierto(false);
            setTitulo("");
            setError(null);
          }}
        >
          Cancelar
        </Button>
        <Button type="submit" size="xs" disabled={creando || titulo.trim().length < 3}>
          {creando ? "Creando…" : "Crear tema"}
        </Button>
      </div>
    </form>
  );
}

function CrearSubtemaEnEstudio({
  courseId,
  seccionId,
  onCreado,
}: {
  courseId: string;
  seccionId: string;
  onCreado: (contenidoId: string) => void;
}) {
  const [abierto, setAbierto] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [creando, startTransition] = useTransition();

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="flex w-full items-center gap-1.5 rounded-xl px-2 py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
      >
        <Plus className="size-3.5 text-primary" aria-hidden="true" />
        Nuevo subtema aquí
      </button>
    );
  }

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const limpio = titulo.trim();
    if (limpio.length < 2) return;

    const datos = new FormData();
    datos.set("courseId", courseId);
    datos.set("seccionId", seccionId);
    datos.set("titulo", limpio);
    datos.set("contenido", `## ${limpio}\n\nEscribe aquí la explicación de este subtema.`);

    startTransition(async () => {
      const res = await crearContenidoTexto(null, datos);
      if (res.success) {
        setTitulo("");
        setAbierto(false);
        onCreado(res.contenidoId);
      }
    });
  };

  return (
    <form onSubmit={enviar} className="space-y-1.5 pt-1">
      <Input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título y Enter…"
        disabled={creando}
        autoFocus
        className="h-8 text-xs"
      />
      <div className="flex items-center justify-end gap-1">
        <Button
          type="button"
          variant="ghost"
          size="xs"
          disabled={creando}
          onClick={() => {
            setAbierto(false);
            setTitulo("");
          }}
        >
          Cancelar
        </Button>
        <Button type="submit" size="xs" disabled={creando || titulo.trim().length < 2}>
          {creando ? "Creando…" : "Crear"}
        </Button>
      </div>
    </form>
  );
}

function PanelEditorConPrevia({
  item,
  anterior,
  siguiente,
  mostrarPreview,
  dispositivoPreview,
  onSeleccionar,
}: {
  item: SubtemaIndexado;
  anterior: SubtemaIndexado | null;
  siguiente: SubtemaIndexado | null;
  mostrarPreview: boolean;
  dispositivoPreview: "pc" | "celular";
  onSeleccionar: (id: string) => void;
}) {
  const { subtema } = item;
  const [titulo, setTitulo] = useState(subtema.titulo);
  const [descripcion, setDescripcion] = useState(subtema.descripcion ?? "");
  const [contenido, setContenido] = useState(
    subtema.tipo === "DOCUMENTO" ? "" : subtema.contenido
  );

  const [estadoGuardar, accionGuardar, guardando] = useActionState(editarContenido, null);
  const [, accionVisibilidad, cambiandoVisibilidad] = useActionState(
    alternarVisibilidadContenido,
    null
  );

  const hayCambios =
    titulo !== subtema.titulo ||
    descripcion !== (subtema.descripcion ?? "") ||
    (subtema.tipo !== "DOCUMENTO" && contenido !== subtema.contenido);

  const tipo = subtema.tipo as TipoContenidoConIcono;
  const { Icon, clase, etiqueta } = ICONO_POR_TIPO[tipo];

  const cambiarSubtema = (destinoId: string) => {
    if (hayCambios) {
      const ok = window.confirm(
        "Tienes cambios sin guardar en este subtema. ¿Quieres cambiar sin guardar?"
      );
      if (!ok) return;
    }
    onSeleccionar(destinoId);
  };

  return (
    <div
      className={cn(
        "grid min-h-0 flex-1",
        mostrarPreview ? "grid-cols-1 xl:grid-cols-2 xl:divide-x xl:divide-border/80" : "grid-cols-1"
      )}
    >
      {/* COLUMNA 2: EDITOR */}
      <main className="flex min-w-0 flex-col justify-between p-5 sm:p-6 xl:max-h-[calc(100dvh-61px)] xl:overflow-y-auto">
        <div className="space-y-5">
          {/* Cabecera del subtema + visibilidad 1 clic */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-2xl",
                  clase
                )}
                aria-hidden="true"
              >
                <Icon className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-muted-foreground">
                  {item.temaTitulo}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] font-bold uppercase">
                    {etiqueta} · {item.codigo}
                  </Badge>
                  {hayCambios && (
                    <Badge variant="warning" className="text-[10px] font-semibold">
                      Sin guardar
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <form action={accionVisibilidad}>
              <input type="hidden" name="contentId" value={subtema.id} />
              <Button
                type="submit"
                variant="outline"
                size="sm"
                disabled={cambiandoVisibilidad}
                className={cn(
                  "min-h-9 gap-1.5 text-xs font-semibold",
                  subtema.visible ? "border-success/40 text-success" : "text-muted-foreground"
                )}
              >
                {subtema.visible ? (
                  <>
                    <Eye className="size-3.5" aria-hidden="true" />
                    Visible para estudiantes
                  </>
                ) : (
                  <>
                    <EyeOff className="size-3.5" aria-hidden="true" />
                    Oculto (clic para mostrar)
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* FORMULARIO PRINCIPAL */}
          <form id={`form-estudio-${subtema.id}`} action={accionGuardar} className="space-y-4">
            <input type="hidden" name="contentId" value={subtema.id} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="estudio-titulo">Título del subtema</Label>
                <Input
                  id="estudio-titulo"
                  name="titulo"
                  required
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="estudio-descripcion">Descripción breve (opcional)</Label>
                <Input
                  id="estudio-descripcion"
                  name="descripcion"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>
            </div>

            {subtema.tipo === "TEXTO" && (
              <div className="space-y-1.5">
                <Label htmlFor="estudio-contenido">Contenido de la lectura</Label>
                <EditorLecturaVisual
                  id="estudio-contenido"
                  name="contenido"
                  required
                  rows={15}
                  modoInicial="escribir"
                  value={contenido}
                  onChange={setContenido}
                />
              </div>
            )}

            {subtema.tipo === "VIDEO" && (
              <div className="space-y-1.5">
                <Label htmlFor="estudio-url">URL del video de YouTube</Label>
                <Input
                  id="estudio-url"
                  name="url"
                  type="url"
                  required
                  value={contenido}
                  onChange={(e) => setContenido(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                />
              </div>
            )}

            {subtema.tipo === "ENLACE" && (
              <div className="space-y-1.5">
                <Label htmlFor="estudio-url-enlace">Dirección del recurso web</Label>
                <Input
                  id="estudio-url-enlace"
                  name="url"
                  type="url"
                  required
                  value={contenido}
                  onChange={(e) => setContenido(e.target.value)}
                  placeholder="https://..."
                />
              </div>
            )}

            {subtema.tipo === "CODIGO" && (
              <div className="space-y-1.5">
                <Label htmlFor="estudio-codigo">Código de la lección</Label>
                <textarea
                  id="estudio-codigo"
                  name="contenido"
                  required
                  rows={14}
                  value={contenido}
                  onChange={(e) => setContenido(e.target.value)}
                  className="w-full min-w-0 rounded-2xl border border-input bg-transparent px-3 py-2.5 font-mono text-sm leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
                />
                <p className="text-xs text-muted-foreground">
                  La primera línea, si dice <code>lenguaje: python</code>, define la etiqueta del
                  bloque de código.
                </p>
              </div>
            )}

            {subtema.tipo === "DOCUMENTO" && (
              <div className="space-y-2 rounded-2xl border border-border/70 bg-muted/20 p-4">
                <Label htmlFor="estudio-archivo">
                  Reemplazar archivo adjunto (opcional
                  {subtema.documentosConUrl[0]?.nombre
                    ? ` — actual: ${subtema.documentosConUrl[0].nombre}`
                    : ""}
                  )
                </Label>
                <Input
                  id="estudio-archivo"
                  name="archivo"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />
                <p className="text-xs text-muted-foreground">
                  Si no eliges un archivo nuevo, se conserva el actual y solo se actualizan el
                  título y la descripción.
                </p>
              </div>
            )}

            {estadoGuardar && !estadoGuardar.success && (
              <p
                role="alert"
                className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
              >
                {estadoGuardar.error}
              </p>
            )}

            {estadoGuardar?.success && !hayCambios && (
              <p
                role="status"
                className="flex items-center gap-1.5 rounded-2xl border border-success-border bg-success-soft px-3.5 py-2 text-xs font-semibold text-success"
              >
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                Cambios guardados.
              </p>
            )}

            {/* BARRA DE GUARDADO Y NAVEGACIÓN ENTRE SUBTEMAS */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!anterior}
                  onClick={() => anterior && cambiarSubtema(anterior.subtema.id)}
                  className="min-h-10 gap-1 text-xs"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  Anterior
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!siguiente}
                  onClick={() => siguiente && cambiarSubtema(siguiente.subtema.id)}
                  className="min-h-10 gap-1 text-xs"
                >
                  Siguiente
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </div>

              <Button type="submit" size="sm" disabled={guardando} className="min-h-10 gap-2 px-5 font-bold">
                {guardando ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Guardando…
                  </>
                ) : (
                  <>
                    <Save className="size-4" aria-hidden="true" />
                    Guardar cambios
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </main>

      {/* COLUMNA 3: VISTA PREVIA EN VIVO DEL ESTUDIANTE (PC O CELULAR) */}
      {mostrarPreview && (
        <section
          aria-label="Vista previa en vivo del estudiante"
          className="bg-muted/20 p-5 sm:p-6 xl:max-h-[calc(100dvh-61px)] xl:overflow-y-auto"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
              Vista previa en vivo ·{" "}
              {dispositivoPreview === "celular" ? "Celular (375 px)" : "Escritorio"}
            </p>
            {!subtema.visible && (
              <Badge variant="secondary" className="text-[10px]">
                Oculto para estudiantes
              </Badge>
            )}
          </div>

          <div
            className={cn(
              "mx-auto rounded-2xl border border-border/80 bg-card transition-all",
              dispositivoPreview === "celular"
                ? "w-full max-w-[375px] overflow-hidden shadow-lg ring-4 ring-border/40"
                : "w-full"
            )}
          >
            {dispositivoPreview === "celular" && (
              <div
                aria-hidden="true"
                className="flex items-center justify-center border-b border-border/60 bg-muted/40 py-2"
              >
                <span className="h-1.5 w-14 rounded-full bg-border" />
              </div>
            )}

            <div className={cn("space-y-5", dispositivoPreview === "celular" ? "p-4" : "p-6 sm:p-8")}>
              <div className="space-y-1.5 border-b border-border/60 pb-4">
                <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
                  {item.temaTitulo} · Subtema {item.codigo}
                </p>
                <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
                  {titulo.trim() || "Sin título"}
                </h2>
                {descripcion.trim() && (
                  <p className="text-sm leading-relaxed text-muted-foreground">{descripcion}</p>
                )}
              </div>

              <ContentBody
                tipo={tipo}
                titulo={titulo.trim() || subtema.titulo}
                contenido={subtema.tipo === "DOCUMENTO" ? subtema.contenido : contenido}
                documentos={subtema.documentosConUrl}
                variante="lectura"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
