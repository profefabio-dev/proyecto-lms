import type { ColorBloque, IconoBloque } from "@/lib/bloques";
import { terminoParaComparar } from "@/lib/glosario";
import {
  AREAS_BIBLIOTECA,
  GRADOS_BIBLIOTECA,
  type AreaTema,
  type NivelGrado,
  type TemaBiblioteca,
} from "./tipos";

export { AREAS_BIBLIOTECA, GRADOS_BIBLIOTECA };
export type { AreaTema, NivelGrado };

/**
 * Vista ligera de un tema de biblioteca para el navegador.
 *
 * Omite los cuerpos completos en Markdown de las lecciones, las instrucciones
 * largas y las opciones de preguntas (~120 KB en total), que solo necesita el
 * servidor en `insertarTemaBiblioteca`. Así el panel y el catálogo amplio en
 * `/tutor/cursos/[courseId]` se mantienen ágiles sin inflar el bundle JS.
 */
export type TemaBibliotecaResumen = {
  id: string;
  titulo: string;
  resumen: string;
  area: AreaTema;
  grados: NivelGrado;
  duracionMinutos: number;
  colorBloque: ColorBloque;
  iconoBloque: IconoBloque;
  palabrasClave: string[];
  lecciones: {
    titulo: string;
    descripcion: string;
    tipo: "TEXTO" | "CODIGO" | "ENLACE";
  }[];
  actividad?: {
    titulo: string;
    descripcion: string;
    puntajeMaximo: number;
  };
  quiz?: {
    titulo: string;
    descripcion: string;
    totalPreguntas: number;
  };
  glosarioTerminos: string[];
};

export function resumirTemasBiblioteca(
  temas: readonly TemaBiblioteca[]
): TemaBibliotecaResumen[] {
  return temas.map((tema) => ({
    id: tema.id,
    titulo: tema.titulo,
    resumen: tema.resumen,
    area: tema.area,
    grados: tema.grados,
    duracionMinutos: tema.duracionMinutos,
    colorBloque: tema.colorBloque,
    iconoBloque: tema.iconoBloque,
    palabrasClave: tema.palabrasClave,
    lecciones: tema.lecciones.map((lec) => ({
      titulo: lec.titulo,
      descripcion: lec.descripcion,
      tipo: lec.tipo,
    })),
    ...(tema.actividad
      ? {
          actividad: {
            titulo: tema.actividad.titulo,
            descripcion: tema.actividad.descripcion,
            puntajeMaximo: tema.actividad.puntajeMaximo,
          },
        }
      : {}),
    ...(tema.quiz
      ? {
          quiz: {
            titulo: tema.quiz.titulo,
            descripcion: tema.quiz.descripcion,
            totalPreguntas: tema.quiz.preguntas.length,
          },
        }
      : {}),
    glosarioTerminos: tema.glosario.map((g) => g.termino),
  }));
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

type TemaFiltrable = Pick<
  TemaBibliotecaResumen,
  "titulo" | "resumen" | "area" | "grados" | "palabrasClave"
>;

/**
 * Filtra temas (completos o resumidos) por texto libre plegando tildes y `ñ`
 * (Regla 21), por área escolar y por grado sugerido.
 */
export function filtrarTemasPorMeta<T extends TemaFiltrable>(
  temas: readonly T[],
  filtros: {
    consulta?: string;
    area?: AreaTema | "todas";
    grado?: NivelGrado | "todos";
  }
): T[] {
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
