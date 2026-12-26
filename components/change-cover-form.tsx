"use client";

import { useActionState, useRef, useState } from "react";
import { CheckCircle2, ImageIcon, ImageUp, Sparkles, X } from "lucide-react";
import { cambiarPortadaCurso } from "@/lib/actions/set-course-cover";
import { CoverPicker } from "@/components/cover-picker";
import { PORTADAS } from "@/lib/portadas";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type ModoPortada = "biblioteca" | "propia";

/**
 * US58 / US65 — formulario para cambiar la portada de un curso ya creado.
 *
 * Permite elegir cualquiera de las 116 portadas de la biblioteca (con buscador
 * y filtro por área) **o subir una imagen propia** con guía de formato 16:9 y
 * vista previa instantánea antes de guardar.
 */
export function ChangeCoverForm({
  courseId,
  sugerida,
  siempreAbierta = false,
  alGuardar,
}: {
  courseId: string;
  sugerida: string;
  siempreAbierta?: boolean;
  alGuardar?: () => void;
}) {
  const [estado, accion, enviando] = useActionState(cambiarPortadaCurso, null);
  const [modo, setModo] = useState<ModoPortada>("biblioteca");
  const [vistaPreviaUrl, setVistaPreviaUrl] = useState<string | null>(null);
  const [nombreArchivo, setNombreArchivo] = useState<string | null>(null);
  const inputArchivoRef = useRef<HTMLInputElement>(null);
  const urlAnteriorRef = useRef<string | null>(null);

  // Ajuste durante el render (sin `setState` en `useEffect`, Regla 2 de
  // AGENTS.md): cuando la acción responde éxito se avisa al diálogo padre.
  const [ultimoEstado, setUltimoEstado] = useState(estado);
  if (estado !== ultimoEstado) {
    setUltimoEstado(estado);
    if (estado?.success) {
      alGuardar?.();
    }
  }

  const limpiarArchivo = () => {
    if (urlAnteriorRef.current) {
      URL.revokeObjectURL(urlAnteriorRef.current);
      urlAnteriorRef.current = null;
    }
    setVistaPreviaUrl(null);
    setNombreArchivo(null);
    if (inputArchivoRef.current) {
      inputArchivoRef.current.value = "";
    }
  };

  const alCambiarArchivo = (evento: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = evento.target.files?.[0];
    if (urlAnteriorRef.current) {
      URL.revokeObjectURL(urlAnteriorRef.current);
      urlAnteriorRef.current = null;
    }
    if (!archivo) {
      setVistaPreviaUrl(null);
      setNombreArchivo(null);
      return;
    }
    const nuevaUrl = URL.createObjectURL(archivo);
    urlAnteriorRef.current = nuevaUrl;
    setVistaPreviaUrl(nuevaUrl);
    setNombreArchivo(archivo.name);
  };

  const cambiarModo = (siguiente: ModoPortada) => {
    if (siguiente === "biblioteca") {
      limpiarArchivo();
    }
    setModo(siguiente);
  };

  return (
    <form action={accion} className="space-y-5">
      <input type="hidden" name="courseId" value={courseId} />

      {/* Selector de fuente: Biblioteca vs. Subir propia */}
      <div
        className="grid grid-cols-2 gap-2 rounded-2xl border border-border/80 bg-muted/30 p-1.5"
        role="tablist"
        aria-label="Origen de la portada"
      >
        <button
          type="button"
          role="tab"
          aria-selected={modo === "biblioteca"}
          onClick={() => cambiarModo("biblioteca")}
          className={cn(
            "inline-flex min-h-10 items-center justify-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold transition-colors",
            modo === "biblioteca"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
          Biblioteca ({PORTADAS.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={modo === "propia"}
          onClick={() => cambiarModo("propia")}
          className={cn(
            "inline-flex min-h-10 items-center justify-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold transition-colors",
            modo === "propia"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <ImageUp className="size-3.5 text-primary" aria-hidden="true" />
          Subir imagen propia
        </button>
      </div>

      {modo === "biblioteca" ? (
        <CoverPicker
          sugerido={sugerida}
          conEtiqueta={false}
          siempreAbierta={siempreAbierta}
          mostrarNotaSubida={false}
        />
      ) : (
        <div className="space-y-4 rounded-2xl border border-border/80 bg-muted/20 p-4 sm:p-5">
          <div className="space-y-2">
            <Label htmlFor={`imagenArchivo-${courseId}`}>Elige una imagen de tu computador</Label>
            <Input
              ref={inputArchivoRef}
              id={`imagenArchivo-${courseId}`}
              name="imagenArchivo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required
              onChange={alCambiarArchivo}
            />
            <p className="text-xs leading-relaxed text-muted-foreground">
              <strong>Características recomendadas:</strong> formato horizontal <strong>16:9</strong>{" "}
              (ej. 1280×720 o 640×360 px), JPG, PNG o WEBP, máximo <strong>5 MB</strong>. Deja
              libres las esquinas superior derecha e inferior izquierda porque ahí van las etiquetas
              del curso. Si ocurre un error al guardar deberás elegir el archivo nuevamente.
            </p>
          </div>

          {vistaPreviaUrl && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-foreground">
                  Vista previa en tarjeta (16:9)
                </p>
                <button
                  type="button"
                  onClick={limpiarArchivo}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                  Quitar archivo
                </button>
              </div>
              <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-2xl border border-border/80 bg-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vistaPreviaUrl}
                  alt={`Vista previa de ${nombreArchivo ?? "portada"}`}
                  className="h-full w-full object-cover"
                />
                <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Activo
                </span>
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  65% completado
                </span>
              </div>
              {nombreArchivo && (
                <p className="truncate text-xs text-muted-foreground">{nombreArchivo}</p>
              )}
            </div>
          )}
        </div>
      )}

      {estado && !estado.success && (
        <p
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive"
        >
          {estado.error}
        </p>
      )}

      {estado?.success && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-success-border bg-success-soft px-3 py-2 text-sm font-medium text-success"
        >
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          Portada actualizada correctamente.
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 border-t border-border/60 pt-4 sm:flex-row sm:justify-end">
        {alGuardar && (
          <DialogClose
            render={
              <Button type="button" variant="outline">
                Cerrar
              </Button>
            }
          />
        )}
        <Button type="submit" disabled={enviando} className="min-h-11">
          {enviando
            ? "Guardando..."
            : modo === "propia"
              ? "Subir y guardar portada"
              : "Guardar portada"}
        </Button>
      </div>
    </form>
  );
}

/**
 * Botón directo en la cabecera del curso que abre el selector de portadas
 * (biblioteca de 116 + subida propia) en un clic, sin tener que buscar al
 * final de la página entre dos desplegables.
 */
export function ChangeCoverDialog({
  courseId,
  sugerida,
  etiqueta = "Cambiar portada",
  variante = "outline",
}: {
  courseId: string;
  sugerida: string;
  etiqueta?: string;
  variante?: "outline" | "default" | "secondary";
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button type="button" variant={variante} size="sm" className="min-h-11 gap-2">
            <ImageIcon className="size-4" aria-hidden="true" />
            {etiqueta}
          </Button>
        }
      />

      <DialogContent
        titulo="Portada del curso"
        descripcion="Elige una de las 116 portadas de la biblioteca o sube tu propia imagen horizontal (16:9)."
        className="sm:max-w-2xl"
      >
        <ChangeCoverForm
          courseId={courseId}
          sugerida={sugerida}
          siempreAbierta
          alGuardar={() => setAbierto(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
