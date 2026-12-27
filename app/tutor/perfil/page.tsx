import { redirect } from "next/navigation";
import { IdCard } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { TutorProfileEditor } from "@/components/tutor-profile-editor";
import { parsearPerfilTutor } from "@/lib/perfil-tutor";

/**
 * US33 (27/12/2026) — Panel de edición de Hoja de Vida y Perfil Motivacional
 * del Tutor (`/tutor/perfil`).
 *
 * Exclusivo para usuarios con rol `TUTOR`: cada docente edita únicamente su
 * propio perfil (`userId: usuarioActual.id`).
 */
export default async function TutorPerfilPage() {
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

  const registroPerfil = await prisma.perfilesTutor.findUnique({
    where: { userId: usuarioActual.id },
  });

  const perfilInicial = parsearPerfilTutor(registroPerfil);

  return (
    <AppShell usuario={usuarioActual} breadcrumbs={[{ label: "Mi perfil" }]}>
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <PageHeader
          titulo="Mi Perfil y Hoja de Vida"
          descripcion="Comparte tu trayectoria, logros, mensaje motivador, hobbies y redes educativas. En tus cursos aparece siempre contraído para que cada estudiante lo despliegue si desea conocerte mejor."
          icono={IdCard}
          insignia="Perfil Docente"
        />

        <TutorProfileEditor
          nombre={usuarioActual.nombre}
          apellido={usuarioActual.apellido}
          perfilInicial={perfilInicial}
        />
      </main>
    </AppShell>
  );
}
