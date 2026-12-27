/**
 * Busca material repetido dentro de un mismo curso. **No borra nada.**
 *
 * **De dónde sale (27/12/2026).** Antes de que US68 impidiera insertar dos
 * veces el mismo tema de la biblioteca, el docente ya había insertado
 * algunos. La historia tapó el agujero pero nadie barrió lo que ya había
 * entrado: en "Robótica educativa con Tinkercad" quedaron la misma lección
 * con dos números distintos y una evaluación repetida. Esto lo encuentra
 * en todos los cursos a la vez, que es lo que no se puede hacer a ojo.
 *
 * **Qué considera repetido:** mismo curso y mismo título, plegando mayúsculas
 * y tildes (`plegarNombre`, US62) para que "Algoritmos" y "algoritmos" cuenten
 * como uno. Dos cursos distintos con la misma lección NO son un duplicado:
 * eso es material compartido y es legítimo.
 *
 * **Y lo que de verdad importa: cuál copia conservar.** En orden:
 *
 * 1. **La que tiene rastro de estudiantes** — vistas, entregas, intentos—,
 *    porque borrar la trabajada mueve el avance de quien la hizo (US61).
 * 2. Si ninguna lo tiene: **la que está sola en su bloque**. Un tema recién
 *    insertado estrena bloque y deja ahí una sola copia; las que se dejaron
 *    caer dentro de un bloque que ya existía terminan apiladas de a dos o más
 *    en el mismo. Conservar la copia solitaria deja entero el bloque que la
 *    biblioteca armó, en vez de vaciarlo.
 * 3. Si ni eso distingue: **no recomienda nada** y lo dice.
 *
 * El punto 3 es el que importa. La primera versión de este script desempataba
 * por el número de orden más bajo — "se queda la primera"—, y en el único caso
 * real que había (Robótica, 27/12) esa regla recomendaba **borrar justo las
 * tres copias del bloque nuevo y dejar las seis apiladas en el viejo**: lo
 * contrario de lo correcto. Un desempate arbitrario presentado como consejo
 * es peor que no dar consejo, porque se sigue sin mirar.
 *
 *     npx tsx scripts/duplicados-en-cursos.ts
 *     npx tsx scripts/duplicados-en-cursos.ts --curso <id>
 */
import { PrismaClient } from "@prisma/client";

import { plegarNombre } from "../lib/nombres";

const prisma = new PrismaClient();

type Copia = {
  id: string;
  titulo: string;
  /** Null = sin bloque. Se compara por id, no por título: dos bloques
      distintos del mismo curso pueden llamarse igual. */
  bloqueId: string | null;
  bloque: string;
  orden: number;
  rastro: number;
  queRastro: string;
};

function agrupar(copias: Copia[]): Map<string, Copia[]> {
  const grupos = new Map<string, Copia[]>();
  for (const copia of copias) {
    const clave = plegarNombre(copia.titulo);
    const lista = grupos.get(clave) ?? [];
    lista.push(copia);
    grupos.set(clave, lista);
  }
  return grupos;
}

/**
 * Cuál copia conservar, y por qué. `copia: null` = no hay respuesta
 * automática, que es una respuesta válida y no un fallo.
 */
function elegirCopiaAConservar(grupo: Copia[]): { copia: Copia | null; porque: string } {
  const conRastro = grupo.filter((c) => c.rastro > 0);
  if (conRastro.length === 1) {
    return { copia: conRastro[0], porque: "es la única con rastro de estudiantes" };
  }
  if (conRastro.length > 1) {
    return {
      copia: null,
      porque:
        `${conRastro.length} copias tienen rastro de estudiantes. Borrar cualquiera ` +
        "mueve el avance de quien la trabajó: decidilo mirando el curso",
    };
  }

  const cuantasPorBloque = new Map<string, number>();
  for (const copia of grupo) {
    const clave = copia.bloqueId ?? "(sin bloque)";
    cuantasPorBloque.set(clave, (cuantasPorBloque.get(clave) ?? 0) + 1);
  }
  const solas = grupo.filter((c) => cuantasPorBloque.get(c.bloqueId ?? "(sin bloque)") === 1);
  if (solas.length === 1) {
    return {
      copia: solas[0],
      porque: `es la única sola en su bloque («${solas[0].bloque}»); las demás están apiladas`,
    };
  }

  return {
    copia: null,
    porque:
      "ninguna copia tiene rastro de estudiantes y ninguna destaca por su bloque. " +
      "Elegí vos cuál se queda",
  };
}

