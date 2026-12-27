import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  ClipboardList,
  Inbox,
  Lock,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MarkdownContent } from "@/components/markdown-content";
import {
  ActivitySubmissionsList,
  type EntregaRevisionItem,
} from "@/components/activity-submissions-list";
import { Badge } from "@/components/ui/badge";
import { crearUrlDescarga } from "@/lib/supabase/storage";
import { estadoDeLaEntrega } from "@/lib/activity-submission";
import { EditActivityWindowForm } from "@/components/edit-activity-window-form";
import { EditActivityDetailsDialog } from "@/components/edit-activity-details-dialog";
import { DuplicateEvaluableButton } from "@/components/duplicate-evaluable-button";
import { ZONA_DEL_COLEGIO } from "@/lib/zona-horaria";

// Pantalla de revisión de una actividad (19/11/2026): el tutor ve quién
// entregó, qué entregó, y califica ahí mismo. También lista a los
// estudiantes que no han entregado, que es la mitad de la información que
// un docente necesita y que no se ve si solo se listan las entregas.
export default async function RevisarActividadPage({
  params,
}: {
  params: Promise<{ courseId: string; actividadId: string }>;
}) {
  const { courseId, actividadId } = await params;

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

  const actividad = await prisma.actividades.findUnique({
    where: { id: actividadId },
    include: {
      course: true,
      entregas: {
        include: { user: true },
        orderBy: { entregadaEn: "desc" },
      },
    },
  });

  if (!actividad || actividad.courseId !== courseId) {
    notFound();
  }

  // El curso debe ser del tutor autenticado: sin esto, cualquier tutor
  // podría revisar las entregas de un curso ajeno adivinando el id.
  if (actividad.course.tutorId !== usuarioActual.id) {
    notFound();
  }

  const inscritos = await prisma.courseUsers.findMany({
    where: { courseId },
    include: { user: true },
  });

  const idsConEntrega = new Set(actividad.entregas.map((entrega) => entrega.userId));
  const sinEntregar = inscritos.filter((inscripcion) => !idsConEntrega.has(inscripcion.userId));
  const calificadas = actividad.entregas.filter((entrega) => entrega.nota !== null).length;

  // Las URLs de descarga son firmadas y de corta duración, así que se
  // generan en cada carga de la página (mismo criterio que en US09/US16).
  const entregasConArchivo = await Promise.all(
    actividad.entregas.map(async (entrega) => ({
      ...entrega,
      urlArchivo: entrega.archivo ? await crearUrlDescarga(entrega.archivo, 300) : null,
    }))
  );

  const formatoFecha = new Intl.DateTimeFormat("es-CO", {
    // Con la zona explícita: sin ella, el servidor formatea en UTC y el
    // navegador en Bogotá, y la misma pantalla muestra dos horas distintas.
    timeZone: ZONA_DEL_COLEGIO,
    dateStyle: "medium",
    timeStyle: "short",
  });

  const entregasParaRevision: EntregaRevisionItem[] = entregasConArchivo.map((entrega) => ({
    id: entrega.id,
    nombreEstudiante: `${entrega.user.nombre} ${entrega.user.apellido}`,
    entregadaEnMs: entrega.entregadaEn.getTime(),
    fechaEntregaTexto: formatoFecha.format(entrega.entregadaEn),
    fueraDePlazo: Boolean(actividad.fechaLimite && entrega.entregadaEn > actividad.fechaLimite),
    texto: entrega.texto,
    archivo: entrega.archivo,
    nombreArchivo: entrega.nombreArchivo,
    urlArchivo: entrega.urlArchivo,
    nota: entrega.nota,
    retroalimentacion: entrega.retroalimentacion,
  }));

  // US52 (26/11/2026): el estado de la ventana de entrega se veía solo del
  // lado del estudiante. El tutor califica sin saber si la actividad sigue
  // aceptando trabajos, que es justo lo que decide si tiene sentido esperar
  // a alguien o ya puede cerrar la nota.
  const estadoVentana = estadoDeLaEntrega(
    { fechaLimite: actividad.fechaLimite, fechaCierre: actividad.fechaCierre },
    new Date()
  );

  const textoVentana = {
    abierta: "Abierta",
    fuera_de_plazo: "Fuera de plazo (sigue aceptando)",
    cerrada: "Cerrada: ya no acepta entregas",
  }[estadoVentana];

  return (
    <AppShell
      usuario={usuarioActual}
      courseId={courseId}
      breadcrumbs={[
        { label: "Mis cursos", href: "/tutor/cursos" },
        { label: actividad.course.titulo, href: `/tutor/cursos/${courseId}` },
        { label: actividad.titulo },
      ]}
    >
      <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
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

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
                {actividad.titulo}
              </h1>
              {actividad.descripcion && (
                <p className="text-sm text-muted-foreground">{actividad.descripcion}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="text-xs font-semibold">
                <ClipboardList className="mr-1 size-3 text-primary" aria-hidden="true" />
                {actividad.puntajeMaximo} puntos
              </Badge>
              {actividad.fechaLimite && (
                <Badge variant="outline" className="text-xs font-semibold">
                  <CalendarClock className="mr-1 size-3 text-primary" aria-hidden="true" />
                  Vence {formatoFecha.format(actividad.fechaLimite)}
                </Badge>
              )}
              {actividad.fechaCierre && (
                <Badge variant="outline" className="text-xs font-semibold">
                  <Lock className="mr-1 size-3 text-primary" aria-hidden="true" />
                  Cierra {formatoFecha.format(actividad.fechaCierre)}
                </Badge>
              )}
              <Badge
                variant={
                  estadoVentana === "cerrada"
                    ? "destructive"
                    : estadoVentana === "fuera_de_plazo"
                      ? "warning"
                      : "success"
                }
                className="text-xs font-semibold"
              >
                {textoVentana}
              </Badge>
            </div>
          </div>
        </div>

        <section className="space-y-3 rounded-2xl border border-border/80 bg-card p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">Instrucciones</h2>
          <MarkdownContent contenido={actividad.instrucciones} />
        </section>

        <div className="flex flex-wrap gap-3">
          <Badge variant="outline" className="text-xs font-semibold">
            <Inbox className="mr-1 size-3 text-primary" aria-hidden="true" />
            {actividad.entregas.length} de {inscritos.length} entregaron
          </Badge>
          <Badge variant="outline" className="text-xs font-semibold">
            {calificadas} calificadas
          </Badge>
        </div>

        <div className="flex flex-wrap items-start gap-3">
          <EditActivityDetailsDialog
            actividadId={actividad.id}
            tituloActual={actividad.titulo}
            descripcionActual={actividad.descripcion}
            instruccionesActuales={actividad.instrucciones}
            puntajeMaximoActual={actividad.puntajeMaximo}
            tipoEntregaActual={actividad.tipoEntrega}
            tieneEntregas={actividad.entregas.length > 0}
          />
          <EditActivityWindowForm
            actividadId={actividad.id}
            fechaLimite={actividad.fechaLimite}
            fechaCierre={actividad.fechaCierre}
          />
          <DuplicateEvaluableButton tipo="actividad" id={actividad.id} />
        </div>

        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-foreground">Entregas</h2>

          <ActivitySubmissionsList
            entregas={entregasParaRevision}
            puntajeMaximo={actividad.puntajeMaximo}
          />
        </section>

        {sinEntregar.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-muted-foreground" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-foreground">
                Sin entregar ({sinEntregar.length})
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {sinEntregar.map((inscripcion) => (
                <li key={inscripcion.id}>
                  <Badge variant="secondary" className="font-medium">
                    {inscripcion.user.nombre} {inscripcion.user.apellido}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </AppShell>
  );
}
