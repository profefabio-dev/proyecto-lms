"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { copiarDocumentoEnStorage, eliminarDocumentoDeStorage } from "@/lib/supabase/storage";

/**
 * Ola 2 — Paso 4: Duplicar un Tema dentro del mismo curso o copiarlo completo
 * a otro curso del mismo Tutor.
 *
 * Garantías de seguridad e integridad (mismo estándar que US47):
 *   1. Solo un `TUTOR` autenticado dueño del curso origen Y del curso destino.
 *   2. Los documentos adjuntos en Storage se duplican ANTES de abrir la
 *      transacción (con borrado compensatorio si falla la BD): así borrar el
 *      tema original jamás deja enlaces rotos en la copia.
 *   3. Las actividades copiadas nacen con `fechaLimite: null` (para que no
 *      nazcan vencidas en el otro grupo o periodo) y jamás se copian entregas,
 *      calificaciones ni intentos de estudiantes.
 */

const duplicarTemaSchema = z.object({
  seccionId: z.string().min(1, "Tema inválido"),
  cursoDestinoId: z.string().nullable().optional(),
});

export type ResultadoDuplicarTema =
  | {
      success: true;
      nuevaSeccionId: string;
      cursoDestinoId: string;
      cursoDestinoTitulo: string;
      esOtroCurso: boolean;
      tituloCreado: string;
      subtemasCopiados: number;
      actividadesCopiadas: number;
      evaluacionesCopiadas: number;
    }
  | { success: false; error: string };

