import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  Inbox,
  Sparkles,
  BookOpen,
  ClipboardList,
  Layers,
  Megaphone,
  Plus,
  Settings2,
  Share2,
  TrendingUp,
  UserPlus,
  Users,
  Eye,
  BookA,
} from "lucide-react";
import { ShareCourseForm } from "@/components/share-course-form";
import { EnrollGroupDialog } from "@/components/enroll-group-dialog";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { filtroUsuarioVisibleEnEspacio } from "@/lib/espacio-scope";
import { AssignStudentsForm } from "@/components/assign-students-form";
import { UnenrollStudentsForm } from "@/components/unenroll-students-form";
import { CreateVideoContentForm } from "@/components/create-video-content-form";
import { UploadDocumentForm } from "@/components/upload-document-form";
import { CreateTextContentForm } from "@/components/create-text-content-form";
import { CreateLinkContentForm } from "@/components/create-link-content-form";
import { CreateCodeContentForm } from "@/components/create-code-content-form";
import { CreateActivityForm } from "@/components/create-activity-form";
import { CreateAnnouncementForm } from "@/components/create-announcement-form";
import { AnnouncementList } from "@/components/announcement-list";
import { GlossaryList } from "@/components/glossary-list";
import { CreateGlossaryTermForm } from "@/components/create-glossary-term-form";
import { CreateQuizForm } from "@/components/create-quiz-form";
import { DeleteEvaluacionForm } from "@/components/delete-evaluacion-form";
import { TutorContentItem } from "@/components/tutor-content-item";
import { SectionControls } from "@/components/section-controls";
import { CreateSectionForm } from "@/components/create-section-form";
import { claseColorBloque } from "@/lib/bloques";
import { BloqueIcono } from "@/components/bloque-icono";
import { SectionAppearanceForm } from "@/components/section-appearance-form";
import { RenameSectionForm } from "@/components/rename-section-form";
import { CourseStatusSelect } from "@/components/course-status-select";
import { crearUrlDescarga } from "@/lib/supabase/storage";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { agruparContenidoPorSeccion, contenidoSinSeccion } from "@/lib/group-content-by-section";
import { CourseClassCodeCard } from "@/components/course-class-code-card";
import { ChangeCoverDialog } from "@/components/change-cover-form";
import {
  PORTADA_POR_OMISION,
  esPortadaDeBiblioteca,
  rutaDePortada,
  sugerirPortada,
} from "@/lib/portadas";
import { formatearFecha } from "@/lib/zona-horaria";

