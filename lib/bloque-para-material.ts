/**
 * US64 (23/12/2026) — ningún material queda sin bloque.
 *
 * **Qué reemplaza.** Hasta hoy `seccionId` era opcional en `contents`,
 * `actividades` y `quizzes`, y los cinco creadores de contenido ni
 * siquiera lo recibían: el material nacía suelto y el docente lo asignaba
 * después con el selector de cada fila. El resultado previsible es que
 * nadie vuelve a asignarlo, y la página del estudiante termina con
 * lecciones arriba y actividades sueltas al final, que es el problema que
 * US64 vino a resolver.
 *
 * **Por qué un cajón "Material suelto" no servía.** Se consideró y se
 * descartó: un cajón es un lugar donde las cosas se pudren, y ponerle
 * título oficializa justo lo que el rediseño quiere quitar. La discusión
 * completa está en la fila de US64 del backlog.
 *
 * **Y por qué obligar no es fricción.** Esta función es la que lo hace
 * cierto: si el docente no eligió bloque, lo resuelve sola. Toma el bloque
 * marcado como actual; si no hay ninguno marcado, el primero; y si el
 * curso todavía no tiene bloques —el caso del docente que acaba de crear
 * el curso y sube su primera lección—, **crea el primero**. Nunca le pide
 * estructura a quien todavía no tiene contenido.
 *
 * El bloque que se crea nace marcado como actual, porque es el único que
 * hay y es donde está pasando la clase, y se llama "Bloque 1" a propósito:
 * un nombre que se ve provisional invita a cambiarlo, y renombrarlo ya se
 * puede desde la pantalla del curso.
 */
import { prisma } from "@/lib/prisma";
import { ICONO_BLOQUE_POR_DEFECTO, colorPorPosicion } from "@/lib/bloques";

export const TITULO_PRIMER_BLOQUE = "Bloque 1";

export type ResultadoBloque =
  | { ok: true; seccionId: string }
  | { ok: false; error: string };

/**
 * Devuelve el bloque al que debe ir un material del curso.
 *
 * @param courseId  El curso. Se da por hecho que quien llama ya comprobó
 *                  que existe y que es del tutor autenticado: acá no se
 *                  vuelve a verificar la propiedad, se verifica que el
 *                  bloque pedido sea **de ese curso**, que es la parte que
 *                  un formulario sí puede falsear.
 * @param seccionId Lo que eligió el docente, si eligió algo. Una cadena
 *                  vacía cuenta como "no eligió": es lo que manda un
 *                  `<select>` sin valor.
 */
export async function resolverBloqueDelMaterial(
  courseId: string,
  seccionId?: string | null,
): Promise<ResultadoBloque> {
  const pedido = typeof seccionId === "string" ? seccionId.trim() : "";

  if (pedido !== "") {
    const seccion = await prisma.secciones.findUnique({ where: { id: pedido } });

    // Mismo mensaje para "no existe" y para "es de otro curso": a quien
    // manda un id ajeno no se le confirma que ese id exista.
    if (!seccion || seccion.courseId !== courseId) {
      return { ok: false, error: "Ese bloque no existe en este curso." };
    }

    return { ok: true, seccionId: seccion.id };
  }

  const actual = await prisma.secciones.findFirst({
    where: { courseId, esActual: true },
    orderBy: { orden: "asc" },
  });

  if (actual) return { ok: true, seccionId: actual.id };

  const primero = await prisma.secciones.findFirst({
    where: { courseId },
    orderBy: { orden: "asc" },
  });

  if (primero) return { ok: true, seccionId: primero.id };

  const creado = await prisma.secciones.create({
    data: {
      courseId,
      titulo: TITULO_PRIMER_BLOQUE,
      orden: 0,
      esActual: true,
      color: colorPorPosicion(0),
      icono: ICONO_BLOQUE_POR_DEFECTO,
    },
  });

  return { ok: true, seccionId: creado.id };
}
