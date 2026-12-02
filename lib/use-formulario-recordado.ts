"use client";

import { useState } from "react";
import type {
  FalloDeFormulario,
  ResultadoDeFormulario,
  ValoresEscritos,
} from "@/lib/formulario";

/**
 * La mitad de navegador del trato que describe `lib/formulario.ts`: hace
 * que un error no borre lo escrito (02/12/2026).
 *
 * Devuelve tres cosas:
 *
 *   · `llave` — va como `key` del `<form>`. Al cambiar, React lo vuelve a
 *     montar con los valores que trae el error. Hace falta la llave y no
 *     basta con el valor inicial: React 19 vacía los campos justo después
 *     de la acción, y volver a montar es lo único que no depende de en qué
 *     orden ocurran esas dos cosas.
 *   · `previos` — lo que había escrito, para los `defaultValue`.
 *   · `fallo` — el error, **solo si es de esta apertura**. Cuenta desde
 *     cero cada vez que se abre el diálogo (`alAbrir`), para no arrastrar
 *     el texto ni el mensaje de un intento viejo cuando alguien cierra y
 *     vuelve a abrir para empezar de nuevo.
 *
 * `alLograr` se llama una sola vez cuando la acción sale bien — es donde
 * se cierra el diálogo.
 */
export function useFormularioRecordado<R extends ResultadoDeFormulario>(
  estado: R | null,
  opciones: { alLograr?: (exito: Extract<R, { success: true }>) => void } = {}
): {
  llave: number;
  previos: ValoresEscritos | null;
  fallo: FalloDeFormulario | null;
  alAbrir: () => void;
} {
  const [fallos, setFallos] = useState(0);
  const [visto, setVisto] = useState(estado);

  // Ajuste de estado durante el render, que es el patrón que React
  // recomienda para "reaccionar" a un cambio de props sin un efecto.
  if (estado !== visto) {
    setVisto(estado);

    if (estado?.success) {
      // Las dos conversiones de este archivo: TypeScript no estrecha un
      // genérico por su discriminante, pero `estado.success` ya decidió de
      // cuál de las dos ramas se trata.
      opciones.alLograr?.(estado as Extract<R, { success: true }>);
    } else if (estado) {
      setFallos((anteriores) => anteriores + 1);
    }
  }

  const fallo =
    fallos > 0 && estado && !estado.success ? (estado as FalloDeFormulario) : null;

  return {
    llave: fallos,
    previos: fallo?.valores ?? null,
    fallo,
    alAbrir: () => setFallos(0),
  };
}
