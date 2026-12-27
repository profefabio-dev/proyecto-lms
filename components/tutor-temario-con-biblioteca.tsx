"use client";

import { useState, useTransition } from "react";
import { ArrowDown, CheckCircle2, Library, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TutorBlocksWorkshop,
  type InsercionTemaEnCurso,
  type TutorActividadItem,
  type TutorBloqueData,
  type TutorQuizItem,
} from "@/components/tutor-blocks-workshop";
import type { TutorContentItemData } from "@/components/tutor-content-item";
import { BibliotecaTemasPanel } from "@/components/biblioteca-temas-panel";
import { CatalogoAmplioTemasDialog } from "@/components/catalogo-amplio-temas-dialog";
import type { CursoDestinoResumen } from "@/components/duplicate-section-controls";
import type { TemaBibliotecaResumen } from "@/lib/biblioteca-temas/resumen";
import {
  insertarTemaBiblioteca,
  insertarVariosTemasBiblioteca,
  type ResumenInsercionLoteTemas,
  type ResumenInsercionTema,
  type SeleccionTemaBiblioteca,
} from "@/lib/actions/insertar-tema-biblioteca";

/**
 * US67 + US68 — coordinador simplificado de la pestaña "Temario y Bloques".
 *
 * El botón de Biblioteca vive integrado junto a "Nuevo bloque" para que el
 * primer bloque del curso sea visible de inmediato sin banners intermedios.
 * Cuando el docente pide "Insertar desde biblioteca" dentro de un bloque, el
 * panel se abre apuntando ya a ese bloque.
 */
