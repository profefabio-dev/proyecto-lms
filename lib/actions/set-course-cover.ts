"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { esPortadaDeBiblioteca, rutaDePortada } from "@/lib/portadas";
import {
  MAX_TAMANO_IMAGEN_BYTES,
  eliminarImagenCursoDeStorage,
  esTipoImagenPermitido,
  pathDeImagenCursoSubida,
  subirImagenCursoAStorage,
} from "@/lib/supabase/storage";

const esquemaBase = z.object({
  courseId: z.string().min(1),
});

type Resultado = { success: true; imagen: string } | { success: false; error: string };

/**
 * US58 / US65 — cambiar la portada de un curso ya creado (01/12/2026 -> 25/12/2026).
 *
 * Acepta dos fuentes seguras:
 *   1. **Una imagen propia subida por el tutor** (`imagenArchivo`), validada
 *      en tipo (JPG, PNG, WEBP) y tamaño (máx. 5 MB) y almacenada en el bucket
 *      propio de Supabase Storage (`imagenes-cursos`). Si falla el guardado en
 *      base de datos, se borra el archivo recién subido para no dejar basura.
 *   2. **Una portada de la biblioteca** (`portadaBiblioteca`), comprobada
 *      contra `esPortadaDeBiblioteca`.
 *
 * **La portada anterior se borra si era una subida nuestra** (26/12/2026),
 * nunca si era de la biblioteca ni una URL externa: ver
 * `pathDeImagenCursoSubida`.
 *
 * **Nunca acepta una URL libre escrita por texto:** permitir URLs externas
 * abriría la puerta a servir contenido de terceros sin control dentro de una
 * plataforma para menores de edad.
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

  const parsed = esquemaBase.safeParse({
    courseId: formData.get("courseId"),
  });

  if (!parsed.success) {
    return { success: false, error: "Datos inválidos." };
  }

  // El curso tiene que ser suyo. Se comprueba en el servidor **antes** de
  // subir nada a Storage: ocultar un control no es una restricción y alguien
  // sin permiso no debe poder escribir en el bucket.
  const curso = await prisma.courses.findUnique({
    where: { id: parsed.data.courseId },
    // `imagen` se trae para poder borrar la anterior si era una subida
    // nuestra. Ver el final de esta accion.
    select: { tutorId: true, imagen: true },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "No puedes cambiar la portada de un curso ajeno." };
  }

  const archivoImagen = formData.get("imagenArchivo");
  let nuevaImagen: string;
  let pathImagenSubida: string | null = null;

  if (archivoImagen instanceof File && archivoImagen.size > 0) {
    if (!esTipoImagenPermitido(archivoImagen.type)) {
      return { success: false, error: "Solo se permiten imágenes JPG, PNG o WEBP." };
    }

    if (archivoImagen.size > MAX_TAMANO_IMAGEN_BYTES) {
      return { success: false, error: "La imagen no puede superar los 5 MB." };
    }

    try {
      const subida = await subirImagenCursoAStorage(archivoImagen);
      nuevaImagen = subida.url;
      pathImagenSubida = subida.path;
    } catch (error) {
      console.error("Error subiendo imagen de portada a Storage:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "No se pudo subir la imagen.",
      };
    }
  } else {
    const portada = formData.get("portadaBiblioteca");
    if (typeof portada !== "string" || !esPortadaDeBiblioteca(portada)) {
      return { success: false, error: "Esa portada no existe en la biblioteca." };
    }
    nuevaImagen = rutaDePortada(portada);
  }

  try {
    await prisma.courses.update({
      where: { id: parsed.data.courseId },
      data: { imagen: nuevaImagen },
    });
  } catch (error) {
    if (pathImagenSubida) {
      await eliminarImagenCursoDeStorage(pathImagenSubida);
    }
    console.error("Error cambiando la portada del curso:", error);
    return { success: false, error: "No se pudo cambiar la portada. Intenta de nuevo." };
  }

  // La portada anterior, si era un archivo que subimos nosotros, se borra
  // ahora (26/12/2026). Sin esto cada cambio dejaba el archivo viejo en el
  // bucket para siempre: con 5 MB por imagen y el plan gratuito de Supabase
  // en 1 GB, eso se nota tarde y de golpe.
  //
  // **Va despues del update y es best-effort a proposito.** Si se borrara
  // antes y el guardado fallara, el curso se quedaria apuntando a un archivo
  // que ya no existe — se pierde la portada de verdad. Y si el borrado falla,
  // el peor caso es un archivo huerfano, que no es razon para decirle al
  // docente que su cambio no se guardo, porque si se guardo.
  const pathAnterior = pathDeImagenCursoSubida(curso.imagen);

  if (pathAnterior && pathAnterior !== pathImagenSubida) {
    try {
      await eliminarImagenCursoDeStorage(pathAnterior);
    } catch (error) {
      console.error("No se pudo borrar la portada anterior de Storage:", error);
    }
  }

  revalidatePath("/");
  revalidatePath("/tutor");
  revalidatePath("/tutor/cursos");
  revalidatePath(`/tutor/cursos/${parsed.data.courseId}`);
  revalidatePath("/tutor/catalogo");
  revalidatePath("/estudiante");

  return { success: true, imagen: nuevaImagen };
}
