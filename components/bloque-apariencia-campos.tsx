/**
 * US64 (23/12/2026) — elegir el color y el icono de un bloque.
 *
 * Los mismos campos sirven para crear un bloque y para cambiarle la
 * apariencia después, así que viven acá y no dentro de un formulario.
 *
 * **Son botones, no desplegables, a propósito.** Un `<select>` con "Cian,
 * Ámbar, Violeta…" obliga a imaginarse el color; acá se ve. Y como el color
 * sale de las mismas clases `.bloque-*` que usa el curso, lo que se elige
 * es exactamente lo que se va a ver, no una aproximación.
 *
 * Por debajo son `<input type="radio">` de verdad —dentro de un `<label>`,
 * con el input oculto para lectores de pantalla pero no para el teclado—,
 * así que se recorren con las flechas y viajan en el `FormData` sin una
 * línea de estado en React.
 */
import { COLORES_BLOQUE, ICONOS_BLOQUE, claseColorBloque } from "@/lib/bloques";

import { BloqueIcono } from "@/components/bloque-icono";

export function BloqueAparienciaCampos({
  colorActual,
  iconoActual,
  idPrefijo,
}: {
  colorActual: string;
  iconoActual: string;
  // Dos de estos campos pueden convivir en la misma página —uno por bloque
  // en la lista—, así que los `id` y los `name` de los radios necesitan un
  // prefijo propio o el navegador los trata como un solo grupo.
  idPrefijo: string;
}) {
  return (
    <>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Color del bloque</legend>
        <div className="flex flex-wrap gap-2">
          {COLORES_BLOQUE.map((color) => (
            <label
              key={color.clave}
              className={`${claseColorBloque(color.clave)} group cursor-pointer`}
              title={color.nombre}
            >
              <input
                type="radio"
                name="color"
                value={color.clave}
                defaultChecked={color.clave === colorActual}
                className="peer sr-only"
                aria-label={color.nombre}
              />
              <span
                className="block size-9 rounded-full border-2 border-transparent bg-[var(--bloque)] peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-foreground"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Icono</legend>
        <div className="grid grid-cols-6 gap-2">
          {ICONOS_BLOQUE.map((icono) => (
            <label
              key={icono.clave}
              className="cursor-pointer"
              title={icono.nombre}
            >
              <input
                type="radio"
                name="icono"
                value={icono.clave}
                defaultChecked={icono.clave === iconoActual}
                className="peer sr-only"
                aria-label={icono.nombre}
              />
              <span className="flex h-11 items-center justify-center rounded-2xl border border-border text-muted-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-foreground peer-checked:text-foreground">
                <BloqueIcono icono={icono.clave} className="size-5" />
              </span>
            </label>
          ))}
        </div>
        <p className="text-xs text-muted-foreground" id={`${idPrefijo}-ayuda`}>
          Pasa el cursor por encima para ver para qué es cada uno.
        </p>
      </fieldset>
    </>
  );
}
