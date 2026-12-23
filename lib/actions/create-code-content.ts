"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol, TipoContenido } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { resolverBloqueDelMaterial } from "@/lib/bloque-para-material";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";
import { componerCodigo } from "@/lib/code-content";

/**
 * US45: el Tutor publica un fragmento de código (CODIGO).
 *
 * El lenguaje y el código se guardan juntos en `Contents.contenido` con el
 * formato de `lib/code-content.ts` — ver ahí por qué no hay una columna
 * nueva. El código NO se recorta con `trim()` en el cuerpo: la sangría del
 * principio es parte de lo que se quiere mostrar.
 */
const crearContenidoCodigoSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  seccionId: z.string().optional(),
  titulo: z.string().trim().min(2, "El título es obligatorio"),
  descripcion: z.string().trim().optional(),
  lenguaje: z.string().trim().max(30, "El nombre del lenguaje es demasiado largo").optional(),
  codigo: z.string().min(2, "El código es obligatorio"),
});

/** Lo que se le devuelve al usuario si algo falla — ver `lib/formulario.ts`. */
const CAMPOS = [
  "titulo",
  "descripcion",
  "lenguaje",
  "codigo",
] as const;

type ResultadoCrearContenidoCodigo = ResultadoDeFormulario<{ contenidoId: string }>;

export async function crearContenidoCodigo(
  _prevState: ResultadoCrearContenidoCodigo | null,
  formData: FormData
): Promise<ResultadoCrearContenidoCodigo> {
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
      error: "Solo un tutor puede publicar contenido.",
      valores,
    };
  }

  const parsed = crearContenidoCodigoSchema.safeParse({
    courseId: formData.get("courseId"),
    seccionId: formData.get("seccionId") || undefined,
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    lenguaje: formData.get("lenguaje") || undefined,
    codigo: formData.get("codigo"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { courseId, seccionId, titulo, descripcion, lenguaje, codigo } = parsed.data;

  const curso = await prisma.courses.findUnique({ where: { id: courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Este curso no existe o no te pertenece.",
      valores,
    };
  }

  try {
    // US64: ningún material queda sin bloque. Si el docente no eligió uno,
    // se resuelve solo —el bloque actual, el primero, o se crea el primero
    // si el curso todavía no tiene—. Ver lib/bloque-para-material.ts
    const bloque = await resolverBloqueDelMaterial(courseId, seccionId);

    if (!bloque.ok) {
      return { success: false, error: bloque.error, valores };
    }

    const totalContenidos = await prisma.contents.count({ where: { courseId } });

    const nuevoContenido = await prisma.contents.create({
      data: {
        courseId,
        titulo,
        descripcion: descripcion || null,
        tipo: TipoContenido.CODIGO,
        contenido: componerCodigo(lenguaje ?? "", codigo),
        orden: totalContenidos,
        seccionId: bloque.seccionId,
      },
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);

    return { success: true, contenidoId: nuevoContenido.id };
  } catch (error) {
    console.error("Error creando contenido de código:", error);
    return {
      success: false,
      error: "No se pudo publicar el código. Intenta de nuevo.",
      valores,
    };
  }
}
