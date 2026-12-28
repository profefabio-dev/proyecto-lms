import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import {
  BookA,
  Inbox,
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  ListChecks,
  BookOpen,
  PlayCircle,
  Layers,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AnnouncementList } from "@/components/announcement-list";
import { AppShell } from "@/components/app-shell";
import { EmptyState } from "@/components/empty-state";
import { LessonRow } from "@/components/lesson-row";
import {
  ActividadHitoCard,
  CourseSectionsAccordion,
  QuizHitoCard,
  type ActividadHitoItem,
  type QuizHitoItem,
  type SeccionItem,
} from "@/components/course-sections-accordion";
import {
  agruparBloquesDelCurso,
  filtrarPorSeccionesDisponibles,
} from "@/lib/bloques-curso-estudiante";
import { calcularProgreso } from "@/lib/course-progress";
import { entregaCerrada } from "@/lib/activity-submission";
import { accesoAlCurso, esVistaPrevia } from "@/lib/course-preview";
import { PreviewBanner } from "@/components/preview-banner";
import { TutorProfileCollapsible } from "@/components/tutor-profile-collapsible";
import { parsearPerfilTutor } from "@/lib/perfil-tutor";
import {
  filtrarContenidosAccesibles,
  ordenarLecciones,
  siguienteLeccionPendiente,
} from "@/lib/course-lessons";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { etiquetaDuracionLeccion } from "@/lib/content-type-icon";
import { formatearFecha } from "@/lib/zona-horaria";

/**
 * US43 (20/11/2026) — esta página pasó de "el curso entero desplegado" a
 * "el temario del curso".
 *
 * US64, paso 3 (25/12/2026) — el curso ahora se recorre como **bloques
 * temáticos**: cada bloque abre con su cabecera de capítulo (color, ícono y
 * anillo de avance), muestra sus lecciones como paradas de un camino y
 * contiene adentro sus propias actividades y evaluaciones, en lugar de
 * apilarlas sueltas al final de la pantalla.
 *
 * La consulta a Prisma se conserva intacta: `secciones` ya trae `color` e
 * `icono`, y `actividades` y `quizzes` ya traen `seccionId`, así que los
 * datos y las reglas de acceso (US11 + US30 + US42) no cambian.
 */
