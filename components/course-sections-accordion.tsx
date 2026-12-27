"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Flag,
  Lock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BloqueIcono } from "@/components/bloque-icono";
import { MarkdownContent } from "@/components/markdown-content";
import { SubmitActivityForm } from "@/components/submit-activity-form";
import type { TipoEntrega } from "@/lib/activity-submission";
import { claseColorBloque } from "@/lib/bloques";
import { bloqueAbiertoPorDefecto } from "@/lib/bloques-curso-estudiante";
import { filtrarBloquePorBusqueda } from "@/lib/buscar-en-temario";
import {
  ESTILO_HITO,
  ICONO_POR_TIPO,
  type TipoContenidoConIcono,
} from "@/lib/content-type-icon";
import { cn } from "@/lib/utils";

export type LeccionItem = {
  id: string;
  seccionId: string | null;
  titulo: string;
  descripcion: string | null;
  tipo: TipoContenidoConIcono;
  visto: boolean;
  numero: number;
  /** US66: duración o tamaño estimado ("~3 min de lectura", "12 líneas"). */
  duracionTexto?: string | null;
};

export type ActividadHitoItem = {
  id: string;
  titulo: string;
  descripcion: string | null;
  instrucciones: string;
  puntajeMaximo: number;
  fechaLimiteTexto: string | null;
  tipoEntrega: TipoEntrega;
  cerrada: boolean;
  entrega: {
    nota: number | null;
    texto: string | null;
    nombreArchivo: string | null;
    retroalimentacion: string | null;
  } | null;
};

export type QuizHitoItem = {
  id: string;
  titulo: string;
  preguntasCount: number;
  intentosMaximos: number | null;
  mejorPuntaje: number | null;
};

export type SeccionItem = {
  id: string;
  numeroBloque: number;
  titulo: string;
  estado: string;
  esActual: boolean;
  color: string;
  icono: string;
  disponible: boolean;
  completados: number;
  total: number;
  porcentaje: number;
  siguienteLeccionId: string | null;
  lecciones: LeccionItem[];
  actividades: ActividadHitoItem[];
  quizzes: QuizHitoItem[];
};

function AnilloAvance({
  completados,
  total,
  porcentaje,
}: {
  completados: number;
  total: number;
  porcentaje: number;
}) {
  const radio = 18;
  const circunferencia = 2 * Math.PI * radio;
  const progreso = Math.max(0, Math.min(100, porcentaje));
  const offset = circunferencia - (progreso / 100) * circunferencia;
  const completo = progreso === 100;

  return (
    <div
      className="relative flex size-12 shrink-0 items-center justify-center"
      role="img"
      aria-label={`Avance del bloque: ${completados} de ${total} completados (${progreso}%)`}
    >
      <svg className="size-12 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radio}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          className="text-border"
        />
        <circle
          cx="22"
          cy="22"
          r={radio}
          fill="none"
          stroke="var(--bloque)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circunferencia}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        {completo ? (
          <Check className="size-4 text-[var(--bloque)]" aria-hidden="true" />
        ) : (
          <span className="text-[11px] font-bold tabular-nums text-foreground">
            {completados}/{total}
          </span>
        )}
      </span>
    </div>
  );
}

function resumenDeComposicion(seccion: SeccionItem): string {
  const partes: string[] = [];
  if (seccion.lecciones.length > 0) {
    partes.push(
      `${seccion.lecciones.length} ${seccion.lecciones.length === 1 ? "subtema" : "subtemas"}`
    );
  }
  if (seccion.actividades.length > 0) {
    partes.push(
      `${seccion.actividades.length} ${
        seccion.actividades.length === 1 ? "tarea" : "tareas"
      }`
    );
  }
  if (seccion.quizzes.length > 0) {
    partes.push(
      `${seccion.quizzes.length} ${
        seccion.quizzes.length === 1 ? "evaluación" : "evaluaciones"
      }`
    );
  }
  return partes.join(" · ");
}

/**
 * Tarjeta de hito de entrega (Actividad).
 * US64 regla 1: lleva solo borde, sin fondo tintado, para que el color fuerte
 * viva únicamente en la cabecera del bloque.
 */
