import { Lightbulb, PlayCircle, Wrench } from "lucide-react";
import { MarkdownContent } from "@/components/markdown-content";
import { BloquePregunta } from "@/components/bloque-pregunta";
import {
  BloqueClasificar,
  BloqueCompletar,
  BloqueOrdenar,
  BloqueRelacionar,
} from "@/components/bloques-juegos-interactivos";
import { BloqueSimulador, BloqueVf } from "@/components/bloques-juegos-extras";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { partirEnBloques } from "@/lib/bloques-de-leccion";

/**
 * US56 capa B — dibuja una lección con sus bloques (02/12/2026).
 *
 * Server Component: lo único que necesita JavaScript es la pregunta
 * rápida, que es su propio componente de cliente. El reto y el dato se
 * dibujan en el servidor y funcionan con JavaScript apagado — el
 * "inténtalo" usa `<details>`, que pliega y despliega solo.
 *
 * **Una lección sin bloques sale exactamente como antes:** un solo
 * `MarkdownContent` con las mismas props. Es lo que pasa con todas las que
 * ya existen, y por eso esta historia no obligó a tocar ninguna.
 */
export function LeccionConBloques({
  contenido,
  variante = "compacta",
}: {
  contenido: string;
  variante?: "compacta" | "lectura";
}) {
  const bloques = partirEnBloques(contenido);

  return (
    <>
      {bloques.map((bloque, indice) => {
        if (bloque.tipo === "markdown") {
          return (
            <MarkdownContent key={indice} contenido={bloque.texto} variante={variante} />
          );
        }

        if (bloque.tipo === "pregunta") {
          return (
            <BloquePregunta
              key={indice}
              enunciado={bloque.enunciado}
              opciones={bloque.opciones}
              explicacion={bloque.explicacion}
            />
          );
        }

        if (bloque.tipo === "intentalo") {
          return (
            <BloqueIntentalo
              key={indice}
              enunciado={bloque.enunciado}
              reto={bloque.reto}
              solucion={bloque.solucion}
            />
          );
        }

        if (bloque.tipo === "video") {
          return (
            <section
              key={indice}
              className="not-prose my-8 space-y-3 rounded-2xl border border-border/80 bg-card p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--tipo-video)] uppercase">
                <PlayCircle className="size-4 shrink-0" aria-hidden="true" />
                <span>{bloque.titulo ?? "Video de apoyo"}</span>
              </div>
              <YoutubeEmbed url={bloque.url} titulo={bloque.titulo ?? "Video de apoyo"} />
            </section>
          );
        }

        if (bloque.tipo === "relacionar") {
          return (
            <BloqueRelacionar
              key={indice}
              titulo={bloque.titulo}
              pares={bloque.pares}
            />
          );
        }

        if (bloque.tipo === "completar") {
          return (
            <BloqueCompletar
              key={indice}
              titulo={bloque.titulo}
              segmentos={bloque.segmentos}
              respuestas={bloque.respuestas}
            />
          );
        }

        if (bloque.tipo === "ordenar") {
          return (
            <BloqueOrdenar
              key={indice}
              titulo={bloque.titulo}
              pasos={bloque.pasos}
            />
          );
        }

        if (bloque.tipo === "clasificar") {
          return (
            <BloqueClasificar
              key={indice}
              titulo={bloque.titulo}
              categorias={bloque.categorias}
            />
          );
        }

        if (bloque.tipo === "vf") {
          return (
            <BloqueVf
              key={indice}
              titulo={bloque.titulo}
              afirmaciones={bloque.afirmaciones}
            />
          );
        }

        if (bloque.tipo === "simulador") {
          return (
            <BloqueSimulador
              key={indice}
              titulo={bloque.titulo}
              url={bloque.url}
              proveedor={bloque.proveedor}
            />
          );
        }

        return <BloqueDato key={indice} titulo={bloque.titulo} cuerpo={bloque.cuerpo} />;
      })}
    </>
  );
}

/**
 * El reto. La solución va dentro de un `<details>`: el navegador la pliega
 * sin JavaScript y, lo que importa más, **el estudiante tiene que decidir
 * abrirla**. Esa decisión es la diferencia entre resolver algo y leer la
 * respuesta de pasada.
 */
function BloqueIntentalo({
  enunciado,
  reto,
  solucion,
}: {
  enunciado: string;
  reto: string;
  solucion: string | null;
}) {
  return (
    <section className="not-prose my-8 rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
      <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Wrench className="size-4" aria-hidden="true" />
        Inténtalo tú
      </p>
      <h3 className="text-base font-semibold text-foreground sm:text-lg">{enunciado}</h3>

      {reto.length > 0 && (
        <div className="mt-2">
          <MarkdownContent contenido={reto} />
        </div>
      )}

      {solucion && (
        <details className="group mt-4 rounded-2xl border border-border/70 bg-muted/30">
          <summary className="flex min-h-11 cursor-pointer list-none items-center px-4 py-2.5 text-sm font-medium text-foreground">
            <span className="group-open:hidden">Ver la solución</span>
            <span className="hidden group-open:inline">Ocultar la solución</span>
          </summary>
          <div className="border-t border-border/70 px-4 py-3">
            <MarkdownContent contenido={solucion} />
          </div>
        </details>
      )}
    </section>
  );
}

/**
 * El dato curioso: un aparte corto que corta una lección larga. Se parece a
 * la tarjeta de consejo que ya dibuja una cita (`> texto`), pero en el oro
 * de la paleta de juego (`duo-gold`, el de las insignias) para que no se
 * confundan al leer rápido. No se inventa un token nuevo: los acentos de la
 * plataforma son los que son.
 */
function BloqueDato({ titulo, cuerpo }: { titulo: string | null; cuerpo: string }) {
  return (
    <aside className="not-prose my-8 flex gap-4 rounded-2xl border border-duo-gold/40 bg-duo-gold/10 p-5">
      <Lightbulb className="mt-0.5 size-5 shrink-0 text-duo-gold" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-duo-gold">
          {titulo ?? "¿Sabías que...?"}
        </p>
        <div className="mt-1">
          <MarkdownContent contenido={cuerpo} />
        </div>
      </div>
    </aside>
  );
}
