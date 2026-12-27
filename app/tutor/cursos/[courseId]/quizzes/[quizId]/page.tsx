import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, HelpCircle, ListChecks, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { AppShell } from "@/components/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { AddQuestionForm } from "@/components/add-question-form";
import { DuplicateEvaluableButton } from "@/components/duplicate-evaluable-button";
import { EditQuizDetailsDialog } from "@/components/edit-quiz-details-dialog";
import { QuizQuestionItemControls } from "@/components/quiz-question-item-controls";
import { ToggleQuizVisibilityForm } from "@/components/toggle-quiz-visibility-form";
import { DataTable, Th, Td } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import { analizarPreguntasQuiz } from "@/lib/analitica-quiz";
import { ZONA_DEL_COLEGIO } from "@/lib/zona-horaria";

// Pantalla del Tutor para armar una evaluación y ver sus resultados
// (19/11/2026): carga de preguntas arriba, y abajo el mejor resultado de
// cada estudiante que la haya respondido.
export default async function EditarQuizPage({
  params,
}: {
  params: Promise<{ courseId: string; quizId: string }>;
}) {
  const { courseId, quizId } = await params;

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

  const quiz = await prisma.quizzes.findUnique({
    where: { id: quizId },
    include: {
      course: true,
      preguntas: {
        orderBy: { orden: "asc" },
        include: { opciones: { orderBy: { orden: "asc" } } },
      },
      intentos: {
        include: { user: true },
        orderBy: { realizadoEn: "desc" },
      },
    },
  });

  if (!quiz || quiz.courseId !== courseId) {
    notFound();
  }

  if (quiz.course.tutorId !== usuarioActual.id) {
    notFound();
  }

  // Un estudiante puede intentarlo varias veces; en la tabla se muestra su
  // mejor resultado, con el número de intentos al lado.
  const mejorPorEstudiante = new Map<
    string,
    { nombre: string; mejor: number; intentos: number; ultimo: Date }
  >();

  for (const intento of quiz.intentos) {
    const previo = mejorPorEstudiante.get(intento.userId);
    const nombre = `${intento.user.nombre} ${intento.user.apellido}`;

    if (!previo) {
      mejorPorEstudiante.set(intento.userId, {
        nombre,
        mejor: intento.puntaje,
        intentos: 1,
        ultimo: intento.realizadoEn,
      });
    } else {
      previo.intentos += 1;
      previo.mejor = Math.max(previo.mejor, intento.puntaje);
    }
  }

  const resultados = [...mejorPorEstudiante.values()].sort((a, b) => b.mejor - a.mejor);
  const analiticaQuiz = analizarPreguntasQuiz(quiz.preguntas, quiz.intentos);

  const formatoFecha = new Intl.DateTimeFormat("es-CO", {
    // Con la zona explícita: sin ella, el servidor formatea en UTC y el
    // navegador en Bogotá, y la misma pantalla muestra dos horas distintas.
    timeZone: ZONA_DEL_COLEGIO,
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <AppShell
      usuario={usuarioActual}
      courseId={courseId}
      breadcrumbs={[
        { label: "Mis cursos", href: "/tutor/cursos" },
        { label: quiz.course.titulo, href: `/tutor/cursos/${courseId}` },
        { label: quiz.titulo },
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
                {quiz.titulo}
              </h1>
              {quiz.descripcion && (
                <p className="text-sm text-muted-foreground">{quiz.descripcion}</p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant="outline" className="text-xs font-semibold">
                  <HelpCircle className="mr-1 size-3 text-primary" aria-hidden="true" />
                  {quiz.preguntas.length}{" "}
                  {quiz.preguntas.length === 1 ? "pregunta" : "preguntas"}
                </Badge>
                <Badge variant={quiz.visible ? "success" : "secondary"} className="font-semibold">
                  {quiz.visible ? "Publicada" : "Oculta"}
                </Badge>
                {/* OP08 (21/11/2026): el límite de intentos se fija al crear
                    la evaluación; aquí se recuerda cuál quedó. */}
                <Badge variant="outline" className="text-xs font-semibold">
                  {quiz.intentosMaximos
                    ? `Máximo ${quiz.intentosMaximos} ${
                        quiz.intentosMaximos === 1 ? "intento" : "intentos"
                      } por estudiante`
                    : "Intentos sin límite"}
                </Badge>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <EditQuizDetailsDialog
                quizId={quiz.id}
                tituloActual={quiz.titulo}
                descripcionActual={quiz.descripcion}
                intentosMaximosActual={quiz.intentosMaximos}
              />
              <DuplicateEvaluableButton tipo="quiz" id={quiz.id} />
              <ToggleQuizVisibilityForm quizId={quiz.id} visible={quiz.visible} />
            </div>
          </div>
        </div>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-xl font-bold text-foreground">Preguntas</h2>
            {analiticaQuiz.totalIntentos > 0 && analiticaQuiz.promedioPuntaje !== null && (
              <Badge variant="outline" className="text-xs font-semibold tabular-nums">
                Promedio en {analiticaQuiz.totalIntentos}{" "}
                {analiticaQuiz.totalIntentos === 1 ? "intento" : "intentos"}:{" "}
                {analiticaQuiz.promedioPuntaje}%
              </Badge>
            )}
          </div>

          {/* US79: Mapa de dificultad — señala en 3 segundos qué preguntas falló más el salón */}
          {analiticaQuiz.paraReforzar.length > 0 && (
            <div className="space-y-2 rounded-2xl border border-warning/40 bg-warning/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <AlertTriangle className="size-4 text-warning" aria-hidden="true" />
                Mapa de dificultad · {analiticaQuiz.paraReforzar.length}{" "}
                {analiticaQuiz.paraReforzar.length === 1
                  ? "pregunta para reforzar en clase"
                  : "preguntas para reforzar en clase"}
              </div>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {analiticaQuiz.paraReforzar.map((item) => (
                  <li key={item.preguntaId} className="flex flex-wrap items-center gap-2">
                    <Badge variant="destructive" className="text-[10px] font-bold tabular-nums">
                      {item.porcentajeAcierto}% acierto
                    </Badge>
                    <span className="font-medium text-foreground">
                      P{item.numero}. {item.enunciado}
                    </span>
                    {item.distractorPrincipal && (
                      <span>
                        · error más común: «{item.distractorPrincipal.texto}» (
                        {item.distractorPrincipal.veces})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {quiz.preguntas.length === 0 ? (
            <EmptyState
              icon={ListChecks}
              message="Esta evaluación todavía no tiene preguntas. Agrega la primera abajo."
            />
          ) : (
            <ol className="space-y-3">
              {quiz.preguntas.map((pregunta, indice) => {
                const stats = analiticaQuiz.porPregunta.get(pregunta.id);
                return (
                  <li
                    key={pregunta.id}
                    className="space-y-3 rounded-2xl border border-border/80 bg-card p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-heading text-base font-bold text-foreground">
                          {indice + 1}. {pregunta.enunciado}
                        </p>
                        {stats && stats.porcentajeAcierto !== null && (
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <Badge
                              variant={
                                stats.nivel === "facil"
                                  ? "success"
                                  : stats.nivel === "media"
                                    ? "warning"
                                    : "destructive"
                              }
                              className="text-[11px] font-semibold tabular-nums"
                            >
                              {stats.porcentajeAcierto}% acierto ({stats.aciertos}/
                              {stats.totalRespuestas})
                            </Badge>
                            {stats.distractorPrincipal && (
                              <span className="text-muted-foreground">
                                Error más común: «{stats.distractorPrincipal.texto}» (
                                {stats.distractorPrincipal.veces})
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <QuizQuestionItemControls
                        pregunta={pregunta}
                        numero={indice + 1}
                        tieneIntentos={quiz.intentos.length > 0}
                      />
                    </div>
                    <ul className="space-y-1">
                      {pregunta.opciones.map((opcion) => (
                        <li
                          key={opcion.id}
                          className={`flex items-center gap-2 text-sm ${
                            opcion.esCorrecta ? "font-medium text-success" : "text-muted-foreground"
                          }`}
                        >
                          {opcion.esCorrecta ? (
                            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <span className="size-4 shrink-0" aria-hidden="true" />
                          )}
                          {opcion.texto}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-foreground">Agregar una pregunta</h2>
          <AddQuestionForm quizId={quiz.id} />

          {/* OP08 (21/11/2026): el formulario se queda abierto a propósito,
              porque el tutor carga varias preguntas seguidas — pero el docente
              reportó que "al cargar preguntas falta algún botón para confirmar
              y regresar al estado anterior": nada le decía que ya había
              terminado. Cada pregunta guardada aparece arriba en la lista (esa
              es la confirmación) y esta franja cierra el ciclo: dice cuántas
              lleva, recuerda publicar si todavía está oculta, y ofrece la
              salida. */}
          <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {quiz.preguntas.length === 0
                ? "Todavía no has agregado ninguna pregunta."
                : `Llevas ${quiz.preguntas.length} ${
                    quiz.preguntas.length === 1 ? "pregunta cargada" : "preguntas cargadas"
                  }.`}
              {quiz.preguntas.length > 0 &&
                !quiz.visible &&
                " Recuerda publicar la evaluación arriba para que tus estudiantes la vean."}
            </p>

            <Link
              href={`/tutor/cursos/${courseId}`}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "min-h-11 shrink-0 gap-2 font-semibold"
              )}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Listo, volver al curso
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-foreground">Resultados</h2>

          {resultados.length === 0 ? (
            <EmptyState icon={Users} message="Todavía nadie ha respondido esta evaluación." />
          ) : (
            <DataTable anchoMinimo="32rem">
              <thead>
                <tr className="border-b border-border/60 bg-muted/40">
                  <Th primera>Estudiante</Th>
                  <Th>Mejor resultado</Th>
                  <Th>Intentos</Th>
                  <Th ultima>Último</Th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((resultado) => (
                  <tr key={resultado.nombre} className="border-b border-border/40 last:border-0">
                    <Td primera>
                      <span className="font-medium text-foreground">{resultado.nombre}</span>
                    </Td>
                    <Td>
                      <Badge
                        variant={resultado.mejor >= 60 ? "success" : "destructive"}
                        className="font-semibold tabular-nums"
                      >
                        {resultado.mejor}%
                      </Badge>
                    </Td>
                    <Td>
                      <span className="tabular-nums text-foreground">{resultado.intentos}</span>
                    </Td>
                    <Td ultima>
                      <span className="text-xs text-muted-foreground">
                        {formatoFecha.format(resultado.ultimo)}
                      </span>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          )}
        </section>
      </main>
    </AppShell>
  );
}
