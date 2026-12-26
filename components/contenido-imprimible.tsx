import { FileText, HelpCircle, Lightbulb, Link2, PlayCircle, Wrench } from "lucide-react";
import { MarkdownContent } from "@/components/markdown-content";
import { partirEnBloques } from "@/lib/bloques-de-leccion";
import { separarCodigo } from "@/lib/code-content";
import type { TipoContenidoConIcono } from "@/lib/content-type-icon";
import { extraerDominioLimpio } from "@/lib/guia-imprimible";
import { construirUrlWatch } from "@/lib/youtube";

type DocumentoBasico = {
  id: string;
  nombre: string;
  tipo: string;
};

/**
 * US55 — versión imprimible del cuerpo de una lección para los cinco tipos de
 * contenido (`TEXTO`, `VIDEO`, `CODIGO`, `ENLACE`, `DOCUMENTO`).
 *
 * A diferencia de `ContentBody` (pensado para pantalla interactiva), acá:
 *   - Los bloques de US56-B (`::: pregunta`, `::: intentalo`, `::: dato`)
 *     sobreviven al papel: las preguntas salen con círculos vacíos A/B/C para
 *     marcar con lápiz (sin revelar la respuesta encima) y los retos salen
 *     con renglones reales para resolver a mano.
 *   - Un video o un enlace no se incrustan: se muestran como ficha limpia con
 *     su URL legible (el QR vive en el margen) y una guía de apuntes.
 *   - El código usa fondo claro y ajusta líneas largas para no cortarse al
 *     borde de la hoja Carta.
 */
