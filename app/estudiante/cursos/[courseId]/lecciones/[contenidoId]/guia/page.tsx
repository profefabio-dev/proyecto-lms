import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GuiaLeccionImprimible } from "@/components/guia-leccion-imprimible";
import {
  filtrarContenidosAccesibles,
  ordenarLecciones,
  ubicarLeccion,
} from "@/lib/course-lessons";
import { accesoAlCurso } from "@/lib/course-preview";
import {
  extraerClaveDeRespuestas,
  resolverRecursoQr,
  seleccionarTerminosParaGuia,
  tituloDocumentoGuia,
} from "@/lib/guia-imprimible";
import { normalizarNombre } from "@/lib/nombres";
import { prisma } from "@/lib/prisma";
import { generarDatosQrSvg } from "@/lib/qr-svg";
import { createClient } from "@/lib/supabase/server";

/**
 * US55 — guía imprimible / PDF de una lección (26/12/2026).
 *
 * Ruta dedicada sin `AppShell`, menú lateral ni barra flotante: el estudiante
 * (o el Tutor en vista previa, US42) ve directamente la hoja Carta en modo
 * claro y puede imprimirla o guardarla como PDF con un clic.
 *
 * **Seguridad idéntica al reproductor (`../page.tsx`):**
 *   1. Sesión válida en Supabase Auth y usuario existente en `Users`.
 *   2. Solo `ESTUDIANTE` inscrito o `TUTOR` dueño del curso (`accesoAlCurso`).
 *   3. La lección debe estar en la secuencia accesible (`filtrarContenidosAccesibles`
 *      + `ordenarLecciones` + `ubicarLeccion`): una lección oculta o de una
 *      sección `NO_DISPONIBLE` da 404, también en vista previa del Tutor.
 *   4. Jamás se consultan `Quizzes` ni `OpcionesQuiz`.
 *
 * **Privacidad de menores (decisión 22/12/2026):** los datos del estudiante
 * autenticado (`nombre`, `apellido`, `email`) se usan solo para comprobar
 * acceso y NUNCA se pasan al componente imprimible.
 */

type ResultadoAccesoGuia =
  | { estado: "sin_sesion" }
  | { estado: "no_encontrado" }
  | {
      estado: "ok";
      curso: {
        id: string;
        titulo: string;
        origenAutor: string | null;
        tutor: { nombre: string; apellido: string };
        glosario: { id: string; termino: string; definicion: string }[];
      };
      seccion: { titulo: string; color: string; icono: string } | null;
      leccion: {
        id: string;
        titulo: string;
        descripcion: string | null;
        tipo: "VIDEO" | "TEXTO" | "DOCUMENTO" | "ENLACE" | "CODIGO";
        contenido: string;
        documentos: { id: string; nombre: string; tipo: string }[];
      };
      numeroLeccion: number;
      totalLecciones: number;
    };

