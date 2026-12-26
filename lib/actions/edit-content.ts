"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol, TipoContenido } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";
import { esUrlDeYoutubeValida } from "@/lib/youtube";
import {
  esTipoDocumentoPermitido,
  subirDocumentoAStorage,
  eliminarDocumentoDeStorage,
  MAX_TAMANO_DOCUMENTO_BYTES,
} from "@/lib/supabase/storage";

/**
 * OP06: el docente reportó que no había forma de corregir un contenido ya
 * publicado (título, descripción, ni el video/texto/documento en sí) — solo
 * se podía crear, reordenar, ocultar o mover de sección.
 *
 * El tipo de un contenido (VIDEO/TEXTO/DOCUMENTO) nunca cambia al editar: se
 * toma del contenido existente en la base de datos, nunca de lo que mande el
 * formulario, así que no hay forma de "convertir" un video en documento
 * enviando el campo equivocado. Según ese tipo se exige un campo de cuerpo
 * distinto: `url` (video), `contenido` (texto) o `archivo` (documento,
 * opcional — si no se adjunta uno nuevo, se conserva el actual).
 *
 * Misma lección de rendimiento que `moverSeccion` (12/09/2026): el contenido
 * y su curso se piden en una sola consulta con `include`, no dos por
 * separado.
 */
const datosBaseSchema = z.object({
  contentId: z.string().min(1, "Contenido inválido"),
  titulo: z.string().trim().min(2, "El título es obligatorio"),
  descripcion: z.string().trim().optional(),
});

/** Lo que se le devuelve al usuario si algo falla — ver `lib/formulario.ts`. */
const CAMPOS = [
  "titulo",
  "descripcion",
  "contenido",
  "url",
] as const;

type ResultadoEditarContenido = ResultadoDeFormulario;

