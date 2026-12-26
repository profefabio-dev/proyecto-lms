"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, FolderOutput, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { duplicarOCopiarTema } from "@/lib/actions/duplicar-tema";

export type CursoDestinoResumen = {
  id: string;
  titulo: string;
};

/**
 * Paso 4 (Ola 2) — permite duplicar un Tema dentro del mismo curso o copiarlo
 * completo (subtemas, documentos, tareas y evaluaciones) a otro curso del
 * mismo tutor.
 */
export function DuplicateSectionControls({
  seccionId,
  otrosCursos,
}: {
  seccionId: string;
  otrosCursos: CursoDestinoResumen[];
}) {
  const [mostrarCopiarOtro, setMostrarCopiarOtro] = useState(false);
  const [cursoDestinoId, setCursoDestinoId] = useState(otrosCursos[0]?.id ?? "");
  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<{
    mensaje: string;
    enlaceCursoId?: string;
    enlaceCursoTitulo?: string;
  } | null>(null);
  const [copiando, startTransition] = useTransition();

  const duplicarAqui = () => {
    setError(null);
    setExito(null);
    startTransition(async () => {
      const res = await duplicarOCopiarTema({ seccionId });
      if (!res.success) {
        setError(res.error);
        return;
      }
      setExito({
        mensaje: `Duplicado como «${res.tituloCreado}» (${res.subtemasCopiados} subtemas).`,
      });
    });
  };

  const copiarAOtroCurso = () => {
    if (!cursoDestinoId) return;
    setError(null);
    setExito(null);
    startTransition(async () => {
      const res = await duplicarOCopiarTema({ seccionId, cursoDestinoId });
      if (!res.success) {
        setError(res.error);
        return;
      }
      setMostrarCopiarOtro(false);
      setExito({
        mensaje: `Tema copiado en «${res.cursoDestinoTitulo}» (${res.subtemasCopiados} subtemas).`,
        enlaceCursoId: res.cursoDestinoId,
        enlaceCursoTitulo: res.cursoDestinoTitulo,
      });
    });
  };

  return (
    <div className="w-full space-y-2 border-t border-border/50 pt-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="xs"
          disabled={copiando}
          onClick={duplicarAqui}
          className="gap-1.5 text-xs font-semibold"
        >
          {copiando ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5 text-primary" aria-hidden="true" />
          )}
          Duplicar tema
        </Button>

        {otrosCursos.length > 0 && (
          <Button
            type="button"
            variant={mostrarCopiarOtro ? "secondary" : "outline"}
            size="xs"
            disabled={copiando}
            onClick={() => {
              setError(null);
              setMostrarCopiarOtro((v) => !v);
            }}
            className="gap-1.5 text-xs font-semibold"
          >
            <FolderOutput className="size-3.5 text-primary" aria-hidden="true" />
            Copiar a otro curso
          </Button>
        )}
      </div>

      {mostrarCopiarOtro && otrosCursos.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/70 bg-background/80 p-2.5">
          <Select
            aria-label="Seleccionar curso de destino"
            value={cursoDestinoId}
            onChange={(e) => setCursoDestinoId(e.target.value)}
            className="h-9 min-w-[200px] flex-1 text-xs"
          >
            {otrosCursos.map((c) => (
              <option key={c.id} value={c.id}>
                {c.titulo}
              </option>
            ))}
          </Select>
          <Button
            type="button"
            size="sm"
            disabled={copiando || !cursoDestinoId}
            onClick={copiarAOtroCurso}
            className="h-9 px-3 text-xs font-bold"
          >
            {copiando ? "Copiando…" : "Copiar tema"}
          </Button>
        </div>
      )}

      {exito && (
        <p role="status" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-success">
          <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{exito.mensaje}</span>
          {exito.enlaceCursoId && (
            <Link
              href={`/tutor/cursos/${exito.enlaceCursoId}`}
              className="underline underline-offset-2 hover:text-primary"
            >
              Abrir «{exito.enlaceCursoTitulo}»
            </Link>
          )}
        </p>
      )}

      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