async function resolverAccesoGuia(
  courseId: string,
  contenidoId: string
): Promise<ResultadoAccesoGuia> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { estado: "sin_sesion" };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (!usuarioActual) {
    return { estado: "sin_sesion" };
  }

  if (usuarioActual.rol !== "ESTUDIANTE" && usuarioActual.rol !== "TUTOR") {
    return { estado: "sin_sesion" };
  }

  const curso = await prisma.courses.findUnique({
    where: { id: courseId },
    include: {
      tutor: { select: { nombre: true, apellido: true } },
      contenidos: {
        orderBy: { orden: "asc" },
        include: { documentos: { select: { id: true, nombre: true, tipo: true } } },
      },
      secciones: { orderBy: { orden: "asc" } },
      glosario: { select: { id: true, termino: true, definicion: true } },
    },
  });

  if (!curso) {
    return { estado: "no_encontrado" };
  }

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
    return { estado: "no_encontrado" };
  }

  type ContenidoDelCurso = (typeof curso.contenidos)[number];
  type SeccionDelCurso = (typeof curso.secciones)[number];

  const accesibles = filtrarContenidosAccesibles<ContenidoDelCurso, SeccionDelCurso>(
    curso.contenidos,
    curso.secciones
  );
  const lecciones = ordenarLecciones<ContenidoDelCurso, SeccionDelCurso>(
    accesibles,
    curso.secciones
  );
  const { indice, actual } = ubicarLeccion<ContenidoDelCurso>(lecciones, contenidoId);

  if (!actual) {
    return { estado: "no_encontrado" };
  }

  const seccionEncontrada =
    curso.secciones.find((seccion: SeccionDelCurso) => seccion.id === actual.seccionId) ?? null;

  return {
    estado: "ok",
    curso: {
      id: curso.id,
      titulo: curso.titulo,
      origenAutor: curso.origenAutor ?? null,
      tutor: curso.tutor,
      glosario: curso.glosario,
    },
    seccion: seccionEncontrada
      ? {
          titulo: seccionEncontrada.titulo,
          color: seccionEncontrada.color,
          icono: seccionEncontrada.icono,
        }
      : null,
    leccion: {
      id: actual.id,
      titulo: actual.titulo,
      descripcion: actual.descripcion,
      tipo: actual.tipo,
      contenido: actual.contenido,
      documentos: actual.documentos,
    },
    numeroLeccion: indice + 1,
    totalLecciones: lecciones.length,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string; contenidoId: string }>;
}): Promise<Metadata> {
  const { courseId, contenidoId } = await params;
  const resultado = await resolverAccesoGuia(courseId, contenidoId);

  // Nunca filtramos el título de un curso o lección a quien no tiene acceso.
  if (resultado.estado !== "ok") {
    return { title: "Guía imprimible — Plataforma Educativa" };
  }

  return {
    title: tituloDocumentoGuia({
      tituloCurso: resultado.curso.titulo,
      numeroLeccion: resultado.numeroLeccion,
      tituloLeccion: resultado.leccion.titulo,
    }),
  };
}

export default async function GuiaLeccionPage({
  params,
}: {
  params: Promise<{ courseId: string; contenidoId: string }>;
}) {
  const { courseId, contenidoId } = await params;
  const resultado = await resolverAccesoGuia(courseId, contenidoId);

  if (resultado.estado === "sin_sesion") {
    redirect("/login");
  }

  if (resultado.estado === "no_encontrado") {
    notFound();
  }

  const { curso, seccion, leccion, numeroLeccion, totalLecciones } = resultado;

  const textoParaGlosario = [leccion.titulo, leccion.descripcion ?? "", leccion.contenido].join(
    "\n"
  );
  const glosario = seleccionarTerminosParaGuia(curso.glosario, textoParaGlosario);

  const infoQr = resolverRecursoQr(leccion.tipo, leccion.contenido);
  const svgQr = infoQr ? generarDatosQrSvg(infoQr.url) : null;
  const recursoQr = infoQr && svgQr ? { info: infoQr, svg: svgQr } : null;

  const clavesDeRespuesta =
    leccion.tipo === "TEXTO" ? extraerClaveDeRespuestas(leccion.contenido) : [];

  const nombreDocente = normalizarNombre(`${curso.tutor.nombre} ${curso.tutor.apellido}`);
  const origenAutor = curso.origenAutor ? normalizarNombre(curso.origenAutor) : null;

  return (
    <GuiaLeccionImprimible
      hrefVolver={`/estudiante/cursos/${curso.id}/lecciones/${leccion.id}`}
      curso={{
        titulo: curso.titulo,
        docente: nombreDocente,
        origenAutor,
      }}
      bloque={seccion}
      leccion={{
        numero: numeroLeccion,
        total: totalLecciones,
        titulo: leccion.titulo,
        descripcion: leccion.descripcion,
        tipo: leccion.tipo,
        contenido: leccion.contenido,
        documentos: leccion.documentos,
      }}
      glosario={glosario}
      recursoQr={recursoQr}
      clavesDeRespuesta={clavesDeRespuesta}
    />
  );
}
