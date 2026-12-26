"use client";

import { useActionState, useState } from "react";
import { Pencil } from "lucide-react";
import { editarContenido } from "@/lib/actions/edit-content";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EditorLecturaVisual } from "@/components/editor-lectura-visual";

const estadoInicial = null;

/**
 * OP06: edición de un contenido ya publicado — título y descripción para
 * los tres tipos, más el cuerpo propio de cada uno (URL de YouTube, texto
 * Markdown, o reemplazar el archivo). Empieza cerrado (un simple botón
 * "Editar") para no duplicar el peso visual de cada contenido con un
 * formulario completo siempre a la vista; se abre solo al pedirlo.
 *
 * Los campos de texto son controlados (mismo patrón que
 * `create-course-form.tsx`, 08/09/2026): si el guardado falla por un dato
 * inválido, React 19 reinicia los campos no controlados de un
 * `<form action={...}>` en cada envío, así que sin esto el docente tendría
 * que volver a escribir todo tras un error. El campo de archivo es la única
 * excepción posible — ningún navegador permite reasignarle un archivo a un
 * `<input type="file">` por código, así que si hay un error hay que volver
 * a elegirlo (misma nota ya usada en OP04).
 */
export function EditContentForm({
  contentId,
  tipo,
  tituloActual,
  descripcionActual,
  contenidoActual,
  nombreArchivoActual,
}: {
  contentId: string;
  tipo: "VIDEO" | "TEXTO" | "DOCUMENTO" | "ENLACE" | "CODIGO";
  tituloActual: string;
  descripcionActual: string | null;
  contenidoActual: string;
  nombreArchivoActual?: string | null;
}) {
  const [estado, accion, enviando] = useActionState(editarContenido, estadoInicial);
  const [abierto, setAbierto] = useState(false);

  const valoresIniciales = {
    titulo: tituloActual,
    descripcion: descripcionActual ?? "",
    contenido: tipo === "DOCUMENTO" ? "" : contenidoActual,
  };
  const [valores, setValores] = useState(valoresIniciales);
  const [estadoYaLimpiado, setEstadoYaLimpiado] = useState(estado);

  if (estado !== estadoYaLimpiado) {
    setEstadoYaLimpiado(estado);
    if (estado?.success) {
      setAbierto(false);
    }
  }

  const abrirEditor = (siguiente: boolean) => {
    if (siguiente) {
      setValores({
        titulo: tituloActual,
        descripcion: descripcionActual ?? "",
        contenido: tipo === "DOCUMENTO" ? "" : contenidoActual,
      });
    }
    setAbierto(siguiente);
  };

  return (
    <Dialog open={abierto} onOpenChange={abrirEditor}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="xs" className="min-h-9 gap-1.5 px-2.5">
            <Pencil className="size-3.5" aria-hidden="true" />
            Editar
          </Button>
        }
      />

      <DialogContent
        titulo={tipo === "TEXTO" ? "Editar lectura" : "Editar subtema"}
        descripcion={
          tipo === "TEXTO"
            ? "Usa la barra visual para insertar videos de YouTube, código, preguntas rápidas o retos y comprueba la vista previa en vivo."
            : "Actualiza el título, la descripción o el recurso de este subtema."
        }
        className={tipo === "TEXTO" ? "sm:max-w-5xl" : "sm:max-w-xl"}
      >
        <form action={accion} className="space-y-4">
          <input type="hidden" name="contentId" value={contentId} />

          <div className={tipo === "TEXTO" ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
            <div className="space-y-1.5">
              <Label htmlFor={`titulo-editar-${contentId}`}>Título</Label>
              <Input
                id={`titulo-editar-${contentId}`}
                name="titulo"
                required
                value={valores.titulo}
                onChange={(e) => setValores((v) => ({ ...v, titulo: e.target.value }))}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`descripcion-editar-${contentId}`}>Descripción (opcional)</Label>
              <Input
                id={`descripcion-editar-${contentId}`}
                name="descripcion"
                value={valores.descripcion}
                onChange={(e) => setValores((v) => ({ ...v, descripcion: e.target.value }))}
              />
            </div>
          </div>

          {tipo === "VIDEO" && (
            <div className="space-y-1.5">
              <Label htmlFor={`url-editar-${contentId}`}>URL de YouTube</Label>
              <Input
                id={`url-editar-${contentId}`}
                name="url"
                type="url"
                required
                value={valores.contenido}
                onChange={(e) => setValores((v) => ({ ...v, contenido: e.target.value }))}
              />
            </div>
          )}

          {tipo === "TEXTO" && (
            <div className="space-y-1.5">
              <Label htmlFor={`contenido-editar-${contentId}`}>Contenido</Label>
              <EditorLecturaVisual
                id={`contenido-editar-${contentId}`}
                name="contenido"
                required
                rows={12}
                modoInicial="dividido"
                value={valores.contenido}
                onChange={(nuevo) => setValores((v) => ({ ...v, contenido: nuevo }))}
              />
            </div>
          )}

          {/* US45: los dos tipos nuevos reusan los mismos campos — el enlace la
              `url` (sin exigir YouTube) y el código el `contenido`, que incluye
              el encabezado `lenguaje:` de `lib/code-content.ts`: editarlo a mano
              también cambia el lenguaje, que es lo esperable. */}
          {tipo === "ENLACE" && (
            <div className="space-y-1.5">
              <Label htmlFor={`url-editar-${contentId}`}>Dirección del recurso</Label>
              <Input
                id={`url-editar-${contentId}`}
                name="url"
                type="url"
                required
                value={valores.contenido}
                onChange={(e) => setValores((v) => ({ ...v, contenido: e.target.value }))}
              />
            </div>
          )}

          {tipo === "CODIGO" && (
            <div className="space-y-1.5">
              <Label htmlFor={`codigo-editar-${contentId}`}>Código</Label>
              <textarea
                id={`codigo-editar-${contentId}`}
                name="contenido"
                required
                rows={10}
                value={valores.contenido}
                onChange={(e) => setValores((v) => ({ ...v, contenido: e.target.value }))}
                className="w-full min-w-0 rounded-2xl border border-input bg-transparent px-2.5 py-2 font-mono text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
              />
              <p className="text-xs text-muted-foreground">
                La primera línea, si dice <code>lenguaje: python</code>, define el lenguaje que se
                muestra sobre el bloque.
              </p>
            </div>
          )}

          {tipo === "DOCUMENTO" && (
            <div className="space-y-1.5">
              <Label htmlFor={`archivo-editar-${contentId}`}>
                Reemplazar archivo (opcional
                {nombreArchivoActual ? ` — actual: ${nombreArchivoActual}` : ""})
              </Label>
              <Input
                id={`archivo-editar-${contentId}`}
                name="archivo"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              />
              <p className="text-xs text-muted-foreground">
                Si no eliges un archivo nuevo, se conserva el actual y solo se actualizan el título
                y la descripción. Si hay un error al guardar, deberás volver a elegir el archivo (no
                título ni descripción).
              </p>
            </div>
          )}

          {estado && !estado.success && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {estado.error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
            <DialogClose
              render={
                <Button type="button" variant="outline" disabled={enviando}>
                  Cancelar
                </Button>
              }
            />
            <Button type="submit" disabled={enviando}>
              {enviando ? "Guardando..." : "Guardar cambios"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