export async function duplicarOCopiarTema(entrada: {
  seccionId: string;
  cursoDestinoId?: string | null;
}): Promise<ResultadoDuplicarTema> {
  const parsed = duplicarTemaSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });
  if (!usuarioActual || usuarioActual.rol !== Rol.TUTOR) {
    return { success: false, error: "Solo un tutor puede duplicar o copiar temas." };
  }

  const origen = await prisma.secciones.findUnique({
    where: { id: parsed.data.seccionId },
    include: {
      course: { select: { id: true, titulo: true, tutorId: true } },
      contenidos: {
        orderBy: { orden: "asc" },
        include: { documentos: true },
      },
      actividades: { orderBy: { orden: "asc" } },
      quizzes: {
        orderBy: { orden: "asc" },
        include: {
          preguntas: {
            orderBy: { orden: "asc" },
            include: { opciones: { orderBy: { orden: "asc" } } },
          },
        },
      },
    },
  });

  if (!origen || origen.course.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este tema no existe o no te pertenece." };
  }

  const destinoPedido = parsed.data.cursoDestinoId?.trim() || null;
  const esOtroCurso = destinoPedido !== null && destinoPedido !== origen.courseId;

  let cursoDestino = { id: origen.course.id, titulo: origen.course.titulo };
  if (esOtroCurso && destinoPedido) {
    const encontrado = await prisma.courses.findUnique({
      where: { id: destinoPedido },
      select: { id: true, titulo: true, tutorId: true },
    });

    // Regla 9: jamás permitir copiar un tema hacia un curso que no pertenezca al mismo tutor.
    if (!encontrado || encontrado.tutorId !== usuarioActual.id) {
      return { success: false, error: "El curso de destino no existe o no te pertenece." };
    }
    cursoDestino = { id: encontrado.id, titulo: encontrado.titulo };
  }

  // Duplicar archivos de Storage antes de la transacción de base de datos.
  const copiadosStorage: string[] = [];
  const pathNuevoPorOriginal = new Map<string, string>();

  try {
    for (const contenido of origen.contenidos) {
      for (const documento of contenido.documentos) {
        const { path } = await copiarDocumentoEnStorage(documento.archivo, usuarioActual.id);
        pathNuevoPorOriginal.set(documento.archivo, path);
        copiadosStorage.push(path);
      }
    }
  } catch (error) {
    await Promise.all(copiadosStorage.map((path) => eliminarDocumentoDeStorage(path)));
    console.error("Error copiando documentos del tema:", error);
    return { success: false, error: "No se pudieron duplicar los archivos adjuntos del tema." };
  }

  try {
    const [seccionesDestino, ultimoContenido, ultimaActividad, ultimoQuiz] = await Promise.all([
      prisma.secciones.findMany({
        where: { courseId: cursoDestino.id },
        orderBy: { orden: "asc" },
        select: { id: true, orden: true },
      }),
      prisma.contents.findFirst({
        where: { courseId: cursoDestino.id },
        orderBy: { orden: "desc" },
        select: { orden: true },
      }),
      prisma.actividades.findFirst({
        where: { courseId: cursoDestino.id },
        orderBy: { orden: "desc" },
        select: { orden: true },
      }),
      prisma.quizzes.findFirst({
        where: { courseId: cursoDestino.id },
        orderBy: { orden: "desc" },
        select: { orden: true },
      }),
    ]);

    const tituloCreado = esOtroCurso ? origen.titulo : `${origen.titulo} (copia)`;

    const nuevaSeccion = await prisma.$transaction(async (tx) => {
      let ordenNuevaSeccion: number;

      if (!esOtroCurso) {
        // Duplicado en el mismo curso: aparece inmediatamente debajo del original.
        const idxOrigen = seccionesDestino.findIndex((s) => s.id === origen.id);
        const indiceInsercion = idxOrigen >= 0 ? idxOrigen + 1 : seccionesDestino.length;

        for (let i = 0; i < seccionesDestino.length; i += 1) {
          const nuevoOrden = i < indiceInsercion ? i : i + 1;
          if (seccionesDestino[i].orden !== nuevoOrden) {
            await tx.secciones.update({
              where: { id: seccionesDestino[i].id },
              data: { orden: nuevoOrden },
            });
          }
        }
        ordenNuevaSeccion = indiceInsercion;
      } else {
        const total = seccionesDestino.length;
        ordenNuevaSeccion =
          total === 0 ? 0 : Math.max(total, seccionesDestino[total - 1].orden + 1);
      }

      const creada = await tx.secciones.create({
        data: {
          courseId: cursoDestino.id,
          titulo: tituloCreado,
          orden: ordenNuevaSeccion,
          estado: origen.estado,
          esActual: esOtroCurso && seccionesDestino.length === 0,
          color: origen.color,
          icono: origen.icono,
        },
        select: { id: true },
      });

      let ordenContenido = (ultimoContenido?.orden ?? -1) + 1;
      for (const contenido of origen.contenidos) {
        const nuevoContenido = await tx.contents.create({
          data: {
            courseId: cursoDestino.id,
            seccionId: creada.id,
            titulo: contenido.titulo,
            descripcion: contenido.descripcion,
            tipo: contenido.tipo,
            contenido: contenido.contenido,
            orden: ordenContenido,
            visible: contenido.visible,
          },
          select: { id: true },
        });
        ordenContenido += 1;

        for (const doc of contenido.documentos) {
          const pathCopiado = pathNuevoPorOriginal.get(doc.archivo);
          if (pathCopiado) {
            await tx.documents.create({
              data: {
                contentId: nuevoContenido.id,
                nombre: doc.nombre,
                archivo: pathCopiado,
                tipo: doc.tipo,
              },
            });
          }
        }
      }

      let ordenActividad = (ultimaActividad?.orden ?? -1) + 1;
      for (const actividad of origen.actividades) {
        await tx.actividades.create({
          data: {
            courseId: cursoDestino.id,
            seccionId: creada.id,
            titulo: actividad.titulo,
            descripcion: actividad.descripcion,
            instrucciones: actividad.instrucciones,
            puntajeMaximo: actividad.puntajeMaximo,
            tipoEntrega: actividad.tipoEntrega,
            // Sin fecha límite para que la copia no nazca vencida (criterio US47).
            fechaLimite: null,
            visible: actividad.visible,
            orden: ordenActividad,
          },
        });
        ordenActividad += 1;
      }

      let ordenQuiz = (ultimoQuiz?.orden ?? -1) + 1;
      for (const quiz of origen.quizzes) {
        const nuevoQuiz = await tx.quizzes.create({
          data: {
            courseId: cursoDestino.id,
            seccionId: creada.id,
            titulo: quiz.titulo,
            descripcion: quiz.descripcion,
            intentosMaximos: quiz.intentosMaximos,
            visible: quiz.visible,
            orden: ordenQuiz,
          },
          select: { id: true },
        });
        ordenQuiz += 1;

        for (const pregunta of quiz.preguntas) {
          const nuevaPregunta = await tx.preguntasQuiz.create({
            data: {
              quizId: nuevoQuiz.id,
              enunciado: pregunta.enunciado,
              orden: pregunta.orden,
            },
            select: { id: true },
          });

          for (const opcion of pregunta.opciones) {
            await tx.opcionesQuiz.create({
              data: {
                preguntaId: nuevaPregunta.id,
                texto: opcion.texto,
                esCorrecta: opcion.esCorrecta,
                orden: opcion.orden,
              },
            });
          }
        }
      }

      return creada;
    });

    revalidatePath(`/tutor/cursos/${origen.courseId}`);
    revalidatePath(`/estudiante/cursos/${origen.courseId}`);
    if (esOtroCurso) {
      revalidatePath(`/tutor/cursos/${cursoDestino.id}`);
      revalidatePath(`/estudiante/cursos/${cursoDestino.id}`);
    }

    return {
      success: true,
      nuevaSeccionId: nuevaSeccion.id,
      cursoDestinoId: cursoDestino.id,
      cursoDestinoTitulo: cursoDestino.titulo,
      esOtroCurso,
      tituloCreado,
      subtemasCopiados: origen.contenidos.length,
      actividadesCopiadas: origen.actividades.length,
      evaluacionesCopiadas: origen.quizzes.length,
    };
  } catch (error) {
    await Promise.all(copiadosStorage.map((path) => eliminarDocumentoDeStorage(path)));
    console.error("Error duplicando/copiando tema:", error);
    return { success: false, error: "No se pudo copiar el tema. Intenta de nuevo." };
  }
}
