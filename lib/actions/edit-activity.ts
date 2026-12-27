"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * US73 — Edición completa de una actividad/tarea ya creada (26/12/2026).
 *
 * Hasta hoy el Tutor solo podía ajustar la ventana de fechas
 * (`editarVentanaDeActividad`), pero no corregir el título, la descripción,
 * las instrucciones, el puntaje máximo ni el tipo de entrega. Aquí se habilita
 * editar esos campos conservando las mismas validaciones de `crearActividad`,
 * verificando pertenencia en el servidor (Regla 9) y devolviendo `valores`
 * ante cualquier error para no borrar lo escrito (Regla 22).
 */
const editarActividadSchema = z.object({
  actividadId: z.string().min(1, "Actividad inválida"),
  titulo: z.string().trim().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().trim().optional(),
  instrucciones: z.string().trim().min(10, "Escribe al menos 10 caracteres en las instrucciones"),
  puntajeMaximo: z.coerce
    .number()
    .int("El puntaje máximo debe ser un número entero")
    .min(1, "El puntaje máximo debe ser al menos 1")
    .max(1000, "El puntaje máximo no puede pasar de 1000"),
  tipoEntrega: z.enum(["AMBOS", "SOLO_TEXTO", "SOLO_ARCHIVO"]),
});

const CAMPOS = [
  "titulo",
  "descripcion",
  "instrucciones",
  "puntajeMaximo",
  "tipoEntrega",
] as const;

export type ResultadoEditarActividad = ResultadoDeFormulario;

export async function editarActividad(
  _prevState: ResultadoEditarActividad | null,
  formData: FormData
): Promise<ResultadoEditarActividad> {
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
      error: "Solo un tutor puede editar actividades.",
      valores,
    };
  }

  const parsed = editarActividadSchema.safeParse({
    actividadId: formData.get("actividadId"),
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    instrucciones: formData.get("instrucciones"),
    puntajeMaximo: formData.get("puntajeMaximo"),
    tipoEntrega: formData.get("tipoEntrega"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const { actividadId, titulo, descripcion, instrucciones, puntajeMaximo, tipoEntrega } = parsed.data;

  const actividad = await prisma.actividades.findUnique({
    where: { id: actividadId },
    include: { course: true },
  });

  if (!actividad || actividad.course.tutorId !== usuarioActual.id) {
    return {
      success: false,
      error: "Esta actividad no existe o no te pertenece.",
      valores,
    };
  }

  try {
    await prisma.actividades.update({
      where: { id: actividadId },
      data: {
        titulo,
        descripcion: descripcion || null,
        instrucciones,
        puntajeMaximo,
        tipoEntrega,
      },
    });

    revalidatePath(`/tutor/cursos/${actividad.courseId}/actividades/${actividadId}`);
    revalidatePath(`/tutor/cursos/${actividad.courseId}`);
    revalidatePath(`/tutor/cursos/${actividad.courseId}/estudio`);
    revalidatePath(`/estudiante/cursos/${actividad.courseId}`);

    return { success: true };
  } catch (error) {
    console.error("Error editando actividad:", error);
    return {
      success: false,
      error: "No se pudieron guardar los cambios de la tarea. Intenta de nuevo.",
      valores,
    };
  }
}