export default async function CursoEstudiantePage({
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

  if (!usuarioActual) {
    redirect("/login");
  }

  // US42 (25/11/2026): esta pantalla acepta dos casos — el estudiante
  // inscrito, y el **Tutor dueño del curso** en vista previa de solo
  // lectura. Quién entra se decide en `lib/course-preview.ts`, aparte y
  // probado; aquí solo se consultan los datos que esa decisión necesita.
  if (usuarioActual.rol !== "ESTUDIANTE" && usuarioActual.rol !== "TUTOR") {
    redirect("/login");
  }

  const curso = await prisma.courses.findUnique({
    where: { id: courseId },
    include: {
      // OP08 (21/11/2026): el docente pidió que al estudiante le quede claro
      // con qué profesor está inscrito — "y si es con varios, poderse
      // identificar de manera más fácil". El nombre ya salía en la tarjeta de
      // "Mis cursos", pero no dentro del curso, que es donde pasa el tiempo.
      tutor: { select: { nombre: true, apellido: true } },
      contenidos: {
        orderBy: { orden: "asc" },
        include: { documentos: true },
      },
      // US30 + US64: bloques del curso, con estado, marca de bloque actual,
      // color e ícono.
      secciones: {
        orderBy: { orden: "asc" },
      },
      // US54 (27/11/2026): solo **cuántos** términos tiene el glosario. La
      // lista vive en su propia pantalla; acá alcanza con saber si hay algo
      // que enlazar, para no ofrecerle al estudiante un glosario vacío.
      _count: { select: { glosario: true } },
      // US53 (25/11/2026): los anuncios del docente, lo más nuevo primero.
      // Van en la portada del curso, además del panel del estudiante.
      anuncios: {
        orderBy: { createdAt: "desc" },
        include: { tutor: { select: { nombre: true, apellido: true } } },
      },
      // Actividades evaluables (19/11/2026). Solo las visibles, mismo
      // criterio que ya se aplica al contenido, y de cada una se trae
      // únicamente la entrega de este estudiante: las de sus compañeros no
      // deben salir nunca de la pantalla del tutor.
      actividades: {
        where: { visible: true },
        orderBy: { orden: "asc" },
        include: {
          entregas: { where: { userId: usuarioActual.id } },
        },
      },
      // Evaluaciones automáticas publicadas, con los intentos de este
      // estudiante. Aquí no se traen las preguntas ni las opciones: esta
      // pantalla solo enlaza al quiz, y la respuesta correcta nunca debe
      // salir del servidor.
      quizzes: {
        where: { visible: true },
        orderBy: { orden: "asc" },
        include: {
          _count: { select: { preguntas: true } },
          intentos: {
            where: { userId: usuarioActual.id },
            orderBy: { puntaje: "desc" },
            take: 1,
          },
        },
      },
    },
  });

  if (!curso) {
    notFound();
  }

  // Un estudiante solo puede ver el contenido de cursos donde está
  // inscrito (US11): sin esta verificación, cualquier estudiante con
  // sesión activa podría entrar a cualquier curso adivinando su id.
  const inscripcion = await prisma.courseUsers.findFirst({
    where: { courseId: curso.id, userId: usuarioActual.id },
  });

  const acceso = accesoAlCurso({
    rol: usuarioActual.rol,
    usuarioId: usuarioActual.id,
    tutorIdDelCurso: curso.tutorId,
    tieneInscripcion: inscripcion !== null,
  });

  if (acceso.modo === "denegado") {
    notFound();
  }

  // US42: en vista previa todo lo que depende del propio avance sale vacío
  // por sí solo —el Tutor no tiene lecciones vistas ni entregas—, así que
  // la pantalla muestra 0 % y todo pendiente sin ninguna rama aparte. Era
  // la decisión que la historia dejaba abierta.
  const vistaPrevia = esVistaPrevia(acceso);

  // US30 + US43: el criterio de "qué puede ver el Estudiante" vive en
  // `lib/course-lessons.ts`, compartido con el reproductor y con la acción
  // que marca una lección — antes estaba escrito a mano aquí mismo.
  type ContenidoDelCurso = (typeof curso.contenidos)[number];
  type SeccionDelCurso = (typeof curso.secciones)[number];
  type ActividadDelCurso = (typeof curso.actividades)[number];
  type QuizDelCurso = (typeof curso.quizzes)[number];

  const contenidosVisibles = filtrarContenidosAccesibles<ContenidoDelCurso, SeccionDelCurso>(
    curso.contenidos,
    curso.secciones
  );
  const lecciones = ordenarLecciones<ContenidoDelCurso, SeccionDelCurso>(
    contenidosVisibles,
    curso.secciones
  );

  // US64: actividades y evaluaciones de un bloque `NO_DISPONIBLE` tampoco se
  // cuentan ni se exponen al estudiante hasta que el bloque se habilite.
  const actividadesAccesibles = filtrarPorSeccionesDisponibles<ActividadDelCurso, SeccionDelCurso>(
    curso.actividades,
    curso.secciones
  );
  const quizzesAccesibles = filtrarPorSeccionesDisponibles<QuizDelCurso, SeccionDelCurso>(
    curso.quizzes,
    curso.secciones
  );

  // US19 + US33: consultamos en paralelo qué lecciones confirmó como vistas y
  // el perfil opcional del docente (siempre se muestra contraído por defecto).
  //
  // **`visibleParaEstudiantes` se filtra aquí, en el servidor, no al pintar.**
  // `TutorProfileCollapsible` es un componente cliente: lo que reciba viaja al
  // navegador del estudiante aunque no se dibuje, y se lee en el código fuente
  // de la página. Con el filtro en el componente, un docente que apagaba la
  // visibilidad seguía mandando su biografía, su experiencia y sus redes a
  // cada alumno del curso. Es la misma regla que con `OpcionesQuiz.esCorrecta`
  // (Regla 8): lo que el estudiante no debe ver no sale del servidor.
  const [vistos, registroPerfilTutor] = await Promise.all([
    contenidosVisibles.length === 0
      ? Promise.resolve([])
      : prisma.contentViews.findMany({
          where: {
            userId: usuarioActual.id,
            contentId: { in: contenidosVisibles.map((contenido) => contenido.id) },
          },
          select: { contentId: true },
        }),
    curso.tutorId
      ? prisma.perfilesTutor.findFirst({
          where: { userId: curso.tutorId, visibleParaEstudiantes: true },
        })
      : Promise.resolve(null),
  ]);

  const perfilTutor = parsearPerfilTutor(registroPerfilTutor);

  const idsVistos = new Set<string>(vistos.map((visto) => visto.contentId));

  // US31: resumen de avance del curso.
  const progreso = calcularProgreso(idsVistos.size, lecciones.length);

  // US43: por dónde retomar. La primera lección sin completar, o la primera
  // del curso si ya terminó todo (para repasar).
  const leccionParaContinuar = siguienteLeccionPendiente<ContenidoDelCurso>(lecciones, idsVistos);
  const esRepaso = progreso === 100;
  const esComienzo = idsVistos.size === 0;

  const numeroPorContenido = new Map<string, number>(
    lecciones.map((leccion, posicion) => [leccion.id, posicion + 1])
  );

  const ahora = new Date();
  const serializarActividad = (actividad: ActividadDelCurso): ActividadHitoItem => {
    const entrega = actividad.entregas[0] ?? null;
    return {
      id: actividad.id,
      titulo: actividad.titulo,
      descripcion: actividad.descripcion,
      instrucciones: actividad.instrucciones,
      puntajeMaximo: actividad.puntajeMaximo,
      fechaLimiteTexto: actividad.fechaLimite ? formatearFecha(actividad.fechaLimite) : null,
      tipoEntrega: actividad.tipoEntrega,
      cerrada: entregaCerrada(actividad, ahora),
      entrega: entrega
        ? {
            nota: entrega.nota,
            texto: entrega.texto,
            nombreArchivo: entrega.nombreArchivo,
            retroalimentacion: entrega.retroalimentacion,
          }
        : null,
    };
  };

  const serializarQuiz = (quiz: QuizDelCurso): QuizHitoItem => {
    const mejor = quiz.intentos[0] ?? null;
    return {
      id: quiz.id,
      titulo: quiz.titulo,
      preguntasCount: quiz._count.preguntas,
      intentosMaximos: quiz.intentosMaximos,
      mejorPuntaje: mejor ? mejor.puntaje : null,
    };
  };

  // Los tipos van explicitos, como en las dos ayudantes de arriba: si se
  // dejan a la inferencia y uno de los argumentos llega sin tipo —por
  // ejemplo donde el cliente de Prisma no esta generado—, TypeScript se cae
  // al tipo base y `seccion.titulo`, `.color` e `.icono` dejan de existir.
  // Aqui compila igual en cualquier maquina (regla 25 de AGENTS.md).
  const { bloques, sueltos } = agruparBloquesDelCurso<
    SeccionDelCurso,
    ContenidoDelCurso,
    ActividadDelCurso,
    QuizDelCurso
  >({
    secciones: curso.secciones,
    lecciones,
    actividades: actividadesAccesibles,
    quizzes: quizzesAccesibles,
    idsVistos,
  });

  const seccionesParaAcordeon: SeccionItem[] = bloques.map((bloque) => ({
    id: bloque.seccion.id,
    numeroBloque: bloque.numeroBloque,
    titulo: bloque.seccion.titulo,
    estado: bloque.seccion.estado,
    esActual: bloque.seccion.esActual,
    color: bloque.seccion.color ?? "cian",
    icono: bloque.seccion.icono ?? "libro",
    disponible: bloque.disponible,
    completados: bloque.completados,
    total: bloque.total,
    porcentaje: bloque.porcentaje,
    siguienteLeccionId: bloque.siguienteLeccionId,
    lecciones: bloque.lecciones.map((leccion) => ({
      id: leccion.id,
      seccionId: leccion.seccionId,
      titulo: leccion.titulo,
      descripcion: leccion.descripcion,
      tipo: leccion.tipo,
      visto: idsVistos.has(leccion.id),
      numero: numeroPorContenido.get(leccion.id) ?? 0,
      duracionTexto: etiquetaDuracionLeccion(leccion.tipo, leccion.contenido),
    })),
    actividades: bloque.actividades.map(serializarActividad),
    quizzes: bloque.quizzes.map(serializarQuiz),
  }));

  const haySueltos =
    sueltos.lecciones.length > 0 ||
    sueltos.actividades.length > 0 ||
    sueltos.quizzes.length > 0;

  const cursoVacio =
    lecciones.length === 0 &&
    curso.secciones.length === 0 &&
    actividadesAccesibles.length === 0 &&
    quizzesAccesibles.length === 0;

  return (
    <AppShell
      usuario={usuarioActual}
      courseId={curso.id}
      breadcrumbs={[{ label: "Mis cursos", href: "/estudiante" }, { label: curso.titulo }]}
    >
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {vistaPrevia && <PreviewBanner courseId={curso.id} />}

        {/* CABECERA DEL CURSO */}
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/estudiante"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "min-h-11 gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground"
                )}
              >
                <ArrowLeft className="size-4" />
                Volver a Mis Cursos
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                {curso._count.glosario > 0 && (
                  <Link
                    href={`/estudiante/cursos/${curso.id}/glosario`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "min-h-11 gap-1.5 font-semibold"
                    )}
                  >
                    <BookA className="size-4 text-primary" aria-hidden="true" />
                    Glosario ({curso._count.glosario})
                  </Link>
                )}

                <Badge
                  variant={progreso === 100 ? "success" : "default"}
                  className="text-xs font-semibold"
                >
                  {progreso}% completado
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {curso.titulo}
              </h1>
              {curso.descripcion && (
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                  {curso.descripcion}
                </p>
              )}
              {curso.tutor && (
                <TutorProfileCollapsible
                  nombre={curso.tutor.nombre}
                  apellido={curso.tutor.apellido}
                  perfil={perfilTutor}
                />
              )}
              {/* US47 (23/11/2026): si el curso es una adaptación, el autor
                  original también se acredita ante el estudiante. Quien hizo
                  el material merece el crédito donde se usa, no solo en la
                  pantalla del docente que lo adoptó. */}
              {curso.origenAutor && (
                <p className="text-sm text-muted-foreground">
                  Material original de{" "}
                  <span className="font-medium text-foreground">{curso.origenAutor}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-border/60 pt-2 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <BookOpen className="size-4 text-primary" />
                {lecciones.length} {lecciones.length === 1 ? "subtema" : "subtemas"}
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="size-4 text-muted-foreground" />
                {curso.secciones.length}{" "}
                {curso.secciones.length === 1 ? "tema" : "temas"}
              </span>
              <span className="flex items-center gap-1.5">
                <ClipboardList className="size-4 text-muted-foreground" />
                {actividadesAccesibles.length}{" "}
                {actividadesAccesibles.length === 1 ? "actividad" : "actividades"}
              </span>
              <span className="flex items-center gap-1.5">
                <ListChecks className="size-4 text-muted-foreground" />
                {quizzesAccesibles.length}{" "}
                {quizzesAccesibles.length === 1 ? "evaluación" : "evaluaciones"}
              </span>

              {/* US54 (27/11/2026): el glosario del curso. Se enlaza solo si
                  tiene términos — ofrecerle un glosario vacío al estudiante
                  es ruido, y por eso la consulta trae el conteo. */}
              {curso._count.glosario > 0 && (
                <Link
                  href={`/estudiante/cursos/${curso.id}/glosario`}
                  className="flex items-center gap-1.5 font-semibold text-primary hover:underline"
                >
                  <BookA className="size-4" />
                  Glosario ({curso._count.glosario})
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ANUNCIOS DEL DOCENTE — US53 (25/11/2026). Arriba del todo, debajo
            de la cabecera: es lo único de esta pantalla que una persona
            escribió a propósito para este grupo. */}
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
        />

        {/* CONTINUAR / COMENZAR — US43 */}
        {leccionParaContinuar && (
          <div className="rounded-2xl border border-primary/30 bg-card p-6 transition-colors hover:border-primary/60">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wide text-primary uppercase">
                  <PlayCircle className="size-3.5" />
                  {esComienzo
                    ? "Comenzar el curso"
                    : esRepaso
                      ? "Repasar"
                      : "Continuar donde quedaste"}
                </span>

                <h2 className="font-heading text-xl font-bold text-foreground">
                  Lección {numeroPorContenido.get(leccionParaContinuar.id)}:{" "}
                  {leccionParaContinuar.titulo}
                </h2>

                <div className="max-w-md space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-muted-foreground">
                      {idsVistos.size} de {lecciones.length} completadas
                    </span>
                    <span className="text-primary">{progreso}%</span>
                  </div>
                  <Progress
                    value={progreso}
                    variant={progreso === 100 ? "success" : "default"}
                    aria-label={`Avance del curso ${curso.titulo}`}
                  />
                </div>
              </div>

              <Link
                href={`/estudiante/cursos/${curso.id}/lecciones/${leccionParaContinuar.id}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "shrink-0 gap-2 self-start font-bold sm:self-center"
                )}
              >
                {esComienzo ? "Empezar" : esRepaso ? "Repasar" : "Continuar"}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        )}

        {/* BLOQUES TEMÁTICOS — US64 */}
        {cursoVacio ? (
          <EmptyState icon={Inbox} message="Este curso todavía no tiene contenido publicado." />
        ) : (
          <section className="space-y-6">
            <div>
              {/* US87 (27/12/2026): «tema» y «subtema» en los dos roles. Antes
                  esta misma pantalla decía «Bloques del curso» arriba y
                  «Subtema 2.1» en cada ficha, y la insignia del tema en curso
                  se llamaba «Semana actual» para el tutor y «Tema actual»
                  para el estudiante. Los nombres internos (`secciones`,
                  `bloque-*` en CSS) se dejan como están: cambiarlos sería
                  tocar la base de datos para arreglar un texto. */}
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Temas del curso
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Cada tema reúne sus subtemas, actividades y evaluaciones para que sepas qué te
                falta para cerrarlo.
              </p>
            </div>

            {seccionesParaAcordeon.length > 0 && (
              <CourseSectionsAccordion
                courseId={curso.id}
                secciones={seccionesParaAcordeon}
                vistaPrevia={vistaPrevia}
              />
            )}

            {/* Respaldo para material legado sin bloque (`seccionId: null`).
                No se muestra en cursos que ya tienen todo organizado en
                bloques (US64 paso 2). */}
            {haySueltos && (
              <div className="space-y-5 rounded-2xl border border-border/80 bg-card/60 p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <BookOpen className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-lg font-bold text-foreground">
                    Otros materiales del curso
                  </span>
                </div>

                {sueltos.lecciones.length > 0 && (
                  <ul className="space-y-2.5">
                    {sueltos.lecciones.map((leccion) => (
                      <LessonRow
                        key={leccion.id}
                        href={`/estudiante/cursos/${curso.id}/lecciones/${leccion.id}`}
                        numero={numeroPorContenido.get(leccion.id) ?? 0}
                        titulo={leccion.titulo}
                        descripcion={leccion.descripcion}
                        tipo={leccion.tipo}
                        visto={idsVistos.has(leccion.id)}
                      />
                    ))}
                  </ul>
                )}

                {sueltos.actividades.length > 0 && (
                  <div className="space-y-3">
                    {sueltos.actividades.map((actividad) => (
                      <ActividadHitoCard
                        key={actividad.id}
                        actividad={serializarActividad(actividad)}
                        vistaPrevia={vistaPrevia}
                      />
                    ))}
                  </div>
                )}

                {sueltos.quizzes.length > 0 && (
                  <div className="space-y-3">
                    {sueltos.quizzes.map((quiz) => (
                      <QuizHitoCard
                        key={quiz.id}
                        courseId={curso.id}
                        quiz={serializarQuiz(quiz)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </AppShell>
  );
}
