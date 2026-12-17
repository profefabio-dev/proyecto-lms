"use client";

import { useActionState, useState } from "react";
import { UserMinus } from "lucide-react";
import {
  desinscribirEstudiantes,
  type ResultadoDesinscribir,
} from "@/lib/actions/unenroll-students";
import { Button } from "@/components/ui/button";

type Estudiante = {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
};

// Pedido del docente (16/09/2026) y ampliado en US60 (03/12/2026): además de
// la selección en bloque, cada fila muestra un botón "Retirar" visible desde
// el primer vistazo (antes solo aparecía al marcar un checkbox), y la primera
// confirmación aclara que entregas, notas y rutas se conservan intactas.
type PasoConfirmacion = "nada" | "primera" | "segunda";

export function UnenrollStudentsForm({
  courseId,
  estudiantes,
  titulosRutas = [],
}: {
  courseId: string;
  estudiantes: Estudiante[];
  titulosRutas?: string[];
}) {
  const [estado, accion, enviando] = useActionState<ResultadoDesinscribir | null, FormData>(
    desinscribirEstudiantes,
    null
  );
  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());
  const [paso, setPaso] = useState<PasoConfirmacion>("nada");

  // Mismo patrón ya usado en `bulk-import-students-form.tsx`: ajustar
  // estado durante el render al detectar un resultado nuevo de
  // `useActionState`, en vez de un `useEffect` con `setState` síncrono.
  const [ultimoEstado, setUltimoEstado] = useState(estado);
  if (estado !== ultimoEstado) {
    setUltimoEstado(estado);
    if (estado?.success) {
      setSeleccionados(new Set());
      setPaso("nada");
    }
  }

  function alternar(id: string) {
    setSeleccionados((actual) => {
      const nuevo = new Set(actual);
      if (nuevo.has(id)) {
        nuevo.delete(id);
      } else {
        nuevo.add(id);
      }
      return nuevo;
    });
    // Cambiar la selección cancela cualquier confirmación en curso, para
    // no terminar confirmando el borrado de una lista distinta a la que
    // se ve en pantalla.
    setPaso("nada");
  }

  function iniciarRetiroIndividual(id: string) {
    setSeleccionados(new Set([id]));
    setPaso("primera");
  }

  const nombresSeleccionados = estudiantes
    .filter((e) => seleccionados.has(e.id))
    .map((e) => `${e.nombre} ${e.apellido}`);

  return (
    <div className="space-y-3">
      <ul className="max-h-72 space-y-1 overflow-y-auto text-sm">
        {estudiantes.map((estudiante) => (
          <li
            key={estudiante.id}
            className="flex items-center justify-between gap-2 rounded-2xl px-2 py-1 hover:bg-muted/60"
          >
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-1 touch:py-2">
              <input
                type="checkbox"
                checked={seleccionados.has(estudiante.id)}
                onChange={() => alternar(estudiante.id)}
                className="size-4 shrink-0 accent-primary touch:size-5"
              />
              <span className="truncate">
                {estudiante.nombre} {estudiante.apellido}{" "}
                <span className="text-muted-foreground">— {estudiante.email}</span>
              </span>
            </label>

            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => iniciarRetiroIndividual(estudiante.id)}
              aria-label={`Retirar a ${estudiante.nombre} ${estudiante.apellido} del curso`}
              className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <UserMinus className="size-3.5" aria-hidden="true" />
              Retirar
            </Button>
          </li>
        ))}
      </ul>

      {seleccionados.size > 0 && paso === "nada" && (
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={() => setPaso("primera")}
        >
          <UserMinus className="size-3.5" aria-hidden="true" />
          Retirar {seleccionados.size} estudiante(s) del curso
        </Button>
      )}

      {paso === "primera" && (
        <div className="space-y-2 rounded-2xl border border-destructive/40 bg-destructive/5 p-3 text-sm">
          <p>
            ¿Seguro que quieres retirar a{" "}
            <strong>
              {nombresSeleccionados.length <= 3
                ? nombresSeleccionados.join(", ")
                : `${seleccionados.size} estudiantes`}
            </strong>{" "}
            de este curso? Perderán el acceso al curso, pero{" "}
            <strong>se conservarán sus entregas, notas y avance</strong> por si vuelven a
            matricularse. Su cuenta y sus otros cursos no se ven afectados.
          </p>
          {titulosRutas.length > 0 && (
            <p className="text-xs text-muted-foreground">
              Este curso hace parte de{" "}
              {titulosRutas.length === 1 ? "la ruta" : "las rutas"}{" "}
              <strong>{titulosRutas.join(", ")}</strong>. Retirar al estudiante aquí no lo
              desasocia de la ruta.
            </p>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="destructive" size="sm" onClick={() => setPaso("segunda")}>
              Sí, continuar
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setPaso("nada")}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      {paso === "segunda" && (
        <form
          action={accion}
          className="space-y-2 rounded-2xl border border-destructive bg-destructive/10 p-3 text-sm"
        >
          <input type="hidden" name="courseId" value={courseId} />
          {[...seleccionados].map((id) => (
            <input key={id} type="hidden" name="estudianteIds" value={id} />
          ))}
          <p className="font-medium">
            ¿Confirmas el retiro de {seleccionados.size} estudiante(s) de este curso?
          </p>
          <div className="flex gap-2">
            <Button type="submit" variant="destructive" size="sm" disabled={enviando}>
              {enviando ? "Retirando..." : "Sí, retirar del curso"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPaso("nada")}
              disabled={enviando}
            >
              Cancelar
            </Button>
          </div>
        </form>
      )}

      {estado && !estado.success && (
        <p role="alert" className="text-sm text-destructive">
          {estado.error}
        </p>
      )}

      {estado && estado.success && (
        <p className="text-sm text-success">
          {estado.quitados} estudiante(s) retirado(s) del curso. Sus entregas y notas se conservan.
        </p>
      )}
    </div>
  );
}
