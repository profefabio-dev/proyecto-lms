"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { eliminarDocumentoDeStorage } from "@/lib/supabase/storage";

/**
 * US61 (22/12/2026): el Tutor elimina una lección.
 *
 * **Por qué existe.** Se encontró al intentar borrar una lección de prueba
 * que había quedado publicada en un curso real: no se podía. Una lección se
 * podía crear, editar, reordenar, ocultar y mover de sección — nunca quitar.
 * Es la misma forma que OP08, cuando el docente reportó lo mismo de las
 * actividades: *"no hay opción para quitar o eliminar"*. Ocultarla no
 * alcanza: sigue en el curso, sigue contando para el docente y vuelve a
 * aparecer en cuanto alguien la muestra por error.
 *
 * **Lo que se pierde, y por eso se avisa antes.** De una lección cuelgan dos
 * cosas: sus documentos (US09) y el registro de quién la vio (US19). Las
 * vistas no se pueden conservar —no tienen dónde quedar sin la lección— y
 * borrarlas **cambia el porcentaje de avance** de cada estudiante que la
 * había visto, porque el avance es vistas sobre lecciones. No es una
 * pérdida de trabajo del estudiante como una entrega, pero sí un número que
 * se mueve a la vista de todos, así que la pantalla lo dice antes de
 * confirmar y la confirmación es doble.
 *
 * **Orden de las operaciones**, el mismo de `eliminarActividad`: primero la
 * base de datos en una transacción (vistas y documentos antes que la
 * lección, por las claves foráneas) y solo después los archivos de Storage.
 * Si falla la base, no se borró ningún archivo; si falla el borrado de un
 * archivo que ya no referencia nadie, queda un huérfano en Storage — un
 * desperdicio, no un dato inconsistente.
 */
const eliminarContenidoSchema = z.object({
  contentId: z.string().min(1, "Lección inválida"),
});

export type ResultadoEliminarContenido =
  | { success: true; vistasBorradas: number }
  | { success: false; error: string };

export async function eliminarContenido(
  _prevState: ResultadoEliminarContenido | null,
  formData: FormData
): Promise<ResultadoEliminarContenido> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede eliminar lecciones." };
  }

  const parsed = eliminarContenidoSchema.safeParse({ contentId: formData.get("contentId") });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const contenido = await prisma.contents.findUnique({
    where: { id: parsed.data.contentId },
    include: {
      course: true,
      documentos: { select: { archivo: true } },
      _count: { select: { vistos: true } },
    },
  });

  if (!contenido) {
    return { success: false, error: "Esta lección no existe." };
  }

  // La comprobación que sostiene la historia: una lección la borra el dueño
  // de su curso. Sin esto, conocer un id bastaría para vaciarle el curso a
  // otro docente.
  if (contenido.course.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no te pertenece." };
  }

  const archivos = contenido.documentos.map((documento) => documento.archivo);
  const vistasBorradas = contenido._count.vistos;

  try {
    await prisma.$transaction([
      prisma.contentViews.deleteMany({ where: { contentId: contenido.id } }),
      prisma.documents.deleteMany({ where: { contentId: contenido.id } }),
      prisma.contents.delete({ where: { id: contenido.id } }),
    ]);
  } catch (error) {
    console.error("Error eliminando la lección:", error);
    return { success: false, error: "No se pudo eliminar la lección. Intenta de nuevo." };
  }

  for (const archivo of archivos) {
    await eliminarDocumentoDeStorage(archivo).catch((error) => {
      console.error("No se pudo borrar un documento de la lección de Storage:", error);
    });
  }

  revalidatePath(`/tutor/cursos/${contenido.courseId}`);
  revalidatePath(`/tutor/cursos/${contenido.courseId}/seguimiento`);
  revalidatePath(`/estudiante/cursos/${contenido.courseId}`);
  revalidatePath("/estudiante");

  return { success: true, vistasBorradas };
}
