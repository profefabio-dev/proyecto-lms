import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  ClipboardList,
  FileQuestion,
  TrendingUp,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import {
  SeguimientoPlanillaView,
  type FilaSeguimientoCombinada,
} from "@/components/seguimiento-planilla-view";
import { calcularPromedioDelCurso, construirPlanilla } from "@/lib/gradebook";

// Panel de seguimiento del curso (19/11/2026): una fila por estudiante
// inscrito, con cuánto contenido ha visto, cuántas actividades entregó y su
// promedio. Hasta ahora esa información existía pero estaba repartida —
// las vistas en cada contenido, las entregas dentro de cada actividad — y
// no había ninguna pantalla que respondiera "¿cómo va cada estudiante?",
// que es la pregunta que un docente se hace primero.
export default async function SeguimientoPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== "TUTOR") {
    redirect("/login");
  }

  const curso = await prisma.courses.findUnique({
    where: { id: courseId },
    include: {
      inscritos: {
        include: { user: true },
      },
      // Solo lo que el estudiante puede ver cuenta para su avance: excluir
      // tanto contenido oculto como lecciones dentro de bloques NO_DISPONIBLE
      // para que el % de Seguimiento coincida 1:1 con el 100 % del estudiante.
      contenidos: {
        where: {
          visible: true,
          OR: [{ seccionId: null }, { seccion: { estado: "DISPONIBLE" } }],
        },
        select: { id: true },
      },
      actividades: {
        where: { visible: true },
        orderBy: { orden: "asc" },
        select: { id: true, titulo: true, puntajeMaximo: true },
      },
      // 22/11/2026: las evaluaciones entran a esta pantalla por la planilla
      // de abajo — hasta ahora el seguimiento solo miraba actividades, así
      // que la mitad de lo que se califica en el curso no aparecía.
      quizzes: {
        where: { visible: true },
        orderBy: { orden: "asc" },
        select: { id: true, titulo: true },
      },
    },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    notFound();
  }

  const idsContenidos = curso.contenidos.map((contenido) => contenido.id);
  const idsActividades = curso.actividades.map((actividad) => actividad.id);
  const idsQuizzes = curso.quizzes.map((quiz: { id: string }) => quiz.id);

  // Tres consultas independientes en paralelo (Promise.all) en vez de tres
  // viajes secuenciales a Postgres — el cruce sigue armándose en memoria.
  const [vistas, entregas, intentos] = await Promise.all([
    idsContenidos.length
      ? prisma.contentViews.findMany({
          where: { contentId: { in: idsContenidos } },
          select: { userId: true },
        })
      : Promise.resolve([]),
    idsActividades.length
      ? prisma.entregas.findMany({
          where: { actividadId: { in: idsActividades } },
          select: { userId: true, nota: true, actividadId: true },
        })
      : Promise.resolve([]),
    idsQuizzes.length
      ? prisma.intentosQuiz.findMany({
          where: { quizId: { in: idsQuizzes } },
          select: { userId: true, quizId: true, puntaje: true },
        })
      : Promise.resolve([]),
  ]);

  const filas = curso.inscritos
    .map((inscripcion) => {
      const vistasDelEstudiante = vistas.filter(
        (vista) => vista.userId === inscripcion.userId
      ).length;

      const entregasDelEstudiante = entregas.filter(
        (entrega) => entrega.userId === inscripcion.userId
      );

      const calificadas = entregasDelEstudiante.filter((entrega) => entrega.nota !== null);

      const avance = idsContenidos.length
        ? Math.round((vistasDelEstudiante / idsContenidos.length) * 100)
        : 0;

      return {
        id: inscripcion.id,
        userId: inscripcion.userId,
        nombre: `${inscripcion.user.nombre} ${inscripcion.user.apellido}`,
        grado: inscripcion.user.grado,
        vistas: vistasDelEstudiante,
        avance,
        entregadas: entregasDelEstudiante.length,
        calificadas: calificadas.length,
      };
    })
    // Primero quien va más atrasado: es a quien el docente necesita ver.
    .sort((a, b) => a.avance - b.avance || a.nombre.localeCompare(b.nombre, "es"));

  // La planilla usa el mismo orden de filas que la tabla de arriba (más
  // atrasado primero), para que el docente no tenga que buscar al mismo
  // estudiante en dos ordenamientos distintos.
  // El parámetro de tipo va explícito: `filas` viene de datos de Prisma, y
  // sin él TypeScript infiere el genérico como su cota (`{ id: string }`) y
  // pierde el nombre del estudiante — el mismo caso ya documentado en el
  // reproductor de lecciones (US43).
  const planilla = construirPlanilla<{ id: string; nombre: string }>({
    estudiantes: filas.map((fila) => ({ id: fila.userId, nombre: fila.nombre })),
    actividades: curso.actividades,
    quizzes: curso.quizzes,
    entregas,
    intentos,
  });

  // Un solo cálculo de promedio (actividades + evaluaciones) para la tarjeta
  // superior, la tabla de resumen y la planilla de abajo — antes los dos
  // bloques de arriba solo promediaban actividades y no coincidían con "Mis notas".
  const planillaPorEstudiante = new Map<string, (typeof planilla.filas)[number]>(
    planilla.filas.map((fila) => [fila.estudiante.id, fila])
  );
  const filasCombinadas: FilaSeguimientoCombinada[] = filas.map((fila) => {
    const filaPlanilla = planillaPorEstudiante.get(fila.userId);
    return {
      ...fila,
      promedio: filaPlanilla?.promedio ?? null,
      celdas: filaPlanilla?.celdas ?? [],
      sinEntregar: filaPlanilla?.sinEntregar ?? 0,
    };
  });

  const promedioCurso = calcularPromedioDelCurso(planilla.filas);

  return (
    <AppShell
      usuario={usuarioActual}
      courseId={courseId}
      breadcrumbs={[
        { label: "Mis cursos", href: "/tutor/cursos" },
        { label: curso.titulo, href: `/tutor/cursos/${courseId}` },
        { label: "Seguimiento" },
      ]}
    >
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <Link
            href={`/tutor/cursos/${courseId}`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "min-h-11 gap-2 font-semibold"
            )}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al curso
          </Link>

          <PageHeader
            titulo="Seguimiento del curso"
            descripcion={`Cómo va cada estudiante de ${curso.titulo}.`}
            icono={TrendingUp}
            insignia={`${curso.inscritos.length} ${curso.inscritos.length === 1 ? "estudiante" : "estudiantes"}`}
          />
        </div>

        {/* 23/11/2026: faltaba la tarjeta de evaluaciones. La planilla de
            abajo sí las cuenta como columnas, así que un curso con una
            actividad y una evaluación mostraba "Actividades 1" encima de
            una tabla con dos columnas — un número que no cuadraba con lo
            que se veía justo debajo. */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1 rounded-2xl border border-border/80 bg-card p-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <BookOpen className="size-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">Lecciones</span>
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">
              {curso.contenidos.length}
            </p>
          </div>

          <div className="space-y-1 rounded-2xl border border-border/80 bg-card p-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ClipboardList className="size-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">Actividades</span>
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">
              {curso.actividades.length}
            </p>
          </div>

          <div className="space-y-1 rounded-2xl border border-border/80 bg-card p-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FileQuestion className="size-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">Evaluaciones</span>
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">
              {curso.quizzes.length}
            </p>
          </div>

          <div className="space-y-1 rounded-2xl border border-border/80 bg-card p-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="size-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide">
                Promedio del curso
              </span>
            </div>
            <p className="font-heading text-2xl font-bold text-foreground">
              {promedioCurso === null ? "—" : `${promedioCurso.toFixed(0)}%`}
            </p>
          </div>
        </div>

        <SeguimientoPlanillaView
          courseId={courseId}
          tituloCurso={curso.titulo}
          totalContenidos={curso.contenidos.length}
          totalActividades={curso.actividades.length}
          columnas={planilla.columnas}
          filas={filasCombinadas}
        />
      </main>
    </AppShell>
  );
}
