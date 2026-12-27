import { redirect } from "next/navigation";
import { Award } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import {
  StudentGradesView,
  type CalificacionEstudianteItem,
} from "@/components/student-grades-view";
import { porcentajeDeNota, promediarPorcentajes, notaSobreCinco } from "@/lib/grades";

type Calificacion = CalificacionEstudianteItem;

/**
 * US46 — "Mis notas": el consolidado de calificaciones del Estudiante.
 *
 * Hasta hoy las notas existían pero estaban desparramadas: la de una
 * actividad solo se veía dentro de esa actividad, y la de un quiz dentro de
 * ese quiz. El Tutor tenía su panel de seguimiento desde el 19/11; el
 * estudiante no tenía nada equivalente y no podía responder la pregunta más
 * simple de todas: "¿cómo voy?".
 *
 * Dos cosas que no se mezclan por descuido:
 * - Una actividad trae su nota sobre el puntaje máximo que definió el Tutor;
 *   un quiz trae un porcentaje. Se normaliza todo a porcentaje en
 *   `lib/grades.ts` antes de promediar.
 * - De cada quiz se toma el MEJOR intento, el mismo criterio que ya usa la
 *   página del curso: en un quiz repetir es parte del aprendizaje.
 */
export default async function NotasEstudiantePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== "ESTUDIANTE") {
    redirect("/login");
  }

  const [entregas, intentos, inscripciones] = await Promise.all([
    // Solo las ya calificadas: una entrega sin nota todavía no es una nota.
    prisma.entregas.findMany({
      where: { userId: usuarioActual.id, nota: { not: null } },
      orderBy: { calificadaEn: "desc" },
      include: {
        actividad: {
          select: {
            id: true,
            titulo: true,
            puntajeMaximo: true,
            courseId: true,
          },
        },
      },
    }),
    prisma.intentosQuiz.findMany({
      where: { userId: usuarioActual.id },
      orderBy: { puntaje: "desc" },
      include: { quiz: { select: { id: true, titulo: true, courseId: true } } },
    }),
    prisma.courseUsers.findMany({
      where: { userId: usuarioActual.id },
      include: { course: { select: { id: true, titulo: true } } },
      orderBy: { fecha: "desc" },
    }),
  ]);

  // Mejor intento por quiz. Los intentos vienen ordenados de mayor a menor
  // puntaje, así que el primero de cada quiz es el mejor.
  const mejorPorQuiz = new Map<string, (typeof intentos)[number]>();
  for (const intento of intentos) {
    if (!mejorPorQuiz.has(intento.quizId)) {
      mejorPorQuiz.set(intento.quizId, intento);
    }
  }

  const calificacionesPorCurso = new Map<string, Calificacion[]>();

  function agregar(courseId: string, calificacion: Calificacion) {
    const actuales = calificacionesPorCurso.get(courseId) ?? [];
    actuales.push(calificacion);
    calificacionesPorCurso.set(courseId, actuales);
  }

  for (const entrega of entregas) {
    const porcentaje = porcentajeDeNota(entrega.nota ?? 0, entrega.actividad.puntajeMaximo);

    agregar(entrega.actividad.courseId, {
      id: entrega.id,
      clase: "ACTIVIDAD",
      titulo: entrega.actividad.titulo,
      detalle: `${entrega.nota} de ${entrega.actividad.puntajeMaximo} puntos`,
      porcentaje,
      retroalimentacion: entrega.retroalimentacion,
    });
  }

  for (const intento of mejorPorQuiz.values()) {
    agregar(intento.quiz.courseId, {
      id: intento.id,
      clase: "QUIZ",
      titulo: intento.quiz.titulo,
      detalle: `${intento.correctas} de ${intento.total} preguntas correctas`,
      porcentaje: Math.round(intento.puntaje),
      retroalimentacion: null,
    });
  }

  const cursosConNotas = inscripciones
    .map((inscripcion) => {
      const calificaciones = calificacionesPorCurso.get(inscripcion.course.id) ?? [];

      return {
        courseId: inscripcion.course.id,
        titulo: inscripcion.course.titulo,
        calificaciones,
        promedio: promediarPorcentajes(calificaciones.map((c) => c.porcentaje)),
      };
    })
    .filter((curso) => curso.calificaciones.length > 0);

  const todosLosPorcentajes = cursosConNotas.flatMap((curso) =>
    curso.calificaciones.map((c) => c.porcentaje)
  );
  const promedioGeneral = promediarPorcentajes(todosLosPorcentajes);

  return (
    <AppShell usuario={usuarioActual} breadcrumbs={[{ label: "Mis notas" }]}>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <PageHeader
          titulo="Mis Notas"
          descripcion="Todo lo que te han calificado, curso por curso: actividades entregadas y evaluaciones."
          icono={Award}
          insignia={
            promedioGeneral === null
              ? "Sin notas todavía"
              : `Promedio ${notaSobreCinco(promedioGeneral)} / 5.0`
          }
        />

        <StudentGradesView
          nombreEstudiante={`${usuarioActual.nombre} ${usuarioActual.apellido}`.trim()}
          cursos={cursosConNotas}
          promedioGeneral={promedioGeneral}
          totalCalificaciones={todosLosPorcentajes.length}
        />
      </main>
    </AppShell>
  );
}
