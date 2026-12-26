"use client";

import { useActionState, useState } from "react";
import { useFormularioRecordado } from "@/lib/use-formulario-recordado";
import { BookOpen } from "lucide-react";
import { crearContenidoTexto } from "@/lib/actions/create-text-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";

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
        descripcion="Redacta explicaciones con formato Markdown y bloques interactivos."
      >
        <form key={llave} action={accion} className="space-y-5">
          <input type="hidden" name="courseId" value={courseId} />
          {seccionIdPorDefecto && (
            <input type="hidden" name="seccionId" value={seccionIdPorDefecto} />
          )}

          <div className="space-y-2">
            <Label htmlFor="titulo-texto">Título</Label>
            <Input
              id="titulo-texto"
              name="titulo"
              required
              defaultValue={previos?.titulo ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion-texto">Descripción (opcional)</Label>
            <Input
              id="descripcion-texto"
              name="descripcion"
              defaultValue={previos?.descripcion ?? ""}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contenido">Contenido</Label>
            <Textarea
              id="contenido"
              name="contenido"
              defaultValue={previos?.contenido ?? ""}
              required
              rows={10}
              placeholder={"# Título\n\nTexto con **negrita** y listas:\n\n- Punto uno\n- Punto dos"}
            />
            {/* US56-B: la chuleta va plegada. Es larga, y el docente que ya
                sabe la sintaxis no tiene por qué ver quince renglones cada
                vez que publica un texto. */}
            <details className="rounded-2xl border border-border/70 bg-muted/20">
              <summary className="flex min-h-11 cursor-pointer items-center px-3 text-xs text-muted-foreground">
                Admite Markdown, y tres bloques para que la lección se haga y no solo se lea
              </summary>
              <pre className="overflow-x-auto border-t border-border/70 p-3 text-[11px] leading-relaxed text-muted-foreground">
{`::: pregunta ¿Qué hace el bloque "repetir"?
- [ ] Suma dos números
- [x] Repite instrucciones
> La explicación que verá al responder (opcional)
:::

::: intentalo Calcula el promedio de 10, 20 y 30
Hazlo en el cuaderno antes de mirar.
---
Suma 60 y divide entre 3: el promedio es 20.
:::

::: dato La primera programadora
Ada Lovelace escribió un algoritmo en 1843.
:::`}
              </pre>
            </details>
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