export function ActividadHitoCard({
  actividad,
  vistaPrevia,
}: {
  actividad: ActividadHitoItem;
  vistaPrevia: boolean;
}) {
  const entrega = actividad.entrega;
  const calificada = entrega !== null && entrega.nota !== null;
  const IconoActividad = ESTILO_HITO.ACTIVIDAD.Icon;

  return (
    <div
      className={cn(
        "space-y-4 rounded-2xl border border-border/80 bg-card p-5 sm:p-6",
        ESTILO_HITO.ACTIVIDAD.bordeIzquierdo
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-2xl",
              ESTILO_HITO.ACTIVIDAD.iconoClase
            )}
            aria-hidden="true"
          >
            <IconoActividad className="size-4" />
          </span>
          <div className="space-y-0.5">
            <span
              className={cn(
                "block text-[11px] font-bold tracking-wider uppercase",
                ESTILO_HITO.ACTIVIDAD.etiquetaClase
              )}
            >
              {ESTILO_HITO.ACTIVIDAD.etiqueta}
            </span>
            <h3 className="font-heading text-base font-bold text-foreground">
              {actividad.titulo}
            </h3>
            <p className="text-xs text-muted-foreground">
              {actividad.puntajeMaximo} puntos
              {actividad.fechaLimiteTexto ? ` · entrega hasta el ${actividad.fechaLimiteTexto}` : ""}
            </p>
          </div>
        </div>

        <Badge
          variant={calificada ? "success" : entrega ? "secondary" : "warning"}
          className="font-semibold"
        >
          {calificada
            ? `${entrega.nota} / ${actividad.puntajeMaximo}`
            : entrega
              ? "Entregada"
              : "Pendiente"}
        </Badge>
      </div>

      {actividad.descripcion && (
        <p className="text-sm text-muted-foreground">{actividad.descripcion}</p>
      )}

      <MarkdownContent contenido={actividad.instrucciones} />

      {entrega?.retroalimentacion && (
        <div className="rounded-2xl border border-success-border bg-success-soft px-3 py-2 text-sm">
          <p className="font-semibold text-success">Comentario de tu profesor</p>
          <p className="whitespace-pre-wrap text-foreground">{entrega.retroalimentacion}</p>
        </div>
      )}

      <SubmitActivityForm
        actividadId={actividad.id}
        titulo={actividad.titulo}
        yaEntregada={entrega !== null}
        textoPrevio={entrega?.texto}
        nombreArchivoPrevio={entrega?.nombreArchivo}
        tipoEntrega={actividad.tipoEntrega}
        // US42: en vista previa no se entrega. Las acciones del servidor ya
        // rechazan a un Tutor, pero dejar el botón activo invitaría a un error
        // y ensuciaría los datos de un curso en marcha.
        vistaPrevia={vistaPrevia}
        // US52: la fecha de cierre viene evaluada desde el servidor para no
        // depender del reloj del estudiante.
        cerrada={actividad.cerrada}
      />
    </div>
  );
}

/**
 * Tarjeta de hito de evaluación (Quiz).
 * US64 regla 1: solo borde, sin fondo tintado.
 */
