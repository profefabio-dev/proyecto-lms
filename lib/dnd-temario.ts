import {
  closestCenter,
  closestCorners,
  pointerWithin,
  type CollisionDetection,
} from "@dnd-kit/core";

/**
 * US67 + US68 (26/12/2026) — detección de colisiones y resolución de destino
 * separada por tipo de elemento arrastrado.
 *
 * **Por qué era un fallo usar `closestCorners` global para todo:**
 *   1. Al arrastrar un tema desde la Biblioteca lateral (`tema-biblioteca`),
 *      `closestCorners` siempre encontraba algún bloque o lección cercano
 *      aunque el cursor siguiera sobre el panel derecho o fuera del temario,
 *      provocando inserciones accidentales en un bloque distinto al deseado.
 *   2. Al mezclarse con `useSortable` de bloques y lecciones, los bloques
 *      saltaban visualmente mientras se arrastraba un tema.
 *
 * **Reglas separadas por tipo:**
 *   - `tema-biblioteca`: exige `pointerWithin` (el puntero debe estar
 *     físicamente DENTRO de `drop-tema-nuevo-bloque` o `drop-bloque:*`).
 *     Si se suelta afuera, no devuelve colisión y NO inserta nada por error.
 *   - `bloque`: solo colisiona contra otros `bloque:*` con `closestCenter`.
 *   - `leccion`: prioriza `pointerWithin` sobre `leccion:*` / `drop-bloque:*`
 *     y cae a `closestCorners` solo entre esos destinos válidos.
 */

export type TipoArrastreTemario = "tema-biblioteca" | "bloque" | "leccion";

export function detectarColisionTemario(
  args: Parameters<CollisionDetection>[0]
): ReturnType<CollisionDetection> {
  const tipo = (args.active.data.current as { tipo?: string } | undefined)?.tipo;

  if (tipo === "tema-biblioteca") {
    const destinosTema = args.droppableContainers.filter((c) => {
      const id = String(c.id);
      return (
        id === "drop-tema-nuevo-bloque" ||
        id.startsWith("drop-posicion:") ||
        id.startsWith("drop-bloque:")
      );
    });

    // Solo colisiona cuando el puntero está DENTRO de una zona explícita.
    return pointerWithin({
      ...args,
      droppableContainers: destinosTema,
    });
  }

  if (tipo === "bloque") {
    const soloBloques = args.droppableContainers.filter((c) =>
      String(c.id).startsWith("bloque:")
    );

    return closestCenter({
      ...args,
      droppableContainers: soloBloques,
    });
  }

  if (tipo === "leccion") {
    const destinosLeccion = args.droppableContainers.filter((c) => {
      const id = String(c.id);
      return id.startsWith("leccion:") || id.startsWith("drop-bloque:");
    });

    const dentro = pointerWithin({
      ...args,
      droppableContainers: destinosLeccion,
    });
    if (dentro.length > 0) {
      // Si el puntero está encima de una lección concreta y de su bloque
      // contenedor a la vez, priorizamos la lección para posicionar con precisión.
      const leccionDirecta = dentro.filter((hit) => String(hit.id).startsWith("leccion:"));
      return leccionDirecta.length > 0 ? leccionDirecta : dentro;
    }

    return closestCorners({
      ...args,
      droppableContainers: destinosLeccion,
    });
  }

  return closestCorners(args);
}

export type DestinoTemaResuelto =
  | { valido: true; seccionDestinoId: string; posicionBloque: null }
  | { valido: true; seccionDestinoId: null; posicionBloque: number | null }
  | { valido: false };

/**
 * Resuelve de forma explícita y sin ambigüedad a qué destino corresponde
 * soltar un tema de la biblioteca:
 *   - `drop-posicion:<n>` -> crea un bloque nuevo exactamente en el índice `n` (0 = comienzo).
 *   - `drop-tema-nuevo-bloque` -> crea un bloque nuevo al final (`posicionBloque: null`).
 *   - `drop-bloque:<id>` -> inserta dentro de ese bloque existente.
 * Devuelve `{ valido: false }` si el drop no cayó sobre una zona explícita.
 */
export function resolverDestinoTema(
  overId: string | number | null | undefined
): DestinoTemaResuelto {
  if (overId === null || overId === undefined) {
    return { valido: false };
  }

  const id = String(overId);
  if (id === "drop-tema-nuevo-bloque") {
    return { valido: true, seccionDestinoId: null, posicionBloque: null };
  }

  if (id.startsWith("drop-posicion:")) {
    const crudo = id.slice("drop-posicion:".length).trim();
    if (/^\d+$/.test(crudo)) {
      return { valido: true, seccionDestinoId: null, posicionBloque: Number(crudo) };
    }
    return { valido: false };
  }

  if (id.startsWith("drop-bloque:")) {
    const seccionId = id.slice("drop-bloque:".length).trim();
    if (seccionId.length > 0) {
      return { valido: true, seccionDestinoId: seccionId, posicionBloque: null };
    }
  }

  return { valido: false };
}
