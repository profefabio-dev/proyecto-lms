import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { crearUrlDescarga } from "@/lib/supabase/storage";
import {
  TutorEstudioEditor,
  type EstudioActividadData,
  type EstudioQuizData,
  type EstudioSeccionData,
  type EstudioSubtemaData,
} from "@/components/tutor-estudio-editor";
import { CourseThemeScope } from "@/components/course-theme-scope";

/**
 * Paso 6 (Ola 3) — Estudio de Edición en Pantalla Dividida (`/tutor/cursos/[courseId]/estudio`).
 *
 * Inspirado en los constructores comerciales de cursos (Thinkific, Platzi, Notion):
 *   - Panel izquierdo: índice completo del libro (Temas -> Subtemas 1.1, 1.2...)
 *     para saltar de un subtema a otro en 1 clic sin cerrar modales.
 *   - Panel central: editor contextual por tipo (con barra visual de 1 clic para
 *     Lecturas) y visibilidad en vivo.
 *   - Panel derecho: vista previa real del estudiante con alternador Escritorio / Celular.
 *
 * Seguridad (Regla 9): solo un `TUTOR` autenticado y dueño exacto del curso.
 */
export default async function EstudioCursoPage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ subtema?: string }>;
}) {
  const [{ courseId }, { subtema: subtemaInicialId }] = await Promise.all([
    params,
    searchParams,
  ]);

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
    select: {
      id: true,
      titulo: true,
      tutorId: true,
      secciones: {
        orderBy: { orden: "asc" },
        select: {
          id: true,
          titulo: true,
          color: true,
          icono: true,
          estado: true,
        },
      },
      contenidos: {
        orderBy: { orden: "asc" },
        include: { documentos: true },
      },
      actividades: {
        orderBy: { orden: "asc" },
        select: {
          id: true,
          seccionId: true,
          titulo: true,
          visible: true,
          _count: { select: { entregas: true } },
        },
      },
      quizzes: {
        orderBy: { orden: "asc" },
        select: {
          id: true,
          seccionId: true,
          titulo: true,
          visible: true,
          _count: { select: { preguntas: true } },
        },
      },
    },
  });

  if (!curso || curso.tutorId !== usuarioActual.id) {
    notFound();
  }

  const subtemasConDocumentos: EstudioSubtemaData[] = await Promise.all(
    curso.contenidos.map(async (contenido) => {
      const documentosConUrl =
        contenido.tipo === "DOCUMENTO"
          ? await Promise.all(
              contenido.documentos.map(async (doc) => ({
                id: doc.id,
                nombre: doc.nombre,
                tipo: doc.tipo,
                url: await crearUrlDescarga(doc.archivo),
              }))
            )
          : [];

      return {
        id: contenido.id,
        seccionId: contenido.seccionId,
        titulo: contenido.titulo,
        descripcion: contenido.descripcion,
        tipo: contenido.tipo,
        contenido: contenido.contenido,
        visible: contenido.visible,
        documentosConUrl,
      };
    })
  );

  const actividadesEstudio: EstudioActividadData[] = (curso.actividades ?? []).map((act) => ({
    id: act.id,
    seccionId: act.seccionId,
    titulo: act.titulo,
    visible: act.visible,
    totalEntregas: act._count.entregas,
  }));

  const quizzesEstudio: EstudioQuizData[] = (curso.quizzes ?? []).map((quiz) => ({
    id: quiz.id,
    seccionId: quiz.seccionId,
    titulo: quiz.titulo,
    visible: quiz.visible,
    totalPreguntas: quiz._count.preguntas,
  }));

  const idsSecciones = new Set<string>(curso.secciones.map((s) => s.id));
  const seccionesParaEstudio: EstudioSeccionData[] = curso.secciones.map((sec) => ({
    id: sec.id,
    titulo: sec.titulo,
    color: sec.color,
    icono: sec.icono,
    estado: sec.estado,
    subtemas: subtemasConDocumentos.filter((c) => c.seccionId === sec.id),
    actividades: actividadesEstudio.filter((a) => a.seccionId === sec.id),
    quizzes: quizzesEstudio.filter((q) => q.seccionId === sec.id),
  }));

  const sueltos = subtemasConDocumentos.filter(
    (c) => c.seccionId === null || !idsSecciones.has(c.seccionId)
  );

  return (
    <CourseThemeScope courseId={curso.id}>
      <TutorEstudioEditor
        courseId={curso.id}
        cursoTitulo={curso.titulo}
        secciones={seccionesParaEstudio}
        sueltos={sueltos}
        subtemaInicialId={subtemaInicialId ?? null}
      />
    </CourseThemeScope>
  );
}
