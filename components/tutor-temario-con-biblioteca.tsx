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
 * US67 + US68 — coordinador de la pestaña "Temario y Bloques" del Tutor.
 *
 * Conecta el Taller interactivo de bloques (`TutorBlocksWorkshop`) con el
 * panel lateral de la Biblioteca de Temas (`BibliotecaTemasPanel`) dentro del
 * mismo `DndContext`, de modo que el docente pueda tanto **arrastrar** un tema
 * al curso como insertarlo con **un clic**, recibiendo confirmación inmediata.
 */
export function TutorTemarioConBiblioteca({
  courseId,
  bloquesIniciales,
  sueltos,
  totalInscritos,
}: {
  courseId: string;
  bloquesIniciales: TutorBloqueData[];
  sueltos: {
    lecciones: TutorContentItemData[];
    actividades: TutorActividadItem[];
    quizzes: TutorQuizItem[];
  };
  totalInscritos: number;
}) {
  // Si el curso está vacío, abrimos la biblioteca sugerida automáticamente
  // para que el tutor descubra al instante que puede armar su curso en 1 clic.
  const [bibliotecaAbierta, setBibliotecaAbierta] = useState(
    bloquesIniciales.length === 0 && sueltos.lecciones.length === 0
  );
  const [insertandoId, setInsertandoId] = useState<string | null>(null);
  const [ultimoResumen, setUltimoResumen] = useState<ResumenInsercionTema | null>(null);
  const [errorInsercion, setErrorInsercion] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const seccionesDestino = bloquesIniciales.map((b) => ({ id: b.id, titulo: b.titulo }));

  const manejarInsertarTema = (temaId: string, seccionDestinoId: string | null) => {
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

      setUltimoResumen(resultado.resumen);
    });
  };

  return (
    <div className="space-y-5">
      {/* Banda superior para abrir/cerrar la Biblioteca de Temas Modulares */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-primary/5 px-5 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground"
            aria-hidden="true"
          >
            <Library className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-heading text-sm font-bold text-foreground">
              Biblioteca de Temas listos para usar ({BIBLIOTECA_TEMAS.length} cápsulas en 8 áreas)
            </p>
            <p className="text-xs text-muted-foreground">
              Agrega temas completos con lecturas interactivas, tareas, exámenes y glosario con 1
              clic o arrastrándolos al curso.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant={bibliotecaAbierta ? "secondary" : "default"}
          size="sm"
          onClick={() => setBibliotecaAbierta((v) => !v)}
          className="min-h-11 gap-2 text-xs font-bold"
          aria-expanded={bibliotecaAbierta}
        >
          <Sparkles className="size-4" aria-hidden="true" />
          {bibliotecaAbierta ? "Ocultar biblioteca" : "Explorar temas para insertar"}
        </Button>
      </div>

      <TutorBlocksWorkshop
        courseId={courseId}
        bloquesIniciales={bloquesIniciales}
        sueltos={sueltos}
        totalInscritos={totalInscritos}
        alSoltarTemaDeBiblioteca={manejarInsertarTema}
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
                    Se crearon {ultimoResumen.leccionesCreadas}{" "}
                    {ultimoResumen.leccionesCreadas === 1 ? "lección" : "lecciones"}
                    {ultimoResumen.actividadCreada ? ", 1 tarea evaluable" : ""}
                    {ultimoResumen.quizCreado ? ", 1 evaluación automática" : ""}
                    {ultimoResumen.terminosAgregados > 0
                      ? ` y ${ultimoResumen.terminosAgregados} términos en el glosario`
                      : ""}
                    . Ya puedes editarlo o reordenarlo libremente.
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
              insertandoId={insertandoId}
              onInsertar={manejarInsertarTema}
              onCerrar={() => setBibliotecaAbierta(false)}
            />
          ) : undefined
        }
      />
    </div>
  );
}
