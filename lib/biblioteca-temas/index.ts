import { TEMAS_AMPLIACION } from "./temas-ampliacion";
import { TEMAS_AMPLIACION_2 } from "./temas-ampliacion-2";
import { TEMAS_HUMANIDADES } from "./temas-humanidades";
import { TEMAS_STEM } from "./temas-stem";
import {
  AREAS_BIBLIOTECA,
  GRADOS_BIBLIOTECA,
  filtrarTemasPorMeta,
  resumirTemasBiblioteca,
  type TemaBibliotecaResumen,
} from "./resumen";
import type { AreaTema, NivelGrado, TemaBiblioteca } from "./tipos";

export { AREAS_BIBLIOTECA, GRADOS_BIBLIOTECA, resumirTemasBiblioteca };
export { idsTemasYaEnCurso, temaYaEstaEnCurso } from "./duplicados";
export type { InventarioCursoParaTemas } from "./duplicados";
export type { AreaTema, NivelGrado, TemaBiblioteca, TemaBibliotecaResumen };

/**
 * US68 (26/12/2026) — catálogo curado de temas modulares de la plataforma.
 *
 * Sigue la misma arquitectura probada de `lib/portadas.ts`: todo vive tipado
 * y probado en código (cero migraciones de BD), se amplía sumando fichas
 * nuevas sin tocar componentes, y cualquier tema insertado en un curso queda
 * clonado como material propio y 100 % editable del docente.
 */
export const BIBLIOTECA_TEMAS: readonly TemaBiblioteca[] = [
  ...TEMAS_STEM,
  ...TEMAS_HUMANIDADES,
  ...TEMAS_AMPLIACION,
  ...TEMAS_AMPLIACION_2,
];

const MAPA_POR_ID = new Map<string, TemaBiblioteca>(
  BIBLIOTECA_TEMAS.map((tema) => [tema.id, tema])
);

export function buscarTemaPorId(id: string): TemaBiblioteca | null {
  return MAPA_POR_ID.get(id) ?? null;
}

/**
 * Filtra temas por texto libre (plegando tildes y `ñ` según Regla 21), por
 * área escolar y por grado sugerido (considerando rangos compatibles).
 */
export function filtrarTemasBiblioteca(
  temas: readonly TemaBiblioteca[],
  filtros: {
    consulta?: string;
    area?: AreaTema | "todas";
    grado?: NivelGrado | "todos";
  }
): TemaBiblioteca[] {
  return filtrarTemasPorMeta(temas, filtros);
}
