"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Eye,
  FileText,
  ListTree,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { PORTADA_POR_OMISION, rutaDePortada } from "@/lib/portadas";
import { cn } from "@/lib/utils";
import { formatearFecha } from "@/lib/zona-horaria";

export type TemaIndiceResumen = {
  id: string;
  titulo: string;
  subtemas: string[];
  actividadesCount: number;
  quizzesCount: number;
};

export type TutorCourseItem = {
  id: string;
  titulo: string;
  descripcion: string;
  imagen: string | null;
  estado: string;
  createdAt: Date;
  inscritosCount: number;
  contenidosCount: number;
  temas?: TemaIndiceResumen[];
};

type FiltroEstado = "todos" | "PUBLICADO" | "BORRADOR" | "ARCHIVADO";

const ETIQUETA_ESTADO_CURSO: Record<string, { texto: string; variante: "success" | "warning" | "secondary" }> = {
  PUBLICADO: { texto: "Publicado", variante: "success" },
  BORRADOR: { texto: "Borrador", variante: "warning" },
  ARCHIVADO: { texto: "Archivado", variante: "secondary" },
};

/**
 * Listado interactivo de cursos del Tutor (`/tutor/cursos`).
 * Iguala el estándar visual de las tarjetas de `/tutor` (portada por omisión,
 * estado legible, descripción, conteo de alumnos y lecciones) y añade
 * pestañas por estado y buscador en vivo.
 */
