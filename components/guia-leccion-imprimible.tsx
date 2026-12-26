"use client";

import { useState } from "react";
import { BookMarked, PenLine, Scissors } from "lucide-react";
import { BloqueIcono } from "@/components/bloque-icono";
import { ContenidoImprimible } from "@/components/contenido-imprimible";
import { GuiaImprimibleToolbar } from "@/components/guia-imprimible-toolbar";
import { MarkdownContent } from "@/components/markdown-content";
import { claseColorBloque, normalizarIconoBloque } from "@/lib/bloques";
import { ICONO_POR_TIPO, type TipoContenidoConIcono } from "@/lib/content-type-icon";
import type {
  ClaveDeRespuesta,
  RecursoQr,
  SeleccionGlosarioGuia,
} from "@/lib/guia-imprimible";
import type { DatosQrSvg } from "@/lib/qr-svg";
import { cn } from "@/lib/utils";

import "@/app/guia-imprimible.css";

/**
 * US55 — plantilla única de guía imprimible de una lección (Maqueta B: Guía
 * con margen, 26/12/2026).
 *
 * **Privacidad por diseño:** este componente NO recibe ni acepta el nombre,
 * correo ni datos de ningún estudiante en sus props. Así es imposible que un
 * cambio futuro imprima por accidente datos de un menor en un PDF que circula
 * por WhatsApp. La casilla de nombre arriba a la derecha queda siempre en
 * blanco para llenarla a mano.
 *
 * **Plantilla global única:** todos los cursos de la plataforma pasan por este
 * componente y por `app/guia-imprimible.css`. Mejorar el diseño acá actualiza
 * al instante la guía imprimible de todas las lecciones de todos los cursos.
 */

export type GuiaLeccionProps = {
  hrefVolver: string;
  curso: {
    titulo: string;
    docente: string;
    origenAutor: string | null;
  };
  bloque: {
    titulo: string;
    color: string;
    icono: string;
  } | null;
  leccion: {
    numero: number;
    total: number;
    titulo: string;
    descripcion: string | null;
    tipo: TipoContenidoConIcono;
    contenido: string;
    documentos: { id: string; nombre: string; tipo: string }[];
  };
  glosario: SeleccionGlosarioGuia;
  recursoQr: {
    info: RecursoQr;
    svg: DatosQrSvg;
  } | null;
  clavesDeRespuesta: ClaveDeRespuesta[];
};