export default async function CursoDetallePage({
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
      contenidos: {
        orderBy: { orden: "asc" },
        // US61: el conteo de vistas es lo que la pantalla avisa antes de
        // dejar borrar una lección, porque borrarlas mueve el avance.
        include: { documentos: true, _count: { select: { vistos: true } } },
      },
      secciones: {
        orderBy: { orden: "asc" },
      },
      // US54 (27/11/2026): el glosario del curso. Acá sí se trae completo:
      // esta pantalla es donde el docente lo escribe.
      glosario: { select: { id: true, termino: true, definicion: true } },
      // US53 (25/11/2026): los anuncios de este curso, lo más nuevo primero.
      anuncios: {
        orderBy: { createdAt: "desc" },
        include: { tutor: { select: { nombre: true, apellido: true } } },
      },
      actividades: {
        orderBy: { orden: "asc" },
        include: {
          // Cuántas entregas lleva cada actividad, para mostrar el avance
          // sin traerse todas las entregas a esta pantalla.
          _count: { select: { entregas: true } },
        },
      },
      quizzes: {
        orderBy: { orden: "asc" },
        include: {
          _count: { select: { preguntas: true, intentos: true } },
        },
      },
      // US60: saber si el curso pertenece a alguna ruta para advertir al tutor
      // que retirar a un estudiante del curso no lo desasocia de la ruta.
      rutas: {
        select: {
          ruta: { select: { titulo: true } },
        },
      },
    },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    notFound();
  }

  // US47: cuántos docentes tomaron este curso. Es la señal que hace que
  // compartir se sienta útil, y la que US48 usará para ordenar el catálogo.
  const adopciones = await prisma.courses.count({ where: { origenCursoId: curso.id } });

  const idsInscritos = curso.inscritos.map((inscripcion) => inscripcion.userId);

  // Corrección del 16/09/2026: la revisión de seguridad de esta misma
  // mañana había agregado aquí el filtro de espacio de US24
  // (`filtroUsuarioVisibleEnEspacio`), pensando que era la misma fuga que
  // ya se corrigió en `/tutor/estudiantes`. Era un error: ese filtro exige
  // que el estudiante ya tenga una inscripción previa para considerarlo
  // "visible", así que ningún estudiante recién creado (por US06 o por la
  // carga masiva de US29) podía asignarse nunca a ningún curso, en ningún
  // espacio — la función quedó inservible. Además, el diseño ya
  // documentado de esta épica (`Backlog.md`, US26) dice explícitamente que
  // un estudiante creado en un espacio **debe poder** ser asignado después
  // por un Tutor de otro espacio distinto, sin duplicar su cuenta — un
  // Estudiante es una cuenta global compartida, a propósito, y este
  // selector es un buscador de ese universo global de estudiantes para
  // inscribir, no un listado de "mis estudiantes" (eso sí sigue filtrado
  // por espacio en `/tutor/estudiantes`, correctamente). Se revierte al
  // comportamiento original: cualquier estudiante del sistema que todavía
  // no esté inscrito en este curso puntual.
  // 17/09/2026, pedido por el docente: un estudiante con matrícula
  // cancelada (desactivado por un Administrador, US20) no debe seguir
  // apareciendo como candidato para asignar a un curso nuevo — solo se
  // excluye de este selector, su historial y su inscripción en cursos
  // donde ya estaba no se tocan.
  // US50 (25/11/2026): el selector se limita a los estudiantes del espacio
  // del Tutor. Hasta hoy listaba a TODOS los estudiantes activos de la
  // plataforma, con nombre y correo, incluidos los de otros colegios — una
  // fuga de datos de menores de edad entre espacios, anotada desde el
  // 16/09/2026 y sin corregir porque el intento de ese día rompía la
  // asignación de estudiantes nuevos. Ahora el filtro ya los contempla
  // (inscripción en el espacio **o** cuenta creada en él), así que se puede
  // aplicar sin romper nada.
  //
  // Un estudiante de otro colegio ya no aparece aquí. Que un mismo estudiante
  // pueda estar en cursos de dos espacios sigue siendo cierto y soportado
  // (US26) — lo que cambia es que traerlo deja de ser cosa del selector; ver
  // la historia del código de inscripción en `Backlog.md`.
  //
  // Si el Tutor no tuviera espacio —no debería pasar, la migración de la
  // épica se lo asignó a todos— el filtro no encuentra a nadie y el selector
  // sale vacío. Falla cerrado, que es como debe fallar.
  const estudiantesDisponibles = await prisma.users.findMany({
    where: {
      ...filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? "", Rol.ESTUDIANTE),
      estado: "ACTIVO",
      id: idsInscritos.length > 0 ? { notIn: idsInscritos } : undefined,
    },
    orderBy: { nombre: "asc" },
  });

  const gruposDelEspacio = usuarioActual.espacioId
    ? await prisma.grupos.findMany({
        where: { espacioId: usuarioActual.espacioId },
        select: {
          id: true,
          nombre: true,
          _count: { select: { estudiantes: true } },
        },
        orderBy: { nombre: "asc" },
      })
    : [];

  // URLs firmadas para descarga de documentos
  const contenidosConDocumentos = await Promise.all(
    curso.contenidos.map(async (contenido) => {
      if (contenido.tipo !== "DOCUMENTO") {
        return { ...contenido, documentosConUrl: [], vistas: contenido._count.vistos };
      }

      const documentosConUrl = await Promise.all(
        contenido.documentos.map(async (documento) => ({
          ...documento,
          url: await crearUrlDescarga(documento.archivo),
        }))
      );

      return { ...contenido, documentosConUrl, vistas: contenido._count.vistos };
    })
  );

  const gruposDeSeccion = agruparContenidoPorSeccion(contenidosConDocumentos, [...curso.secciones]);
  const contenidoSueltoTutor = contenidoSinSeccion(contenidosConDocumentos);
  const opcionesDeSeccion = curso.secciones.map((seccion) => ({
    id: seccion.id,
    titulo: seccion.titulo,
  }));

  const portadaSugerida = esPortadaDeBiblioteca(curso.imagen)
    ? (curso.imagen ?? PORTADA_POR_OMISION).replace("/portadas/", "").replace(".svg", "")
    : sugerirPortada(curso.titulo, curso.descripcion ?? "");
  const portadaActualUrl = curso.imagen ?? rutaDePortada(PORTADA_POR_OMISION);

  return (
    <AppShell
      usuario={usuarioActual}
      breadcrumbs={[{ label: "Mis cursos", href: "/tutor/cursos" }, { label: curso.titulo }]}
      accion={
        /* US42 (26/11/2026): acá arriba, no entre los accesos de la cabecera
           del curso, donde se perdía. Es lo que el docente usa para revisar
           cómo va quedando, y en la plataforma del colegio ese interruptor
           vive permanente en la barra superior. */
        <Link
          href={`/estudiante/cursos/${curso.id}`}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-11 gap-2")}
        >
          <Eye className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Ver como estudiante</span>
          <span className="sm:hidden">Vista estudiante</span>
        </Link>
      }
    >
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* CABECERA DEL CURSO */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs font-semibold">
                <Sparkles className="size-3 mr-1 text-primary" />
                Gestión de Asignatura
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">Estado del curso:</span>
              <CourseStatusSelect courseId={curso.id} estadoActual={curso.estado} />
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2 min-w-0 flex-1">
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                {curso.titulo}
              </h1>
              {curso.descripcion && (
                <p className="text-base text-muted-foreground max-w-3xl leading-relaxed">
                  {curso.descripcion}
                </p>
              )}
            </div>

            {/* Vista rápida de la portada actual en la cabecera (US65) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portadaActualUrl}
              alt={`Portada de ${curso.titulo}`}
              className="aspect-video w-full shrink-0 rounded-2xl border border-border/80 object-cover sm:w-44"
            />
          </div>

          {/* Métricas rápidas del curso */}
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border/60 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <GraduationCap className="size-4 text-primary" />
              {curso.inscritos.length}{" "}
              {curso.inscritos.length === 1 ? "estudiante inscrito" : "estudiantes inscritos"}
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="size-4 text-muted-foreground" />
              {curso.secciones.length}{" "}
              {curso.secciones.length === 1 ? "sección / módulo" : "secciones / módulos"}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="size-4 text-muted-foreground" />
              {curso.contenidos.length}{" "}
              {curso.contenidos.length === 1 ? "lección publicada" : "lecciones publicadas"}
            </span>
          </div>

          {/* OP08 (21/11/2026): accesos directos a lo que no se ve desde arriba.
              El docente probó la pantalla y reportó que "el tutor no tiene manera
              de ingresar e inscribir estudiantes de forma manual" — sí la tiene,
              pero vive al final de la página, debajo del contenido, de los
              formularios de publicación, de las actividades y de las
              evaluaciones: en un curso con material hay que bajar mucho para
              llegar, así que en la práctica no existe. */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="#estudiantes"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-11 gap-2")}
            >
              <UserPlus className="size-4" aria-hidden="true" />
              Inscribir estudiantes
            </a>
            <Link
              href={`/tutor/cursos/${curso.id}/seguimiento`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-11 gap-2")}
            >
              <TrendingUp className="size-4" aria-hidden="true" />
              Seguimiento
            </Link>
            <a
              href="#publicar"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-11 gap-2")}
            >
              <Plus className="size-4" aria-hidden="true" />
              Publicar material
            </a>
            {/* US65: acceso directo en un clic a cambiar la portada (116
                diseños o imagen propia) sin bajar al final de la página. */}
            <ChangeCoverDialog courseId={curso.id} sugerida={portadaSugerida} />
            {/* US42 (25/11/2026): ver el curso como lo ve un estudiante, sin
                salir de la sesión ni crear una cuenta de prueba. Va aquí,
                entre los accesos que el docente ya usa — en la plataforma
                del colegio este interruptor vive permanente en la barra,
                porque es algo que se usa todo el tiempo. */}
          </div>

          {/* US47 (23/11/2026): el crédito al autor cuando este curso es
              una copia. Va arriba y a la vista, no en letra pequeña: es lo
              que hace que compartir tenga sentido para quien comparte. */}
          {curso.origenAutor && (
            <p className="flex items-center gap-2 rounded-2xl border border-border/60 bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
              <Share2 className="size-4 shrink-0" aria-hidden="true" />
              Adaptado de un curso de{" "}
              <span className="font-semibold text-foreground">{curso.origenAutor}</span>
            </p>
          )}
        </div>

        {/* NAVEGACIÓN RÁPIDA INTERNA */}
        <nav
          aria-label="Secciones de gestión del curso"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-border/80 bg-card p-3 text-xs font-semibold"
        >
          <a
            href="#modulos"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Layers className="size-3.5 text-primary" aria-hidden="true" />
            Módulos y lecciones
          </a>
          <a
            href="#publicar"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Plus className="size-3.5 text-primary" aria-hidden="true" />
            Publicar material
          </a>
          <a
            href="#actividades"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <ClipboardList className="size-3.5 text-primary" aria-hidden="true" />
            Actividades y evaluaciones
          </a>
          <a
            href="#comunicacion"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Megaphone className="size-3.5 text-primary" aria-hidden="true" />
            Anuncios y glosario
          </a>
          <a
            href="#estudiantes"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <GraduationCap className="size-3.5 text-primary" aria-hidden="true" />
            Estudiantes ({curso.inscritos.length})
          </a>
          <a
            href="#configuracion"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-3.5 py-1.5 text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Settings2 className="size-3.5 text-muted-foreground" aria-hidden="true" />
            Portada y catálogo
          </a>
        </nav>

        {/* ÁREA 1: CONTENIDO Y MÓDULOS DEL CURSO */}
        <section id="modulos" className="scroll-mt-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Módulos y Lecciones del Curso
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Organiza las lecciones en semanas o bloques temáticos. Puedes reordenar y editar
                cada recurso.
              </p>
            </div>
            <CreateSectionForm courseId={curso.id} />
          </div>

          {contenidosConDocumentos.length === 0 && curso.secciones.length === 0 ? (
            <EmptyState icon={Inbox} message="Este curso todavía no tiene contenido publicado." />
          ) : (
            <div className="space-y-6">
              {/* Secciones agrupadas */}
              {gruposDeSeccion.map(({ seccion, contenidos }, indiceSeccion) => (
                <details
                  key={seccion.id}
                  open
                  className="group/seccion space-y-5 rounded-2xl border border-border/80 bg-card p-6"
                >
                  <summary className="cursor-pointer flex flex-wrap items-center justify-between gap-3 text-lg font-bold select-none min-h-11 list-none [&::-webkit-details-marker]:hidden">
                    <div className={`flex flex-wrap items-center gap-2.5 ${claseColorBloque(seccion.color)}`}>
                      {/* US64: el icono y el color del bloque, los mismos que
                          ve el estudiante. Antes todos los bloques llevaban
                          el mismo calendario índigo, así que la pantalla no
                          decía de qué trataba ninguno. */}
                      <span className="flex size-8 items-center justify-center rounded-2xl bg-[var(--bloque-suave)] text-[var(--bloque)]">
                        <BloqueIcono icono={seccion.icono} className="size-4" />
                      </span>
                      <span className="font-heading text-xl font-bold text-foreground">
                        {seccion.titulo}
                      </span>
                      {seccion.esActual && <Badge variant="success">Semana actual</Badge>}
                      {seccion.estado === "NO_DISPONIBLE" && (
                        <Badge variant="secondary">(No disponible para alumnos)</Badge>
                      )}
                    </div>

                    <span className="text-xs font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full">
                      {contenidos.length} {contenidos.length === 1 ? "tema" : "temas"}
                    </span>
                  </summary>

                  {/* Controles de edición de la sección, plegados: en el
                      estado normal el tutor viene a mirar el contenido, no a
                      renombrar ni reordenar, y tenerlos siempre abiertos
                      hacía que cada sección pareciera un formulario. */}
                  <details className="group/opciones">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-muted-foreground select-none hover:text-foreground [&::-webkit-details-marker]:hidden">
                      <Settings2 className="size-3.5" aria-hidden="true" />
                      Opciones de la sección
                    </summary>

                    <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-muted/20 p-4">
                      <RenameSectionForm seccionId={seccion.id} tituloActual={seccion.titulo} />

                      <SectionAppearanceForm
                        seccionId={seccion.id}
                        titulo={seccion.titulo}
                        colorActual={seccion.color}
                        iconoActual={seccion.icono}
                      />

                      <SectionControls
                        seccionId={seccion.id}
                        esPrimera={indiceSeccion === 0}
                        esUltima={indiceSeccion === gruposDeSeccion.length - 1}
                        estado={seccion.estado}
                        esActual={seccion.esActual}
                      />
                    </div>
                  </details>

                  {contenidos.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic p-2">
                      Esta sección todavía no tiene contenido asignado. Usa los formularios de abajo
                      para publicar lecciones y vincúlalas a esta sección.
                    </p>
                  ) : (
                    <ul className="space-y-4 pt-2">
                      {contenidos.map((contenido, indice) => (
                        <TutorContentItem
                          key={contenido.id}
                          contenido={contenido}
                          esPrimero={indice === 0}
                          esUltimo={indice === contenidos.length - 1}
                          secciones={opcionesDeSeccion}
                        />
                      ))}
                    </ul>
                  )}
                </details>
              ))}

              {/* Contenido sin sección asignada */}
              {(contenidoSueltoTutor.length > 0 || curso.secciones.length === 0) && (
                <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6">
                  {curso.secciones.length > 0 && (
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      Lecciones sin sección asignada
                    </h3>
                  )}

                  {contenidoSueltoTutor.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Todo el contenido de este curso ya está organizado en una sección.
                    </p>
                  ) : (
                    <ul className="space-y-4">
                      {contenidoSueltoTutor.map((contenido, indice) => (
                        <TutorContentItem
                          key={contenido.id}
                          contenido={contenido}
                          esPrimero={indice === 0}
                          esUltimo={indice === contenidoSueltoTutor.length - 1}
                          secciones={opcionesDeSeccion}
                        />
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}

        </section>

        {/* ÁREA 2: PUBLICACIÓN DE NUEVO MATERIAL */}
        <section id="publicar" className="scroll-mt-6 space-y-4 pt-4 border-t border-border/60">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Publicar Nuevo Material en el Curso
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Elige el tipo de material y completa el formulario que se abre.
            </p>
          </div>

          {/* Cada botón abre su formulario en una ventana (rediseño de
              2026-11). Antes los tres estaban abiertos a la vez en tres
              columnas: la página arrancaba con una pared de campos vacíos en
              lugar del contenido del curso, y el ancho de cada columna
              apretaba el área de redacción y el selector de archivo. */}
          <div className="flex flex-wrap gap-3">
            <CreateVideoContentForm courseId={curso.id} />
            <UploadDocumentForm courseId={curso.id} />
            <CreateTextContentForm courseId={curso.id} />
            {/* US45 (20/11/2026): dos tipos más, para que un curso no sea
                siempre la misma mezcla de video, texto y PDF. */}
            <CreateLinkContentForm courseId={curso.id} />
            <CreateCodeContentForm courseId={curso.id} />
          </div>
        </section>

        {/* ÁREA 2B: ACTIVIDADES EVALUABLES (19/11/2026) */}
        <section id="actividades" className="scroll-mt-6 space-y-4 pt-4 border-t border-border/60">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Actividades y Calificaciones
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Lo que tus estudiantes deben presentar. Entra a una actividad para ver las entregas
                y poner notas.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <CreateQuizForm courseId={curso.id} secciones={curso.secciones} />
              <CreateActivityForm courseId={curso.id} secciones={curso.secciones} />
            </div>
          </div>

          {curso.actividades.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              message="Aún no has creado actividades para este curso."
            />
          ) : (
            <ul className="space-y-2.5">
              {/* OP08 (21/11/2026): la fila dejó de ser un único <Link> que
                  envolvía todo. El botón de eliminar es un formulario, y un
                  formulario dentro de un enlace no es HTML válido: cualquier
                  clic dentro habría navegado al detalle de la actividad. Ahora
                  el enlace es solo el título. */}
              {curso.actividades.map((actividad) => (
                <li
                  key={actividad.id}
                  className="space-y-3 rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <Link
                        href={`/tutor/cursos/${curso.id}/actividades/${actividad.id}`}
                        className="font-heading text-base font-bold text-foreground transition-colors hover:text-primary"
                      >
                        {actividad.titulo}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {actividad.puntajeMaximo} puntos
                        {actividad.fechaLimite
                          ? ` · hasta el ${formatearFecha(actividad.fechaLimite)}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Badge
                        variant={actividad._count.entregas > 0 ? "success" : "secondary"}
                        className="font-semibold"
                      >
                        {actividad._count.entregas} de {curso.inscritos.length} entregaron
                      </Badge>

                      <DeleteEvaluacionForm
                        tipo="actividad"
                        id={actividad.id}
                        titulo={actividad.titulo}
                        trabajoAsociado={actividad._count.entregas}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {curso.quizzes.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="font-heading text-base font-bold text-foreground">
                Evaluaciones automáticas
              </h3>
              <ul className="space-y-2.5">
                {curso.quizzes.map((quiz) => (
                  <li
                    key={quiz.id}
                    className="space-y-3 rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-primary/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <Link
                          href={`/tutor/cursos/${curso.id}/quizzes/${quiz.id}`}
                          className="font-heading text-base font-bold text-foreground transition-colors hover:text-primary"
                        >
                          {quiz.titulo}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {quiz._count.preguntas}{" "}
                          {quiz._count.preguntas === 1 ? "pregunta" : "preguntas"} ·{" "}
                          {quiz._count.intentos}{" "}
                          {quiz._count.intentos === 1 ? "intento" : "intentos"}
                          {quiz.intentosMaximos
                            ? ` · máximo ${quiz.intentosMaximos} por estudiante`
                            : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Badge
                          variant={quiz.visible ? "success" : "secondary"}
                          className="font-semibold"
                        >
                          {quiz.visible ? "Publicada" : "Oculta"}
                        </Badge>

                        <DeleteEvaluacionForm
                          tipo="evaluacion"
                          id={quiz.id}
                          titulo={quiz.titulo}
                          trabajoAsociado={quiz._count.intentos}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* ANUNCIOS Y GLOSARIO — US53 y US54 */}
        <section id="comunicacion" className="scroll-mt-6 space-y-6 border-t border-border/60 pt-4">
          {/* ANUNCIOS — US53 (25/11/2026). Lo que el docente le dice a su
              grupo con sus propias palabras: las novedades de OP11 son
              automáticas y no cubrían esto. */}
          <div className="space-y-3">
            <AnnouncementList
              anuncios={curso.anuncios.map(
                (anuncio: {
                  id: string;
                  titulo: string;
                  cuerpo: string;
                  createdAt: Date;
                  tutor: { nombre: string; apellido: string };
                }) => ({
                  id: anuncio.id,
                  titulo: anuncio.titulo,
                  cuerpo: anuncio.cuerpo,
                  createdAt: anuncio.createdAt,
                  autor: `${anuncio.tutor.nombre} ${anuncio.tutor.apellido}`.trim(),
                })
              )}
              puedeGestionar
            />
            <CreateAnnouncementForm courseId={curso.id} />
          </div>

          {/* GLOSARIO — US54 (27/11/2026). Los términos de la materia, que en
              Tecnología son el contenido y no un adorno. El estudiante los
              consulta desde su propia pantalla, enlazada desde el temario y
              desde cada lección. */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
                <BookA className="size-5 text-primary" aria-hidden="true" />
                Glosario del curso
              </h2>
              <CreateGlossaryTermForm courseId={curso.id} />
            </div>
            <GlossaryList terminos={curso.glosario} puedeGestionar />
          </div>
        </section>

        {/* ÁREA 3: GESTIÓN DE ESTUDIANTES DEL CURSO */}
        <section id="estudiantes" className="scroll-mt-6 space-y-6 pt-4 border-t border-border/60">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Estudiantes del Curso
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Inscribe a nuevos alumnos, matricula salones completos o comparte el código de clase.
              </p>
            </div>
            <EnrollGroupDialog
              courseId={curso.id}
              grupos={gruposDelEspacio.map((g) => ({
                id: g.id,
                nombre: g.nombre,
                totalEstudiantes: g._count.estudiantes,
              }))}
            />
          </div>

          {/* US51: CÓDIGO DE CLASE PARA AUTO-INSCRIPCIÓN */}
          <CourseClassCodeCard
            courseId={curso.id}
            codigoCurso={curso.codigo}
            tituloCurso={curso.titulo}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Asignar nuevos estudiantes */}
            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <UserPlus className="size-5" />
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Inscribir Estudiantes
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Selecciona alumnos de la institución para agregarlos a este curso.
              </p>
              <AssignStudentsForm courseId={curso.id} estudiantes={estudiantesDisponibles} />
            </div>

            {/* Estudiantes inscritos actualmente */}
            <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-success">
                  <Users className="size-5" />
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Alumnos Matriculados ({curso.inscritos.length})
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground">
                  Usa Retirar en una fila o marca varios alumnos para sacarlos del curso. Sus
                  entregas y notas se conservan.
                </p>
              </div>

              {curso.inscritos.length === 0 ? (
                <EmptyState
                  icon={GraduationCap}
                  message="Aún no hay estudiantes inscritos en este curso."
                />
              ) : (
                <UnenrollStudentsForm
                  courseId={curso.id}
                  titulosRutas={curso.rutas.map((fila) => fila.ruta.titulo)}
                  estudiantes={curso.inscritos.map((inscripcion) => ({
                    id: inscripcion.user.id,
                    nombre: inscripcion.user.nombre,
                    apellido: inscripcion.user.apellido,
                    email: inscripcion.user.email,
                  }))}
                />
              )}
            </div>
          </div>
        </section>

        {/* CONFIGURACIÓN SECUNDARIA: PORTADA Y CATÁLOGO (OP07 — plegada por defecto
            para no empujar los módulos hacia abajo al abrir el curso) */}
        <section id="configuracion" className="scroll-mt-6 space-y-6 border-t border-border/60 pt-4">
          <details className="group/config rounded-2xl border border-border/80 bg-card p-6">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 select-none [&::-webkit-details-marker]:hidden">
              <div className="space-y-0.5">
                <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                  <Settings2 className="size-5 text-primary" aria-hidden="true" />
                  Portada y publicación en el catálogo
                </h2>
                <p className="text-xs text-muted-foreground">
                  Cambia la ilustración de portada o comparte este curso con otros docentes.
                </p>
              </div>
              <Badge variant="outline" className="text-xs font-semibold">
                <span className="group-open/config:hidden">Abrir ajustes</span>
                <span className="hidden group-open/config:inline">Ocultar ajustes</span>
              </Badge>
            </summary>

            <div className="mt-6 space-y-6 border-t border-border/60 pt-6">
              {/* US58 / US65: resumen de la portada actual y el mismo diálogo
                  rápido para cambiarla desde la biblioteca o subiendo imagen. */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-muted/20 p-4">
                <div className="flex items-center gap-4 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portadaActualUrl}
                    alt=""
                    className="aspect-video w-28 shrink-0 rounded-2xl border border-border/80 object-cover"
                  />
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      Portada del curso
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Elige entre las 116 ilustraciones de la biblioteca o sube una imagen tuya
                      (16:9, máx. 5 MB).
                    </p>
                  </div>
                </div>

                <ChangeCoverDialog courseId={curso.id} sugerida={portadaSugerida} />
              </div>

              {/* US47: compartir este curso con otros docentes. */}
              <ShareCourseForm
                courseId={curso.id}
                compartible={curso.compartible}
                verificado={curso.verificado}
                adopciones={adopciones}
              />
            </div>
          </details>
        </section>
      </main>
    </AppShell>
  );
}
