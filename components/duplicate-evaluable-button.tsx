"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy } from "lucide-react";
import { duplicarActividad, duplicarQuiz } from "@/lib/actions/duplicar-evaluable";
import { Button } from "@/components/ui/button";

/**
 * US76 — Botón en 1 clic para duplicar una Tarea o una Evaluación (creando una
 * copia oculta en el mismo tema, con acceso directo para abrirla y editarla).
 */
export function DuplicateEvaluableButton({
  tipo,
  id,
}: {
  tipo: "actividad" | "quiz";
  id: string;
}) {
  const accionServidor = tipo === "actividad" ? duplicarActividad : duplicarQuiz;
  const [estado, accion, enviando] = useActionState(accionServidor, null);

  const rutaCopia =
    estado?.success
      ? tipo === "actividad"
        ? `/tutor/cursos/${estado.courseId}/actividades/${estado.nuevoId}`
        : `/tutor/cursos/${estado.courseId}/quizzes/${estado.nuevoId}`
      : null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <form action={accion}>
        <input
          type="hidden"
          name={tipo === "actividad" ? "actividadId" : "quizId"}
          value={id}
        />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          disabled={enviando}
          className="min-h-11 gap-2 font-semibold"
        >
          <Copy className="size-4" aria-hidden="true" />
          {enviando
            ? "Duplicando..."
            : tipo === "actividad"
              ? "Duplicar tarea"
              : "Duplicar evaluación"}
        </Button>
      </form>

      {estado?.success && rutaCopia && (
        <span
          role="status"
          className="inline-flex items-center gap-1.5 rounded-xl border border-success-border bg-success-soft px-3 py-1.5 text-xs font-semibold text-success"
        >
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Copia oculta creada ·{" "}
          <Link href={rutaCopia} className="underline underline-offset-2 hover:opacity-80">
            Abrir copia
          </Link>
        </span>
      )}

      {estado && !estado.success && (
        <span role="alert" className="text-xs font-medium text-destructive">
          {estado.error}
        </span>
      )}
    </div>
  );
}
