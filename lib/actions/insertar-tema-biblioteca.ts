"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Rol, TipoContenido, TipoEntrega } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { buscarTemaPorId, temaYaEstaEnCurso } from "@/lib/biblioteca-temas";
import { terminoRepetido } from "@/lib/glosario";

/**
 * US68 (26/12/2026) — inserta una cápsula / tema completo de la Biblioteca de
 * Temas en un curso del tutor (por clic o arrastrando y soltando).
 *
 * Seguridad y garantías:
 *   1. Solo un `TUTOR` autenticado y dueño del curso (`curso.tutorId === usuarioActual.id`).
 *   2. `temaId` se valida contra la lista cerrada `BIBLIOTECA_TEMAS`: el cliente
 *      nunca puede inyectar contenido arbitrario por esta vía.
 *   3. Si se indica `seccionDestinoId`, se verifica que pertenezca al mismo curso;
 *      si viene vacío/`null`, crea un nuevo bloque temático con el color e ícono
 *      del tema (US64).
 *   4. Todo queda clonado como material propio del curso (100 % editable).
 *   5. Los términos del glosario se filtran con `terminoRepetido` (US54) para no
 *      duplicar nunca palabras que el curso ya tenga.
 */

const insertarTemaSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  temaId: z.string().min(1, "Tema inválido"),
  seccionDestinoId: z.string().nullable().optional(),
  posicionBloque: z.number().int().min(0).nullable().optional(),
});

export type ResumenInsercionTema = {
  seccionId: string;
  numeroBloque: number;
  temaTitulo: string;
  bloqueTitulo: string;
  bloqueNuevo: boolean;
  ubicacionTexto: string;
  leccionesCreadas: number;
  titulosLecciones: string[];
  actividadCreada: boolean;
  actividadTitulo: string | null;
  quizCreado: boolean;
  quizTitulo: string | null;
  terminosAgregados: number;
};

export type ResultadoInsertarTema =
  | { success: true; resumen: ResumenInsercionTema }
  | { success: false; error: string };

