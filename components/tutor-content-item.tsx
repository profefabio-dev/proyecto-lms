import { Badge } from "@/components/ui/badge";
import { ContentBody } from "@/components/content-body";
import { ContentOrderControls } from "@/components/content-order-controls";
import { DeleteContentForm } from "@/components/delete-content-form";
import { EditContentForm } from "@/components/edit-content-form";
import { SectionAssignSelect } from "@/components/section-assign-select";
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
 * Fila de contenido en la pantalla de gestión del curso del Tutor.
 * Extraída para evitar duplicar el bloque entre secciones y contenido sin sección.
 */
export function TutorContentItem({
  contenido,
  esPrimero,
  esUltimo,
  secciones,
}: {
  contenido: TutorContentItemData;
  esPrimero: boolean;
  esUltimo: boolean;
  secciones: { id: string; titulo: string }[];
}) {
  return (
    <li
      className={`space-y-3 rounded-2xl border border-border/70 bg-background p-5 transition-opacity ${
        !contenido.visible ? "opacity-60" : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-3">
        <h3 className="font-heading text-lg font-bold text-foreground">{contenido.titulo}</h3>
        <Badge variant="outline" className="font-mono text-xs">
          {contenido.tipo}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-3">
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

      <EditContentForm
        contentId={contenido.id}
        tipo={contenido.tipo}
        tituloActual={contenido.titulo}
        descripcionActual={contenido.descripcion}
        contenidoActual={contenido.contenido}
        nombreArchivoActual={contenido.documentosConUrl[0]?.nombre}
      />

      {contenido.descripcion && (
        <p className="text-sm leading-relaxed text-muted-foreground">{contenido.descripcion}</p>
      )}

      {/* US45: el cuerpo de cada tipo vive en un solo componente (`ContentBody`). */}
      <ContentBody
        tipo={contenido.tipo}
        titulo={contenido.titulo}
        contenido={contenido.contenido}
        documentos={contenido.documentosConUrl}
      />
    </li>
  );
}
