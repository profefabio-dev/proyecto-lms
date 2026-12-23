"use server";

/**
 * US64 (23/12/2026) — cambiar el color y el icono de un bloque que ya existe.
 *
 * Va aparte de `renameSeccion` porque son dos gestos distintos: corregir
 * una errata del título y decidir cómo se ve el bloque. Juntarlos obligaría
 * a reenviar el título cada vez que se cambia un color, y al revés.
 *
 * **No acepta un color cualquiera.** Solo las claves de la paleta
 * (`lib/bloques.ts`); cualquier otra cosa se rechaza en vez de guardarse.
 * Si entrara texto libre, la cabecera del bloque terminaría leyendo un
 * valor que el CSS no conoce y el bloque quedaría sin pintar — o peor, con
 * lo que alguien decidiera escribir ahí.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { esColorBloque, esIconoBloque } from "@/lib/bloques";

const schema = z.object({
  seccionId: z.string().min(1, "Bloque inválido"),
  color: z.string().refine(esColorBloque, "Ese color no está en la paleta."),
  icono: z.string().refine(esIconoBloque, "Ese icono no está en el catálogo."),
});

type Resultado = { success: true } | { success: false; error: string };

export async function actualizarAparienciaSeccion(
  _prevState: Resultado | null,
  formData: FormData,
): Promise<Resultado> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede cambiar un bloque." };
  }

  const parsed = schema.safeParse({
    seccionId: formData.get("seccionId"),
    color: formData.get("color"),
    icono: formData.get("icono"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { seccionId, color, icono } = parsed.data;

  const seccion = await prisma.secciones.findUnique({ where: { id: seccionId } });

  if (!seccion) {
    return { success: false, error: "Este bloque no existe." };
  }

  const curso = await prisma.courses.findUnique({ where: { id: seccion.courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no te pertenece." };
  }

  try {
    await prisma.secciones.update({ where: { id: seccionId }, data: { color, icono } });

    revalidatePath(`/tutor/cursos/${seccion.courseId}`);
    revalidatePath(`/estudiante/cursos/${seccion.courseId}`);

    return { success: true };
  } catch (error) {
    console.error("Error cambiando la apariencia del bloque:", error);
    return { success: false, error: "No se pudo guardar. Intenta de nuevo." };
  }
}
