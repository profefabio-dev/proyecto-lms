import { redirect } from "next/navigation";
import { UserCog, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { CreateTutorForm } from "@/components/create-tutor-form";
import { AdminUsersTable } from "@/components/admin-users-table";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Rol } from "@prisma/client";

export default async function TutoresPage() {
  // Esta página no tenía guarda de sesión/rol antes de este pase de
  // diseño — se agrega aquí junto con el header, siguiendo el mismo
  // patrón ya usado en el resto de páginas de Admin (era un vacío real:
  // cualquier persona con sesión activa, sin importar su rol, podía
  // entrar a /admin/tutores y crear tutores nuevos).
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

  // Épica Multi-docente (US24): un Administrador solo ve/gestiona los
  // Tutores de su propio espacio. Caso defensivo — todo Administrador
  // existente quedó con espacioId asignado por la migración de la épica.
  if (!usuarioActual.espacioId) {
    redirect("/login");
  }

  const tutores = await prisma.users.findMany({
    where: { rol: Rol.TUTOR, espacioId: usuarioActual.espacioId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AppShell
      usuario={usuarioActual}
      breadcrumbs={[{ label: "Panel", href: "/admin" }, { label: "Tutores" }]}
    >
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* El formulario de creación vive dentro de un diálogo que abre este
            botón (OP07), así la pantalla arranca mostrando los tutores y no un
            formulario vacío encima del listado. */}
        <PageHeader
          titulo="Gestión de Tutores"
          descripcion="Crea cuentas de tutor y administra sus datos de acceso."
          icono={UserCog}
          insignia={`${tutores.length} ${tutores.length === 1 ? "tutor" : "tutores"}`}
          accion={<CreateTutorForm />}
        />

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Users className="size-5 text-primary" aria-hidden="true" />
            <h2 className="font-heading text-xl font-bold text-foreground">Tutores registrados</h2>
          </div>

          <AdminUsersTable
            usuarios={tutores.map((t) => ({
              id: t.id,
              nombre: t.nombre,
              apellido: t.apellido,
              email: t.email,
              rol: t.rol,
              estado: t.estado,
            }))}
            mensajeVacio="Todavía no hay tutores registrados."
            placeholderBusqueda="Buscar tutor por nombre o correo..."
          />
        </section>
      </main>
    </AppShell>
  );
}
