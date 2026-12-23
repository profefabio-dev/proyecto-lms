"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { resolverBloqueDelMaterial } from "@/lib/bloque-para-material";
import { fechaDesdeCampoLocal } from "@/lib/zona-horaria";
import { cierreCoherente } from "@/lib/activity-submission";
import { loQueEscribio, type ResultadoDeFormulario } from "@/lib/formulario";

/**
 * El Tutor crea una actividad evaluable dentro de un curso suyo
 * (19/11/2026). Nace visible y al final de la lista, con el mismo criterio
 * de `orden` incremental que ya usan `crearSeccion` y los contenidos.
 *
 * `fechaLimite` es opcional a propósito: no todas las actividades tienen
 * plazo, y una fecha vacía no debe bloquear la creación. Cuando viene, se
 * interpreta en la zona horaria del servidor a partir de un campo
 * `datetime-local` del formulario.
 */
const crearActividadSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  seccionId: z.string().optional(),
  titulo: z.string().trim().min(3, "El título debe tener al menos 3 caracteres"),
  descripcion: z.string().trim().optional(),
  instrucciones: z.string().trim().min(10, "Escribe las instrucciones de la actividad"),
  puntajeMaximo: z.coerce
    .number()
    .int("El puntaje máximo debe ser un número entero")
    .min(1, "El puntaje máximo debe ser al menos 1")
    .max(1000, "El puntaje máximo no puede pasar de 1000"),
  fechaLimite: z.string().optional(),
  // US52 (25/11/2026): la fecha que de verdad cierra la entrega, y qué se
  // exige entregar. Las dos opcionales, con el mismo comportamiento de
  // siempre si no se usan — ver `lib/activity-submission.ts`.
  fechaCierre: z.string().optional(),
  tipoEntrega: z.enum(["AMBOS", "SOLO_TEXTO", "SOLO_ARCHIVO"]).optional(),
});

/**
 * Los campos que se le devuelven al docente cuando algo falla, para que no
 * tenga que volver a escribir las instrucciones completas. El mecanismo y
 * el porqué están en `lib/formulario.ts`.
 */
const CAMPOS = [
  "titulo",
  "descripcion",
  "instrucciones",
  "puntajeMaximo",
  "fechaLimite",
  "fechaCierre",
  "tipoEntrega",
  "seccionId",
] as const;

type ResultadoCrearActividad = ResultadoDeFormulario<{ actividadId: string }>;

export async function crearActividad(
  _prevState: ResultadoCrearActividad | null,
  formData: FormData
): Promise<ResultadoCrearActividad> {
  // Se lee antes que nada: todo `return` de error lo devuelve, para que el
  // formulario pueda volver a pintar lo que el docente escribió.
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
    return { success: false, error: "Solo un tutor puede crear actividades.", valores };
  }

  const parsed = crearActividadSchema.safeParse({
    courseId: formData.get("courseId"),
    seccionId: formData.get("seccionId") || undefined,
    titulo: formData.get("titulo"),
    descripcion: formData.get("descripcion") || undefined,
    instrucciones: formData.get("instrucciones"),
    puntajeMaximo: formData.get("puntajeMaximo") || 100,
    fechaLimite: formData.get("fechaLimite") || undefined,
    fechaCierre: formData.get("fechaCierre") || undefined,
    tipoEntrega: formData.get("tipoEntrega") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Datos inválidos.",
      valores,
    };
  }

  const {
    courseId,
    seccionId,
    titulo,
    descripcion,
    instrucciones,
    puntajeMaximo,
    fechaLimite,
    fechaCierre,
    tipoEntrega,
  } = parsed.data;

  const curso = await prisma.courses.findUnique({ where: { id: courseId } });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no existe o no te pertenece.", valores };
  }

  // US64: la actividad va dentro de un bloque, siempre. Si el docente no
  // eligió uno se resuelve solo, y una sección ajena al curso sigue sin
  // poder colarse por el formulario. Ver lib/bloque-para-material.ts
  const bloque = await resolverBloqueDelMaterial(courseId, seccionId);

  if (!bloque.ok) {
    return { success: false, error: bloque.error, valores };
  }

  // Las dos fechas se leen **como hora de Colombia** (01/12/2026). Antes
  // era `new Date(valor)` a secas, que interpreta una fecha sin zona en la
  // hora del servidor: en Vercel, UTC. El docente escribía las 11 de la
  // noche y se guardaban las 6 de la tarde. Ver `lib/zona-horaria.ts`.
  const fechaLeida = fechaDesdeCampoLocal(fechaLimite ?? "");

  if (fechaLeida === "invalida") {
    return { success: false, error: "La fecha límite no es válida.", valores };
  }

  const cierreLeido = fechaDesdeCampoLocal(fechaCierre ?? "");

  if (cierreLeido === "invalida") {
    return { success: false, error: "La fecha de cierre no es válida.", valores };
  }

  const fecha: Date | null = fechaLeida;
  const cierre: Date | null = cierreLeido;

  // Un cierre anterior al vencimiento dejaría una actividad en la que
  // entregar a tiempo ya es imposible. Se rechaza aquí, no después.
  if (!cierreCoherente({ fechaLimite: fecha, fechaCierre: cierre })) {
    return {
      success: false,
      error: "La fecha de cierre no puede ser anterior a la fecha límite.",
      valores,
    };
  }

  try {
    const totalActividades = await prisma.actividades.count({ where: { courseId } });

    const actividad = await prisma.actividades.create({
      data: {
        courseId,
        seccionId: bloque.seccionId,
        titulo,
        descripcion: descripcion || null,
        instrucciones,
        puntajeMaximo,
        fechaLimite: fecha,
        fechaCierre: cierre,
        tipoEntrega: tipoEntrega ?? "AMBOS",
        orden: totalActividades,
      },
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);

    return { success: true, actividadId: actividad.id };
  } catch (error) {
    console.error("Error creando actividad:", error);
    return {
      success: false,
      error: "No se pudo crear la actividad. Intenta de nuevo.",
      valores,
    };
  }
}