export async function editarContenido(
  _prevState: ResultadoEditarContenido | null,
  formData: FormData
): Promise<ResultadoEditarContenido> {
  // Si algo falla, el formulario vuelve con lo escrito (02/12/2026).
  const valores = loQueEscribio(formData, CAMPOS);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      error: "Debes iniciar sesión para realizar esta acción.",
      valores,
    };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return {
      success: false,
      error: "Solo un tutor puede editar contenido.",
      valores,
    };
  }

  const parsedBase = datosBaseSchema.safeParse({
    contentId: formData.get("contentId"),
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
  });

  if (!parsedBase.success) {
    return {
      success: false,
      error: parsedBase.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { contentId, titulo, descripcion } = parsedBase.data;

  const contenido = await prisma.contents.findUnique({
    where: { id: contentId },
    include: { course: true, documentos: true },
  });

  if (!contenido) {
    return {
      success: false,
      error: "Este contenido no existe.",
      valores,
    };
  }

  if (contenido.course.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Este curso no te pertenece.",
      valores,
    };
  }

  if (contenido.tipo === TipoContenido.VIDEO) {
    const parsedUrl = z
      .string()
      .trim()
      .url("La URL no es válida")
      .refine(esUrlDeYoutubeValida, {
        message: "Debe ser un enlace de YouTube válido (youtube.com o youtu.be)",
      })
      .safeParse(formData.get("url"));

    if (!parsedUrl.success) {
      return {
        success: false,
        error: parsedUrl.error.issues[0]?.message ?? "URL inválida.",
        valores,
      };
    }

    try {
      await prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null, contenido: parsedUrl.data },
      });

      revalidatePath(`/tutor/cursos/${contenido.courseId}`);
      revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
      revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

      return { success: true };
    } catch (error) {
      console.error("Error editando contenido de video:", error);
      return {
        success: false,
        error: "No se pudo guardar el video. Intenta de nuevo.",
        valores,
      };
    }
  }

  if (contenido.tipo === TipoContenido.TEXTO) {
    const parsedTexto = z
      .string()
      .trim()
      .min(2, "El contenido es obligatorio")
      .safeParse(formData.get("contenido"));

    if (!parsedTexto.success) {
      return {
        success: false,
        error: parsedTexto.error.issues[0]?.message ?? "Datos inválidos.",
        valores,
      };
    }

    try {
      await prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null, contenido: parsedTexto.data },
      });

      revalidatePath(`/tutor/cursos/${contenido.courseId}`);
      revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
      revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

      return { success: true };
    } catch (error) {
      console.error("Error editando contenido de texto:", error);
      return {
        success: false,
        error: "No se pudo guardar el contenido. Intenta de nuevo.",
        valores,
      };
    }
  }

  // US45: los dos tipos nuevos reusan los mismos campos del formulario que
  // los de arriba — ENLACE la `url` (sin exigir YouTube) y CODIGO el
  // `contenido` (donde viaja el lenguaje junto al código, ver
  // `lib/code-content.ts`). Van ANTES del bloque de DOCUMENTO a propósito:
  // ese bloque es el caso por defecto y, sin estas dos ramas, editar un
  // enlace habría entrado por la lógica de archivos de Storage.
  if (contenido.tipo === TipoContenido.ENLACE) {
    const parsedUrl = z
      .string()
      .trim()
      .url("La URL no es válida")
      .refine((valor) => valor.startsWith("http://") || valor.startsWith("https://"), {
        message: "La dirección debe empezar por http:// o https://",
      })
      .safeParse(formData.get("url"));

    if (!parsedUrl.success) {
      return {
        success: false,
        error: parsedUrl.error.issues[0]?.message ?? "URL inválida.",
        valores,
      };
    }

    try {
      await prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null, contenido: parsedUrl.data },
      });

      revalidatePath(`/tutor/cursos/${contenido.courseId}`);
      revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
      revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

      return { success: true };
    } catch (error) {
      console.error("Error editando contenido de enlace:", error);
      return {
        success: false,
        error: "No se pudo guardar el enlace. Intenta de nuevo.",
        valores,
      };
    }
  }

  if (contenido.tipo === TipoContenido.CODIGO) {
    // Sin `trim()`: la sangría del principio es parte del código.
    const parsedCodigo = z
      .string()
      .min(2, "El código es obligatorio")
      .safeParse(formData.get("contenido"));

    if (!parsedCodigo.success) {
      return {
        success: false,
        error: parsedCodigo.error.issues[0]?.message ?? "Datos inválidos.",
        valores,
      };
    }

    try {
      await prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null, contenido: parsedCodigo.data },
      });

      revalidatePath(`/tutor/cursos/${contenido.courseId}`);
      revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
      revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

      return { success: true };
    } catch (error) {
      console.error("Error editando contenido de código:", error);
      return {
        success: false,
        error: "No se pudo guardar el código. Intenta de nuevo.",
        valores,
      };
    }
  }

  // TipoContenido.DOCUMENTO: el archivo nuevo es opcional — si no llega
  // ninguno, se guardan solo título y descripción, sin tocar Storage.
  const archivo = formData.get("archivo");
  const hayArchivoNuevo = archivo instanceof File && archivo.size > 0;

  if (!hayArchivoNuevo) {
    try {
      await prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null },
      });

      revalidatePath(`/tutor/cursos/${contenido.courseId}`);
      revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
      revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

      return { success: true };
    } catch (error) {
      console.error("Error editando contenido de documento:", error);
      return {
        success: false,
        error: "No se pudo guardar. Intenta de nuevo.",
        valores,
      };
    }
  }

  if (!esTipoDocumentoPermitido(archivo.type)) {
    return {
      success: false,
      error: "Solo se permiten archivos PDF o Word (.doc, .docx).",
      valores,
    };
  }

  if (archivo.size > MAX_TAMANO_DOCUMENTO_BYTES) {
    return {
      success: false,
      error: "El archivo no puede superar los 10 MB.",
      valores,
    };
  }

  const documentoActual = contenido.documentos[0];
  let nuevoPath: string;

  try {
    const subida = await subirDocumentoAStorage(contenido.courseId, archivo);
    nuevoPath = subida.path;
  } catch (error) {
    console.error("Error subiendo el nuevo documento a Storage:", error);
    return {
      success: false,
      valores,
      error: error instanceof Error ? error.message : "No se pudo subir el archivo.",
    };
  }

  try {
    await prisma.$transaction([
      prisma.contents.update({
        where: { id: contentId },
        data: { titulo, descripcion: descripcion || null, contenido: nuevoPath },
      }),
      ...(documentoActual
        ? [
            prisma.documents.update({
              where: { id: documentoActual.id },
              data: { archivo: nuevoPath, nombre: archivo.name, tipo: archivo.type },
            }),
          ]
        : [
            prisma.documents.create({
              data: { contentId, archivo: nuevoPath, nombre: archivo.name, tipo: archivo.type },
            }),
          ]),
    ]);
  } catch (error) {
    // La base de datos no llegó a apuntar al archivo nuevo — se borra ese
    // archivo recién subido (rollback) y se deja el anterior intacto.
    await eliminarDocumentoDeStorage(nuevoPath);
    console.error("Error editando contenido de documento:", error);
    return {
      success: false,
      error: "No se pudo guardar el documento. Intenta de nuevo.",
      valores,
    };
  }

  // La base de datos ya apunta al archivo nuevo; recién ahora se borra el
  // anterior — si esto falla, queda un archivo huérfano en Storage sin
  // ninguna referencia (no un dato inconsistente), así que no debe deshacer
  // el guardado que ya se completó correctamente.
  if (documentoActual) {
    await eliminarDocumentoDeStorage(documentoActual.archivo).catch((error) => {
      console.error("No se pudo borrar el documento anterior de Storage:", error);
    });
  }

  revalidatePath(`/tutor/cursos/${contenido.courseId}`);
  revalidatePath(`/tutor/cursos/${contenido.courseId}/estudio`);
  revalidatePath(`/estudiante/cursos/${contenido.courseId}`);

  return { success: true };
}
