"use client";

import { useActionState, useState } from "react";
import { ArrowDown, ArrowUp, Pencil } from "lucide-react";
import { editarRuta, moverCursoEnRuta } from "@/lib/actions/edit-ruta";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

/**
 * US78 — Ventana para editar título y descripción de una Ruta de Aprendizaje.
 */
export function EditRutaDialog({
  rutaId,
  tituloActual,
  descripcionActual,
}: {
  rutaId: string;
  tituloActual: string;
  descripcionActual: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const [estado, accion, enviando] = useActionState(editarRuta, null);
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
            Editar ruta
          </Button>
        }
      />

      <DialogContent
        titulo="Editar ruta de aprendizaje"
        descripcion="Actualiza el nombre y la descripción que ven tus estudiantes al explorar esta ruta."
      >
        <form key={llave} action={accion} className="space-y-4">
          <input type="hidden" name="rutaId" value={rutaId} />

          <div className="space-y-1.5">
            <Label htmlFor="edit-ruta-titulo">Título de la ruta</Label>
            <Input
              id="edit-ruta-titulo"
              name="titulo"
              required
              defaultValue={previos?.titulo ?? tituloActual}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-ruta-descripcion">Descripción</Label>
            <Textarea
              id="edit-ruta-descripcion"
              name="descripcion"
              required
              rows={3}
              defaultValue={previos?.descripcion ?? descripcionActual}
            />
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

/**
 * US78 — Botones ↑ / ↓ para cambiar el orden de un curso dentro de una Ruta.
 */
export function MoveRutaCourseButtons({
  rutaId,
  courseId,
  tituloCurso,
  esPrimero,
  esUltimo,
}: {
  rutaId: string;
  courseId: string;
  tituloCurso: string;
  esPrimero: boolean;
  esUltimo: boolean;
}) {
  const [estadoArriba, accionArriba, moviendoArriba] = useActionState(moverCursoEnRuta, null);
  const [estadoAbajo, accionAbajo, moviendoAbajo] = useActionState(moverCursoEnRuta, null);
  const ocupando = moviendoArriba || moviendoAbajo;
  const error =
    (estadoArriba && !estadoArriba.success && estadoArriba.error) ||
    (estadoAbajo && !estadoAbajo.success && estadoAbajo.error) ||
    null;

  return (
    <div className="flex items-center gap-1">
      <form action={accionArriba}>
        <input type="hidden" name="rutaId" value={rutaId} />
        <input type="hidden" name="courseId" value={courseId} />
        <input type="hidden" name="direccion" value="arriba" />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          disabled={esPrimero || ocupando}
          aria-label={`Subir ${tituloCurso} en el orden de la ruta`}
          title="Subir en el camino"
          className="h-9 px-2"
        >
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </Button>
      </form>
      <form action={accionAbajo}>
        <input type="hidden" name="rutaId" value={rutaId} />
        <input type="hidden" name="courseId" value={courseId} />
        <input type="hidden" name="direccion" value="abajo" />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          disabled={esUltimo || ocupando}
          aria-label={`Bajar ${tituloCurso} en el orden de la ruta`}
          title="Bajar en el camino"
          className="h-9 px-2"
        >
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </Button>
      </form>
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
