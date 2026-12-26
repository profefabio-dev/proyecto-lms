import { redirect } from "next/navigation";
import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { CreateCourseForm } from "@/components/create-course-form";
import { TutorCoursesList } from "@/components/tutor-courses-list";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";

export default async function CursosPage() {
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

  const cursos = await prisma.courses.findMany({
    where: { tutorId: usuarioActual.id },
    include: {
      secciones: {
        orderBy: { orden: "asc" },
        select: {
          id: true,
          titulo: true,
          contenidos: {
            orderBy: { orden: "asc" },
            select: { id: true, titulo: true },
          },
          _count: {
            select: { actividades: true, quizzes: true },
          },
        },
      },
      _count: {
        select: { inscritos: true, contenidos: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AppShell usuario={usuarioActual} breadcrumbs={[{ label: "Mis cursos" }]}>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* El formulario de creación vive dentro de un diálogo que abre este
            botón, así la pantalla arranca mostrando los cursos y no un
            formulario vacío (rediseño de 2026-11). */}
        <PageHeader
          titulo="Mis Cursos y Asignaturas"
          descripcion="Crea nuevos cursos, organiza contenidos por semanas y asigna estudiantes."
          icono={Sparkles}
          insignia={`${cursos.length} ${cursos.length === 1 ? "curso registrado" : "cursos registrados"}`}
          accion={<CreateCourseForm />}
        />

        {/* LISTADO DE CURSOS */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-foreground">Cursos Disponibles</h2>

          <TutorCoursesList
            cursos={cursos.map((curso) => ({
              id: curso.id,
              titulo: curso.titulo,
              descripcion: curso.descripcion,
              imagen: curso.imagen,
              estado: curso.estado,
              createdAt: curso.createdAt,
              inscritosCount: curso._count.inscritos,
              contenidosCount: curso._count.contenidos,
              temas: curso.secciones.map((s) => ({
                id: s.id,
                titulo: s.titulo,
                subtemas: s.contenidos.map((c) => c.titulo),
                actividadesCount: s._count.actividades,
                quizzesCount: s._count.quizzes,
              })),
            }))}
          />
        </section>
      </main>
    </AppShell>
  );
}
