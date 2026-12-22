"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { EstadoUsuario, Rol } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { createSyncedUser } from "@/lib/supabase/sync-user";
import { generarPasswordTemporal } from "@/lib/auth/generar-password-temporal";
import { generarEmailInterno } from "@/lib/auth/generar-email-interno";
import { parsearArchivoEstudiantes, type GrupoExtraido } from "@/lib/parse-student-file";
import { claveEstudiante } from "@/lib/clave-estudiante";
import { normalizarNombre } from "@/lib/nombres";
import { filtroUsuarioVisibleEnEspacio } from "@/lib/espacio-scope";

const EXTENSIONES_ACEPTADAS = ["xlsx", "xls", "pdf"];

type ResultadoPrevisualizar =
  | {
      success: true;
      grupos: GrupoExtraido[];
      advertencias: string[];
      // US34: claves (ver `lib/clave-estudiante.ts`) de los estudiantes del
      // archivo que ya existen en la plataforma, para marcarlos en la vista
      // previa en vez de omitirlos en silencio al confirmar.
      existentes: string[];
    }
  | { success: false; error: string };

/**
 * US29, paso 1: recibe el archivo (Excel o PDF) subido por un
 * Administrador o Tutor y lo parsea, sin crear todavía ningún usuario —
 * el resultado se muestra como vista previa editable en el cliente
 * (criterio 6) antes de que se llame a `confirmarCargaEstudiantes`.
 */
export async function previsualizarCargaEstudiantes(
  _prevState: ResultadoPrevisualizar | null,
  formData: FormData
): Promise<ResultadoPrevisualizar> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (
    !usuarioActual ||
    (usuarioActual.rol !== Rol.TUTOR && usuarioActual.rol !== Rol.ADMINISTRADOR)
  ) {
    return {
      success: false,
      error: "Solo un administrador o tutor puede cargar un listado de estudiantes.",
    };
  }

  const archivo = formData.get("archivo");

  if (!(archivo instanceof File) || archivo.size === 0) {
    return { success: false, error: "Selecciona un archivo Excel (.xls, .xlsx) o PDF." };
  }

  const extension = archivo.name.split(".").pop()?.toLowerCase();

  if (!extension || !EXTENSIONES_ACEPTADAS.includes(extension)) {
    return {
      success: false,
      error: "Formato no reconocido. Sube un archivo Excel (.xls, .xlsx) o PDF.",
    };
  }

  const buffer = Buffer.from(await archivo.arrayBuffer());

  let resultado;
  try {
    resultado = await parsearArchivoEstudiantes(buffer, archivo.name);
  } catch (error) {
    console.error("Error parseando archivo de estudiantes:", error);
    return {
      success: false,
      error: "No se pudo leer el archivo. Verifica que no esté dañado o protegido.",
    };
  }

  if (resultado.grupos.length === 0) {
    return {
      success: false,
      error: resultado.advertencias[0] ?? "No se detectó ningún estudiante en el archivo.",
    };
  }

  // US34: se consulta una sola vez el nombre y apellido de los estudiantes
  // ya registrados y se cruza en memoria contra el archivo. Al cliente solo
  // viajan las claves que coinciden con una fila de su propio archivo —
  // nunca el listado completo de estudiantes de la plataforma.
  //
  // US50 (25/11/2026): la comparación se limita a los estudiantes del propio
  // espacio. Antes cruzaba contra toda la plataforma, y eso tenía una
  // consecuencia que no se había visto: un homónimo en otro colegio marcaba
  // la fila como "ya existe", y con un curso elegido terminaba **matriculando
  // al estudiante del otro colegio** en el curso de quien sube el archivo.
  //
  // El efecto secundario de acotarlo es correcto: dos niños con el mismo
  // nombre en colegios distintos son dos personas distintas, y hasta hoy una
  // de las dos no podía crearse nunca. Dentro de un mismo colegio la
  // detección de duplicados sigue igual. Distinguir a la misma persona de un
  // homónimo real necesita un identificador, no el nombre — eso es US35
  // (documento de identidad), que sigue sin construirse.
  const clavesRegistradas = new Set(
    (
      await prisma.users.findMany({
        where: filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? "", Rol.ESTUDIANTE),
        select: { nombre: true, apellido: true },
      })
    ).map((estudiante) => claveEstudiante(estudiante.nombre, estudiante.apellido))
  );

  const existentes = [
    ...new Set(
      resultado.grupos
        .flatMap((grupo) => grupo.estudiantes)
        .map((estudiante) => claveEstudiante(estudiante.nombre, estudiante.apellido))
        .filter((clave) => clavesRegistradas.has(clave))
    ),
  ];

  return {
    success: true,
    grupos: resultado.grupos,
    advertencias: resultado.advertencias,
    existentes,
  };
}

const estudianteEditadoSchema = z.object({
  nombre: z.string().min(1),
  apellido: z.string().min(1),
  grupo: z.string().optional(),
});

const confirmarSchema = z.object({
  estudiantes: z
    .array(estudianteEditadoSchema)
    .min(1, "No hay estudiantes seleccionados para crear."),
  courseId: z.string().optional(),
});

