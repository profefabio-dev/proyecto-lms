import { terminoParaComparar } from "@/lib/glosario";
import { TEMAS_AMPLIACION } from "./temas-ampliacion";
import { TEMAS_AMPLIACION_2 } from "./temas-ampliacion-2";
import { TEMAS_HUMANIDADES } from "./temas-humanidades";
import { TEMAS_STEM } from "./temas-stem";
import {
  AREAS_BIBLIOTECA,
  GRADOS_BIBLIOTECA,
  type AreaTema,
  type NivelGrado,
  type TemaBiblioteca,
} from "./tipos";

export { AREAS_BIBLIOTECA, GRADOS_BIBLIOTECA };
export { idsTemasYaEnCurso, temaYaEstaEnCurso } from "./duplicados";
export type { InventarioCursoParaTemas } from "./duplicados";
export type { AreaTema, NivelGrado, TemaBiblioteca };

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

const RANGO_GRADOS: Record<NivelGrado, [number, number]> = {
  "6.° - 7.°": [6, 7],
  "6.° - 9.°": [6, 9],
  "8.° - 9.°": [8, 9],
  "8.° - 11.°": [8, 11],
  "10.° - 11.°": [10, 11],
  "Todos (6.° - 11.°)": [6, 11],
};

function gradosSeSolapan(a: NivelGrado, b: NivelGrado): boolean {
  const [minA, maxA] = RANGO_GRADOS[a];
  const [minB, maxB] = RANGO_GRADOS[b];
  return minA <= maxB && minB <= maxA;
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
  const consultaNorm = terminoParaComparar(filtros.consulta ?? "");
  const area = filtros.area ?? "todas";
  const grado = filtros.grado ?? "todos";

  return temas.filter((tema) => {
    if (area !== "todas" && tema.area !== area) {
      return false;
    }

    if (grado !== "todos" && !gradosSeSolapan(tema.grados, grado)) {
      return false;
    }

    if (consultaNorm.length === 0) {
      return true;
    }

    const bolsa = terminoParaComparar(
      [tema.titulo, tema.resumen, tema.area, ...tema.palabrasClave].join(" ")
    );
    return bolsa.includes(consultaNorm);
  });
}