export function GuiaLeccionImprimible({
  hrefVolver,
  curso,
  bloque,
  leccion,
  glosario,
  recursoQr,
  clavesDeRespuesta,
}: GuiaLeccionProps) {
  const [incluirRespuestas, setIncluirRespuestas] = useState(true);

  const claseBloque = claseColorBloque(bloque?.color);
  const iconoBloque = normalizarIconoBloque(bloque?.icono);
  const { Icon: IconoTipo, etiqueta: etiquetaTipo } = ICONO_POR_TIPO[leccion.tipo];
  const tieneRespuestas = clavesDeRespuesta.length > 0;
  const mostrarRespuestas = tieneRespuestas && incluirRespuestas;
  const faltanEnGlosario = Math.max(0, glosario.totalCurso - glosario.terminos.length);

  return (
    <div className="guia-escenario">
      <GuiaImprimibleToolbar
        hrefVolver={hrefVolver}
        tieneRespuestas={tieneRespuestas}
        incluirRespuestas={incluirRespuestas}
        onCambiarIncluirRespuestas={setIncluirRespuestas}
      />

      {/* `.hoja-clara` fuerza tokens claros de Tailwind/shadcn dentro de la
          hoja, y `claseBloque` aporta el acento temático del bloque (US64). */}
      <article className={cn("guia-hoja hoja-clara", claseBloque)}>
        {/* 1. CABECERA EDITORIAL */}
        <header className="guia-cabecera">
          <div className="guia-cabecera-grid">
            <div className="guia-identidad">
              <div className="guia-ceja">
                <span className="guia-icono-bloque">
                  <BloqueIcono icono={iconoBloque} className="size-4" />
                </span>
                <span className="guia-etiqueta-bloque">
                  {curso.titulo}
                  {bloque ? ` · ${bloque.titulo}` : ""}
                </span>
              </div>

              <h1 className="guia-titulo">{leccion.titulo}</h1>

              {leccion.descripcion && (
                <p className="guia-descripcion">{leccion.descripcion}</p>
              )}

              <div className="guia-meta">
                <span className="guia-chip-leccion">
                  Lección {leccion.numero} de {leccion.total}
                </span>
                <span className="guia-chip-neutro">
                  <IconoTipo className="size-3.5" aria-hidden="true" />
                  {etiquetaTipo}
                </span>
                <span>
                  Docente: <strong className="font-semibold text-[#161925]">{curso.docente}</strong>
                </span>
                {curso.origenAutor && (
                  <span>· Adaptado de {curso.origenAutor}</span>
                )}
              </div>
            </div>

            {/* Casilla en blanco para llenar a mano: nunca lleva datos del estudiante. */}
            <div className="guia-casilla-nombre" aria-label="Espacio para escribir nombre, grupo y fecha a mano">
              <div className="guia-campo-mano">
                <span className="guia-campo-mano-etiqueta">Nombre</span>
                <span className="guia-campo-mano-linea" />
              </div>
              <div className="guia-campos-fila">
                <div className="guia-campo-mano">
                  <span className="guia-campo-mano-etiqueta">Grupo</span>
                  <span className="guia-campo-mano-linea" />
                </div>
                <div className="guia-campo-mano">
                  <span className="guia-campo-mano-etiqueta">Fecha</span>
                  <span className="guia-campo-mano-linea" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 2. CUERPO EN DOS COLUMNAS (MAQUETA B: GUÍA CON MARGEN) */}
        <div className="guia-cuerpo">
          <div className="guia-principal">
            <ContenidoImprimible
              tipo={leccion.tipo}
              titulo={leccion.titulo}
              contenido={leccion.contenido}
              documentos={leccion.documentos}
              mostrarAvisoRespuestas={mostrarRespuestas}
            />

            {mostrarRespuestas && (
              <section className="guia-respuestas" aria-label="Comprueba tus respuestas">
                <div className="guia-respuestas-doblez">
                  <Scissors className="size-3.5" aria-hidden="true" />
                  <span>Dobla aquí · Comprueba tus respuestas</span>
                </div>

                <div className="guia-respuestas-grid">
                  {clavesDeRespuesta.map((clave) =>
                    clave.tipo === "pregunta" ? (
                      <div key={`p-${clave.numero}`} className="guia-respuestas-item">
                        <p className="m-0">
                          <strong className="text-[var(--bloque)]">
                            Pregunta {clave.numero}:
                          </strong>{" "}
                          Opción correcta:{" "}
                          <strong>{clave.letrasCorrectas.join(", ")}</strong> (
                          {clave.textosCorrectos.join(" / ")})
                        </p>
                        {clave.explicacion && (
                          <p className="mt-1 mb-0 text-[11.5px] text-[#4a5168]">
                            {clave.explicacion}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div key={`r-${clave.numero}`} className="guia-respuestas-item">
                        <p className="m-0 font-bold text-[var(--bloque)]">
                          Reto {clave.numero} ({clave.enunciado}):
                        </p>
                        <div className="mt-1 text-[11.5px] text-[#202536]">
                          <MarkdownContent contenido={clave.solucion} variante="compacta" />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}
          </div>

          {/* COLUMNA LATERAL / MARGEN */}
          <aside className="guia-margen" aria-label="Recursos y notas al margen">
            {recursoQr && (
              <div className="guia-qr-caja">
                <p className="guia-qr-titulo">{recursoQr.info.etiqueta}</p>
                <svg
                  viewBox={recursoQr.svg.viewBox}
                  className="guia-qr-svg"
                  role="img"
                  aria-label={`Código QR para ${recursoQr.info.url}`}
                  shapeRendering="crispEdges"
                >
                  <rect width="100%" height="100%" fill="#ffffff" />
                  <path d={recursoQr.svg.path} fill="#161925" />
                </svg>
                <p className="guia-qr-url">{recursoQr.info.textoCorto}</p>
              </div>
            )}

            {glosario.terminos.length > 0 && (
              <div className="guia-margen-bloque">
                <h2 className="guia-margen-titulo">
                  <BookMarked className="size-3.5 shrink-0" aria-hidden="true" />
                  {glosario.origen === "leccion" ? "Palabras clave" : "Glosario del curso"}
                </h2>

                <div className="guia-glosario-lista">
                  {glosario.terminos.map((item) => (
                    <div key={item.id} className="guia-glosario-item">
                      <p className="guia-glosario-termino">{item.termino}</p>
                      <div className="guia-glosario-def">
                        <MarkdownContent contenido={item.definicion} variante="compacta" />
                      </div>
                    </div>
                  ))}
                </div>

                {faltanEnGlosario > 0 && (
                  <p className="mt-2 text-[10px] text-[#4a5168]">
                    +{faltanEnGlosario}{" "}
                    {faltanEnGlosario === 1 ? "término más" : "términos más"} en el glosario del
                    curso.
                  </p>
                )}
              </div>
            )}

            <div className="guia-notas-margen">
              <h2 className="guia-margen-titulo">
                <PenLine className="size-3.5 shrink-0" aria-hidden="true" />
                Mis apuntes y dudas
              </h2>
              <div className="guia-renglones" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="guia-renglon" />
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* 3. PIE EDITORIAL */}
        <footer className="guia-pie">
          <span>
            {curso.titulo}
            {bloque ? ` · ${bloque.titulo}` : ""} · Lección {leccion.numero} de {leccion.total}
          </span>
          <span>Guía de estudio imprimible · Material de clase</span>
        </footer>
      </article>
    </div>
  );
}
