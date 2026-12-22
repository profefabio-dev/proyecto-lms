"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { resetSyncedUserPassword } from "@/lib/supabase/sync-user";
import { prisma } from "@/lib/prisma";
import { Rol } from "@prisma/client";
import { generarPasswordTemporal } from "@/lib/auth/generar-password-temporal";

const resetearPasswordSchema = z.object({
  usuarioId: z.string().trim().min(1, "Falta el usuario."),
});

type ResultadoResetearPassword =
  | { success: true; passwordTemporal: string }
  | { success: false; error: string };

/**
 * Un Super Administrador no tenía, hasta ahora, ninguna forma de ayudar a
 * un docente que perdió la contraseña de su Administrador — solo un
 * Administrador/Tutor puede usar `resetearPasswordUsuario` (OP01), y por
 * diseño ninguno de los dos alcanza a un Administrador de OTRO espacio (ni
 * el suyo propio, si es el único y quedó bloqueado). Se detectó como un
 * vacío real el 02/09/2026, cuando el docente perdió las contraseñas de
 * sus Administradores en un bloc de notas: para el suyo propio existía un
 * script de emergencia (`scripts/reset-admin-passwords.ts`, OP02), pero
 * probar el Administrador de un espacio de prueba (US28) requería lo
 * mismo desde la interfaz, sin depender de una terminal.
 *
 * Acotado a propósito: solo alcanza a usuarios con rol ADMINISTRADOR (no
 * Tutor ni Estudiante) — un Super Administrador opera sobre espacios y su
 * primer Administrador (mismo alcance que US25), nunca sobre la gestión
 * interna de un espacio, que sigue siendo responsabilidad exclusiva de su
 * propio Administrador.
 *
 * **US63 (22/12/2026): una sola excepción, y muy acotada.** Ese "acotado a
 * propósito" daba por hecho que todo espacio tiene un Administrador que se
 * ocupa de los suyos. Un espacio **sin Administrador** deja a su Tutor sin
 * nadie: ni él puede restablecerse la contraseña, ni su Administrador
 * —que no existe—, ni el Super Administrador. La única salida era un
 * script de terminal, y eso se comprobó en carne propia el 22/12, probando
 * el bloque F del recorrido con la tutora de `scripts/tutor-de-prueba.ts`.
 *
 * Así que el alcance se abre **solo ahí**: a un Tutor, **solo si su espacio
 * no tiene ningún Administrador**. Con Administrador, el Super
 * Administrador sigue sin meterse — le restablece la contraseña a él, y él
 * se ocupa de los suyos. El principio no cambia; se cubre el caso en que no
 * hay nadie más.
 *
 * (El nombre de la función y del archivo se dejan como estaban: siguen
 * describiendo el caso normal, y renombrarlos movería tres archivos sin
 * cambiar nada. Anotado por si alguna vez estorba.)
 */
export async function restablecerPasswordAdministradorEspacio(
  formData: FormData
): Promise<ResultadoResetearPassword> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "No autenticado." };
  }

  const solicitante = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!solicitante || solicitante.rol !== Rol.SUPERADMIN) {
    return { success: false, error: "Solo un Super Administrador puede hacer esto." };
  }

  const parsed = resetearPasswordSchema.safeParse({
    usuarioId: formData.get("usuarioId"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const usuarioObjetivo = await prisma.users.findUnique({
    where: { id: parsed.data.usuarioId },
  });

  if (!usuarioObjetivo) {
    return { success: false, error: "El usuario no existe." };
  }

  if (usuarioObjetivo.rol !== Rol.ADMINISTRADOR) {
    // US63: la excepción del encabezado. Un Tutor solo se alcanza si su
    // espacio quedó sin Administrador — si lo tiene, es él quien debe
    // hacerlo, y se le restablece a él.
    const esTutorHuerfano =
      usuarioObjetivo.rol === Rol.TUTOR &&
      usuarioObjetivo.espacioId !== null &&
      (await prisma.users.count({
        where: { espacioId: usuarioObjetivo.espacioId, rol: Rol.ADMINISTRADOR },
      })) === 0;

    if (!esTutorHuerfano) {
      return {
        success: false,
        error:
          usuarioObjetivo.rol === Rol.TUTOR
            ? "Este espacio tiene Administrador: restablécele la contraseña a él, y él se la cambia a su Tutor."
            : "Solo se puede restablecer la contraseña de un Administrador desde aquí.",
      };
    }
  }

  if (!usuarioObjetivo.authId) {
    return { success: false, error: "El usuario no tiene una cuenta de acceso vinculada." };
  }

  const passwordTemporal = generarPasswordTemporal();

  try {
    await resetSyncedUserPassword({
      authId: usuarioObjetivo.authId,
      nuevoPassword: passwordTemporal,
    });
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "No se pudo restablecer la contraseña.",
    };
  }

  return { success: true, passwordTemporal };
}
