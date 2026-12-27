"use client";

import { useActionState, useState } from "react";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { CheckSquare, ListChecks, Plus } from "lucide-react";
import { agregarPreguntaQuiz } from "@/lib/actions/add-quiz-question";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const estadoInicial = null;

const INDICES = [0, 1, 2, 3];

type PlantillaPregunta = "multiple" | "vf";

// Formulario para agregar preguntas, en línea y no en ventana: el tutor
// carga varias seguidas, así que se queda abierto y se vacía solo tras cada
// pregunta guardada. Misma excepción deliberada al patrón de diálogo que en
// `GradeSubmissionForm`.
export function AddQuestionForm({ quizId }: { quizId: string }) {
  const [estado, accion, enviando] = useActionState(agregarPreguntaQuiz, estadoInicial);
  const [plantilla, setPlantilla] = useState<PlantillaPregunta>("multiple");
  const [versionPlantilla, setVersionPlantilla] = useState(0);

  // React vacía los campos no controlados al terminar la acción, y eso
  // está bien cuando la pregunta se guardó: el formulario queda limpio
  // para la siguiente. Lo que no puede pasar es que también los vacíe
  // cuando **falló**, que es lo que arregla esto: el enunciado y las
  // cuatro opciones vuelven. Ver `lib/use-formulario-recordado.ts`.
  const { llave, previos, fallo } = useFormularioRecordado(estado);

  const opcionesPorDefecto =
    plantilla === "vf" ? ["Verdadero", "Falso", "", ""] : ["", "", "", ""];

  const correctaPorDefecto =
    previos?.correcta !== undefined ? Number(previos.correcta) : 0;

  const aplicarPlantilla = (nueva: PlantillaPregunta) => {
    setPlantilla(nueva);
    setVersionPlantilla((v) => v + 1);
  };

  return (
    <form
      key={`${llave}-${versionPlantilla}`}
      action={accion}
      className="space-y-5 rounded-2xl border border-border/80 bg-card p-6"
    >
      <input type="hidden" name="quizId" value={quizId} />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
        <span className="text-xs font-semibold text-muted-foreground">
          Plantilla rápida:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            variant={plantilla === "multiple" ? "default" : "outline"}
            size="xs"
            onClick={() => aplicarPlantilla("multiple")}
            className="gap-1.5"
          >
            <ListChecks className="size-3.5" aria-hidden="true" />
            Opción múltiple (4)
          </Button>
          <Button
            type="button"
            variant={plantilla === "vf" ? "default" : "outline"}
            size="xs"
            onClick={() => aplicarPlantilla("vf")}
            className="gap-1.5"
          >
            <CheckSquare className="size-3.5" aria-hidden="true" />
            Verdadero / Falso
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="enunciado">Pregunta</Label>
        <Textarea
          id="enunciado"
          name="enunciado"
          required
          rows={2}
          defaultValue={previos?.enunciado ?? ""}
          placeholder={
            plantilla === "vf"
              ? "Ej.: Un algoritmo debe tener siempre un número finito de pasos."
              : "¿Qué hace el bloque 'repetir' en Scratch?"
          }
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Opciones{" "}
          <span className="font-normal text-muted-foreground">
            — marca la correcta. Deja vacías las que no uses (mínimo dos).
          </span>
        </legend>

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
                defaultChecked={correctaPorDefecto === indice}
                aria-label={`Marcar la opción ${indice + 1} como correcta`}
                className="size-4 shrink-0 accent-primary"
              />
              <Input
                name={claveCampo}
                defaultValue={previos?.[claveCampo] ?? opcionesPorDefecto[indice]}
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
          className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {fallo.error}
        </p>
      )}

      <div className="flex justify-end border-t border-border/60 pt-4">
        <Button type="submit" disabled={enviando}>
          <Plus className="size-4" aria-hidden="true" />
          {enviando ? "Agregando..." : "Agregar pregunta"}
        </Button>
      </div>
    </form>
  );
}
