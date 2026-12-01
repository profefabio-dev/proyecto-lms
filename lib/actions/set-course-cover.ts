"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { esPortadaDeBiblioteca, rutaDePortada } from "@/lib/portadas";

const esquema = z.object({
  courseId: z.string().min(1),
  portada: z.string().min(1),
});

type Resultado = { success: true } | { success: false; error: string };

/**
 * US58 — cambiar la portada de un curso ya creado (01/12/2026).
 *
 * Hacía falta por algo concreto: los seis cursos sembrados llevan
 * fotografías de Unsplash **enlazadas a otro sitio**, cada una con su luz y
 * su encuadre, y hasta hoy no había forma de cambiarlas sin volver a
 * sembrar. Con esto el docente elige una de la biblioteca desde la pantalla
 * del curso.
 *
 * **Solo acepta ids de la biblioteca**, nunca una URL. Si aceptara texto
 * libre, cualquiera con la acción podría poner como portada una imagen de
 * otro sitio — y eso es contenido de terceros servido dentro de una
 * plataforma para menores. Para su propia imagen el docente usa la subida,
 * que pasa por Storage y valida tipo y tamaño.
 */
export async function cambiarPortadaCurso(
  _prevState: Resultado | null,
  formData: FormData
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
    return { success: false, error: "Solo un tutor puede cambiar la portada de un curso." };
  }

  const parsed = esquema.safeParse({
    courseId: formData.get("courseId"),
    portada: formData.get("portadaBiblioteca"),
  });

  if (!parsed.success) {
    return { success: false, error: "Datos inválidos." };
  }

  if (!esPortadaDeBiblioteca(parsed.data.portada)) {
    return { success: false, error: "Esa portada no existe en la biblioteca." };
  }

  // El curso tiene que ser suyo. Se comprueba en el servidor aunque la
  // pantalla solo le muestre sus cursos: ocultar un control no es una
  // restricción.
  const curso = await prisma.courses.findUnique({
    where: { id: parsed.data.courseId },
    select: { tutorId: true },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "No puedes cambiar la portada de un curso ajeno." };
  }

  try {
    await prisma.courses.update({
      where: { id: parsed.data.courseId },
      data: { imagen: rutaDePortada(parsed.data.portada) },
    });
  } catch (error) {
    console.error("Error cambiando la portada del curso:", error);
    return { success: false, error: "No se pudo cambiar la portada. Intenta de nuevo." };
  }

  revalidatePath("/tutor");
  revalidatePath("/tutor/cursos");
  revalidatePath(`/tutor/cursos/${parsed.data.courseId}`);
  revalidatePath("/estudiante");

  return { success: true };
}
