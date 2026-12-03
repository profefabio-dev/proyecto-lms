// Cambia las portadas que se cargan desde otro sitio por una de la
// biblioteca (03/12/2026).
//
// Cinco de los siete cursos sembrados guardaron en `imagen` un enlace a
// `images.unsplash.com`. Se vio mirando la página de cursos en producción:
// de siete portadas, cinco se las pedía el navegador a Unsplash.
//
// **Por qué importa y no es solo estética.** Esa imagen la descarga el
// navegador de **cada estudiante**, así que cada uno de ellos le hace una
// petición a un sitio de fuera cada vez que abre la lista de cursos; si
// Unsplash cambia o quita la foto, la portada se rompe sola y nadie se
// entera hasta que un estudiante lo dice. La biblioteca de 60 portadas
// (US58/US59) existe justamente para no depender de nadie.
//
// **Lo que hace y lo que no.** Solo toca los cursos cuya `imagen` apunta a
// un sitio que no es ni la biblioteca ni el Storage del propio proyecto —
// una imagen que el docente subió él mismo **no se toca**. A cada uno le
// pone la portada que le sugiere su título, que es la misma que propone el
// formulario al crear un curso, y después se puede cambiar en un clic desde
// la pantalla del curso.
//
//   npx tsx scripts/portadas-que-apuntan-afuera.ts              (muestra qué cambiaría)
//   npx tsx scripts/portadas-que-apuntan-afuera.ts --aplicar    (lo cambia)

import { prisma } from "../lib/prisma";
import {
  PORTADAS,
  esPortadaDeBiblioteca,
  rutaDePortada,
  sugerirPortada,
} from "../lib/portadas";

const aplicar = process.argv.includes("--aplicar");

/** El host del Storage del proyecto, para no tocar lo que subió el docente. */
function hostDelProyecto(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!url) return null;

  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

type Clasificacion = "biblioteca" | "propia" | "afuera" | "sin imagen";

function clasificar(imagen: string | null, hostPropio: string | null): Clasificacion {
  if (!imagen || imagen.trim().length === 0) return "sin imagen";
  if (esPortadaDeBiblioteca(imagen)) return "biblioteca";

  try {
    const host = new URL(imagen).hostname;
    // Lo que vive en el Storage del proyecto es del docente: no se toca.
    return hostPropio && host === hostPropio ? "propia" : "afuera";
  } catch {
    // Una ruta relativa que no es de la biblioteca: se deja como está, que
    // es más seguro que adivinar.
    return "propia";
  }
}

async function main() {
  const hostPropio = hostDelProyecto();

  if (!hostPropio) {
    console.warn(
      "Aviso: no se pudo leer NEXT_PUBLIC_SUPABASE_URL, así que no se puede\n" +
        "distinguir una imagen subida por el docente de una de fuera. Se tratan\n" +
        "todas las URL absolutas como de fuera: revisa la lista antes de aplicar.\n"
    );
  }

  const cursos = await prisma.courses.findMany({
    select: { id: true, titulo: true, descripcion: true, imagen: true },
    orderBy: { createdAt: "asc" },
  });

  const cuenta: Record<Clasificacion, number> = {
    biblioteca: 0,
    propia: 0,
    afuera: 0,
    "sin imagen": 0,
  };

  const porCambiar: { id: string; titulo: string; de: string; a: string }[] = [];

  for (const curso of cursos) {
    const tipo = clasificar(curso.imagen, hostPropio);
    cuenta[tipo] += 1;

    if (tipo !== "afuera") continue;

    const sugerida = sugerirPortada(curso.titulo, curso.descripcion ?? "");

    porCambiar.push({
      id: curso.id,
      titulo: curso.titulo,
      de: new URL(curso.imagen as string).hostname,
      a: sugerida,
    });
  }

  console.log(
    `${cursos.length} cursos: ${cuenta.biblioteca} con portada de la biblioteca, ` +
      `${cuenta.propia} con imagen propia, ${cuenta["sin imagen"]} sin imagen, ` +
      `${cuenta.afuera} apuntando afuera.\n`
  );

  if (porCambiar.length === 0) {
    console.log("No hay nada que cambiar.");
    return;
  }

  const nombre = (id: string) => PORTADAS.find((p) => p.id === id)?.nombre ?? id;

  for (const c of porCambiar) {
    console.log(`  ${c.titulo}\n    ${c.de}  ->  ${c.a}  (${nombre(c.a)})`);
  }

  if (!aplicar) {
    console.log(
      `\nNo se cambió nada. Para aplicarlo:\n` +
        `  npx tsx scripts/portadas-que-apuntan-afuera.ts --aplicar`
    );
    return;
  }

  for (const c of porCambiar) {
    await prisma.courses.update({
      where: { id: c.id },
      data: { imagen: rutaDePortada(c.a) },
    });
  }

  console.log(
    `\n${porCambiar.length} portadas cambiadas. La que no te guste se cambia en un ` +
      `clic desde la pantalla del curso, en "Elegir otra portada".`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