export function QuizHitoCard({
  courseId,
  quiz,
}: {
  courseId: string;
  quiz: QuizHitoItem;
}) {
  const IconoExamen = ESTILO_HITO.EXAMEN.Icon;

  return (
    <Link
      href={`/estudiante/cursos/${courseId}/quizzes/${quiz.id}`}
      className={cn(
        "group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-card p-5 transition-colors hover:border-primary/40 sm:p-6",
        ESTILO_HITO.EXAMEN.bordeIzquierdo
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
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
          <span
            className={cn(
              "block text-[11px] font-bold tracking-wider uppercase",
              ESTILO_HITO.EXAMEN.etiquetaClase
            )}
          >
            {ESTILO_HITO.EXAMEN.etiqueta}
          </span>
          <p className="truncate font-heading text-base font-bold text-foreground transition-colors group-hover:text-primary">
            {quiz.titulo}
          </p>
          <p className="text-xs text-muted-foreground">
            {quiz.preguntasCount} {quiz.preguntasCount === 1 ? "pregunta" : "preguntas"} · se
            califica al instante
            {/* OP08: si el tutor puso tope, que se sepa antes de entrar. */}
            {quiz.intentosMaximos
              ? ` · máximo ${quiz.intentosMaximos} ${
                  quiz.intentosMaximos === 1 ? "intento" : "intentos"
                }`
              : ""}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Badge
          variant={
            quiz.mejorPuntaje !== null
              ? quiz.mejorPuntaje >= 60
                ? "success"
                : "warning"
              : "secondary"
          }
          className="font-semibold"
        >
          {quiz.mejorPuntaje !== null ? `Tu mejor: ${quiz.mejorPuntaje}%` : "Sin responder"}
        </Badge>
        <ChevronRight
          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

/**
 * US64, paso 3 (25/12/2026) — bloques temáticos con cabecera de capítulo y
 * recorrido interior.
 *
 * Respeta las tres reglas fijadas en las maquetas aprobadas por el docente:
 *   1. El color fuerte vive solo en la cabecera (`--bloque-suave` y
 *      `--bloque`). Adentro, la línea del recorrido y los nodos ya vistos van
 *      en `--bloque-linea` (apagado) y los hitos llevan solo borde.
 *   2. Solo un bloque abre por defecto (el actual disponible, o el primero
 *      disponible), y un bloque plegado conserva su cabecera entera.
 *   3. El avance se dice una sola vez, en el anillo.
 *
 * Un bloque `NO_DISPONIBLE` se muestra sin color, sin anillo y con el ícono
 * apagado, para que el estudiante sepa que existe y viene después sin que
 * parezca un error.
 */
type FiltroTemario = "todo" | "lecciones" | "evaluables" | "pendientes";

export function CourseSectionsAccordion({
  courseId,
  secciones,
  vistaPrevia = false,
}: {
  courseId: string;
  secciones: SeccionItem[];
  vistaPrevia?: boolean;
}) {
  const [filtro, setFiltro] = useState<FiltroTemario>("todo");
  const [busqueda, setBusqueda] = useState("");
  const [abiertas, setAbiertas] = useState<Record<string, boolean>>(() => {
    const idInicial = bloqueAbiertoPorDefecto(
      secciones.map((s) => ({
        id: s.id,
        disponible: s.disponible,
        esActual: s.esActual,
      }))
    );
    const estadoInicial: Record<string, boolean> = {};
    for (const s of secciones) {
      estadoInicial[s.id] = s.id === idInicial;
    }
    return estadoInicial;
  });

  const disponibles = secciones.filter((s) => s.disponible);
  const totalEvaluables = disponibles.reduce(
    (acc, s) => acc + s.actividades.length + s.quizzes.length,
    0
  );
  const totalPendientes = disponibles.reduce(
    (acc, s) =>
      acc +
      s.lecciones.filter((l) => !l.visto).length +
      s.actividades.filter((a) => a.entrega === null).length +
      s.quizzes.filter((q) => q.mejorPuntaje === null).length,
    0
  );
  const hayMaterial = disponibles.some((s) => s.total > 0);
  const totalItemsCurso = disponibles.reduce((acc, s) => acc + s.total, 0);
  const mostrarBuscador = disponibles.length >= 2 || totalItemsCurso >= 4;
  const hayBusqueda = busqueda.trim().length > 0;

  const alternarSeccion = (id: string) => {
    setAbiertas((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandirTodas = () => {
    const nuevo: Record<string, boolean> = {};
    for (const s of secciones) {
      nuevo[s.id] = s.disponible;
    }
    setAbiertas(nuevo);
  };

  const colapsarTodas = () => {
    const nuevo: Record<string, boolean> = {};
    for (const s of secciones) {
      nuevo[s.id] = false;
    }
    setAbiertas(nuevo);
  };

  const elegirFiltro = (nuevoFiltro: FiltroTemario) => {
    setFiltro(nuevoFiltro);
    // Al filtrar por evaluables o pendientes, abrimos los bloques disponibles
    // para que el estudiante vea sus resultados sin tener que desplegar uno a uno.
    if (nuevoFiltro !== "todo") {
      expandirTodas();
    }
  };

  const seccionesProcesadas = secciones.map((seccion) => {
    const bloqueada = !seccion.disponible;
    const porBusqueda = filtrarBloquePorBusqueda(seccion, busqueda);

    const leccionesBase = porBusqueda.lecciones;
    const actividadesBase = porBusqueda.actividades;
    const quizzesBase = porBusqueda.quizzes;

    const leccionesVisibles =
      filtro === "evaluables"
        ? []
        : filtro === "pendientes"
          ? leccionesBase.filter((l) => !l.visto)
          : leccionesBase;

    const actividadesVisibles =
      filtro === "lecciones"
        ? []
        : filtro === "pendientes"
          ? actividadesBase.filter((a) => a.entrega === null)
          : actividadesBase;

    const quizzesVisibles =
      filtro === "lecciones"
        ? []
        : filtro === "pendientes"
          ? quizzesBase.filter((q) => q.mejorPuntaje === null)
          : quizzesBase;

    const totalFiltrado =
      leccionesVisibles.length + actividadesVisibles.length + quizzesVisibles.length;

    const visible =
      hayBusqueda || filtro !== "todo"
        ? !bloqueada && porBusqueda.coincide && totalFiltrado > 0
        : true;

    return {
      seccion,
      bloqueada,
      leccionesVisibles,
      actividadesVisibles,
      quizzesVisibles,
      totalFiltrado,
      visible,
    };
  });

  const seccionesVisibles = seccionesProcesadas.filter((item) => item.visible);

  return (
    <div className="space-y-4">
      {mostrarBuscador && (
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar tema, subtema, tarea o evaluación en este curso…"
            aria-label="Buscar dentro del temario del curso"
            className="h-11 rounded-2xl bg-card pr-10 pl-10 text-sm"
          />
          {hayBusqueda && (
            <button
              type="button"
              onClick={() => setBusqueda("")}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-2.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {(hayMaterial || disponibles.length > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {hayMaterial && (
            <div
              role="group"
              aria-label="Filtrar temario del curso"
              className="flex flex-wrap items-center gap-2"
            >
              {(
                [
                  { id: "todo", etiqueta: "Todo" },
                  { id: "lecciones", etiqueta: "Lecciones" },
                  ...(totalEvaluables > 0
                    ? [{ id: "evaluables" as const, etiqueta: `Tareas y evaluaciones (${totalEvaluables})` }]
                    : []),
                  ...(totalPendientes > 0
                    ? [{ id: "pendientes" as const, etiqueta: `Pendientes (${totalPendientes})` }]
                    : []),
                ] as const
              ).map((opcion) => {
                const activo = filtro === opcion.id;
                return (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => elegirFiltro(opcion.id)}
                    aria-pressed={activo}
                    className={cn(
                      "min-h-10 touch:min-h-11 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      activo
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/80 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    )}
                  >
                    {opcion.etiqueta}
                  </button>
                );
              })}
            </div>
          )}

          {disponibles.length > 1 && (
            <div className="flex justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={expandirTodas}
                className="min-h-10 touch:min-h-11 rounded-2xl px-2.5 py-1 font-semibold text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
              >
                Expandir todos
              </button>
              <span className="self-center text-muted-foreground">·</span>
              <button
                type="button"
                onClick={colapsarTodas}
                className="min-h-10 touch:min-h-11 rounded-2xl px-2.5 py-1 font-semibold text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
              >
                Colapsar todos
              </button>
            </div>
          )}
        </div>
      )}

      <div className="space-y-5">
        {seccionesVisibles.length === 0 && (hayBusqueda || filtro !== "todo") && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-6 py-8 text-center">
            <p className="text-sm font-semibold text-foreground">
              No encontramos coincidencias
              {hayBusqueda ? ` para «${busqueda.trim()}»` : " con este filtro"}.
            </p>
            <button
              type="button"
              onClick={() => {
                setBusqueda("");
                setFiltro("todo");
              }}
              className="min-h-10 rounded-xl border border-border/80 bg-background px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              Mostrar todo el temario
            </button>
          </div>
        )}

        {seccionesVisibles.map(
          ({ seccion, bloqueada, leccionesVisibles, actividadesVisibles, quizzesVisibles }) => {
            const estaAbierta = !bloqueada && (hayBusqueda || !!abiertas[seccion.id]);
            const resumen = resumenDeComposicion(seccion);
            const numeroFormateado = String(seccion.numeroBloque).padStart(2, "0");
            const hayHitosVisibles = actividadesVisibles.length > 0 || quizzesVisibles.length > 0;

          if (bloqueada) {
            return (
              <article
                key={seccion.id}
                className="overflow-hidden rounded-2xl border border-border/60 bg-muted/20"
              >
                <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-muted text-muted-foreground/60"
                      aria-hidden="true"
                    >
                      <BloqueIcono icono={seccion.icono} className="size-5" />
                    </span>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                          Tema {numeroFormateado}
                        </span>
                        <Badge variant="secondary" className="gap-1 text-[11px]">
                          <Lock className="size-3" aria-hidden="true" />
                          No disponible
                        </Badge>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-muted-foreground sm:text-xl">
                        {seccion.titulo}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Tu docente habilitará este tema según el avance de la clase.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={seccion.id}
              className={cn(
                claseColorBloque(seccion.color),
                "overflow-hidden rounded-2xl border bg-card transition-colors",
                seccion.esActual ? "border-[var(--bloque)]/50" : "border-border/80"
              )}
            >
              {/* CABECERA DE CAPÍTULO (el único sitio donde vive el color fuerte) */}
              <button
                type="button"
                onClick={() => alternarSeccion(seccion.id)}
                className="flex w-full items-center justify-between gap-4 bg-[var(--bloque-suave)] p-5 text-left transition-opacity hover:opacity-95 select-none sm:p-6"
                aria-expanded={estaAbierta}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--bloque)]/25 bg-card/80 text-[var(--bloque)]"
                    aria-hidden="true"
                  >
                    <BloqueIcono icono={seccion.icono} className="size-5" />
                  </span>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                        Tema {numeroFormateado}
                      </span>
                      {seccion.esActual && (
                        <Badge variant="success" className="text-[11px] font-semibold">
                          Tema actual
                        </Badge>
                      )}
                      {seccion.total > 0 && seccion.porcentaje === 100 && (
                        <Badge variant="secondary" className="gap-1 text-[11px] font-semibold">
                          <Sparkles className="size-3 text-[var(--bloque)]" aria-hidden="true" />
                          Completado
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                      {seccion.titulo}
                    </h3>
                    {resumen && (
                      <p className="text-xs font-medium text-muted-foreground">{resumen}</p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {seccion.total > 0 && (
                    <AnilloAvance
                      completados={seccion.completados}
                      total={seccion.total}
                      porcentaje={seccion.porcentaje}
                    />
                  )}
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center rounded-2xl text-muted-foreground transition-transform duration-200",
                      estaAbierta && "rotate-180 text-foreground"
                    )}
                    aria-hidden="true"
                  >
                    <ChevronDown className="size-4" />
                  </span>
                </div>
              </button>

              {/* RECORRIDO INTERIOR (paradas + hitos que cierran el bloque) */}
              {estaAbierta && (
                <div className="space-y-6 border-t border-border/60 p-5 sm:p-6">
                  {seccion.total === 0 ? (
                    <p className="rounded-2xl border border-border/60 bg-muted/20 p-4 text-sm text-muted-foreground">
                      Este tema todavía no tiene material publicado.
                    </p>
                  ) : (
                    <>
                      {leccionesVisibles.length > 0 && (
                        <ol className="relative space-y-2.5 pl-8">
                          {/* Línea vertical del recorrido en tono apagado (`--bloque-linea`) */}
                          <span
                            className="pointer-events-none absolute top-5 bottom-5 left-[11px] w-0.5 bg-[var(--bloque-linea)]/45"
                            aria-hidden="true"
                          />

                          {leccionesVisibles.map((leccion) => {
                            const { Icon, clase, badgeClase, etiqueta } =
                              ICONO_POR_TIPO[leccion.tipo];
                            const esSiguiente = leccion.id === seccion.siguienteLeccionId;
                            const indiceEnTema =
                              seccion.lecciones.findIndex((l) => l.id === leccion.id) + 1;
                            const codigoSubtema = `${seccion.numeroBloque}.${indiceEnTema}`;

                            return (
                              <li key={leccion.id} className="relative">
                                {/* Nodo del recorrido */}
                                <span
                                  className={cn(
                                    "absolute top-1/2 -left-8 flex size-6 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-colors",
                                    leccion.visto
                                      ? "border-[var(--bloque-linea)] bg-[var(--bloque-linea)] text-background"
                                      : esSiguiente
                                        ? "border-[var(--bloque)] bg-card"
                                        : "border-[var(--bloque-linea)]/60 bg-card"
                                  )}
                                  aria-hidden="true"
                                >
                                  {leccion.visto ? (
                                    <Check className="size-3.5 stroke-[2.5]" />
                                  ) : esSiguiente ? (
                                    <span className="size-2 rounded-full bg-[var(--bloque)]" />
                                  ) : null}
                                </span>

                                <Link
                                  href={`/estudiante/cursos/${courseId}/lecciones/${leccion.id}`}
                                  className={cn(
                                    "group flex min-h-14 items-center gap-3.5 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted/30 sm:px-5",
                                    esSiguiente ? "border-primary/45" : "border-border/70"
                                  )}
                                >
                                  <span
                                    className={cn(
                                      "flex size-9 shrink-0 items-center justify-center rounded-2xl",
                                      leccion.visto ? "bg-muted text-muted-foreground" : clase
                                    )}
                                    aria-hidden="true"
                                  >
                                    <Icon className="size-4" />
                                  </span>

                                  <span className="min-w-0 flex-1 space-y-1">
                                    <span className="flex flex-wrap items-center gap-2">
                                      <span
                                        className={cn(
                                          "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                                          leccion.visto
                                            ? "border-border bg-muted/60 text-muted-foreground"
                                            : badgeClase
                                        )}
                                      >
                                        {etiqueta}
                                      </span>
                                      <span className="text-[11px] font-semibold text-muted-foreground">
                                        Subtema {codigoSubtema}
                                      </span>
                                      {leccion.duracionTexto && (
                                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                                          <Clock className="size-3" aria-hidden="true" />
                                          {leccion.duracionTexto}
                                        </span>
                                      )}
                                      {leccion.visto && (
                                        <span className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                                          · Completada
                                        </span>
                                      )}
                                    </span>
                                    <span
                                      className={cn(
                                        "block truncate font-heading text-[15.5px] font-semibold transition-colors group-hover:text-primary",
                                        leccion.visto
                                          ? "text-muted-foreground"
                                          : "text-foreground"
                                      )}
                                    >
                                      {leccion.titulo}
                                    </span>
                                    {leccion.descripcion && (
                                      <span className="block truncate text-xs text-muted-foreground">
                                        {leccion.descripcion}
                                      </span>
                                    )}
                                  </span>

                                  <ChevronRight
                                    className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ol>
                      )}

                      {/* HITOS DE CIERRE DEL BLOQUE (actividades y evaluaciones juntas)

                          Van DENTRO del recorrido, no debajo de una línea
                          divisoria (26/12/2026). Antes eran un bloque aparte
                          separado por un `border-t`: el camino terminaba en la
                          última lección y el hito quedaba flotando, con lo que
                          se perdía justo lo que el diseño quería decir — que
                          esto es el último paso y que el bloque se cierra aquí.

                          El nodo es un **cuadrado redondeado** y no un círculo,
                          y va en el color pleno del bloque: es lo que distingue
                          "aquí termina" de "una parada más". */}
                      {hayHitosVisibles && (
                        <div className="relative space-y-3 pl-8">
                          {/* La línea sigue desde la lista de arriba y muere en
                              el último hito. */}
                          {leccionesVisibles.length > 0 && (
                            <span
                              className="pointer-events-none absolute -top-2.5 bottom-6 left-[11px] w-0.5 bg-[var(--bloque-linea)]/45"
                              aria-hidden="true"
                            />
                          )}

                          <p className="text-[11px] font-bold tracking-wider text-[var(--bloque)] uppercase">
                            Para cerrar este bloque
                          </p>

                          {actividadesVisibles.map((actividad) => (
                            <div key={actividad.id} className="relative">
                              <span
                                className="absolute top-1/2 -left-8 flex size-6 -translate-y-1/2 items-center justify-center rounded-lg border-2 border-[var(--bloque)] bg-card text-[var(--bloque)]"
                                aria-hidden="true"
                              >
                                <Flag className="size-3" />
                              </span>
                              <ActividadHitoCard actividad={actividad} vistaPrevia={vistaPrevia} />
                            </div>
                          ))}

                          {quizzesVisibles.map((quiz) => (
                            <div key={quiz.id} className="relative">
                              <span
                                className="absolute top-1/2 -left-8 flex size-6 -translate-y-1/2 items-center justify-center rounded-lg border-2 border-[var(--bloque)] bg-card text-[var(--bloque)]"
                                aria-hidden="true"
                              >
                                <Flag className="size-3" />
                              </span>
                              <QuizHitoCard courseId={courseId} quiz={quiz} />
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
