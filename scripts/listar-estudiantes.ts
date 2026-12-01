// Script temporal (18/09/2026): lista todos los usuarios con rol ESTUDIANTE
// ordenados por fecha de creación, para identificar cuáles corresponden al
// primer ejemplo de prueba de carga masiva (US29) y ya no se necesitan.
// Uso: npx tsx scripts/listar-estudiantes.ts
// Este script solo LEE datos, no borra nada.
import { prisma } from "../lib/prisma";

async function main() {
  const estudiantes = await prisma.users.findMany({
    where: { rol: "ESTUDIANTE" },
    orderBy: { createdAt: "asc" },
    include: {
      inscripciones: { select: { courseId: true } },
      contenidosVistos: { select: { id: true } },
    },
  });

  console.log(`Total de estudiantes: ${estudiantes.length}\n`);
  estudiantes.forEach((e, i) => {
    console.log(
      `${i + 1}. [${e.id}] ${e.nombre} ${e.apellido} <${e.email}> grado=${e.grado ?? "-"} estado=${e.estado} creado=${e.createdAt.toISOString()} inscripciones=${e.inscripciones.length} vistas=${e.contenidosVistos.length}`
    );
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
