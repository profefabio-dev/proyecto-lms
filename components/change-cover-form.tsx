"use client";

import { useActionState } from "react";
import { cambiarPortadaCurso } from "@/lib/actions/set-course-cover";
import { CoverPicker } from "@/components/cover-picker";
import { Button } from "@/components/ui/button";

/**
 * US58 — la sección de portada en la pantalla del curso (01/12/2026).
 *
 * Reutiliza el mismo selector del formulario de creación, así que el docente
 * ve la galería igual en los dos sitios. `sugerida` llega ya resuelta desde
 * el servidor: si el curso tiene una portada de la biblioteca, es esa; si
 * tiene una imagen subida o una foto enlazada, es la que corresponde a su
 * título, para que el cambio sea de un clic.
 */
export function ChangeCoverForm({
  courseId,
  sugerida,
}: {
  courseId: string;
  sugerida: string;
}) {
  const [estado, accion, enviando] = useActionState(cambiarPortadaCurso, null);

  return (
    <form action={accion} className="space-y-4">
      <input type="hidden" name="courseId" value={courseId} />

      <CoverPicker sugerido={sugerida} conEtiqueta={false} />

      {estado && !estado.success && (
        <p className="text-sm font-medium text-destructive">{estado.error}</p>
      )}

      <Button type="submit" disabled={enviando} className="min-h-11">
        {enviando ? "Guardando..." : "Guardar portada"}
      </Button>
    </form>
  );
}
