import Link from "next/link";
import { BookA, Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ICONO_POR_TIPO, type TipoContenidoConIcono } from "@/lib/content-type-icon";

export type LeccionDelTemario = {
  id: string;
  numero: number;
  titulo: string;
  tipo: TipoContenidoConIcono;
  visto: boolean;
};

export type ModuloDelTemario = {
  /** Título de la sección, o `null` para el contenido suelto del curso. */
  titulo: string | null;
  esActual?: boolean;
  lecciones: LeccionDelTemario[];
};

/**
 * US43 — el temario que acompaña al reproductor de lecciones.
 *
 * Reemplaza a `CourseContentOutline`, que era un índice de anclas (`#id`)
 * dentro de la misma página larga: ahora cada lección es una página propia,
 * así que esto es navegación de verdad, con `<Link>`, y marca cuál se está
 * viendo. Es lo que hace que la pantalla se lea como un aula y no como un
 * artículo: el estudiante siempre ve dónde está, qué llevaba antes y cuánto
 * le queda.
 *
 * Server Component: todo es enlaces y clases, nada interactivo.
 */
export function LessonCurriculum({
  courseId,
  tituloCurso,
  progreso,
  vistos,
  total,
  modulos,
  leccionActualId,
  terminosDelGlosario = 0,
}: {
  courseId: string;
  tituloCurso: string;
  progreso: number;
  vistos: number;
  total: number;
  modulos: ModuloDelTemario[];
  leccionActualId?: string;
  /**
   * US54 (27/11/2026): cuántos términos tiene el glosario del curso. Con
   * cero no se enlaza nada. Por omisión es 0, así que ninguna pantalla que
   * todavía no lo pase cambia.
   */
  terminosDelGlosario?: number;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6">
      {/* Resumen de avance */}
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold",
            progreso === 100 ? "bg-success text-background" : "bg-primary text-primary-foreground"
          )}
          aria-hidden="true"
        >
          {progreso}%
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="text-sm font-bold text-foreground">
            {vistos} de {total} {total === 1 ? "lección" : "lecciones"}
          </p>
          <Progress
            value={progreso}
            variant={progreso === 100 ? "success" : "default"}
            size="lg"
            aria-label={`Avance del curso ${tituloCurso}`}
          />
        </div>
      </div>

      <nav aria-label="Temario del curso" className="space-y-4 border-t border-border/60 pt-4">
        <Link
          href={`/estudiante/cursos/${courseId}`}
          className="block px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          Temario del curso
        </Link>

        {modulos.map((modulo, indiceModulo) => (
          <div key={modulo.titulo ?? `sueltos-${indiceModulo}`} className="space-y-1">
            <p className="flex items-center gap-2 px-1 text-xs font-bold text-foreground">
              {modulo.titulo ? (
                <span className="truncate">
                  <span className="mr-1 font-mono text-[10px] font-bold text-primary">
                    {String(indiceModulo + 1).padStart(2, "0")}.
                  </span>
                  {modulo.titulo}
                </span>
              ) : (
                "Contenidos generales"
              )}
              {modulo.esActual && (
                <span className="shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary uppercase">
                  Actual
                </span>
              )}
            </p>

            <ul className="space-y-1">
              {modulo.lecciones.map((leccion, idxSubtema) => {
                const { Icon, clase } = ICONO_POR_TIPO[leccion.tipo];
                const esActual = leccion.id === leccionActualId;
                const codigoSubtema = modulo.titulo
                  ? `${indiceModulo + 1}.${idxSubtema + 1}`
                  : `${leccion.numero}`;

                return (
                  <li key={leccion.id}>
                    <Link
                      href={`/estudiante/cursos/${courseId}/lecciones/${leccion.id}`}
                      aria-current={esActual ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-2.5 rounded-2xl px-2.5 py-2 text-xs font-medium transition-colors",
                        esActual
                          ? "bg-primary/10 font-bold text-primary ring-1 ring-primary/30"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-2xl shadow-xs",
                          leccion.visto ? "bg-success/15 text-success" : clase
                        )}
                        aria-hidden="true"
                      >
                        {leccion.visto ? (
                          <Check className="size-3.5" />
                        ) : (
                          <Icon className="size-3.5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        <span className="mr-1 font-mono text-[10px] text-muted-foreground">
                          {codigoSubtema}
                        </span>
                        {leccion.titulo}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* US54: el glosario, al pie del temario. Acá es donde hace falta —
          mientras se lee una lección y aparece una palabra que no se
          entiende— y no en la portada del curso, que el estudiante ya dejó
          atrás. */}
      {terminosDelGlosario > 0 && (
        <Link
          href={`/estudiante/cursos/${courseId}/glosario`}
          className="flex items-center gap-2 rounded-2xl border border-border/80 px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          <BookA className="size-4 text-primary" aria-hidden="true" />
          Glosario del curso
          <span className="ml-auto text-muted-foreground">{terminosDelGlosario}</span>
        </Link>
      )}
    </div>
  );
}
