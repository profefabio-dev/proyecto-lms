"use client";

import { useActionState, useState, type HTMLAttributes } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Columns2,
  Eye,
  EyeOff,
  GripVertical,
  MoreHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ContentBody } from "@/components/content-body";
import { ContentOrderControls } from "@/components/content-order-controls";
import { DeleteContentForm } from "@/components/delete-content-form";
import { EditContentForm } from "@/components/edit-content-form";
import { SectionAssignSelect } from "@/components/section-assign-select";
import { alternarVisibilidadContenido } from "@/lib/actions/toggle-content-visibility";
import {
  ICONO_POR_TIPO,
  etiquetaDuracionLeccion,
  type TipoContenidoConIcono,
} from "@/lib/content-type-icon";
import { cn } from "@/lib/utils";
import type { TipoContenido } from "@prisma/client";

export type TutorContentItemData = {
  id: string;
  titulo: string;
  descripcion: string | null;
  tipo: TipoContenido;
  contenido: string;
  visible: boolean;
  seccionId: string | null;
  documentosConUrl: {
    id: string;
    nombre: string;
    tipo: string;
    url: string | null;
  }[];
  /** US61: cuántos estudiantes la tienen marcada como vista. */
  vistas: number;
};

/**
 * US66 + US67 (26/12/2026) — fila compacta y directa de lección en el Taller
 * del Tutor.
 *
 * Todas las acciones principales viven en una sola fila (arrastrar, vista
 * previa, editar y botón `···` para ordenar por teclado, mover de bloque o
 * eliminar), evitando líneas repetitivas debajo de cada lección.
 */
export function TutorContentItem({
  courseId,
  contenido,
  esPrimero,
  esUltimo,
  secciones,
  dragHandleProps,
  arrastrando = false,
}: {
  courseId?: string;
  contenido: TutorContentItemData;
  esPrimero: boolean;
  esUltimo: boolean;
  secciones: { id: string; titulo: string }[];
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
  arrastrando?: boolean;
}) {
  const [verContenido, setVerContenido] = useState(false);
  const [verOpciones, setVerOpciones] = useState(false);
  const [, alternarVisibilidadAction, alternandoVisibilidad] = useActionState(
    alternarVisibilidadContenido,
    null
  );

  const tipo = contenido.tipo as TipoContenidoConIcono;
  const { Icon, clase, badgeClase, etiqueta } = ICONO_POR_TIPO[tipo];
  const duracion = etiquetaDuracionLeccion(tipo, contenido.contenido);

  return (
    <div
      className={cn(
        "rounded-2xl border border-border/75 bg-background/90 px-3.5 py-3 transition-all",
        !contenido.visible && "border-dashed opacity-65",
        arrastrando && "border-primary/60 shadow-lg ring-2 ring-primary/25"
      )}
    >
      <div className="flex flex-wrap items-center gap-2.5">
        {dragHandleProps && (
          <button
            type="button"
            aria-label={`Arrastrar lección ${contenido.titulo}`}
            title="Arrastra para reordenar o mover a otro bloque"
            className="flex size-9 shrink-0 cursor-grab items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground active:cursor-grabbing touch:size-11"
            {...dragHandleProps}
          >
            <GripVertical className="size-4" aria-hidden="true" />
          </button>
        )}

        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-2xl",
            clase
          )}
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                badgeClase
              )}
            >
              {etiqueta}
            </span>
            {duracion && (
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock className="size-3" aria-hidden="true" />
                {duracion}
              </span>
            )}
            <span className="text-[11px] text-muted-foreground">
              · {contenido.vistas} {contenido.vistas === 1 ? "vista" : "vistas"}
            </span>
            {!contenido.visible && (
              <Badge variant="secondary" className="text-[10px] font-semibold">
                Oculta
              </Badge>
            )}
          </div>

          <h3 className="truncate font-heading text-[15px] font-bold text-foreground">
            {contenido.titulo}
          </h3>

          {contenido.descripcion && (
            <p className="truncate text-xs text-muted-foreground">{contenido.descripcion}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Paso 3: publicar u ocultar en 1 clic directo en la fila (estilo Canvas / Classroom) */}
          <form action={alternarVisibilidadAction}>
            <input type="hidden" name="contentId" value={contenido.id} />
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              disabled={alternandoVisibilidad}
              title={
                contenido.visible
                  ? "Visible para estudiantes (clic para ocultar)"
                  : "Oculto para estudiantes (clic para hacer visible)"
              }
              aria-label={
                contenido.visible
                  ? `Ocultar ${contenido.titulo} a estudiantes`
                  : `Mostrar ${contenido.titulo} a estudiantes`
              }
              className={cn(
                "min-h-9 gap-1.5 px-2.5 text-xs font-semibold",
                contenido.visible
                  ? "text-success hover:bg-success-soft/60 hover:text-success"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {contenido.visible ? (
                <>
                  <Eye className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Visible</span>
                </>
              ) : (
                <>
                  <EyeOff className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Oculto</span>
                </>
              )}
            </Button>
          </form>

          <Button
            type="button"
            variant={verContenido ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setVerContenido((v) => !v)}
            className="min-h-9 gap-1 px-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            aria-expanded={verContenido}
          >
            {verContenido ? (
              <>
                <ChevronUp className="size-3.5" aria-hidden="true" />
                Cerrar
              </>
            ) : (
              <>
                <ChevronDown className="size-3.5" aria-hidden="true" />
                Ver
              </>
            )}
          </Button>

          <EditContentForm
            contentId={contenido.id}
            tipo={contenido.tipo}
            tituloActual={contenido.titulo}
            descripcionActual={contenido.descripcion}
            contenidoActual={contenido.contenido}
            nombreArchivoActual={contenido.documentosConUrl[0]?.nombre}
          />

          {courseId && (
            <Link
              href={`/tutor/cursos/${courseId}/estudio?subtema=${contenido.id}`}
              title="Abrir este subtema en el Estudio con vista previa Escritorio / Celular"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "min-h-9 gap-1 px-2 text-xs font-semibold text-primary hover:bg-primary/10"
              )}
            >
              <Columns2 className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Estudio</span>
            </Link>
          )}

          <Button
            type="button"
            variant={verOpciones ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setVerOpciones((v) => !v)}
            aria-expanded={verOpciones}
            aria-label={`Más opciones para ${contenido.titulo}`}
            title="Ordenar, cambiar de bloque, ocultar o eliminar"
            className="size-9 p-0 text-muted-foreground hover:text-foreground"
          >
            <MoreHorizontal className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Bandeja secundaria solo cuando el tutor pulsa `···` */}
      {verOpciones && (
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-muted/20 p-3">
          <ContentOrderControls
            contentId={contenido.id}
            esPrimero={esPrimero}
            esUltimo={esUltimo}
            visible={contenido.visible}
          />
          <SectionAssignSelect
            contentId={contenido.id}
            seccionIdActual={contenido.seccionId}
            secciones={secciones}
          />
          <DeleteContentForm
            contentId={contenido.id}
            titulo={contenido.titulo}
            vistas={contenido.vistas}
          />
        </div>
      )}

      {/* Vista previa del contenido real bajo demanda */}
      {verContenido && (
        <div className="mt-3.5 border-t border-border/60 pt-3.5">
          <ContentBody
            tipo={contenido.tipo}
            titulo={contenido.titulo}
            contenido={contenido.contenido}
            documentos={contenido.documentosConUrl}
          />
        </div>
      )}
    </div>
  );
}
