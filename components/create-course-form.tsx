"use client";

import { useActionState, useState } from "react";
import { Check, Plus, Sparkles } from "lucide-react";
import { crearCurso } from "@/lib/actions/create-course";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CoverPicker } from "@/components/cover-picker";
import { sugerirPortada } from "@/lib/portadas";
import { PLANTILLAS_CURSO, type PlantillaCurso } from "@/lib/plantillas-curso";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const estadoInicial = null;

const valoresIniciales: {
  titulo: string;
  descripcion: string;
  imagenUrl: string;
  estado: string;
  plantilla: PlantillaCurso["id"];
} = {
  titulo: "",
  descripcion: "",
  imagenUrl: "",
  estado: "BORRADOR",
  plantilla: "en_blanco",
};

export function CreateCourseForm() {
  const [estado, accion, enviando] = useActionState(crearCurso, estadoInicial);

  // El formulario vive dentro de un diálogo (rediseño de 2026-11): la
  // pantalla abre mostrando la cuadrícula de cursos, y el formulario
  // aparece solo cuando el tutor pulsa "Crear curso".
  const [abierto, setAbierto] = useState(false);

  // Los campos de texto son controlados a propósito: React vacía el
  // formulario en cada envío (incluso cuando el servidor lo rechaza por un
  // error de validación), así que sin este estado propio el docente tendría
  // que volver a escribir todo tras cada error, como reportó que le pasó.
  // El archivo de imagen no se puede conservar así (por seguridad, ningún
  // navegador permite reasignarle un archivo a un input mediante código),
  // así que ese sí hay que volver a seleccionarlo si hubo un error.
  const [valores, setValores] = useState(valoresIniciales);
  // Ajuste de estado durante el render (no en un efecto, siguiendo el
  // patrón recomendado por React para "reaccionar" a un cambio de prop):
  // en cuanto `estado` pasa a éxito, se limpia el formulario para el
  // siguiente curso y se cierra el diálogo. No se muestra un mensaje de
  // "curso creado": el curso nuevo aparece enseguida en la cuadrícula de
  // atrás (por el `revalidatePath` de la Server Action), que es una
  // confirmación más clara que un texto en un formulario ya cerrado.
  const [estadoYaLimpiado, setEstadoYaLimpiado] = useState(estado);
  if (estado !== estadoYaLimpiado) {
    setEstadoYaLimpiado(estado);
    if (estado?.success) {
      setValores(valoresIniciales);
      setAbierto(false);
    }
  }

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button type="button">
            <Plus className="size-4" aria-hidden="true" />
            Crear curso
          </Button>
        }
      />

      <DialogContent
        titulo="Crear curso"
        descripcion="Queda guardado como borrador hasta que lo publiques. Puedes arrancar en blanco o con una estructura de temas lista."
        className="sm:max-w-2xl"
      >
        <form action={accion} className="space-y-5">
          <input type="hidden" name="plantilla" value={valores.plantilla} />
          <div className="space-y-2">
            <Label htmlFor="titulo">Título</Label>
            <Input
              id="titulo"
              name="titulo"
              required
              value={valores.titulo}
              onChange={(evento) =>
                setValores((actuales) => ({ ...actuales, titulo: evento.target.value }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              required
              rows={4}
              value={valores.descripcion}
              onChange={(evento) =>
                setValores((actuales) => ({ ...actuales, descripcion: evento.target.value }))
              }
            />
          </div>

          {/* Paso 5 (Ola 2): estructura inicial opcional del libro */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
              <Label>Estructura inicial del libro (opcional)</Label>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PLANTILLAS_CURSO.map((plantilla) => {
                const activa = valores.plantilla === plantilla.id;
                return (
                  <button
                    key={plantilla.id}
                    type="button"
                    aria-pressed={activa}
                    onClick={() =>
                      setValores((actuales) => ({ ...actuales, plantilla: plantilla.id }))
                    }
                    className={cn(
                      "flex flex-col justify-between gap-2 rounded-2xl border p-3 text-left transition-colors",
                      activa
                        ? "border-primary bg-primary/8 ring-2 ring-primary/25"
                        : "border-border/80 bg-background hover:border-primary/40"
                    )}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-xs font-bold text-foreground">
                          {plantilla.nombre}
                        </span>
                        {activa && (
                          <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-[11px] leading-snug text-muted-foreground">
                        {plantilla.descripcion}
                      </p>
                    </div>
                    {plantilla.secciones.length > 0 && (
                      <p className="truncate text-[10px] font-semibold text-primary/90">
                        {plantilla.secciones.map((s) => s.titulo).join(" · ")}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* US58 (01/12/2026): la portada sale de la biblioteca y viene
              preseleccionada por el título, así que crear un curso ya no
              exige conseguir una imagen. La subida sigue abajo para quien
              quiera la suya. */}
          <CoverPicker sugerido={sugerirPortada(valores.titulo, valores.descripcion)} />

          <div className="space-y-2">
            <Label htmlFor="imagenArchivo">O sube tu propia imagen (opcional)</Label>
            <Input
              id="imagenArchivo"
              name="imagenArchivo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
            />
            <p className="text-xs text-muted-foreground">
              JPG, PNG o WEBP, máx. 5 MB. Si subes una, reemplaza a la portada elegida arriba.
              Si hay un error al crear el curso deberás volver a seleccionar el archivo (el
              navegador no permite conservarlo), pero el resto de los datos no se pierde.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imagenUrl">URL de la imagen</Label>
            <Input
              id="imagenUrl"
              name="imagenUrl"
              type="url"
              placeholder="https://..."
              value={valores.imagenUrl}
              onChange={(evento) =>
                setValores((actuales) => ({ ...actuales, imagenUrl: evento.target.value }))
              }
            />
            <p className="text-xs text-muted-foreground">
              Opcional si ya subiste un archivo arriba.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Select
              id="estado"
              name="estado"
              value={valores.estado}
              onChange={(evento) =>
                setValores((actuales) => ({ ...actuales, estado: evento.target.value }))
              }
            >
              <option value="BORRADOR">Borrador</option>
              <option value="PUBLICADO">Publicado</option>
            </Select>
          </div>

          {estado && !estado.success && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {estado.error}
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
              {enviando ? "Creando..." : "Crear curso"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
