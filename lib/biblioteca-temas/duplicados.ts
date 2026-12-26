import { terminoParaComparar } from "@/lib/glosario";
import type { TemaBiblioteca } from "./tipos";

/**
 * US68 (26/12/2026) — prevención de temas duplicados dentro de un mismo curso.
 *
 * Sin columnas nuevas ni migraciones: un tema de la biblioteca ya está en el
 * curso si:
 *   1. Existe un bloque con el mismo título que el tema (cuando se insertó como
 *      bloque nuevo), O
 *   2. Todas las lecciones del tema ya existen por título en el curso (cuando
 *      se insertó dentro de un bloque existente con otro nombre).
 *
 * Si el docente elimina después ese bloque y sus lecciones porque cambió de
 * opinión, la comprobación vuelve a dar `false` y puede reinsertarlo sin
 * quedar bloqueado de por vida.
 */

export type InventarioCursoParaTemas = {
  titulosBloques: readonly string[];
  titulosLecciones: readonly string[];
};

export function temaYaEstaEnCurso(
  tema: TemaBiblioteca,
  inventario: InventarioCursoParaTemas
): boolean {
  const tituloTema = terminoParaComparar(tema.titulo);
  const bloquesNorm = new Set(inventario.titulosBloques.map(terminoParaComparar));

  if (tituloTema.length > 0 && bloquesNorm.has(tituloTema)) {
    return true;
  }

  if (tema.lecciones.length === 0) {
    return false;
  }

  const leccionesNorm = new Set(inventario.titulosLecciones.map(terminoParaComparar));
  return tema.lecciones.every((leccion) =>
    leccionesNorm.has(terminoParaComparar(leccion.titulo))
  );
}

export function idsTemasYaEnCurso(
  temas: readonly TemaBiblioteca[],
  inventario: InventarioCursoParaTemas
): string[] {
  return temas.filter((tema) => temaYaEstaEnCurso(tema, inventario)).map((tema) => tema.id);
}
