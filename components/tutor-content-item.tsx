"use client";

import { useState, type HTMLAttributes } from "react";
import { Clock, Eye, EyeOff, GripVertical, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContentBody } from "@/components/content-body";
import { ContentOrderControls } from "@/components/content-order-controls";
import { DeleteContentForm } from "@/components/delete-content-form";
import { EditContentForm } from "@/components/edit-content-form";
import { SectionAssignSelect } from "@/components/section-assign-select";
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
 * US66 + US67 (26/12/2026) — fila compacta y escaneable de lección en el
 * Taller del Tutor.
 *
 * Antes cada fila desplegaba `<ContentBody />` entero (videos embebidos,
 * textos largos, PDFs), convirtiendo un curso de 10 lecciones en un scroll
 * interminable. Ahora cada lección ocupa una tarjeta compacta con identidad
 * visual inmediata (ícono + píldora + tinte sutil) y vista previa bajo
 * demanda al pulsar "Ver contenido".
 */
export function TutorContentItem({
  contenido,
  esPrimero,
  esUltimo,
  secciones,
  dragHandleProps,
  arrastrando = false,
}: {
  contenido: TutorContentItemData;
  esPrimero: boolean;
  esUltimo: boolean;
  secciones: { id: string; titulo: string }[];
  dragHandleProps?: HTMLAttributes<HTMLButtonElement>;
  arrastrando?: boolean;
}) {
  const [verContenido, setVerContenido] = useState(false);

  const tipo = contenido.tipo as TipoContenidoConIcono;
  const { Icon, clase, badgeClase, etiqueta } = ICONO_POR_TIPO[tipo];
  const duracion = etiquetaDuracionLeccion(tipo, contenido.contenido);

  return (
    <div
      className={cn(
        "rounded-2xl border border-border/75 bg-background/90 p-4 transition-all",
        !contenido.visible && "opacity-65 border-dashed",
        arrastrando && "border-primary/60 shadow-lg ring-2 ring-primary/25"
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        {dragHandleProps && (
          <button
            type="button"
            aria-label={`Arrastrar lección ${contenido.titulo}`}
            title="Arrastra para reordenar o mover a otro bloque"
            className="flex size-10 shrink-0 cursor-grab items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground active:cursor-grabbing touch:size-11"
            {...dragHandleProps}
          >
            <GripVertical className="size-4" aria-hidden="true" />
          </button>
        )}

        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-2xl",
            clase
          )}
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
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

          <h3 className="truncate font-heading text-[15.5px] font-bold text-foreground">
            {contenido.titulo}
          </h3>

          {contenido.descripcion && (
            <p className="truncate text-xs text-muted-foreground">{contenido.descripcion}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setVerContenido((v) => !v)}
            className="min-h-10 gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            aria-expanded={verContenido}
          >
            {verContenido ? (
              <>
                <EyeOff className="size-3.5" aria-hidden="true" />
                Ocultar
              </>
            ) : (
              <>
                <Eye className="size-3.5" aria-hidden="true" />
                Vista previa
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
        </div>
      </div>

      {/* Controles secundarios plegados: mover con teclado (respaldo del drag&drop),
          cambiar de bloque y eliminar con doble confirmación. */}
      <details className="mt-3 border-t border-border/50 pt-2.5">
        <summary className="inline-flex min-h-9 cursor-pointer list-none items-center gap-1.5 text-xs font-medium text-muted-foreground select-none hover:text-foreground [&::-webkit-details-marker]:hidden">
          <MoreHorizontal className="size-3.5" aria-hidden="true" />
          Ordenar, mover de bloque o eliminar
        </summary>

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
      </details>

      {/* Vista previa del contenido real bajo demanda (evita el muro de 12 videos abiertos). */}
      {verContenido && (
        <div className="mt-4 border-t border-border/60 pt-4">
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
