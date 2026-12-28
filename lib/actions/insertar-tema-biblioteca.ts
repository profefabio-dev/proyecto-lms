"use server";

import { revalidatePath } from "next/cache";

import { aparienciaSinChoque } from "@/lib/bloques";
import { z } from "zod";
import { Rol, TipoContenido, TipoEntrega } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import {
  buscarTemaPorId,
  temaYaEstaEnCurso,
  type TemaBiblioteca,
} from "@/lib/biblioteca-temas";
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

const seleccionTemaSchema = z.object({
  indicesLecciones: z.array(z.number().int().min(0)).optional(),
  incluirActividad: z.boolean().optional(),
  incluirQuiz: z.boolean().optional(),
  incluirGlosario: z.boolean().optional(),
});

export type SeleccionTemaBiblioteca = z.infer<typeof seleccionTemaSchema>;

const insertarTemaSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  temaId: z.string().min(1, "Tema inválido"),
  seccionDestinoId: z.string().nullable().optional(),
  posicionBloque: z.number().int().min(0).nullable().optional(),
  seleccion: seleccionTemaSchema.optional(),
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
  seleccion?: SeleccionTemaBiblioteca;
}): Promise<ResultadoInsertarTema> {
  const parsed = insertarTemaSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, temaId, seleccion } = parsed.data;
  const seccionDestinoPedida = parsed.data.seccionDestinoId?.trim() || null;
  const posicionBloquePedida = parsed.data.posicionBloque ?? null;

  const tema = buscarTemaPorId(temaId);
  if (!tema) {
    return { success: false, error: "Este tema no existe en la biblioteca." };
  }

  // Selección granular opcional (Opción 5B): permite elegir solo ciertos
  // subtemas, tarea, evaluación o glosario. Sin `seleccion`, inserta todo.
  const leccionesElegidas =
    seleccion?.indicesLecciones !== undefined
      ? Array.from(new Set(seleccion.indicesLecciones))
          .filter((idx) => idx >= 0 && idx < tema.lecciones.length)
          .sort((a, b) => a - b)
          .map((idx) => tema.lecciones[idx])
      : tema.lecciones;
  const incluirActividad =
    Boolean(tema.actividad) && (seleccion?.incluirActividad ?? true);
  const incluirQuiz = Boolean(tema.quiz) && (seleccion?.incluirQuiz ?? true);
  const incluirGlosario = seleccion?.incluirGlosario ?? true;

  if (leccionesElegidas.length === 0 && !incluirActividad && !incluirQuiz) {
    return {
      success: false,
      error: "Selecciona al menos un subtema, una tarea o una evaluación para insertar.",
    };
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
        // US88: `color` e `icono` entran aquí para que un tema de la
        // Biblioteca no nazca con la apariencia que otro ya usa en el curso.
        select: { id: true, titulo: true, orden: true, color: true, icono: true },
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
    if (incluirGlosario) {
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
            ...aparienciaSinChoque(
              { color: tema.colorBloque, icono: tema.iconoBloque },
              seccionesCurso
            ),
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
      for (const leccion of leccionesElegidas) {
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
      if (incluirActividad && tema.actividad) {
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
      if (incluirQuiz && tema.quiz) {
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
        leccionesCreadas: leccionesElegidas.length,
        titulosLecciones: leccionesElegidas.map((l) => l.titulo),
        actividadCreada,
        actividadTitulo: actividadCreada ? (tema.actividad?.titulo ?? null) : null,
        quizCreado,
        quizTitulo: quizCreado ? (tema.quiz?.titulo ?? null) : null,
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

const insertarVariosTemasSchema = z.object({
  courseId: z.string().min(1, "Curso inválido"),
  temaIds: z
    .array(z.string().min(1))
    .min(1, "Selecciona al menos un tema.")
    .max(12, "Puedes agregar hasta 12 temas a la vez."),
  alComienzo: z.boolean().optional(),
});

export type TemaInsertadoEnLote = {
  temaId: string;
  seccionId: string;
  temaTitulo: string;
  numeroBloque: number;
  titulosLecciones: string[];
  actividadTitulo: string | null;
  quizTitulo: string | null;
};

export type ResumenInsercionLoteTemas = {
  temasInsertados: TemaInsertadoEnLote[];
  temasOmitidos: string[];
  totalLecciones: number;
  totalActividades: number;
  totalQuizzes: number;
  totalTerminosGlosario: number;
  alComienzo: boolean;
};

export type ResultadoInsertarVariosTemas =
  | { success: true; resumen: ResumenInsercionLoteTemas }
  | { success: false; error: string };

/**
 * Paso 2 (Catálogo Amplio multi-selección) — inserta varios temas de la
 * biblioteca como nuevos capítulos del curso en una sola transacción.
 *
 * Respeta las mismas garantías de seguridad que `insertarTemaBiblioteca`:
 *   - Solo TUTOR dueño del curso.
 *   - Todos los `temaIds` deben existir en la lista cerrada `BIBLIOTECA_TEMAS`.
 *   - Omite en el servidor cualquier tema que ya esté presente en el curso
 *     (Regla 9) y deduplica términos de glosario contra el curso y dentro
 *     del propio lote.
 */
export async function insertarVariosTemasBiblioteca(entrada: {
  courseId: string;
  temaIds: string[];
  alComienzo?: boolean;
}): Promise<ResultadoInsertarVariosTemas> {
  const parsed = insertarVariosTemasSchema.safeParse(entrada);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { courseId, alComienzo = false } = parsed.data;
  const idsUnicos = Array.from(new Set(parsed.data.temaIds));

  const temasSolicitados = idsUnicos.map((id) => buscarTemaPorId(id));
  if (temasSolicitados.some((t) => !t)) {
    return { success: false, error: "Uno de los temas seleccionados no existe en la biblioteca." };
  }

  const temasValidos = temasSolicitados.filter(
    (t): t is NonNullable<typeof t> => t !== undefined
  );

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
        // US88: `color` e `icono` entran aquí para que un tema de la
        // Biblioteca no nazca con la apariencia que otro ya usa en el curso.
        select: { id: true, titulo: true, orden: true, color: true, icono: true },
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

    const inventario = {
      titulosBloques: seccionesCurso.map((s) => s.titulo),
      titulosLecciones: contenidosCurso.map((c) => c.titulo),
    };

    const temasNuevos: TemaBiblioteca[] = [];
    const temasOmitidos: string[] = [];
    for (const tema of temasValidos) {
      if (temaYaEstaEnCurso(tema, inventario)) {
        temasOmitidos.push(tema.titulo);
      } else {
        temasNuevos.push(tema);
      }
    }

    if (temasNuevos.length === 0) {
      return {
        success: false,
        error: "Todos los temas seleccionados ya están incluidos en este curso.",
      };
    }

    const glosarioExistente = glosarioActual.map((g) => g.termino);
    const terminosPorInsertar: { termino: string; definicion: string }[] = [];
    for (const tema of temasNuevos) {
      for (const item of tema.glosario) {
        if (
          !terminoRepetido(item.termino, glosarioExistente) &&
          !terminoRepetido(
            item.termino,
            terminosPorInsertar.map((t) => t.termino)
          )
        ) {
          terminosPorInsertar.push(item);
        }
      }
    }

    const resumen = await prisma.$transaction(async (tx) => {
      const totalPrevio = seccionesCurso.length;
      const cantidadNueva = temasNuevos.length;

      // Si el docente pide agregarlos al comienzo, corremos los temas existentes
      // hacia abajo dejando exactamente `0 .. cantidadNueva - 1` libres.
      if (alComienzo && totalPrevio > 0) {
        for (let i = 0; i < totalPrevio; i += 1) {
          const nuevoOrden = i + cantidadNueva;
          if (seccionesCurso[i].orden !== nuevoOrden) {
            await tx.secciones.update({
              where: { id: seccionesCurso[i].id },
              data: { orden: nuevoOrden },
            });
          }
        }
      }

      const ordenBaseSeccion = alComienzo
        ? 0
        : totalPrevio === 0
          ? 0
          : Math.max(totalPrevio, seccionesCurso[totalPrevio - 1].orden + 1);

      let ordenContenido = (contenidosCurso[0]?.orden ?? -1) + 1;
      let ordenActividad = (ultimaActividad?.orden ?? -1) + 1;
      let ordenQuiz = (ultimoQuiz?.orden ?? -1) + 1;

      const temasInsertados: TemaInsertadoEnLote[] = [];
      let totalLecciones = 0;
      let totalActividades = 0;
      let totalQuizzes = 0;

      // US88: la apariencia ya usada crece a medida que se insertan, para que
      // dos temas de la misma tanda tampoco choquen entre sí.
      const aparienciasUsadas: { color: string; icono: string }[] = seccionesCurso.map(
        (seccion) => ({ color: seccion.color, icono: seccion.icono })
      );

      for (let idxTema = 0; idxTema < temasNuevos.length; idxTema += 1) {
        const tema = temasNuevos[idxTema];
        const apariencia = aparienciaSinChoque(
          { color: tema.colorBloque, icono: tema.iconoBloque },
          aparienciasUsadas
        );
        aparienciasUsadas.push(apariencia);
        const creada = await tx.secciones.create({
          data: {
            courseId,
            titulo: tema.titulo,
            orden: ordenBaseSeccion + idxTema,
            esActual: totalPrevio === 0 && idxTema === 0,
            color: apariencia.color,
            icono: apariencia.icono,
          },
          select: { id: true, titulo: true },
        });

        for (const leccion of tema.lecciones) {
          await tx.contents.create({
            data: {
              courseId,
              seccionId: creada.id,
              titulo: leccion.titulo,
              descripcion: leccion.descripcion,
              tipo: leccion.tipo as TipoContenido,
              contenido: leccion.contenido,
              orden: ordenContenido,
              visible: true,
            },
          });
          ordenContenido += 1;
          totalLecciones += 1;
        }

        if (tema.actividad) {
          await tx.actividades.create({
            data: {
              courseId,
              seccionId: creada.id,
              titulo: tema.actividad.titulo,
              descripcion: tema.actividad.descripcion,
              instrucciones: tema.actividad.instrucciones,
              puntajeMaximo: tema.actividad.puntajeMaximo,
              tipoEntrega: TipoEntrega.AMBOS,
              visible: true,
              orden: ordenActividad,
            },
          });
          ordenActividad += 1;
          totalActividades += 1;
        }

        if (tema.quiz) {
          const quiz = await tx.quizzes.create({
            data: {
              courseId,
              seccionId: creada.id,
              titulo: tema.quiz.titulo,
              descripcion: tema.quiz.descripcion,
              intentosMaximos: tema.quiz.intentosMaximos,
              visible: true,
              orden: ordenQuiz,
            },
            select: { id: true },
          });
          ordenQuiz += 1;
          totalQuizzes += 1;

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
        }

        const numeroBloque = alComienzo ? idxTema + 1 : totalPrevio + idxTema + 1;
        temasInsertados.push({
          temaId: tema.id,
          seccionId: creada.id,
          temaTitulo: tema.titulo,
          numeroBloque,
          titulosLecciones: tema.lecciones.map((l) => l.titulo),
          actividadTitulo: tema.actividad?.titulo ?? null,
          quizTitulo: tema.quiz?.titulo ?? null,
        });
      }

      for (const item of terminosPorInsertar) {
        await tx.glosario.create({
          data: {
            courseId,
            termino: item.termino,
            definicion: item.definicion,
          },
        });
      }

      return {
        temasInsertados,
        temasOmitidos,
        totalLecciones,
        totalActividades,
        totalQuizzes,
        totalTerminosGlosario: terminosPorInsertar.length,
        alComienzo,
      };
    });

    revalidatePath(`/tutor/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}`);
    revalidatePath(`/estudiante/cursos/${courseId}/glosario`);

    return { success: true, resumen };
  } catch (error) {
    console.error("Error insertando lote de temas de biblioteca:", error);
    return {
      success: false,
      error: "No se pudieron insertar los temas seleccionados. Intenta de nuevo.",
    };
  }
}
