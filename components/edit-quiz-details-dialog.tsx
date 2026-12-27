"use client";

import { useActionState, useState } from "react";
import { Pencil } from "lucide-react";
import { editarQuiz } from "@/lib/actions/edit-quiz";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

/**
 * US74 — Ventana para editar los datos principales de una evaluación (título,
 * descripción y límite de intentos) desde `/tutor/cursos/[courseId]/quizzes/[quizId]`.
 */
export function EditQuizDetailsDialog({
  quizId,
  tituloActual,
  descripcionActual,
  intentosMaximosActual,
}: {
  quizId: string;
  tituloActual: string;
  descripcionActual: string | null;
  intentosMaximosActual: number | null;
}) {
  const [abierto, setAbierto] = useState(false);
  const [estado, accion, enviando] = useActionState(editarQuiz, null);
  const { llave, previos, fallo } = useFormularioRecordado(estado);

  const [estadoYaVisto, setEstadoYaVisto] = useState(estado);
  if (estado !== estadoYaVisto) {
    setEstadoYaVisto(estado);
    if (estado?.success) {
      setAbierto(false);
    }
  }

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-11 gap-2 font-semibold"
          >
            <Pencil className="size-4" aria-hidden="true" />
            Editar datos
          </Button>
        }
      />

      <DialogContent
        titulo="Editar evaluación"
        descripcion="Actualiza el título, la descripción o cuántos intentos tiene cada estudiante."
      >
        <form key={llave} action={accion} className="space-y-4">
          <input type="hidden" name="quizId" value={quizId} />

          <div className="space-y-1.5">
            <Label htmlFor="edit-quiz-titulo">Título</Label>
            <Input
              id="edit-quiz-titulo"
              name="titulo"
              required
              defaultValue={previos?.titulo ?? tituloActual}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-quiz-descripcion">Descripción (opcional)</Label>
            <Textarea
              id="edit-quiz-descripcion"
              name="descripcion"
              rows={2}
              defaultValue={previos?.descripcion ?? descripcionActual ?? ""}
              placeholder="Indicaciones breves antes de empezar la evaluación"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-quiz-intentos">Límite de intentos por estudiante (opcional)</Label>
            <Input
              id="edit-quiz-intentos"
              name="intentosMaximos"
              type="number"
              min={1}
              max={20}
              placeholder="Déjalo vacío para intentos sin límite"
              defaultValue={
                previos?.intentosMaximos ??
                (intentosMaximosActual !== null ? String(intentosMaximosActual) : "")
              }
            />
            <p className="text-xs text-muted-foreground">
              Entre 1 y 20 intentos. Si lo dejas en blanco, el estudiante podrá repetirla libremente.
            </p>
          </div>

          {fallo && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {fallo.error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline" disabled={enviando}>
                  Cancelar
                </Button>
              }
            />
            <Button type="submit" disabled={enviando}>
              {enviando ? "Guardando..." : "Guardar cambios"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
