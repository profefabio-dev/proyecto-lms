"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { eliminarSeccion } from "@/lib/actions/delete-section";
import { Button } from "@/components/ui/button";

/**
 * Doble confirmación para eliminar un tema (bloque), con el mismo patrón de
 * `DeleteContentForm` (US61), `DeleteEvaluacionForm` y `UnenrollStudentsForm`.
 *
 * **Por qué hacía falta (27/12/2026).** Al probar US67/US68 en producción
 * salió una asimetría al revés: borrar **una lección** pregunta dos veces y
 * avisa que no se puede deshacer, mientras que borrar **el tema entero** no
 * preguntaba nada — un clic y desaparecía. Lo barato interrogaba y lo caro no.
 *
 * **Qué dice el aviso, y por qué no dice "se borrará todo".** Eliminar un
 * tema **no borra su material**: `eliminarSeccion` lo muda al bloque vecino
 * dentro de una transacción. Asustar con un borrado que no ocurre sería tan
 * malo como no avisar, porque enseña al docente a desconfiar de los avisos.
 * Lo que de verdad se pierde es **la agrupación** —qué lección iba con cuál,
 * y el color y el ícono del tema—, y eso es lo que se nombra.
 *
 * El aviso enuncia **la regla** de a dónde va el material ("al tema marcado
 * como actual, o al primero") en vez de un nombre concreto: el componente no
 * recibe la lista de hermanos, y nombrar el bloque equivocado sería peor que
 * no nombrar ninguno. El nombre real sí aparece **después**, en el mensaje de
 * resultado de `SectionControls`, que lo recibe del servidor.
 */
type Paso = "nada" | "primera" | "segunda";
type EstadoAccion = Awaited<ReturnType<typeof eliminarSeccion>> | null;

export function DeleteSectionForm({
  seccionId,
  accion,
  estado,
  enviando,
}: {
  seccionId: string;
  accion: (formData: FormData) => void;
  estado: EstadoAccion;
  enviando: boolean;
}) {
  const [paso, setPaso] = useState<Paso>("nada");

  if (paso === "nada") {
    return (
      <Button type="button" variant="destructive" size="xs" onClick={() => setPaso("primera")}>
        Eliminar sección
      </Button>
    );
  }

  if (paso === "primera") {
    return (
      <div className="w-full space-y-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
        <p className="text-sm font-semibold text-foreground">¿Eliminar este tema?</p>
        <p className="text-xs text-muted-foreground">
          Las lecciones, tareas y evaluaciones que tenga adentro{" "}
          <strong className="font-semibold text-foreground">no se borran</strong>: pasan al tema
          marcado como actual, o al primero del curso si no hay ninguno marcado. Lo que se pierde es
          la agrupación —qué iba con qué— junto con el título, el color y el ícono de este tema.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => setPaso("segunda")}>
            Sí, continuar
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setPaso("nada")}>
            Cancelar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={accion}
      className="w-full space-y-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-4"
    >
      <input type="hidden" name="seccionId" value={seccionId} />

      <p className="flex items-start gap-2 text-sm font-bold text-destructive">
        <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Esto no se puede deshacer. ¿Confirmas que quieres eliminar este tema?
      </p>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" variant="destructive" disabled={enviando}>
          {enviando ? "Eliminando..." : "Sí, eliminar el tema"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setPaso("nada")}
          disabled={enviando}
        >
          No, volver
        </Button>
      </div>

      {estado && !estado.success && (
        <p role="alert" className="text-xs text-destructive">
          {estado.error}
        </p>
      )}
    </form>
  );
}
