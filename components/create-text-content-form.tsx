"use client";

import { useActionState, useState } from "react";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { BookOpen } from "lucide-react";
import { crearContenidoTexto } from "@/lib/actions/create-text-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";
import { EditorLecturaVisual } from "@/components/editor-lectura-visual";

const estadoInicial = null;

export function CreateTextContentForm({
  courseId,
  seccionIdPorDefecto,
  etiquetaBoton = "Publicar lectura",
}: {
  courseId: string;
  seccionIdPorDefecto?: string;
  etiquetaBoton?: string;
}) {
  const [estado, accion, enviando] = useActionState(crearContenidoTexto, estadoInicial);

  // Mismo patrón que los otros formularios de material (rediseño de
  // 2026-11). De los tres este es el que más gana: el área de redacción
  // necesita ancho, y en una de tres columnas quedaba muy estrecha para
  // escribir una lectura completa.
  const [abierto, setAbierto] = useState(false);

  // Que un error no borre lo escrito — ver `lib/use-formulario-recordado.ts`.
  const { llave, previos, fallo, alAbrir } = useFormularioRecordado(estado, {
    alLograr: () => {
      setAbierto(false);
    },
  });

  return (
    <Dialog open={abierto} onOpenChange={(siguiente) => {
        setAbierto(siguiente);
        if (siguiente) {
          alAbrir();
        }
      }}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="min-h-10 gap-2">
            <BookOpen className="size-4 text-[var(--tipo-lectura)]" aria-hidden="true" />
            {etiquetaBoton}
          </Button>
        }
      />

      <DialogContent
        titulo="Publicar lectura"
        descripcion="Combina texto, video de YouTube, código, preguntas rápidas y retos con vista previa en vivo."
        className="sm:max-w-5xl"
      >
        <form key={llave} action={accion} className="space-y-5">
          <input type="hidden" name="courseId" value={courseId} />
          {seccionIdPorDefecto && (
            <input type="hidden" name="seccionId" value={seccionIdPorDefecto} />
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="titulo-texto">Título del subtema</Label>
              <Input
                id="titulo-texto"
                name="titulo"
                required
                placeholder="Ej. ¿Cómo funcionan las variables?"
                defaultValue={previos?.titulo ?? ""}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion-texto">Descripción breve (opcional)</Label>
              <Input
                id="descripcion-texto"
                name="descripcion"
                placeholder="Resumen de una línea para el índice"
                defaultValue={previos?.descripcion ?? ""}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contenido">Contenido de la lectura</Label>
            <EditorLecturaVisual
              id="contenido"
              name="contenido"
              defaultValue={previos?.contenido ?? ""}
              required
              rows={12}
              modoInicial="dividido"
            />
          </div>

          {fallo && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {fallo.error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              }
            />
            <Button type="submit" disabled={enviando}>
              {enviando ? "Publicando..." : "Publicar contenido"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
