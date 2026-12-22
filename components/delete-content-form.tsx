"use client";

import { useActionState, useState } from "react";
import { Trash2, TriangleAlert } from "lucide-react";
import { eliminarContenido } from "@/lib/actions/delete-content";
import { Button } from "@/components/ui/button";

/**
 * US61 (22/12/2026) — eliminar una lección, con el mismo patrón de doble
 * confirmación que `DeleteEvaluacionForm` y `UnenrollStudentsForm`: un
 * primer aviso y, solo después, el formulario real. Sin `confirm()` del
 * navegador, que bloquea la página.
 *
 * Lo propio de este caso es **qué se dice en el aviso**. Borrar una lección
 * no se lleva trabajo del estudiante, pero sí borra el registro de quién la
 * vio, y eso **mueve el porcentaje de avance** de cada uno de ellos. Es un
 * número que el docente mira y que los estudiantes ven, así que se nombra
 * antes y no después.
 */
type Paso = "nada" | "primera" | "segunda";
type EstadoAccion = Awaited<ReturnType<typeof eliminarContenido>> | null;

export function DeleteContentForm({
  contentId,
  titulo,
  vistas,
}: {
  contentId: string;
  titulo: string;
  /** Cuántos estudiantes la tienen marcada como vista. */
  vistas: number;
}) {
  const [estado, accion, enviando] = useActionState<EstadoAccion, FormData>(
    eliminarContenido,
    null
  );
  const [paso, setPaso] = useState<Paso>("nada");

  const cuantos =
    vistas === 1 ? "1 estudiante la tiene marcada como vista" : `${vistas} estudiantes la tienen marcada como vista`;

  if (paso === "nada") {
    return (
      <div className="space-y-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setPaso("primera")}
          className="gap-1.5 text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          Eliminar
        </Button>

        {estado && !estado.success && (
          <p role="alert" className="text-xs text-destructive">
            {estado.error}
          </p>
        )}
      </div>
    );
  }

  if (paso === "primera") {
    return (
      <div className="space-y-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
        <p className="text-sm font-semibold text-foreground">
          ¿Eliminar la lección «{titulo}»?
        </p>
        <p className="text-xs text-muted-foreground">
          {vistas > 0
            ? `${cuantos}. Al borrarla se pierde ese registro y el porcentaje de avance de esos estudiantes cambiará, porque se calcula sobre las lecciones del curso.`
            : "Todavía no la ha visto ningún estudiante."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => setPaso("segunda")}>
            Sí, continuar
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setPaso("nada")}>
            Cancelar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={accion}
      className="space-y-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-4"
    >
      <input type="hidden" name="contentId" value={contentId} />

      <p className="flex items-start gap-2 text-sm font-bold text-destructive">
        <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Esto no se puede deshacer. ¿Confirmas que quieres eliminar «{titulo}»
        {vistas > 0 ? " y el registro de quiénes la vieron" : ""}?
      </p>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" variant="destructive" disabled={enviando}>
          {enviando ? "Eliminando..." : "Sí, eliminar la lección"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setPaso("nada")}
          disabled={enviando}
        >
          No, volver
        </Button>
      </div>

      {estado && !estado.success && (
        <p role="alert" className="text-xs text-destructive">
          {estado.error}
        </p>
      )}
    </form>
  );
}