export async function insertarTemaBiblioteca(entrada: {
  courseId: string;
  temaId: string;
  seccionDestinoId?: string | null;
  posicionBloque?: number | null;
}): Promise<ResultadoInsertarTema> {
  const parsed = insertarTemaSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, temaId } = parsed.data;
  const seccionDestinoPedida = parsed.data.seccionDestinoId?.trim() || null;
  const posicionBloquePedida = parsed.data.posicionBloque ?? null;

  const tema = buscarTemaPorId(temaId);
  if (!tema) {
    return { success: false, error: "Este tema no existe en la biblioteca." };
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
    return { success: false, error: "Solo un tutor puede agregar temas a un curso." };
  }

  const curso = await prisma.courses.findUnique({
    where: { id: courseId },
    select: { id: true, tutorId: true },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    return { success: false, error: "Este curso no existe o no te pertenece." };
  }

  let seccionDestinoExistente: { id: string; titulo: string } | null = null;
  if (seccionDestinoPedida) {
    const encontrada = await prisma.secciones.findUnique({
      where: { id: seccionDestinoPedida },
      select: { id: true, titulo: true, courseId: true },
    });

    if (!encontrada || encontrada.courseId !== courseId) {
      return { success: false, error: "El bloque destino no existe en este curso." };
    }
    seccionDestinoExistente = { id: encontrada.id, titulo: encontrada.titulo };
  }

  try {
    const [
      seccionesCurso,
      contenidosCurso,
      ultimaActividad,
      ultimoQuiz,
      glosarioActual,
    ] = await Promise.all([
      prisma.secciones.findMany({
        where: { courseId },
        orderBy: { orden: "asc" },
        select: { id: true, titulo: true, orden: true },
      }),
      prisma.contents.findMany({
        where: { courseId },
        orderBy: { orden: "desc" },
        select: { titulo: true, orden: true },
      }),
      prisma.actividades.findFirst({
        where: { courseId },
        orderBy: { orden: "desc" },
        select: { orden: true },
      }),
      prisma.quizzes.findFirst({
        where: { courseId },
        orderBy: { orden: "desc" },
        select: { orden: true },
      }),
      prisma.glosario.findMany({
        where: { courseId },
        select: { termino: true },
      }),
    ]);

    // Regla 9: la prevención de duplicados se exige también en el servidor,
    // no solo deshabilitando la tarjeta en la interfaz.
    if (
      temaYaEstaEnCurso(tema, {
        titulosBloques: seccionesCurso.map((s) => s.titulo),
        titulosLecciones: contenidosCurso.map((c) => c.titulo),
      })
    ) {
      return {
        success: false,
        error: `El tema «${tema.titulo}» ya está incluido en este curso. No se agregó de nuevo para evitar duplicados.`,
      };
    }

    const ultimoContenido = contenidosCurso[0] ?? null;

    const existentes = glosarioActual.map((g) => g.termino);
    const terminosNuevos: { termino: string; definicion: string }[] = [];
    for (const item of tema.glosario) {
      if (
        !terminoRepetido(item.termino, existentes) &&
        !terminoRepetido(
          item.termino,
          terminosNuevos.map((t) => t.termino)
        )
      ) {
        terminosNuevos.push(item);
      }
    }

    const resumen = await prisma.$transaction(async (tx) => {
      let seccionId: string;
      let bloqueTitulo: string;
      let bloqueNuevo = false;
      let numeroBloque = 1;
      let ubicacionTexto = "";

      if (seccionDestinoExistente) {
        seccionId = seccionDestinoExistente.id;
        bloqueTitulo = seccionDestinoExistente.titulo;
        const idxExistente = seccionesCurso.findIndex((s) => s.id === seccionDestinoExistente.id);
        numeroBloque = idxExistente >= 0 ? idxExistente + 1 : 1;
        const numTxt = String(numeroBloque).padStart(2, "0");
        ubicacionTexto = `como subtemas dentro del Tema ${numTxt} («${bloqueTitulo}»)`;
      } else {
        const totalPrevio = seccionesCurso.length;
        const indiceInsercion =
          posicionBloquePedida === null
            ? totalPrevio
            : Math.max(0, Math.min(posicionBloquePedida, totalPrevio));

        // Si el docente eligió insertar al comienzo o entre dos bloques,
        // normalizamos el `orden` contiguo de los bloques existentes para
        // abrir exactamente la ranura elegida sin desordenar nada.
        if (indiceInsercion < totalPrevio) {
          for (let i = 0; i < totalPrevio; i += 1) {
            const nuevoOrden = i < indiceInsercion ? i : i + 1;
            if (seccionesCurso[i].orden !== nuevoOrden) {
              await tx.secciones.update({
                where: { id: seccionesCurso[i].id },
                data: { orden: nuevoOrden },
              });
            }
          }
        }

        const ordenNuevo =
          indiceInsercion < totalPrevio
            ? indiceInsercion
            : totalPrevio === 0
              ? 0
              : Math.max(totalPrevio, seccionesCurso[totalPrevio - 1].orden + 1);

        const creada = await tx.secciones.create({
          data: {
            courseId,
            titulo: tema.titulo,
            orden: ordenNuevo,
            esActual: totalPrevio === 0,
            color: tema.colorBloque,
            icono: tema.iconoBloque,
          },
          select: { id: true, titulo: true },
        });
        seccionId = creada.id;
        bloqueTitulo = creada.titulo;
        bloqueNuevo = true;
        numeroBloque = indiceInsercion + 1;
        const numTxt = String(numeroBloque).padStart(2, "0");
        if (totalPrevio === 0) {
          ubicacionTexto = `como Tema ${numTxt}`;
        } else if (indiceInsercion === 0) {
          ubicacionTexto = `al comienzo (Tema ${numTxt})`;
        } else if (indiceInsercion === totalPrevio) {
          ubicacionTexto = `al final (Tema ${numTxt})`;
        } else {
          ubicacionTexto = `como Tema ${numTxt}`;
        }
      }

      let ordenContenido = (ultimoContenido?.orden ?? -1) + 1;
      for (const leccion of tema.lecciones) {
        await tx.contents.create({
          data: {
            courseId,
            seccionId,
            titulo: leccion.titulo,
            descripcion: leccion.descripcion,
            tipo: leccion.tipo as TipoContenido,
            contenido: leccion.contenido,
            orden: ordenContenido,
            visible: true,
          },
        });
        ordenContenido += 1;
      }

      let actividadCreada = false;
      if (tema.actividad) {
        await tx.actividades.create({
          data: {
            courseId,
            seccionId,
            titulo: tema.actividad.titulo,
            descripcion: tema.actividad.descripcion,
            instrucciones: tema.actividad.instrucciones,
            puntajeMaximo: tema.actividad.puntajeMaximo,
            tipoEntrega: TipoEntrega.AMBOS,
            visible: true,
            orden: (ultimaActividad?.orden ?? -1) + 1,
          },
        });
        actividadCreada = true;
      }

      let quizCreado = false;
      if (tema.quiz) {
        const quiz = await tx.quizzes.create({
          data: {
            courseId,
            seccionId,
            titulo: tema.quiz.titulo,
            descripcion: tema.quiz.descripcion,
            intentosMaximos: tema.quiz.intentosMaximos,
            visible: true,
            orden: (ultimoQuiz?.orden ?? -1) + 1,
          },
          select: { id: true },
        });

        for (let i = 0; i < tema.quiz.preguntas.length; i += 1) {
          const preg = tema.quiz.preguntas[i];
          const preguntaCreada = await tx.preguntasQuiz.create({
            data: {
              quizId: quiz.id,
              enunciado: preg.enunciado,
              orden: i,
            },
            select: { id: true },
          });

          for (let j = 0; j < preg.opciones.length; j += 1) {
            const opc = preg.opciones[j];
            await tx.opcionesQuiz.create({
              data: {
                preguntaId: preguntaCreada.id,
                texto: opc.texto,
                esCorrecta: opc.esCorrecta,
                orden: j,
              },
            });
          }
        }
        quizCreado = true;
      }

      for (const item of terminosNuevos) {
        await tx.glosario.create({
          data: {
            courseId,
            termino: item.termino,
            definicion: item.definicion,
          },
        });
      }

      return {
        seccionId,
        numeroBloque,
        temaTitulo: tema.titulo,
        bloqueTitulo,
        bloqueNuevo,
        ubicacionTexto,
        leccionesCreadas: tema.lecciones.length,
        titulosLecciones: tema.lecciones.map((l) => l.titulo),
        actividadCreada,
        actividadTitulo: tema.actividad?.titulo ?? null,
        quizCreado,
        quizTitulo: tema.quiz?.titulo ?? null,
        terminosAgregados: terminosNuevos.length,
      };
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}/glosario`);

    return { success: true, resumen };
  } catch (error) {
    console.error("Error insertando tema de biblioteca:", error);
    return {
      success: false,
      error: "No se pudo insertar el tema en el curso. Intenta de nuevo.",
    };
  }
}
