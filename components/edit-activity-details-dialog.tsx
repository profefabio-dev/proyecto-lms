"use client";

import { useActionState, useState } from "react";
import { Pencil } from "lucide-react";
import { editarActividad } from "@/lib/actions/edit-activity";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import type { TipoEntrega } from "@/lib/activity-submission";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

/**
 * US73 — Ventana para editar los detalles de una tarea ya creada desde
 * `/tutor/cursos/[courseId]/actividades/[actividadId]`.
 *
 * Mismo principio que `EditActivityWindowForm` (OP07): empieza cerrada detrás
 * de un botón para no recargar la vista de calificación, y conserva lo escrito
 * ante cualquier error de validación (Regla 22).
 */
export function EditActivityDetailsDialog({
  actividadId,
  tituloActual,
  descripcionActual,
  instruccionesActuales,
  puntajeMaximoActual,
  tipoEntregaActual,
  tieneEntregas,
}: {
  actividadId: string;
  tituloActual: string;
  descripcionActual: string | null;
  instruccionesActuales: string;
  puntajeMaximoActual: number;
  tipoEntregaActual: TipoEntrega;
  tieneEntregas: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const [estado, accion, enviando] = useActionState(editarActividad, null);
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
            Editar tarea
          </Button>
        }
      />

      <DialogContent
        titulo="Editar tarea"
        descripcion="Actualiza el título, las instrucciones, el puntaje o cómo deben entregar tus estudiantes."
        className="sm:max-w-2xl"
      >
        <div className="space-y-4">
          {tieneEntregas && (
            <p className="rounded-xl border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-foreground">
              Esta tarea ya tiene entregas registradas. Si cambias el puntaje máximo, recuerda
              revisar las calificaciones existentes.
            </p>
          )}

          <form key={llave} action={accion} className="space-y-4">
            <input type="hidden" name="actividadId" value={actividadId} />

            <div className="space-y-1.5">
              <Label htmlFor="edit-act-titulo">Título</Label>
              <Input
                id="edit-act-titulo"
                name="titulo"
                required
                defaultValue={previos?.titulo ?? tituloActual}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-act-descripcion">Resumen breve (opcional)</Label>
              <Input
                id="edit-act-descripcion"
                name="descripcion"
                defaultValue={previos?.descripcion ?? descripcionActual ?? ""}
                placeholder="Una línea corta que explica de qué trata la tarea"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-act-instrucciones">Instrucciones (admite Markdown)</Label>
              <Textarea
                id="edit-act-instrucciones"
                name="instrucciones"
                required
                rows={6}
                defaultValue={previos?.instrucciones ?? instruccionesActuales}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="edit-act-puntaje">Puntaje máximo</Label>
                <Input
                  id="edit-act-puntaje"
                  name="puntajeMaximo"
                  type="number"
                  min={1}
                  max={1000}
                  required
                  defaultValue={previos?.puntajeMaximo ?? String(puntajeMaximoActual)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="edit-act-tipo-entrega">Forma de entrega</Label>
                <select
                  id="edit-act-tipo-entrega"
                  name="tipoEntrega"
                  defaultValue={previos?.tipoEntrega ?? tipoEntregaActual}
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <option value="AMBOS">Texto o archivo (el estudiante elige)</option>
                  <option value="SOLO_TEXTO">Solo respuesta escrita</option>
                  <option value="SOLO_ARCHIVO">Solo archivo adjunto</option>
                </select>
              </div>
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
