import Link from "next/link";
import { redirect } from "next/navigation";
import { Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import type { Rol } from "@prisma/client";
import { BulkImportStudentsForm } from "@/components/bulk-import-students-form";
import { AdminUsersTable } from "@/components/admin-users-table";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { cn } from "@/lib/utils";
import { filtroUsuarioVisibleEnEspacio } from "@/lib/espacio-scope";

const ROLES_FILTRO: { valor: Rol | "TODOS"; etiqueta: string }[] = [
  { valor: "TODOS", etiqueta: "Todos" },
  { valor: "ADMINISTRADOR", etiqueta: "Administradores" },
  { valor: "TUTOR", etiqueta: "Tutores" },
  { valor: "ESTUDIANTE", etiqueta: "Estudiantes" },
];

function esRolValido(valor: string | undefined): valor is Rol {
  return valor === "ADMINISTRADOR" || valor === "TUTOR" || valor === "ESTUDIANTE";
}

export default async function UsuariosPage({
  searchParams,
}: {
  searchParams: Promise<{ rol?: string }>;
}) {
  const { rol } = await searchParams;

  // Solo un Administrador autenticado puede ver el listado completo de
  // usuarios del sistema (mismo patrón de guarda usado en las páginas
  // de Tutor: verificar sesión y luego el rol contra la tabla Users).
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual || usuarioActual.rol !== "ADMINISTRADOR") {
    redirect("/login");
  }

  // Épica Multi-docente (US24): un Administrador solo administra su propio
  // espacio — nunca hay un Administrador sin espacioId en la práctica una
  // vez aplicada la migración de la épica (todo Administrador existente
  // quedó asignado al espacio por defecto), pero se valida de todas formas
  // para no dejar pasar un caso raro sin manejar.
  if (!usuarioActual.espacioId) {
    redirect("/login");
  }

  const filtroRol = esRolValido(rol) ? rol : undefined;

  const usuarios = await prisma.users.findMany({
    where: filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId, filtroRol),
    orderBy: { createdAt: "desc" },
  });

  return (
    <AppShell
      usuario={usuarioActual}
      breadcrumbs={[{ label: "Panel", href: "/admin" }, { label: "Usuarios" }]}
    >
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <PageHeader
          titulo="Usuarios del sistema"
          descripcion="Listado de todos los administradores, tutores y estudiantes registrados."
          icono={Users}
          insignia={`${usuarios.length} ${usuarios.length === 1 ? "usuario" : "usuarios"}`}
        />

        {/* US29: un Administrador crea estudiantes sin inscribirlos a
            ningún curso (eso lo hace después un Tutor, criterio 10) —
            por eso este formulario nunca recibe la prop `cursos`. */}
        <BulkImportStudentsForm />

        <section className="space-y-4">
          <nav className="flex flex-wrap gap-2 text-sm" aria-label="Filtrar por rol">
            {ROLES_FILTRO.map(({ valor, etiqueta }) => {
              const activo = valor === "TODOS" ? !filtroRol : filtroRol === valor;
              const href = valor === "TODOS" ? "/admin/usuarios" : `/admin/usuarios?rol=${valor}`;

              return (
                <Link
                  key={valor}
                  href={href}
                  aria-current={activo ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center rounded-full border px-4 py-1.5 font-medium transition-colors touch:min-h-11",
                    activo
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:bg-muted"
                  )}
                >
                  {etiqueta}
                </Link>
              );
            })}
          </nav>

          <AdminUsersTable
            usuarios={usuarios.map((u) => ({
              id: u.id,
              nombre: u.nombre,
              apellido: u.apellido,
              email: u.email,
              rol: u.rol,
              estado: u.estado,
            }))}
            mostrarColumnaRol
            usuarioActualId={usuarioActual.id}
            mensajeVacio={`No hay usuarios ${filtroRol ? "con ese rol" : "registrados"} todavía.`}
            placeholderBusqueda="Buscar usuario por nombre o correo..."
          />
        </section>
      </main>
    </AppShell>
  );
}