export type ResultadoConfirmar =
  | {
      success: true;
      creados: { nombre: string; apellido: string; email: string; passwordTemporal: string }[];
      omitidos: { nombre: string; apellido: string; motivo: string }[];
      inscritos: number;
      // US34: estudiantes del archivo que ya tenían cuenta y quedaron
      // matriculados en el curso elegido sin crear una cuenta nueva.
      // `yaInscrito` distingue a los que ya estaban en ese curso.
      existentesMatriculados: { nombre: string; apellido: string; yaInscrito: boolean }[];
    }
  | { success: false; error: string };

/**
 * US29, paso 2: recibe el listado ya revisado/editado por el usuario en la
 * vista previa y crea los estudiantes de verdad, uno por uno — "todo o
 * nada por fila" (criterio 9, igual que US28 para un lote de usuarios):
 * si `createSyncedUser` falla para un estudiante puntual, esa fila se
 * omite y el resto del lote sigue su curso, en vez de abortar la carga
 * completa por un solo error.
 *
 * US34: una fila que coincide con un estudiante ya existente nunca crea una
 * cuenta nueva. Si el Tutor eligió un curso propio, ese estudiante se
 * matricula en él con su cuenta de siempre; si no hay curso (o lo sube un
 * Administrador), la fila se omite como antes.
 */
