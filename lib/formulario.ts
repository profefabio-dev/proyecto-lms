/**
 * Que un error no le borre al usuario lo que escribió (02/12/2026).
 *
 * **El defecto.** React 19 vacía los campos no controlados de un formulario
 * en cuanto su acción termina, acierte o falle. Probando en producción se
 * vio primero en "Crear actividad": el docente escribía las instrucciones
 * completas, se equivocaba en una fecha y el error le llegaba con todo en
 * blanco. Después se contaron **28 formularios iguales** en la plataforma,
 * y el peor no era de él sino del estudiante: escribir la respuesta de una
 * actividad y perderla por un archivo de más de 10 MB.
 *
 * **El trato entre el servidor y la pantalla.** La acción devuelve, en cada
 * salida de error, un `valores` con lo que venía en el formulario **sin
 * validar**; el formulario los vuelve a pintar como valor inicial. Las dos
 * mitades viven acá para que no haya veinte versiones ligeramente distintas:
 * `loQueEscribio` del lado del servidor y `useFormularioRecordado` del lado
 * del navegador.
 *
 * **Lo que no se puede devolver:** el archivo de un `<input type="file">`.
 * El navegador no deja que una página le ponga un archivo a un campo, y es
 * una protección razonable. Donde haya archivo, el texto vuelve y el
 * adjunto hay que volver a elegirlo; conviene que el formulario lo diga.
 */

/** Lo que el usuario había escrito, campo por campo, tal cual. */
export type ValoresEscritos = Readonly<Record<string, string>>;

export type FalloDeFormulario = {
  success: false;
  error: string;
  valores: ValoresEscritos;
};

/**
 * Lo que devuelve una acción de formulario. `Extra` es lo que la acción
 * agrega cuando sale bien — un id, normalmente.
 */
export type ResultadoDeFormulario<Extra = unknown> =
  | ({ success: true } & Extra)
  | FalloDeFormulario;

/**
 * Lee del `FormData` los campos que se piden, sin validarlos: es justo lo
 * que hay que devolver cuando algo falla.
 *
 * Se llama **al principio de la acción**, antes de cualquier `return`, para
 * que no quede una salida de error sin valores. Un campo que no viene, o
 * que es un archivo, sale como cadena vacía.
 */
export function loQueEscribio(
  formData: FormData,
  campos: readonly string[]
): ValoresEscritos {
  const valores: Record<string, string> = {};

  for (const campo of campos) {
    const valor = formData.get(campo);
    valores[campo] = typeof valor === "string" ? valor : "";
  }

  return valores;
}
