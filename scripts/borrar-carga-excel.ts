// Script temporal (22/09/2026), a pedido del docente: borra definitivamente
// (Users + cuenta de Supabase Auth) a TODOS los estudiantes que fueron
// cargados mediante la carga masiva desde Excel/PDF (US29) — sin importar
// de qué archivo vinieron — para dejar el listado de estudiantes en blanco,
// conservando solo las cuentas creadas manualmente.
//
// Criterio para identificar "cargado por Excel/PDF" (más confiable que
// cruzar contra un archivo específico, como hacía scripts/borrar-listado-1.ts):
// el email interno autogenerado por `lib/auth/generar-email-interno.ts`
// SOLO lo usa la carga masiva (US29) — un estudiante creado a mano (US06)
// siempre trae un email real, escrito por el Tutor/Administrador en el
// formulario. Así que:
//     rol = ESTUDIANTE  Y  email termina en "@estudiantes-lms.local"
// identifica exactamente a los estudiantes cargados por archivo, sin
// depender de qué Excel/PDF específico se haya usado.
//
// Por seguridad, este script SIEMPRE hace un "dry run" (solo muestra qué
// borraría) a menos que se pase --confirmar. Si alguno tiene inscripciones
// o vistas de contenido reales (se usó de verdad, no quedó solo como
// registro suelto), se excluye del borrado salvo que además se pase
// --forzar-todos — última red de seguridad.
//
// Uso:
//   npx tsx scripts/borrar-carga-excel.ts                  (solo muestra, no borra nada)
//   npx tsx scripts/borrar-carga-excel.ts --confirmar       (borra los que no tienen actividad)
//   npx tsx scripts/borrar-carga-excel.ts --confirmar --forzar-todos   (borra todos, incluso con actividad)

import { prisma } from "../lib/prisma";
import { supabaseAdmin } from "../lib/supabase/admin";

async function main() {
  const confirmar = process.argv.includes("--confirmar");
  const forzarTodos = process.argv.includes("--forzar-todos");

  const candidatos = await prisma.users.findMany({
    where: {
      rol: "ESTUDIANTE",
      email: { endsWith: "@estudiantes-lms.local" },
    },
    include: {
      inscripciones: { select: { courseId: true } },
      contenidosVistos: { select: { id: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  const conActividad = candidatos.filter(
    (e) => e.inscripciones.length > 0 || e.contenidosVistos.length > 0
  );
  const sinActividad = candidatos.filter(
    (e) => e.inscripciones.length === 0 && e.contenidosVistos.length === 0
  );

  console.log(`Estudiantes cargados por Excel/PDF (email @estudiantes-lms.local): ${candidatos.length}`);
  console.log(`  - Sin actividad (inscripciones=0, vistas=0): ${sinActividad.length}`);
  console.log(`  - CON actividad real (no se tocan salvo --forzar-todos): ${conActividad.length}`);
  console.log("");

  if (conActividad.length > 0) {
    console.log("=== Con actividad real (revisar antes de forzar) ===");
    for (const e of conActividad) {
      console.log(
        `  [${e.id}] ${e.nombre} ${e.apellido} <${e.email}> grado=${e.grado ?? "-"} inscripciones=${e.inscripciones.length} vistas=${e.contenidosVistos.length}`
      );
    }
    console.log("");
  }

  const aBorrar = forzarTodos ? candidatos : sinActividad;

  console.log(`=== ${confirmar ? "BORRANDO" : "Se borrarían (dry run)"}: ${aBorrar.length} estudiantes ===`);
  for (const e of aBorrar) {
    console.log(`  [${e.id}] ${e.nombre} ${e.apellido} <${e.email}>`);
  }

  if (!confirmar) {
    console.log("\nNo se borró nada todavía. Corre de nuevo con --confirmar para borrar los de arriba.");
    return;
  }

  let borrados = 0;
  for (const e of aBorrar) {
    await prisma.courseUsers.deleteMany({ where: { userId: e.id } });
    await prisma.contentViews.deleteMany({ where: { userId: e.id } });
    if (e.authId) {
      const { error } = await supabaseAdmin.auth.admin.deleteUser(e.authId);
      if (error) {
        console.error(`  ! No se pudo borrar la cuenta de Auth de ${e.email}: ${error.message}`);
      }
    }
    await prisma.users.delete({ where: { id: e.id } });
    borrados += 1;
  }
  console.log(`\nListo: ${borrados} estudiantes borrados definitivamente (Users + Supabase Auth).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
