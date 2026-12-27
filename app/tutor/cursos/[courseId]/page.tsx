import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import {
  BookA,
  BookOpen,
  Columns2,
  Eye,
  GraduationCap,
  Layers,
  Share2,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { filtroUsuarioVisibleEnEspacio } from "@/lib/espacio-scope";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CourseStatusSelect } from "@/components/course-status-select";
import { ChangeCoverDialog } from "@/components/change-cover-form";
import { CourseAppearanceCard } from "@/components/course-appearance-card";
import { ShareCourseForm } from "@/components/share-course-form";
import { EnrollGroupDialog } from "@/components/enroll-group-dialog";
import { RuletaAulaDialog } from "@/components/ruleta-aula-dialog";
import { AssignStudentsForm } from "@/components/assign-students-form";
import { UnenrollStudentsForm } from "@/components/unenroll-students-form";
import { CourseClassCodeCard } from "@/components/course-class-code-card";
import { CreateAnnouncementForm } from "@/components/create-announcement-form";
import { AnnouncementList } from "@/components/announcement-list";
import { GlossaryList } from "@/components/glossary-list";
import { CreateGlossaryTermForm } from "@/components/create-glossary-term-form";
import { TutorCourseTabs } from "@/components/tutor-course-tabs";
import { TutorTemarioConBiblioteca } from "@/components/tutor-temario-con-biblioteca";
import type {
  TutorActividadItem,
  TutorBloqueData,
  TutorQuizItem,
} from "@/components/tutor-blocks-workshop";
import { crearUrlDescarga } from "@/lib/supabase/storage";
import { BIBLIOTECA_TEMAS, idsTemasYaEnCurso } from "@/lib/biblioteca-temas";
import { resumirTemasBiblioteca } from "@/lib/biblioteca-temas/resumen";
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
  //
  // US47 + rendimiento (27/12/2026): las cinco consultas independientes tras
  // validar el curso (adopciones, otros cursos del tutor, estudiantes del
  // espacio, grupos y URLs firmadas de documentos) corren en un único
  // `Promise.all` para recortar latencia en Vercel → Supabase.
  const [
    adopciones,
    otrosCursosDelTutor,
    estudiantesDisponibles,
    gruposDelEspacio,
    contenidosConDocumentos,
  ] = await Promise.all([
    prisma.courses.count({ where: { origenCursoId: curso.id } }),
    // Paso 4 (Ola 2): otros cursos propios del tutor para copiarles un tema en 1 clic.
    prisma.courses.findMany({
      where: { tutorId: usuarioActual.id, id: { not: curso.id } },
      select: { id: true, titulo: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.users.findMany({
      where: {
        ...filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? "", Rol.ESTUDIANTE),
        estado: "ACTIVO",
        id: idsInscritos.length > 0 ? { notIn: idsInscritos } : undefined,
      },
      orderBy: { nombre: "asc" },
    }),
    usuarioActual.espacioId
      ? prisma.grupos.findMany({
          where: { espacioId: usuarioActual.espacioId },
          select: {
            id: true,
            nombre: true,
            _count: { select: { estudiantes: true } },
          },
          orderBy: { nombre: "asc" },
        })
      : Promise.resolve([]),
    Promise.all(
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
    ),
  ]);

  const catalogoTemasLigero = resumirTemasBiblioteca(BIBLIOTECA_TEMAS);

  const actividadesSerializadas: TutorActividadItem[] = curso.actividades.map((actividad) => ({
    id: actividad.id,
    seccionId: actividad.seccionId,
    titulo: actividad.titulo,
    puntajeMaximo: actividad.puntajeMaximo,
    fechaLimiteTexto: actividad.fechaLimite ? formatearFecha(actividad.fechaLimite) : null,
    entregasCount: actividad._count.entregas,
  }));

  const quizzesSerializados: TutorQuizItem[] = curso.quizzes.map((quiz) => ({
    id: quiz.id,
    seccionId: quiz.seccionId,
    titulo: quiz.titulo,
    visible: quiz.visible,
    preguntasCount: quiz._count.preguntas,
    intentosCount: quiz._count.intentos,
    intentosMaximos: quiz.intentosMaximos,
  }));

  // US67: el tutor ahora ve lecciones, tareas y evaluaciones agrupadas dentro de
  // cada bloque, exactamente igual que el estudiante (US64).
  const idsSecciones = new Set<string>(curso.secciones.map((s) => s.id));
  const bloquesParaTaller: TutorBloqueData[] = curso.secciones.map((seccion) => ({
    id: seccion.id,
    titulo: seccion.titulo,
    estado: seccion.estado,
    esActual: seccion.esActual,
    color: seccion.color,
    icono: seccion.icono,
    lecciones: contenidosConDocumentos.filter((c) => c.seccionId === seccion.id),
    actividades: actividadesSerializadas.filter((a) => a.seccionId === seccion.id),
    quizzes: quizzesSerializados.filter((q) => q.seccionId === seccion.id),
  }));

  const esSuelto = (seccionId: string | null) =>
    seccionId === null || !idsSecciones.has(seccionId);

  const sueltosParaTaller = {
    lecciones: contenidosConDocumentos.filter((c) => esSuelto(c.seccionId)),
    actividades: actividadesSerializadas.filter((a) => esSuelto(a.seccionId)),
    quizzes: quizzesSerializados.filter((q) => esSuelto(q.seccionId)),
  };

  const portadaSugerida = esPortadaDeBiblioteca(curso.imagen)
    ? (curso.imagen ?? PORTADA_POR_OMISION).replace("/portadas/", "").replace(".svg", "")
    : sugerirPortada(curso.titulo, curso.descripcion ?? "");
  const portadaActualUrl = curso.imagen ?? rutaDePortada(PORTADA_POR_OMISION);

  const totalMateriales =
    curso.contenidos.length + curso.actividades.length + curso.quizzes.length;

  // US68: qué temas de la biblioteca ya existen en este curso (para bloquear
  // duplicados desde la interfaz, además de la guarda en el servidor).
  const temasYaEnCursoIds = idsTemasYaEnCurso(BIBLIOTECA_TEMAS, {
    titulosBloques: curso.secciones.map((s) => s.titulo),
    titulosLecciones: curso.contenidos.map((c) => c.titulo),
  });

  return (
    <AppShell
      usuario={usuarioActual}
      courseId={curso.id}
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
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* CABECERA DEL CURSO */}
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs font-semibold">
                <Sparkles className="mr-1 size-3 text-primary" />
                Taller del Curso
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground">Estado del curso:</span>
              <CourseStatusSelect courseId={curso.id} estadoActual={curso.estado} />
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {curso.titulo}
              </h1>
              {curso.descripcion && (
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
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

          {/* Métricas rápidas y accesos clave */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-3">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="size-4 text-primary" />
                {curso.inscritos.length}{" "}
                {curso.inscritos.length === 1 ? "estudiante inscrito" : "estudiantes inscritos"}
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="size-4 text-muted-foreground" />
                {curso.secciones.length}{" "}
                {curso.secciones.length === 1 ? "tema" : "temas"}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen className="size-4 text-muted-foreground" />
                {curso.contenidos.length}{" "}
                {curso.contenidos.length === 1 ? "subtema" : "subtemas"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/tutor/cursos/${curso.id}/estudio`}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "min-h-11 gap-2 font-bold"
                )}
              >
                <Columns2 className="size-4" aria-hidden="true" />
                Abrir Estudio
              </Link>
              <Link
                href={`/tutor/cursos/${curso.id}/seguimiento`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "min-h-11 gap-2"
                )}
              >
                <TrendingUp className="size-4" aria-hidden="true" />
                Seguimiento y notas
              </Link>
              {/* US65: acceso directo en un clic a cambiar la portada (116
                  diseños o imagen propia). */}
              <ChangeCoverDialog courseId={curso.id} sugerida={portadaSugerida} />
            </div>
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

        {/* US67 + US68: NAVEGACIÓN POR PESTAÑAS + TALLER ARRASTRABLE + BIBLIOTECA */}
        <TutorCourseTabs
          conteos={{
            bloques: curso.secciones.length,
            materiales: totalMateriales,
            estudiantes: curso.inscritos.length,
            comunicacion: curso.anuncios.length + curso.glosario.length,
          }}
          tabTemario={
            <TutorTemarioConBiblioteca
              courseId={curso.id}
              catalogoTemas={catalogoTemasLigero}
              bloquesIniciales={bloquesParaTaller}
              sueltos={sueltosParaTaller}
              totalInscritos={curso.inscritos.length}
              temasYaEnCursoIds={temasYaEnCursoIds}
              otrosCursos={otrosCursosDelTutor}
            />
          }
          tabEstudiantes={
            <section className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    Estudiantes del Curso
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Inscribe a nuevos alumnos, matricula salones completos o comparte el código de
                    clase.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {/* US82: Ruleta de participación y armador de equipos para el aula */}
                  <RuletaAulaDialog
                    cursoTitulo={curso.titulo}
                    estudiantes={curso.inscritos.map((inscripcion) => ({
                      id: inscripcion.user.id,
                      nombre: `${inscripcion.user.nombre} ${inscripcion.user.apellido}`.trim(),
                      grado: inscripcion.user.grado,
                    }))}
                  />
                  <EnrollGroupDialog
                    courseId={curso.id}
                    grupos={gruposDelEspacio.map((g) => ({
                      id: g.id,
                      nombre: g.nombre,
                      totalEstudiantes: g._count.estudiantes,
                    }))}
                  />
                </div>
              </div>

              {/* US51: CÓDIGO DE CLASE PARA AUTO-INSCRIPCIÓN */}
              <CourseClassCodeCard
                courseId={curso.id}
                codigoCurso={curso.codigo}
                tituloCurso={curso.titulo}
              />

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6">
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

                <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6">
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
          }
          tabComunicacion={
            <section className="space-y-8">
              {/* ANUNCIOS — US53 */}
              <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-6">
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

              {/* GLOSARIO — US54 */}
              <div className="space-y-3 rounded-2xl border border-border/80 bg-card p-6">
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
          }
          tabAjustes={
            <section className="space-y-6 rounded-2xl border border-border/80 bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-muted/20 p-4">
                <div className="flex min-w-0 items-center gap-4">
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

              {/* US75: apariencia y colores propios de este curso (Ambiente + línea cromática). */}
              <CourseAppearanceCard courseId={curso.id} cursoTitulo={curso.titulo} />

              {/* US47: compartir este curso con otros docentes. */}
              <ShareCourseForm
                courseId={curso.id}
                compartible={curso.compartible}
                verificado={curso.verificado}
                adopciones={adopciones}
              />
            </section>
          }
        />
      </main>
    </AppShell>
  );
}
