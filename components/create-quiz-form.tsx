"use client";

import { useActionState, useState } from "react";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { useRouter } from "next/navigation";
import { Award } from "lucide-react";
import { crearQuiz } from "@/lib/actions/create-quiz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";

const estadoInicial = null;

export function CreateQuizForm({
  courseId,
  secciones,
  seccionIdPorDefecto,
  etiquetaBoton = "Crear evaluación",
}: {
  courseId: string;
  secciones: { id: string; titulo: string }[];
  seccionIdPorDefecto?: string;
  etiquetaBoton?: string;
}) {
  const [estado, accion, enviando] = useActionState(crearQuiz, estadoInicial);
  const [abierto, setAbierto] = useState(false);
  const router = useRouter();

  // Que un error no borre lo escrito — ver `lib/use-formulario-recordado.ts`.
  // Y al crearse, el quiz todavía no tiene preguntas: lo útil no es volver
  // a la página del curso sino entrar directo a cargarlas.
  const { llave, previos, fallo, alAbrir } = useFormularioRecordado(estado, {
    alLograr: (quiz) => {
      setAbierto(false);
      router.push(`/tutor/cursos/${courseId}/quizzes/${quiz.quizId}`);
    },
  });

  return (
    <Dialog open={abierto} onOpenChange={(siguiente) => {
        setAbierto(siguiente);
        if (siguiente) {
          alAbrir();
        }
      }}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="min-h-10 gap-2">
            <Award className="size-4 text-[var(--tipo-examen)]" aria-hidden="true" />
            {etiquetaBoton}
          </Button>
        }
      />

      <DialogContent
        titulo="Crear evaluación"
        descripcion="Preguntas de opción múltiple que se califican solas. Después le agregas las preguntas."
      >
        <form key={llave} action={accion} className="space-y-5">
          <input type="hidden" name="courseId" value={courseId} />

          <div className="space-y-2">
            <Label htmlFor="titulo-quiz">Título</Label>
            <Input
              id="titulo-quiz"
              name="titulo"
              required
              placeholder="Ej. Repaso de la unidad 1"
              defaultValue={previos?.titulo ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion-quiz">Descripción (opcional)</Label>
            <Input
              id="descripcion-quiz"
              name="descripcion"
              defaultValue={previos?.descripcion ?? ""}
            />
          </div>

          {/* OP08 (21/11/2026): límite de intentos, pedido por el docente al
              probar una evaluación. Vacío = sin límite, que es como se han
              comportado todas hasta hoy. */}
          <div className="space-y-2">
            <Label htmlFor="intentos-quiz">Intentos permitidos por estudiante</Label>
            <Input
              id="intentos-quiz"
              name="intentosMaximos"
              defaultValue={previos?.intentosMaximos ?? ""}
              type="number"
              min={1}
              max={20}
              placeholder="Déjalo vacío para no poner límite"
            />
            <p className="text-xs text-muted-foreground">
              Sin límite, un estudiante puede repetir hasta acertar por eliminación. Con límite, al
              agotarlo se queda con su mejor resultado.
            </p>
          </div>

          {secciones.length > 0 && (
            <div className="space-y-2">
              <Label htmlFor="seccionId-quiz">Bloque del curso</Label>
              <Select
                id="seccionId-quiz"
                name="seccionId"
                defaultValue={previos?.seccionId ?? seccionIdPorDefecto ?? secciones[0]?.id ?? ""}
              >
                {secciones.map((seccion) => (
                  <option key={seccion.id} value={seccion.id}>
                    {seccion.titulo}
                  </option>
                ))}
              </Select>
            </div>
          )}

          {fallo && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {fallo.error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              }
            />
            <Button type="submit" disabled={enviando}>
              {enviando ? "Creando..." : "Crear y agregar preguntas"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
