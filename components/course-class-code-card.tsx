"use client";

import { useActionState, useState } from "react";
import { Copy, Check, KeyRound, RotateCcw } from "lucide-react";
import { formatearCodigoCurso } from "@/lib/course-code";
import { restablecerCodigoCurso } from "@/lib/actions/reset-course-code";

export function CourseClassCodeCard({
  courseId,
  codigoCurso,
  tituloCurso,
}: {
  courseId: string;
  /**
   * El código guardado del curso. US51 (03/12/2026): antes se derivaba acá
   * mismo del `courseId`, y por eso no se podía cambiar.
   */
  codigoCurso: string;
  tituloCurso: string;
}) {
  const [copiado, setCopiado] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [estado, accion, cambiando] = useActionState(restablecerCodigoCurso, null);

  // Acá no se usa `useFormularioRecordado`: este formulario no tiene ningún
  // campo escrito que preservar, solo un id oculto. Lo único que hace falta
  // es cerrar la confirmación cuando el código ya cambió.
  const [estadoYaVisto, setEstadoYaVisto] = useState(estado);
  if (estado !== estadoYaVisto) {
    setEstadoYaVisto(estado);
    if (estado?.success) {
      setConfirmando(false);
    }
  }

  const fallo = estado && !estado.success ? estado : null;

  const codigo = formatearCodigoCurso(codigoCurso);

  const copiarAlPortapapeles = async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Fallback si clipboard falla
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  };

  return (
    <div className="rounded-2xl border border-primary/30 bg-card p-6 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <KeyRound className="size-4" />
          </span>
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-foreground">
            Código de Clase
          </span>
        </div>

        <button
          type="button"
          onClick={copiarAlPortapapeles}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-border/80 bg-background px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
          title="Copiar código al portapapeles"
        >
          {copiado ? (
            <>
              <Check className="size-3.5 text-success" />
              <span className="text-success font-bold">¡Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-border/80 bg-background/60 p-3.5">
        <div className="space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Clave de inscripción
          </p>
          <span className="font-mono text-xl sm:text-2xl font-extrabold tracking-widest text-primary">
            {codigo}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground leading-relaxed">
        Proyecta o comparte este código con tus alumnos. Al ingresarlo en su panel, quedarán inscritos al instante en <strong className="text-foreground">{tituloCurso}</strong>.
      </p>

      {/* US51 (03/12/2026): se pregunta antes de cambiarlo. No es una
          confirmación de trámite — el código viejo deja de servir en ese
          instante, y si el docente ya lo proyectó en clase, sus estudiantes
          se quedan afuera hasta que les pase el nuevo. */}
      {confirmando ? (
        <form action={accion} className="space-y-2 rounded-2xl border border-border/80 bg-muted/30 p-3">
          <input type="hidden" name="courseId" value={courseId} />
          <p className="text-[11px] leading-relaxed text-foreground">
            El código actual <strong>dejará de funcionar</strong>. Quien ya esté inscrito sigue en
            el curso; los que todavía no han entrado necesitarán el código nuevo.
          </p>
          {fallo && (
            <p role="alert" className="text-[11px] font-medium text-destructive">
              {fallo.error}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={cambiando}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[6px] bg-primary px-3 text-xs font-semibold text-primary-foreground disabled:opacity-60"
            >
              {cambiando ? "Cambiando..." : "Sí, cambiar el código"}
            </button>
            <button
              type="button"
              onClick={() => setConfirmando(false)}
              className="inline-flex min-h-9 items-center rounded-[6px] border border-border/80 px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmando(true)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-[6px] border border-border/80 bg-background px-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground"
        >
          <RotateCcw className="size-3.5" />
          Cambiar el código
        </button>
      )}
    </div>
  );
}
