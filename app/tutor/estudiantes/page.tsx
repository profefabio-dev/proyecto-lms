import Link from "next/link";
// Corrección (27/11/2026): la página llama a `redirect()` tres veces y no lo
// importaba — no compilaba, así que `npm run verificar` y el CI fallaban y la
// pantalla habría dado error 500.
import { redirect } from "next/navigation";
import { Users, Sparkles, FolderKanban } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { CreateStudentForm } from "@/components/create-student-form";
import { BulkImportStudentsForm } from "@/components/bulk-import-students-form";
import { TutorStudentsTable } from "@/components/tutor-students-table";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { filtroUsuarioVisibleEnEspacio } from "@/lib/espacio-scope";
import { Rol } from "@prisma/client";
import { cn } from "@/lib/utils";

export default async function EstudiantesPage({
  searchParams,
}: {
  searchParams?: Promise<{ grupo?: string }>;
  // El objeto va con valor por omisión: Next siempre lo pasa, pero las
  // pruebas de esta pantalla llaman `EstudiantesPage()` sin argumentos para
  // comprobar las tres redirecciones, y sin esto no compilan.
} = {}) {
  const { grupo: grupoFiltro } = (await searchParams) ?? {};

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

  if (!usuarioActual.espacioId) {
    redirect("/login");
  }

  const baseWhere = filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId, Rol.ESTUDIANTE);
  const whereEstudiantes = grupoFiltro
    ? { ...baseWhere, grupoId: grupoFiltro }
    : baseWhere;

  const [grupos, estudiantes, cursos] = await Promise.all([
    prisma.grupos.findMany({
      where: { espacioId: usuarioActual.espacioId },
      select: { id: true, nombre: true },
      orderBy: { nombre: "asc" },
    }),
    prisma.users.findMany({
      where: whereEstudiantes,
      orderBy: { createdAt: "desc" },
    }),
    prisma.courses.findMany({
      where: { tutorId: usuarioActual.id },
      select: { id: true, titulo: true },
      orderBy: { titulo: "asc" },
    }),
  ]);

  return (
    <AppShell usuario={usuarioActual} breadcrumbs={[{ label: "Estudiantes" }]}>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* El formulario de registro individual vive dentro de un diálogo que
            abre este botón (OP07). La pantalla abre con el listado de
            alumnos y la opción de carga masiva, sin un formulario vacío. */}
        <PageHeader
          titulo="Gestión de Estudiantes"
          descripcion="Registra alumnos individualmente, realiza cargas masivas y gestiona credenciales de acceso."
          icono={Sparkles}
          insignia={`${estudiantes.length} ${estudiantes.length === 1 ? "alumno visible" : "alumnos visibles"}`}
          accion={<CreateStudentForm />}
        />

        {/* CARGA MASIVA (EXCEL O PDF) */}
        <BulkImportStudentsForm cursos={cursos} />

        {/* LISTADO DE ESTUDIANTES */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-primary" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Alumnos Registrados en tu Espacio
              </h2>
            </div>
            <Link
              href="/tutor/grupos"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "ml-auto gap-1.5 text-xs"
              )}
            >
              <FolderKanban className="size-3.5" aria-hidden="true" />
              Gestionar grupos
            </Link>
          </div>

          {grupos.length > 0 && (
            <nav className="flex flex-wrap gap-2 text-xs" aria-label="Filtrar por grupo">
              <Link
                href="/tutor/estudiantes"
                aria-current={!grupoFiltro ? "page" : undefined}
                className={cn(
                  "inline-flex items-center rounded-full border px-3.5 py-1.5 font-medium transition-colors touch:min-h-11",
                  !grupoFiltro
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                Todos los grupos
              </Link>
              {grupos.map((g) => {
                const activo = grupoFiltro === g.id;
                return (
                  <Link
                    key={g.id}
                    href={`/tutor/estudiantes?grupo=${g.id}`}
                    aria-current={activo ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center rounded-full border px-3.5 py-1.5 font-medium transition-colors touch:min-h-11",
                      activo
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {g.nombre}
                  </Link>
                );
              })}
            </nav>
          )}

          <TutorStudentsTable
            estudiantes={estudiantes.map((e) => ({
              id: e.id,
              nombre: e.nombre,
              apellido: e.apellido,
              email: e.email,
              estado: e.estado,
              grupoId: e.grupoId ?? null,
            }))}
            grupos={grupos}
            mensajeVacio={
              grupoFiltro
                ? "Este grupo todavía no tiene estudiantes asignados."
                : "Aún no hay estudiantes registrados en tus cursos."
            }
          />
        </section>
      </main>
    </AppShell>
  );
}
