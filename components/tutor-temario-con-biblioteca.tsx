"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Library, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  TutorBlocksWorkshop,
  type TutorActividadItem,
  type TutorBloqueData,
  type TutorQuizItem,
} from "@/components/tutor-blocks-workshop";
import type { TutorContentItemData } from "@/components/tutor-content-item";
import { BibliotecaTemasPanel } from "@/components/biblioteca-temas-panel";
import { BIBLIOTECA_TEMAS } from "@/lib/biblioteca-temas";
import {
  insertarTemaBiblioteca,
  type ResumenInsercionTema,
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
  bloquesIniciales,
  sueltos,
  totalInscritos,
  temasYaEnCursoIds = [],
}: {
  courseId: string;
  bloquesIniciales: TutorBloqueData[];
  sueltos: {
    lecciones: TutorContentItemData[];
    actividades: TutorActividadItem[];
    quizzes: TutorQuizItem[];
  };
  totalInscritos: number;
  temasYaEnCursoIds?: string[];
}) {
  const cursoVacio = bloquesIniciales.length === 0 && sueltos.lecciones.length === 0;
  const [bibliotecaAbierta, setBibliotecaAbierta] = useState(cursoVacio);
  const [destinoGlobal, setDestinoGlobal] = useState<string>("");
  const [insertandoId, setInsertandoId] = useState<string | null>(null);
  const [temasAgregadosLocales, setTemasAgregadosLocales] = useState<Set<string>>(() => new Set());
  const [ultimoResumen, setUltimoResumen] = useState<ResumenInsercionTema | null>(null);
  const [errorInsercion, setErrorInsercion] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const temasYaIncluidos = new Set<string>([...temasYaEnCursoIds, ...temasAgregadosLocales]);

  const seccionesDestino = bloquesIniciales.map((b) => ({ id: b.id, titulo: b.titulo }));

  const manejarInsertarTema = (temaId: string, seccionDestinoId: string | null) => {
    if (temasYaIncluidos.has(temaId)) {
      setErrorInsercion("Este tema ya está incluido en el curso. No se agregó para evitar duplicados.");
      return;
    }

    setErrorInsercion(null);
    setUltimoResumen(null);
    setInsertandoId(temaId);

    startTransition(async () => {
      const resultado = await insertarTemaBiblioteca({
        courseId,
        temaId,
        seccionDestinoId,
      });

      setInsertandoId(null);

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
      bloqueDestacadoId={ultimoResumen?.seccionId ?? null}
      alSoltarTemaDeBiblioteca={manejarInsertarTema}
      alAbrirBibliotecaParaBloque={abrirBibliotecaParaBloque}
      botonBiblioteca={
        <Button
          type="button"
          variant={bibliotecaAbierta ? "secondary" : "default"}
          size="sm"
          onClick={() => setBibliotecaAbierta((v) => !v)}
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
              Biblioteca de temas ({BIBLIOTECA_TEMAS.length})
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
              className="flex items-start gap-3 rounded-2xl border border-success-border bg-success-soft px-4 py-3 text-sm text-foreground"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
              <div>
                <p className="font-bold text-success">
                  Tema «{ultimoResumen.temaTitulo}» agregado{" "}
                  {ultimoResumen.bloqueNuevo
                    ? `como nuevo bloque «${ultimoResumen.bloqueTitulo}»`
                    : `dentro de «${ultimoResumen.bloqueTitulo}»`}
                </p>
                <p className="text-xs text-muted-foreground">
                  Se agregaron:{" "}
                  <strong className="text-foreground">
                    {ultimoResumen.titulosLecciones.join(" · ")}
                  </strong>
                  {ultimoResumen.actividadCreada ? " + 1 tarea evaluable" : ""}
                  {ultimoResumen.quizCreado ? " + 1 evaluación automática" : ""}
                  {ultimoResumen.terminosAgregados > 0
                    ? ` + ${ultimoResumen.terminosAgregados} términos en Glosario`
                    : ""}
                  .
                </p>
              </div>
            </div>
          )}
        </>
      }
      panelBiblioteca={
        bibliotecaAbierta ? (
          <BibliotecaTemasPanel
            seccionesDestino={seccionesDestino}
            destinoGlobal={destinoGlobal}
            onCambiarDestinoGlobal={setDestinoGlobal}
            insertandoId={insertandoId}
            temasAgregadosIds={temasYaIncluidos}
            onInsertar={manejarInsertarTema}
            onCerrar={() => setBibliotecaAbierta(false)}
          />
        ) : undefined
      }
    />
  );
}