export function TutorCoursesList({ cursos }: { cursos: TutorCourseItem[] }) {
  const [filtro, setFiltro] = useState<FiltroEstado>("todos");
  const [busqueda, setBusqueda] = useState("");

  const conteos = useMemo(
    () => ({
      todos: cursos.length,
      PUBLICADO: cursos.filter((c) => c.estado === "PUBLICADO").length,
      BORRADOR: cursos.filter((c) => c.estado === "BORRADOR").length,
      ARCHIVADO: cursos.filter((c) => c.estado === "ARCHIVADO").length,
    }),
    [cursos]
  );

  const cursosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return cursos.filter((c) => {
      if (filtro !== "todos" && c.estado !== filtro) return false;
      if (q) {
        const coincideCurso =
          c.titulo.toLowerCase().includes(q) || c.descripcion.toLowerCase().includes(q);
        const coincideTema = (c.temas ?? []).some(
          (t) =>
            t.titulo.toLowerCase().includes(q) ||
            t.subtemas.some((sub) => sub.toLowerCase().includes(q))
        );
        return coincideCurso || coincideTema;
      }
      return true;
    });
  }, [cursos, filtro, busqueda]);

  if (cursos.length === 0) {
    return <EmptyState icon={BookOpen} message="Aún no has creado ningún curso." />;
  }

  const tabs: { key: FiltroEstado; label: string; count: number }[] = [
    { key: "todos", label: "Todos", count: conteos.todos },
    { key: "PUBLICADO", label: "Publicados", count: conteos.PUBLICADO },
    { key: "BORRADOR", label: "Borradores", count: conteos.BORRADOR },
    { key: "ARCHIVADO", label: "Archivados", count: conteos.ARCHIVADO },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border/60 pb-4 sm:flex-row sm:items-center">
        <div className="flex w-fit flex-wrap items-center gap-1.5 rounded-2xl border border-border/60 bg-muted/40 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFiltro(tab.key)}
              className={cn(
                "rounded-2xl px-3 py-1.5 text-xs font-semibold transition-colors",
                filtro === tab.key
                  ? "bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Filtrar por título o tema..."
            aria-label="Filtrar mis cursos"
            className="pl-9"
          />
        </div>
      </div>

      {cursosFiltrados.length === 0 ? (
        <div className="space-y-2 rounded-2xl border border-border/60 bg-muted/10 p-8 text-center">
          <p className="font-heading text-sm font-semibold text-foreground">
            No se encontraron cursos
          </p>
          <p className="text-xs text-muted-foreground">
            Prueba otra pestaña o limpia el texto de búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cursosFiltrados.map((curso) => {
            const infoEstado = ETIQUETA_ESTADO_CURSO[curso.estado] ?? {
              texto: curso.estado,
              variante: "secondary" as const,
            };

            return (
              <div
                key={curso.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-colors hover:border-primary/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={curso.imagen ?? rutaDePortada(PORTADA_POR_OMISION)}
                  alt=""
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={infoEstado.variante}
                        className="text-[11px] font-semibold"
                      >
                        {infoEstado.texto}
                      </Badge>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {formatearFecha(curso.createdAt)}
                        </span>
                        <Link
                          href={`/estudiante/cursos/${curso.id}`}
                          className="p-1 text-muted-foreground transition-colors hover:text-primary"
                          title="Ver como estudiante"
                          aria-label={`Ver ${curso.titulo} como estudiante`}
                        >
                          <Eye className="size-4" />
                        </Link>
                      </div>
                    </div>

                    <div>
                      <Link
                        href={`/tutor/cursos/${curso.id}`}
                        className="font-heading text-base font-bold text-foreground transition-colors hover:text-primary line-clamp-1"
                      >
                        {curso.titulo}
                      </Link>
                      {curso.descripcion && (
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {curso.descripcion}
                        </p>
                      )}
                    </div>

                    {/* Índice compacto del libro en la carátula: muestra qué temas contiene */}
                    {curso.temas && curso.temas.length > 0 && (
                      <div className="space-y-1.5 rounded-2xl border border-border/60 bg-muted/20 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                            <ListTree className="size-3 text-primary" aria-hidden="true" />
                            Índice ({curso.temas.length}{" "}
                            {curso.temas.length === 1 ? "tema" : "temas"})
                          </span>
                          <Dialog>
                            <DialogTrigger
                              render={
                                <button
                                  type="button"
                                  className="text-[11px] font-semibold text-primary hover:underline"
                                >
                                  Ver índice
                                </button>
                              }
                            />
                            <DialogContent
                              titulo={`Índice · ${curso.titulo}`}
                              descripcion={`${curso.temas.length} ${curso.temas.length === 1 ? "tema" : "temas"} y ${curso.contenidosCount} ${curso.contenidosCount === 1 ? "subtema" : "subtemas"} en este curso.`}
                            >
                              <ol className="max-h-[55vh] space-y-3 overflow-y-auto pr-1">
                                {curso.temas.map((tema, idx) => (
                                  <li
                                    key={tema.id}
                                    className="space-y-1.5 rounded-2xl border border-border/70 bg-muted/20 p-3.5"
                                  >
                                    <div className="flex items-baseline gap-2">
                                      <span className="shrink-0 font-mono text-xs font-bold text-primary">
                                        Tema {String(idx + 1).padStart(2, "0")}
                                      </span>
                                      <h4 className="font-heading text-sm font-bold text-foreground">
                                        {tema.titulo}
                                      </h4>
                                    </div>
                                    {tema.subtemas.length > 0 ? (
                                      <ul className="space-y-1 pl-2 text-xs text-muted-foreground">
                                        {tema.subtemas.map((sub, subIdx) => (
                                          <li key={`${tema.id}-${subIdx}`} className="flex gap-1.5">
                                            <span className="shrink-0 font-mono text-[11px] font-semibold text-muted-foreground/80">
                                              {idx + 1}.{subIdx + 1}
                                            </span>
                                            <span className="text-foreground/90">{sub}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    ) : (
                                      <p className="pl-2 text-xs text-muted-foreground italic">
                                        Sin subtemas aún
                                      </p>
                                    )}
                                    {(tema.actividadesCount > 0 || tema.quizzesCount > 0) && (
                                      <p className="pl-2 text-[11px] font-medium text-muted-foreground">
                                        {tema.actividadesCount > 0
                                          ? `${tema.actividadesCount} ${tema.actividadesCount === 1 ? "tarea" : "tareas"}`
                                          : ""}
                                        {tema.actividadesCount > 0 && tema.quizzesCount > 0
                                          ? " · "
                                          : ""}
                                        {tema.quizzesCount > 0
                                          ? `${tema.quizzesCount} ${tema.quizzesCount === 1 ? "evaluación" : "evaluaciones"}`
                                          : ""}
                                      </p>
                                    )}
                                  </li>
                                ))}
                              </ol>
                              <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
                                <DialogClose
                                  render={
                                    <Button type="button" variant="outline">
                                      Cerrar
                                    </Button>
                                  }
                                />
                                <Link
                                  href={`/tutor/cursos/${curso.id}`}
                                  className={cn(buttonVariants({ size: "default" }), "gap-1.5")}
                                >
                                  Abrir curso
                                  <ArrowRight className="size-4" aria-hidden="true" />
                                </Link>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <ol className="space-y-0.5 text-xs text-muted-foreground">
                          {curso.temas.slice(0, 3).map((tema, idx) => (
                            <li key={tema.id} className="flex items-baseline gap-1.5 truncate">
                              <span className="shrink-0 font-mono text-[10px] font-bold text-primary">
                                {String(idx + 1).padStart(2, "0")}.
                              </span>
                              <span className="truncate text-foreground/90">{tema.titulo}</span>
                            </li>
                          ))}
                          {curso.temas.length > 3 && (
                            <li className="text-[11px] font-semibold text-muted-foreground">
                              +{curso.temas.length - 3}{" "}
                              {curso.temas.length - 3 === 1 ? "tema más" : "temas más"}
                            </li>
                          )}
                        </ol>
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="size-3.5" aria-hidden="true" />
                        {curso.inscritosCount}{" "}
                        {curso.inscritosCount === 1 ? "alumno" : "alumnos"}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <FileText className="size-3.5" aria-hidden="true" />
                        {curso.contenidosCount}{" "}
                        {curso.contenidosCount === 1 ? "subtema" : "subtemas"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/50 pt-3">
                    <Link
                      href={`/tutor/cursos/${curso.id}/seguimiento`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "xs" }),
                        "gap-1 text-xs text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <TrendingUp className="size-3.5" aria-hidden="true" />
                      Seguimiento
                    </Link>

                    <Link
                      href={`/tutor/cursos/${curso.id}`}
                      className={cn(buttonVariants({ size: "xs" }), "gap-1 text-xs font-bold")}
                    >
                      Gestionar
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
