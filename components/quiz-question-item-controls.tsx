"use client";

import { useActionState, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { editarPreguntaQuiz, eliminarPreguntaQuiz } from "@/lib/actions/manage-quiz-question";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

type OpcionEditable = {
  id: string;
  texto: string;
  esCorrecta: boolean;
};

type PreguntaEditable = {
  id: string;
  enunciado: string;
  opciones: OpcionEditable[];
};

const INDICES = [0, 1, 2, 3];

/**
 * Controles de edición y borrado por pregunta en `/tutor/cursos/[courseId]/quizzes/[quizId]`.
 *
 * - Editar abre una ventana con el enunciado y las 4 ranuras de opciones (conservando
 *   lo escrito si hay error, Regla 22) más atajo 1 clic a Verdadero / Falso.
 * - Eliminar pide confirmación en línea y muestra cualquier error del servidor (por
 *   ejemplo, si es la última pregunta de una evaluación ya publicada).
 */
export function QuizQuestionItemControls({
  pregunta,
  numero,
  tieneIntentos,
}: {
  pregunta: PreguntaEditable;
  numero: number;
  tieneIntentos: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <EditarPreguntaDialog pregunta={pregunta} numero={numero} tieneIntentos={tieneIntentos} />
      <EliminarPreguntaButton preguntaId={pregunta.id} />
    </div>
  );
}

function EditarPreguntaDialog({
  pregunta,
  numero,
  tieneIntentos,
}: {
  pregunta: PreguntaEditable;
  numero: number;
  tieneIntentos: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const [plantillaVfContador, setPlantillaVfContador] = useState(0);
  const [usarPlantillaVf, setUsarPlantillaVf] = useState(false);

  const [estado, accion, enviando] = useActionState(editarPreguntaQuiz, null);
  const { llave, previos, fallo } = useFormularioRecordado(estado);

  const [estadoYaVisto, setEstadoYaVisto] = useState(estado);
  if (estado !== estadoYaVisto) {
    setEstadoYaVisto(estado);
    if (estado?.success) {
      setAbierto(false);
      setUsarPlantillaVf(false);
    }
  }

  const indiceCorrectaInicial = Math.max(
    0,
    pregunta.opciones.findIndex((o) => o.esCorrecta)
  );

  const opcionesBase = usarPlantillaVf
    ? ["Verdadero", "Falso", "", ""]
    : INDICES.map((i) => pregunta.opciones[i]?.texto ?? "");

  const correctaActual =
    previos?.correcta !== undefined
      ? Number(previos.correcta)
      : usarPlantillaVf
        ? 0
        : indiceCorrectaInicial;

  const claveForm = `${llave}-${plantillaVfContador}-${pregunta.id}`;

  return (
    <Dialog
      open={abierto}
      onOpenChange={(next) => {
        setAbierto(next);
        if (!next) setUsarPlantillaVf(false);
      }}
    >
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 px-2.5 text-xs font-semibold"
            aria-label={`Editar pregunta ${numero}`}
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Editar
          </Button>
        }
      />

      <DialogContent
        titulo={`Editar pregunta ${numero}`}
        descripcion="Corrige el enunciado, las opciones o cuál es la respuesta correcta."
      >
        <div className="space-y-4">
          {tieneIntentos && (
            <p className="rounded-xl border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-foreground">
              Esta evaluación ya tiene intentos de estudiantes. Los puntajes anteriores se conservarán
              y los cambios aplicarán a nuevos intentos.
            </p>
          )}

          <form key={claveForm} action={accion} className="space-y-4">
            <input type="hidden" name="preguntaId" value={pregunta.id} />

            <div className="space-y-2">
              <Label htmlFor={`edit-enunciado-${pregunta.id}`}>Pregunta</Label>
              <Textarea
                id={`edit-enunciado-${pregunta.id}`}
                name="enunciado"
                required
                rows={2}
                defaultValue={previos?.enunciado ?? pregunta.enunciado}
              />
            </div>

            <fieldset className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-sm font-medium text-foreground">
                  Opciones (marca la correcta)
                </legend>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    setUsarPlantillaVf(true);
                    setPlantillaVfContador((c) => c + 1);
                  }}
                >
                  Usar Verdadero / Falso
                </Button>
              </div>

              {INDICES.map((indice) => {
                const claveCampo = `opcion${indice}` as
                  | "opcion0"
                  | "opcion1"
                  | "opcion2"
                  | "opcion3";
                return (
                  <div key={indice} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="correcta"
                      value={indice}
                      defaultChecked={correctaActual === indice}
                      aria-label={`Marcar la opción ${indice + 1} como correcta`}
                      className="size-4 shrink-0 accent-primary"
                    />
                    <Input
                      name={claveCampo}
                      defaultValue={previos?.[claveCampo] ?? opcionesBase[indice]}
                      placeholder={`Opción ${indice + 1}`}
                      aria-label={`Texto de la opción ${indice + 1}`}
                      required={indice < 2}
                    />
                  </div>
                );
              })}
            </fieldset>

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

function EliminarPreguntaButton({ preguntaId }: { preguntaId: string }) {
  const [confirmando, setConfirmando] = useState(false);
  const [estado, accion, enviando] = useActionState(eliminarPreguntaQuiz, null);

  if (!confirmando) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setConfirmando(true)}
        className="h-8 px-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        aria-label="Eliminar esta pregunta"
      >
        <Trash2 className="size-3.5" aria-hidden="true" />
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs text-muted-foreground">¿Eliminar?</span>
      <Button
        type="button"
        variant="outline"
        size="xs"
        onClick={() => setConfirmando(false)}
        disabled={enviando}
      >
        No
      </Button>
      <form action={accion}>
        <input type="hidden" name="preguntaId" value={preguntaId} />
        <Button type="submit" variant="destructive" size="xs" disabled={enviando}>
          {enviando ? "Eliminando..." : "Sí, eliminar"}
        </Button>
      </form>
      {estado && !estado.success && (
        <span role="alert" className="w-full text-xs text-destructive">
          {estado.error}
        </span>
      )}
    </div>
  );
}