export function ContenidoImprimible({
  tipo,
  titulo,
  contenido,
  documentos = [],
  mostrarAvisoRespuestas = false,
}: {
  tipo: TipoContenidoConIcono;
  titulo: string;
  contenido: string;
  documentos?: DocumentoBasico[];
  mostrarAvisoRespuestas?: boolean;
}) {
  if (tipo === "TEXTO") {
    return (
      <TextoImprimible
        contenido={contenido}
        mostrarAvisoRespuestas={mostrarAvisoRespuestas}
      />
    );
  }

  if (tipo === "VIDEO") {
    const urlWatch = construirUrlWatch(contenido) ?? contenido;

    return (
      <div>
        <div className="guia-recurso-ficha">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--bloque)]">
            <PlayCircle className="size-4 shrink-0" aria-hidden="true" />
            Clase en video
          </div>
          <p className="font-heading text-base font-bold text-[#161925]">{titulo}</p>
          <p className="mt-1 text-xs text-[#4a5168]">
            Escanea el código QR del margen derecho o escribe este enlace en tu navegador para ver
            el video:
          </p>
          <p className="mt-2 break-all rounded-lg border border-[#dce1ee] bg-white px-3 py-2 font-mono text-xs text-[#161925]">
            {urlWatch}
          </p>
        </div>

        <BitacoraDeEstudio
          titulo="Apuntes mientras ves el video"
          secciones={[
            { etiqueta: "1. Ideas principales que explica el video", renglones: 5 },
            { etiqueta: "2. Un ejemplo o dato que te llamó la atención", renglones: 3 },
            { etiqueta: "3. Preguntas para llevar a la próxima clase", renglones: 3 },
          ]}
        />
      </div>
    );
  }

  if (tipo === "CODIGO") {
    const { lenguaje, codigo } = separarCodigo(contenido);

    return (
      <div>
        <div className="guia-codigo-caja">
          <div className="guia-codigo-barra">{lenguaje ?? "Código"}</div>
          <pre className="guia-codigo-pre">
            <code>{codigo}</code>
          </pre>
        </div>

        <BitacoraDeEstudio
          titulo="Analiza el código"
          secciones={[
            { etiqueta: "¿Qué hace este fragmento paso a paso?", renglones: 4 },
            { etiqueta: "¿Qué cambiarías para probar otro resultado?", renglones: 3 },
          ]}
        />
      </div>
    );
  }

  if (tipo === "ENLACE") {
    const dominio = extraerDominioLimpio(contenido);

    return (
      <div>
        <div className="guia-recurso-ficha">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--bloque)]">
            <Link2 className="size-4 shrink-0" aria-hidden="true" />
            Recurso externo · {dominio}
          </div>
          <p className="font-heading text-base font-bold text-[#161925]">{titulo}</p>
          <p className="mt-1 text-xs text-[#4a5168]">
            Abre el recurso escaneando el código QR del margen o ingresando a esta dirección:
          </p>
          <p className="mt-2 break-all rounded-lg border border-[#dce1ee] bg-white px-3 py-2 font-mono text-xs text-[#161925]">
            {contenido}
          </p>
        </div>

        <BitacoraDeEstudio
          titulo="Notas de exploración"
          secciones={[
            { etiqueta: "¿Qué descubriste o practicaste en este recurso?", renglones: 5 },
            { etiqueta: "Conclusiones clave", renglones: 3 },
          ]}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="guia-recurso-ficha">
        <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--bloque)]">
          <FileText className="size-4 shrink-0" aria-hidden="true" />
          Material descargable adjunto
        </div>
        <p className="text-xs text-[#4a5168]">
          Esta lección incluye archivos complementarios disponibles en la plataforma:
        </p>

        {documentos.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {documentos.map((doc) => (
              <li
                key={doc.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[#dce1ee] bg-white px-3 py-2 text-xs"
              >
                <span className="font-semibold text-[#161925]">{doc.nombre}</span>
                <span className="rounded-full bg-[#f7f8fc] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#4a5168]">
                  {doc.tipo}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-xs italic text-[#4a5168]">
            Consulta esta lección en la plataforma para descargar los archivos adjuntos.
          </p>
        )}
      </div>

      <BitacoraDeEstudio
        titulo="Apuntes del documento"
        secciones={[
          { etiqueta: "Resumen e ideas clave", renglones: 6 },
          { etiqueta: "Dudas para revisar en clase", renglones: 3 },
        ]}
      />
    </div>
  );
}

function numerarBloques(contenido: string) {
  const bloques = partirEnBloques(contenido);
  let preguntas = 0;
  let retos = 0;

  return bloques.map((bloque) => {
    if (bloque.tipo === "pregunta") {
      preguntas += 1;
      return { bloque, numero: preguntas };
    }
    if (bloque.tipo === "intentalo") {
      retos += 1;
      return { bloque, numero: retos };
    }
    return { bloque, numero: 0 };
  });
}

function TextoImprimible({
  contenido,
  mostrarAvisoRespuestas,
}: {
  contenido: string;
  mostrarAvisoRespuestas: boolean;
}) {
  const bloquesNumerados = numerarBloques(contenido);

  return (
    <div className="guia-prosa">
      {bloquesNumerados.map(({ bloque, numero }, indice) => {
        if (bloque.tipo === "markdown") {
          return <MarkdownContent key={indice} contenido={bloque.texto} variante="lectura" />;
        }

        if (bloque.tipo === "pregunta") {
          const variasCorrectas = bloque.opciones.filter((o) => o.correcta).length > 1;

          return (
            <section key={indice} className="guia-bloque-actividad">
              <div className="guia-bloque-cabecera">
                <span className="guia-bloque-etiqueta">
                  <HelpCircle className="size-3.5" aria-hidden="true" />
                  Compruébalo · Pregunta {numero}
                </span>
                {variasCorrectas && (
                  <span className="text-[10.5px] font-medium text-[#4a5168]">
                    Marca todas las correctas
                  </span>
                )}
              </div>

              <h3 className="guia-bloque-enunciado">{bloque.enunciado}</h3>

              <ul className="guia-opciones-lista">
                {bloque.opciones.map((opcion, opIndice) => {
                  const letra = String.fromCharCode(65 + opIndice);
                  return (
                    <li key={`${opcion.texto}-${opIndice}`} className="guia-opcion-fila">
                      <span className="guia-opcion-circulo" aria-hidden="true">
                        {letra}
                      </span>
                      <span>{opcion.texto}</span>
                    </li>
                  );
                })}
              </ul>

              {mostrarAvisoRespuestas && (
                <p className="mt-2.5 text-[10.5px] italic text-[#4a5168]">
                  Marca tu respuesta primero y luego compruébala al final de la guía.
                </p>
              )}
            </section>
          );
        }

        if (bloque.tipo === "intentalo") {
          return (
            <section key={indice} className="guia-bloque-actividad">
              <div className="guia-bloque-cabecera">
                <span className="guia-bloque-etiqueta">
                  <Wrench className="size-3.5" aria-hidden="true" />
                  Inténtalo tú · Reto {numero}
                </span>
                <span className="text-[10.5px] font-medium text-[#4a5168]">
                  Resuelve en estos renglones
                </span>
              </div>

              <h3 className="guia-bloque-enunciado">{bloque.enunciado}</h3>

              {bloque.reto.length > 0 && (
                <div className="mb-2 text-[13px] leading-relaxed text-[#202536]">
                  <MarkdownContent contenido={bloque.reto} variante="compacta" />
                </div>
              )}

              <RenglonesEscritura cantidad={5} />
            </section>
          );
        }

        if (bloque.tipo === "video") {
          const urlWatch = construirUrlWatch(bloque.url) ?? bloque.url;
          return (
            <section key={indice} className="guia-recurso-ficha my-4">
              <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--bloque)]">
                <PlayCircle className="size-4 shrink-0" aria-hidden="true" />
                {bloque.titulo ?? "Video de apoyo"}
              </div>
              <p className="text-xs text-[#4a5168]">
                Observa este video complementario desde la plataforma o en este enlace:
              </p>
              <p className="mt-1.5 break-all rounded-lg border border-[#dce1ee] bg-white px-3 py-1.5 font-mono text-[11px] text-[#161925]">
                {urlWatch}
              </p>
            </section>
          );
        }

        return (
          <aside key={indice} className="guia-dato">
            <Lightbulb
              className="mt-0.5 size-4 shrink-0 text-[#b4690e]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="guia-dato-titulo">{bloque.titulo ?? "¿Sabías que...?"}</p>
              <div className="text-[13px] leading-relaxed text-[#202536]">
                <MarkdownContent contenido={bloque.cuerpo} variante="compacta" />
              </div>
            </div>
          </aside>
        );
      })}
    </div>
  );
}

function BitacoraDeEstudio({
  titulo,
  secciones,
}: {
  titulo: string;
  secciones: { etiqueta: string; renglones: number }[];
}) {
  return (
    <section className="guia-bloque-actividad">
      <div className="guia-bloque-cabecera">
        <span className="guia-bloque-etiqueta">{titulo}</span>
      </div>
      <div className="space-y-4">
        {secciones.map((sec) => (
          <div key={sec.etiqueta}>
            <p className="text-xs font-bold text-[#161925]">{sec.etiqueta}</p>
            <RenglonesEscritura cantidad={sec.renglones} />
          </div>
        ))}
      </div>
    </section>
  );
}

function RenglonesEscritura({ cantidad }: { cantidad: number }) {
  return (
    <div className="guia-renglones" aria-hidden="true">
      {Array.from({ length: cantidad }).map((_, i) => (
        <div key={i} className="guia-renglon" />
      ))}
    </div>
  );
}
