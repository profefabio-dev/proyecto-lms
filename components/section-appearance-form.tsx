"use client";

/**
 * US64 (23/12/2026) — cambiarle el color y el icono a un bloque que ya existe.
 *
 * En una ventana y no en línea, por la misma razón que crear una sección se
 * mudó a una ventana el 19/11: la lista de bloques del curso ya tiene
 * bastantes controles por fila, y seis colores más doce iconos abiertos en
 * cada una la volverían ilegible.
 */
import { useActionState, useState } from "react";
import { Palette } from "lucide-react";

import { actualizarAparienciaSeccion } from "@/lib/actions/update-section-appearance";
import { BloqueAparienciaCampos } from "@/components/bloque-apariencia-campos";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogClose } from "@/components/ui/dialog";

export function SectionAppearanceForm({
  seccionId,
  titulo,
  colorActual,
  iconoActual,
}: {
  seccionId: string;
  titulo: string;
  colorActual: string;
  iconoActual: string;
}) {
  const [estado, accion, enviando] = useActionState(actualizarAparienciaSeccion, null);
  const [abierto, setAbierto] = useState(false);

  // El mismo patrón de CreateSectionForm: la ventana se cierra sola cuando
  // el cambio se guardó, y esa es la confirmación.
  const [estadoYaVisto, setEstadoYaVisto] = useState(estado);
  if (estado !== estadoYaVisto) {
    setEstadoYaVisto(estado);
    if (estado?.success) {
      setAbierto(false);
    }
  }

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="xs">
            <Palette className="size-3.5" aria-hidden="true" />
            Color e icono
          </Button>
        }
      />

      <DialogContent titulo={`Cómo se ve «${titulo}»`} descripcion="El color y el icono con los que tus estudiantes reconocen este bloque.">
        <form action={accion} className="space-y-5">
          <input type="hidden" name="seccionId" value={seccionId} />

          <BloqueAparienciaCampos
            colorActual={colorActual}
            iconoActual={iconoActual}
            idPrefijo={`seccion-${seccionId}`}
          />

          {estado && !estado.success && (
            <p
              role="alert"
              className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {estado.error}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <DialogClose render={<Button type="button" variant="outline">Cancelar</Button>} />
            <Button type="submit" disabled={enviando}>
              {enviando ? "Guardando…" : "Guardar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