export async function confirmarCargaEstudiantes(
  _prevState: ResultadoConfirmar | null,
  formData: FormData
): Promise<ResultadoConfirmar> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Debes iniciar sesión para realizar esta acción." };
  }

  const usuarioActual = await prisma.users.findUnique({ where: { authId: user.id } });

  if (
    !usuarioActual ||
    (usuarioActual.rol !== Rol.TUTOR && usuarioActual.rol !== Rol.ADMINISTRADOR)
  ) {
    return {
      success: false,
      error: "Solo un administrador o tutor puede cargar un listado de estudiantes.",
    };
  }

  // US50 (25/11/2026): las cuentas quedan marcadas con el espacio de quien
  // sube el archivo, para que pertenezcan a su colegio desde que se crean y
  // no desde que alguien las inscribe en un curso. Importa especialmente
  // aquí: un Administrador carga el listado sin inscribir a nadie (criterio
  // 10), así que sin esto esos estudiantes no serían visibles para ningún
  // Tutor de su propio colegio.
  if (!usuarioActual.espacioId) {
    return { success: false, error: "Tu cuenta no está asociada a ningún espacio." };
  }

  let estudiantesCrudo: unknown;
  try {
    estudiantesCrudo = JSON.parse(String(formData.get("estudiantes") ?? "[]"));
  } catch {
    return {
      success: false,
      error: "Los datos del listado llegaron corruptos. Vuelve a cargar el archivo.",
    };
  }

  const parsed = confirmarSchema.safeParse({
    estudiantes: estudiantesCrudo,
    courseId: formData.get("courseId") || undefined,
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Datos inválidos." };
  }

  const { estudiantes, courseId } = parsed.data;

  // Solo un Tutor puede pedir inscripción inmediata a uno de sus propios
  // cursos (criterio 10) — mismo chequeo de propiedad que asignarEstudiantes
  // (US11). Un Administrador siempre crea sin inscribir.
  let curso: { id: string } | null = null;
  if (courseId && usuarioActual.rol === Rol.TUTOR) {
    const cursoEncontrado = await prisma.courses.findUnique({ where: { id: courseId } });
    if (!cursoEncontrado || cursoEncontrado.tutorId !== usuarioActual.id) {
      return { success: false, error: "Este curso no existe o no te pertenece." };
    }
    curso = { id: cursoEncontrado.id };
  }

  const creados: {
    nombre: string;
    apellido: string;
    email: string;
    passwordTemporal: string;
  }[] = [];
  const idsCreados: string[] = [];
  const omitidos: { nombre: string; apellido: string; motivo: string }[] = [];
  // US34: estudiantes ya existentes que se van a matricular en `curso`,
  // por id para no repetir a nadie si el archivo trae dos filas iguales.
  const existentesPorMatricular = new Map<string, { nombre: string; apellido: string }>();

  // Se consulta una sola vez el conjunto de emails ya usados en toda la
  // base de datos, y se va ampliando en memoria a medida que se crean
  // estudiantes de este mismo lote — evita tanto colisionar con una
  // cuenta ya existente como que dos filas del propio archivo terminen
  // generando el mismo email interno.
  const emailsExistentes = new Set(
    (await prisma.users.findMany({ select: { email: true } })).map((usuario) =>
      usuario.email.toLowerCase()
    )
  );

  for (const fila of estudiantes) {
    // US62 (22/12/2026): el archivo de origen trae los nombres en MAYÚSCULA
    // SOSTENIDA. Se guardan capitalizados, que es la misma forma que deja la
    // carga manual — ver `lib/nombres.ts`.
    const nombre = normalizarNombre(fila.nombre);
    const apellido = normalizarNombre(fila.apellido);

    if (!nombre || !apellido) {
      omitidos.push({ nombre, apellido, motivo: "Falta nombre o apellido." });
      continue;
    }

    // Criterio 8: duplicado por nombre+apellido, sin distinguir mayúsculas.
    // US50: acotado al propio espacio, por el mismo motivo que la consulta de
    // la vista previa — ver el comentario de `clavesRegistradas` arriba. Sin
    // esto, un homónimo de otro colegio terminaba matriculado aquí.
    const yaExiste = await prisma.users.findFirst({
      where: {
        ...filtroUsuarioVisibleEnEspacio(usuarioActual.espacioId ?? "", Rol.ESTUDIANTE),
        nombre: { equals: nombre, mode: "insensitive" },
        apellido: { equals: apellido, mode: "insensitive" },
      },
      select: { id: true, estado: true },
    });

    if (yaExiste && curso) {
      // Mismo criterio que "Asignar estudiantes" (US20): una cuenta
      // desactivada no se ofrece ni se matricula en cursos nuevos.
      if (yaExiste.estado !== EstadoUsuario.ACTIVO) {
        omitidos.push({
          nombre,
          apellido,
          motivo: "Ya existe, pero su cuenta está desactivada — no se matriculó.",
        });
      } else {
        existentesPorMatricular.set(yaExiste.id, { nombre, apellido });
      }
      continue;
    }

    if (yaExiste) {
      omitidos.push({
        nombre,
        apellido,
        motivo: "Ya existe un estudiante con este nombre y apellido.",
      });
      continue;
    }

    const email = generarEmailInterno(nombre, apellido, (candidato) =>
      emailsExistentes.has(candidato.toLowerCase())
    );
    emailsExistentes.add(email.toLowerCase());

    const passwordTemporal = generarPasswordTemporal();

    try {
      const nuevoUsuario = await createSyncedUser({
        nombre,
        apellido,
        email,
        password: passwordTemporal,
        rol: Rol.ESTUDIANTE,
        // US50 (25/11/2026): el colegio donde se crea la cuenta.
        espacioOrigenId: usuarioActual.espacioId,
        // 16/09/2026: se persiste el grado/grupo detectado en la hoja de
        // origen del Excel (antes se usaba solo para mostrarlo en la
        // vista previa y para inscripción, sin guardarse) — pedido del
        // docente para poder distinguir estudiantes por grupo en
        // "Asignar estudiantes" (ver `lib/group-color.ts`).
        grado: fila.grupo || undefined,
      });
      creados.push({ nombre, apellido, email, passwordTemporal });
      idsCreados.push(nuevoUsuario.id);
    } catch (error) {
      console.error("Error creando estudiante en carga masiva:", error);
      omitidos.push({
        nombre,
        apellido,
        motivo: "No se pudo crear la cuenta (falló la sincronización con Auth).",
      });
    }
  }

  let inscritos = 0;
  const existentesMatriculados: { nombre: string; apellido: string; yaInscrito: boolean }[] = [];

  if (curso && (idsCreados.length > 0 || existentesPorMatricular.size > 0)) {
    try {
      // US34: un estudiante ya existente puede estar ya inscrito en este
      // mismo curso — se consulta antes para no chocar con la restricción
      // única (courseId, userId) y para informarlo tal cual en el resumen.
      const idsYaInscritos = new Set<string>();
      if (existentesPorMatricular.size > 0) {
        const inscripciones = await prisma.courseUsers.findMany({
          where: { courseId: curso.id, userId: { in: [...existentesPorMatricular.keys()] } },
          select: { userId: true },
        });
        inscripciones.forEach((inscripcion) => idsYaInscritos.add(inscripcion.userId));
      }

      const idsPorInscribir = [
        ...idsCreados,
        ...[...existentesPorMatricular.keys()].filter((id) => !idsYaInscritos.has(id)),
      ];

      if (idsPorInscribir.length > 0) {
        await prisma.courseUsers.createMany({
          data: idsPorInscribir.map((userId) => ({ courseId: curso!.id, userId })),
        });
      }

      inscritos = idsCreados.length;
      existentesPorMatricular.forEach((estudiante, id) => {
        existentesMatriculados.push({ ...estudiante, yaInscrito: idsYaInscritos.has(id) });
      });
    } catch (error) {
      // Los estudiantes ya quedaron creados de todas formas — un fallo de
      // inscripción no revierte la creación, solo se informa como 0
      // inscritos para que el Tutor los asigne a mano después.
      console.error("Error inscribiendo estudiantes de la carga masiva:", error);
      existentesPorMatricular.forEach((estudiante) => {
        omitidos.push({
          ...estudiante,
          motivo: "Ya existe, pero no se pudo matricular en el curso. Asígnalo a mano.",
        });
      });
    }
  }

  revalidatePath("/tutor/estudiantes");
  revalidatePath("/admin/usuarios");
  if (curso) {
    revalidatePath(`/tutor/cursos/${curso.id}`);
  }

  return {
    success: true,
    creados,
    omitidos,
    inscritos,
    existentesMatriculados,
  };
}