async function main() {
  // `--curso` sin valor, o con un id que no existe, antes terminaba en
  // "Ningún curso tiene material repetido": la respuesta tranquilizadora a una
  // pregunta que nunca se hizo. Un informe de limpieza que dice "no hay nada"
  // cuando en realidad no miró es la peor forma de equivocarse que puede tener
  // este script, así que ambos casos paran acá.
  const indiceCurso = process.argv.indexOf("--curso");
  let cursoPedido: string | null = null;
  if (indiceCurso !== -1) {
    const valor = process.argv[indiceCurso + 1];
    if (!valor || valor.startsWith("--")) {
      console.error("Falta el id después de --curso.\n  npx tsx scripts/duplicados-en-cursos.ts --curso <id>");
      process.exitCode = 1;
      return;
    }
    cursoPedido = valor;
  }

  const cursos = await prisma.courses.findMany({
    where: cursoPedido ? { id: cursoPedido } : {},
    select: {
      id: true,
      titulo: true,
      secciones: { select: { id: true, titulo: true } },
      contenidos: {
        select: {
          id: true,
          titulo: true,
          orden: true,
          seccionId: true,
          _count: { select: { vistos: true } },
        },
      },
      actividades: {
        select: {
          id: true,
          titulo: true,
          orden: true,
          seccionId: true,
          _count: { select: { entregas: true } },
        },
      },
      quizzes: {
        select: {
          id: true,
          titulo: true,
          orden: true,
          seccionId: true,
          _count: { select: { intentos: true } },
        },
      },
    },
    orderBy: { titulo: "asc" },
  });

  if (cursoPedido && cursos.length === 0) {
    console.error(`No existe ningún curso con id ${cursoPedido}.`);
    process.exitCode = 1;
    return;
  }

  let cursosConRepetidos = 0;
  let totalGrupos = 0;

  for (const curso of cursos) {
    const nombreBloque = new Map(curso.secciones.map((s) => [s.id, s.titulo]));
    const sinBloque = "(sin bloque)";

    const familias: [string, Copia[]][] = [
      [
        "Lecciones",
        curso.contenidos.map((c) => ({
          id: c.id,
          titulo: c.titulo,
          bloqueId: c.seccionId,
          bloque: c.seccionId ? (nombreBloque.get(c.seccionId) ?? sinBloque) : sinBloque,
          orden: c.orden,
          rastro: c._count.vistos,
          queRastro: "vista(s) por estudiantes",
        })),
      ],
      [
        "Actividades",
        curso.actividades.map((a) => ({
          id: a.id,
          titulo: a.titulo,
          bloqueId: a.seccionId,
          bloque: a.seccionId ? (nombreBloque.get(a.seccionId) ?? sinBloque) : sinBloque,
          orden: a.orden,
          rastro: a._count.entregas,
          queRastro: "entrega(s)",
        })),
      ],
      [
        "Evaluaciones",
        curso.quizzes.map((q) => ({
          id: q.id,
          titulo: q.titulo,
          bloqueId: q.seccionId,
          bloque: q.seccionId ? (nombreBloque.get(q.seccionId) ?? sinBloque) : sinBloque,
          orden: q.orden,
          rastro: q._count.intentos,
          queRastro: "intento(s)",
        })),
      ],
    ];

    const lineas: string[] = [];

    for (const [familia, copias] of familias) {
      for (const [, grupo] of agrupar(copias)) {
        if (grupo.length < 2) continue;
        totalGrupos += 1;

        const { copia: aConservar, porque } = elegirCopiaAConservar(grupo);
        lineas.push(`\n  ${familia} — «${grupo[0].titulo}» aparece ${grupo.length} veces:`);
        for (const copia of [...grupo].sort((a, b) => a.orden - b.orden)) {
          const marca =
            aConservar === null
              ? ""
              : copia === aConservar
                ? "  ← CONSERVAR"
                : "  ← se puede borrar";
          lineas.push(
            `    · [${copia.bloque}] orden ${copia.orden} · ${copia.rastro} ${copia.queRastro}` +
              `\n        id ${copia.id}${marca}`
          );
        }
        lineas.push(
          aConservar === null ? `    ⚠ Sin recomendación: ${porque}.` : `    (se conserva porque ${porque}.)`
        );
      }
    }

    if (lineas.length > 0) {
      cursosConRepetidos += 1;
      console.log(`\n${"=".repeat(72)}\n${curso.titulo}\n  id ${curso.id}`);
      console.log(lineas.join("\n"));
    }
  }

  console.log(`\n${"=".repeat(72)}`);
  if (totalGrupos === 0) {
    console.log("Ningún curso tiene material repetido. Nada que hacer.");
  } else {
    console.log(
      `${totalGrupos} grupo(s) de material repetido en ${cursosConRepetidos} curso(s).\n` +
        "Este script NO borra: se borra desde la pantalla del curso, con su doble\n" +
        "confirmación (US61), que es la que avisa a cuántos estudiantes afecta."
    );
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