export function TutorTemarioConBiblioteca({
  courseId,
  catalogoTemas,
  bloquesIniciales,
  sueltos,
  totalInscritos,
  temasYaEnCursoIds = [],
  otrosCursos = [],
}: {
  courseId: string;
  catalogoTemas: readonly TemaBibliotecaResumen[];
  bloquesIniciales: TutorBloqueData[];
  sueltos: {
    lecciones: TutorContentItemData[];
    actividades: TutorActividadItem[];
    quizzes: TutorQuizItem[];
  };
  totalInscritos: number;
  temasYaEnCursoIds?: string[];
  otrosCursos?: CursoDestinoResumen[];
}) {
  const cursoVacio = bloquesIniciales.length === 0 && sueltos.lecciones.length === 0;
  const [bibliotecaAbierta, setBibliotecaAbierta] = useState(cursoVacio);
  // Si el libro ya tiene 3+ temas, arranca en vista Índice para dar panorama
  // completo del libro; con 1-2 temas arranca detallado.
  const [modoVista, setModoVista] = useState<"indice" | "detallado">(
    bloquesIniciales.length >= 3 ? "indice" : "detallado"
  );
  const [destinoGlobal, setDestinoGlobal] = useState<string>("");
  const [insertandoId, setInsertandoId] = useState<string | null>(null);
  const [insertandoLote, setInsertandoLote] = useState(false);
  const [insercionEnCurso, setInsercionEnCurso] = useState<InsercionTemaEnCurso | null>(null);
  const [temasAgregadosLocales, setTemasAgregadosLocales] = useState<Set<string>>(() => new Set());
  const [ultimoResumen, setUltimoResumen] = useState<ResumenInsercionTema | null>(null);
  const [ultimoResumenLote, setUltimoResumenLote] = useState<ResumenInsercionLoteTemas | null>(null);
  const [errorInsercion, setErrorInsercion] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const temasYaIncluidos = new Set<string>([...temasYaEnCursoIds, ...temasAgregadosLocales]);

  const seccionesDestino = bloquesIniciales.map((b) => ({ id: b.id, titulo: b.titulo }));

  const alternarBiblioteca = () => {
    setBibliotecaAbierta((estabaAbierta) => {
      const siguiente = !estabaAbierta;
      // Al abrir la biblioteca en un curso que ya tiene varios temas, cambia a
      // vista Índice para que se vea todo el libro de una vez al arrastrar.
      if (siguiente && bloquesIniciales.length >= 2) {
        setModoVista("indice");
      }
      return siguiente;
    });
  };

  const manejarInsertarTema = (
    temaId: string,
    destino: {
      seccionDestinoId: string | null;
      posicionBloque?: number | null;
      seleccion?: SeleccionTemaBiblioteca;
    }
  ) => {
    if (temasYaIncluidos.has(temaId)) {
      setErrorInsercion("Este tema ya está incluido en el curso. No se agregó para evitar duplicados.");
      return;
    }

    const temaEncontrado = catalogoTemas.find((t) => t.id === temaId) ?? null;
    setErrorInsercion(null);
    setUltimoResumen(null);
    setUltimoResumenLote(null);
    setInsertandoId(temaId);
    setInsercionEnCurso({
      temaTitulo: temaEncontrado?.titulo ?? "Tema seleccionado",
      seccionDestinoId: destino.seccionDestinoId,
      posicionBloque: destino.posicionBloque ?? null,
    });

    startTransition(async () => {
      const resultado = await insertarTemaBiblioteca({
        courseId,
        temaId,
        seccionDestinoId: destino.seccionDestinoId,
        posicionBloque: destino.posicionBloque ?? null,
        seleccion: destino.seleccion,
      });

      setInsertandoId(null);
      setInsercionEnCurso(null);

      if (!resultado.success) {
        setErrorInsercion(resultado.error);
        return;
      }

      setTemasAgregadosLocales((prev) => {
        const siguiente = new Set(prev);
        siguiente.add(temaId);
        return siguiente;
      });
      setUltimoResumen(resultado.resumen);
    });
  };

  const manejarInsertarLote = (
    temaIds: string[],
    alComienzo: boolean,
    alCompletar: () => void
  ) => {
    setErrorInsercion(null);
    setUltimoResumen(null);
    setUltimoResumenLote(null);
    setInsertandoLote(true);

    startTransition(async () => {
      const resultado = await insertarVariosTemasBiblioteca({
        courseId,
        temaIds,
        alComienzo,
      });

      setInsertandoLote(false);

      if (!resultado.success) {
        setErrorInsercion(resultado.error);
        return;
      }

      setTemasAgregadosLocales((prev) => {
        const siguiente = new Set(prev);
        for (const item of resultado.resumen.temasInsertados) {
          siguiente.add(item.temaId);
        }
        return siguiente;
      });
      setUltimoResumenLote(resultado.resumen);
      setModoVista("indice");
      alCompletar();
    });
  };

  const primerTemaLote = ultimoResumenLote?.temasInsertados[0] ?? null;
  const bloqueDestacadoId = ultimoResumen?.seccionId ?? primerTemaLote?.seccionId ?? null;

  const titulosRecienAgregados = ultimoResumen
    ? new Set<string>([
        ...ultimoResumen.titulosLecciones,
        ...(ultimoResumen.actividadTitulo ? [ultimoResumen.actividadTitulo] : []),
        ...(ultimoResumen.quizTitulo ? [ultimoResumen.quizTitulo] : []),
      ])
    : primerTemaLote
      ? new Set<string>([
          ...primerTemaLote.titulosLecciones,
          ...(primerTemaLote.actividadTitulo ? [primerTemaLote.actividadTitulo] : []),
          ...(primerTemaLote.quizTitulo ? [primerTemaLote.quizTitulo] : []),
        ])
      : undefined;

  const irAlBloqueDestacado = () => {
    if (!bloqueDestacadoId) return;
    const nodo = document.getElementById(`bloque-${bloqueDestacadoId}`);
    nodo?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const abrirBibliotecaParaBloque = (seccionId: string) => {
    setDestinoGlobal(seccionId);
    setBibliotecaAbierta(true);
  };

  return (
    <TutorBlocksWorkshop
      courseId={courseId}
      bloquesIniciales={bloquesIniciales}
      sueltos={sueltos}
      totalInscritos={totalInscritos}
      bloqueDestacadoId={bloqueDestacadoId}
      titulosRecienAgregados={titulosRecienAgregados}
      insercionEnCurso={insercionEnCurso}
      otrosCursos={otrosCursos}
      modoVista={modoVista}
      onCambiarModoVista={setModoVista}
      alSoltarTemaDeBiblioteca={manejarInsertarTema}
      alAbrirBibliotecaParaBloque={abrirBibliotecaParaBloque}
      botonBiblioteca={
        <Button
          type="button"
          variant={bibliotecaAbierta ? "secondary" : "default"}
          size="sm"
          onClick={alternarBiblioteca}
          className="min-h-11 gap-2 text-xs font-bold"
          aria-expanded={bibliotecaAbierta}
        >
          {bibliotecaAbierta ? (
            <>
              <Library className="size-4" aria-hidden="true" />
              Ocultar biblioteca
            </>
          ) : (
            <>
              <Sparkles className="size-4" aria-hidden="true" />
              Biblioteca de temas ({catalogoTemas.length})
            </>
          )}
        </Button>
      }
      avisoExterno={
        <>
          {errorInsercion && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {errorInsercion}
            </p>
          )}
          {ultimoResumen && (
            <div
              role="status"
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-success-border bg-success-soft px-4 py-3 text-sm text-foreground"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                <div className="min-w-0 space-y-0.5">
                  <p className="font-bold text-success">
                    Tema «{ultimoResumen.temaTitulo}» agregado {ultimoResumen.ubicacionTexto}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Se agregaron:{" "}
                    <strong className="text-foreground">
                      {ultimoResumen.titulosLecciones.join(" · ")}
                    </strong>
                    {ultimoResumen.actividadTitulo
                      ? ` · Tarea: ${ultimoResumen.actividadTitulo}`
                      : ""}
                    {ultimoResumen.quizTitulo ? ` · Evaluación: ${ultimoResumen.quizTitulo}` : ""}
                    {ultimoResumen.terminosAgregados > 0
                      ? ` · +${ultimoResumen.terminosAgregados} términos en Glosario`
                      : ""}
                    .
                  </p>
                </div>
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={irAlBloqueDestacado}
                className="min-h-9 shrink-0 gap-1.5 border-success/40 bg-background text-xs font-bold text-success hover:bg-success/10"
              >
                <ArrowDown className="size-3.5" aria-hidden="true" />
                Ir al Tema {String(ultimoResumen.numeroBloque).padStart(2, "0")}
              </Button>
            </div>
          )}
          {ultimoResumenLote && primerTemaLote && (
            <div
              role="status"
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-success-border bg-success-soft px-4 py-3 text-sm text-foreground"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                <div className="min-w-0 space-y-0.5">
                  <p className="font-bold text-success">
                    Se agregaron {ultimoResumenLote.temasInsertados.length}{" "}
                    {ultimoResumenLote.temasInsertados.length === 1 ? "tema" : "temas"}{" "}
                    {ultimoResumenLote.alComienzo ? "al comienzo del curso" : "al final del curso"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Temas añadidos:{" "}
                    <strong className="text-foreground">
                      {ultimoResumenLote.temasInsertados
                        .map(
                          (t) =>
                            `Tema ${String(t.numeroBloque).padStart(2, "0")}: ${t.temaTitulo}`
                        )
                        .join(" · ")}
                    </strong>{" "}
                    ({ultimoResumenLote.totalLecciones} subtemas
                    {ultimoResumenLote.totalActividades > 0
                      ? `, ${ultimoResumenLote.totalActividades} tareas`
                      : ""}
                    {ultimoResumenLote.totalQuizzes > 0
                      ? `, ${ultimoResumenLote.totalQuizzes} evaluaciones`
                      : ""}
                    {ultimoResumenLote.totalTerminosGlosario > 0
                      ? `, +${ultimoResumenLote.totalTerminosGlosario} glosario`
                      : ""}
                    ).
                  </p>
                  {ultimoResumenLote.temasOmitidos.length > 0 && (
                    <p className="text-[11px] text-muted-foreground">
                      Omitidos por ya estar en el curso:{" "}
                      {ultimoResumenLote.temasOmitidos.join(", ")}.
                    </p>
                  )}
                </div>
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={irAlBloqueDestacado}
                className="min-h-9 shrink-0 gap-1.5 border-success/40 bg-background text-xs font-bold text-success hover:bg-success/10"
              >
                <ArrowDown className="size-3.5" aria-hidden="true" />
                Ir al Tema {String(primerTemaLote.numeroBloque).padStart(2, "0")}
              </Button>
            </div>
          )}
        </>
      }
      panelBiblioteca={
        bibliotecaAbierta ? (
          <BibliotecaTemasPanel
            catalogoTemas={catalogoTemas}
            seccionesDestino={seccionesDestino}
            destinoGlobal={destinoGlobal}
            onCambiarDestinoGlobal={setDestinoGlobal}
            insertandoId={insertandoId}
            temasAgregadosIds={temasYaIncluidos}
            botonCatalogoAmplio={
              <CatalogoAmplioTemasDialog
                catalogoTemas={catalogoTemas}
                totalTemasActuales={bloquesIniciales.length}
                temasAgregadosIds={temasYaIncluidos}
                insertandoLote={insertandoLote}
                onInsertarLote={manejarInsertarLote}
              />
            }
            onInsertar={manejarInsertarTema}
            onCerrar={() => setBibliotecaAbierta(false)}
          />
        ) : undefined
      }
    />
  );
}
