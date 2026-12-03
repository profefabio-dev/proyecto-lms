import { generarCodigoCurso } from "@/lib/course-code";

/**
 * US51 (03/12/2026) — pedirle a la base de datos un código de clase libre.
 *
 * El código es aleatorio y la columna tiene índice único, así que dos cursos
 * **no pueden** terminar con el mismo: si coinciden, la base rechaza el
 * segundo. Eso es lo correcto, y obliga a reintentar.
 *
 * **Por qué se reintenta contra el error y no se consulta antes.** Mirar si
 * el código existe y después escribirlo deja una rendija entre las dos
 * cosas: dos cursos creados a la vez pueden ver "libre" el mismo código y
 * escribirlo los dos. Quien decide es el índice, no una consulta previa.
 *
 * Con 31 caracteres y 8 posiciones la colisión es remotísima; los cinco
 * intentos están para el caso imposible, no para el normal.
 */
export const INTENTOS_DE_CODIGO = 5;

/**
 * El código `P2002` de Prisma es "violaste una restricción única".
 *
 * Se mira **la forma del error** y no `instanceof
 * Prisma.PrismaClientKnownRequestError` a propósito: esa clase vive en el
 * cliente generado, así que importarla ata este archivo —y cualquier prueba
 * que lo use— a tener `prisma generate` corrido. Un objeto con `code` y
 * `meta` es todo lo que hace falta saber.
 */
export function esCodigoRepetido(error: unknown): boolean {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  const { code, meta } = error as { code?: unknown; meta?: { target?: unknown } };

  // `target` dice qué restricción se violó. Si falló otra cosa única del
  // curso, reintentar con otro código no arreglaría nada.
  return code === "P2002" && String(meta?.target ?? "").includes("codigo");
}

/**
 * Corre `operacion` con códigos nuevos hasta que uno entre. Devuelve lo que
 * devuelva la operación; si se agotan los intentos, **deja salir el error**
 * en vez de inventarse un código: que falle ruidosamente es mejor que un
 * curso sin código o con uno repetido.
 */
export async function conCodigoLibre<T>(
  operacion: (codigo: string) => Promise<T>
): Promise<T> {
  let ultimo: unknown;

  for (let intento = 0; intento < INTENTOS_DE_CODIGO; intento += 1) {
    try {
      return await operacion(generarCodigoCurso());
    } catch (error) {
      if (!esCodigoRepetido(error)) {
        throw error;
      }
      ultimo = error;
    }
  }

  throw ultimo;
}
