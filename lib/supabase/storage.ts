import { randomUUID } from "node:crypto";
import { supabaseAdmin } from "./admin";

/**
 * Utilidades de Supabase Storage para US09/US16 (documentos de un curso).
 *
 * El bucket es privado a propósito: los documentos solo deben ser
 * descargables por el Tutor dueño del curso y por los Estudiantes
 * inscritos, nunca por URL pública. Por eso siempre se generan URLs
 * firmadas de corta duración en vez de una URL pública fija.
 *
 * IMPORTANTE (setup manual, una sola vez): el bucket "documentos" debe
 * existir en el proyecto de Supabase (Storage → New bucket → nombre
 * "documentos" → Private). Este código no lo crea automáticamente.
 */

export const BUCKET_DOCUMENTOS = "documentos";

export const TIPOS_DOCUMENTO_PERMITIDOS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const MAX_TAMANO_DOCUMENTO_BYTES = 10 * 1024 * 1024; // 10 MB

export function esTipoDocumentoPermitido(mimeType: string): boolean {
  return (TIPOS_DOCUMENTO_PERMITIDOS as readonly string[]).includes(mimeType);
}

// US16: `esDocumentoPdf` vivia aqui y se mudo a `lib/documentos.ts` el
// 26/12/2026 para que un componente de cliente no arrastre este archivo
// —y con el, el cliente admin— hasta el paquete del navegador.

function sanearNombreArchivo(nombre: string): string {
  return nombre.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function subirDocumentoAStorage(
  courseId: string,
  archivo: File
): Promise<{ path: string }> {
  const path = `${courseId}/${randomUUID()}-${sanearNombreArchivo(archivo.name)}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET_DOCUMENTOS)
    .upload(path, archivo, { contentType: archivo.type, upsert: false });

  if (error) {
    throw new Error(`No se pudo subir el archivo: ${error.message}`);
  }

  return { path };
}

export async function eliminarDocumentoDeStorage(path: string): Promise<void> {
  await supabaseAdmin.storage.from(BUCKET_DOCUMENTOS).remove([path]);
}

/**
 * Duplica un documento dentro del bucket y devuelve la ruta de la copia
 * (US47, 23/11/2026).
 *
 * Hace falta al adoptar el curso de otro docente: si las dos copias
 * apuntaran al mismo archivo, el día que el autor borre su curso el
 * adoptante se queda con documentos rotos y sin saber por qué. Duplicar
 * cuesta espacio y evita exactamente eso.
 */
export async function copiarDocumentoEnStorage(
  pathOriginal: string,
  courseIdDestino: string
): Promise<{ path: string }> {
  const nombre = pathOriginal.split("/").pop() ?? "documento";
  const path = `${courseIdDestino}/${randomUUID()}-${sanearNombreArchivo(nombre)}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET_DOCUMENTOS)
    .copy(pathOriginal, path);

  if (error) {
    throw new Error(`No se pudo copiar el archivo: ${error.message}`);
  }

  return { path };
}

export async function crearUrlDescarga(
  path: string,
  expiraEnSegundos = 60
): Promise<string | null> {
  const { data, error } = await supabaseAdmin.storage
    .from(BUCKET_DOCUMENTOS)
    .createSignedUrl(path, expiraEnSegundos);

  if (error || !data) {
    return null;
  }

  return data.signedUrl;
}

/**
 * Utilidades para la imagen de portada de un curso (corrección sobre US07:
 * el docente pidió poder subir la imagen desde su computador, en vez de
 * depender solo de pegar una URL externa).
 *
 * A diferencia del bucket "documentos", este bucket es público a propósito:
 * `Courses.imagen` se guarda y se muestra como una URL directa y
 * permanente (<img src={curso.imagen}>) en toda la aplicación, sin URLs
 * firmadas. Por eso aquí se genera una URL pública fija al subir el
 * archivo, en vez de `crearUrlDescarga`.
 *
 * IMPORTANTE (setup manual, una sola vez): el bucket "imagenes-cursos" debe
 * existir en el proyecto de Supabase (Storage → New bucket → nombre
 * "imagenes-cursos" → Public). Este código no lo crea automáticamente.
 */

export const BUCKET_IMAGENES_CURSO = "imagenes-cursos";

export const TIPOS_IMAGEN_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"] as const;

export const MAX_TAMANO_IMAGEN_BYTES = 5 * 1024 * 1024; // 5 MB

export function esTipoImagenPermitido(mimeType: string): boolean {
  return (TIPOS_IMAGEN_PERMITIDOS as readonly string[]).includes(mimeType);
}

export async function subirImagenCursoAStorage(
  archivo: File
): Promise<{ path: string; url: string }> {
  const path = `${randomUUID()}-${sanearNombreArchivo(archivo.name)}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET_IMAGENES_CURSO)
    .upload(path, archivo, { contentType: archivo.type, upsert: false });

  if (error) {
    throw new Error(`No se pudo subir la imagen: ${error.message}`);
  }

  const {
    data: { publicUrl },
  } = supabaseAdmin.storage.from(BUCKET_IMAGENES_CURSO).getPublicUrl(path);

  return { path, url: publicUrl };
}

/**
 * Devuelve la ruta dentro del bucket si `valor` es una imagen que subimos
 * nosotros, y `null` para cualquier otra cosa.
 *
 * **Existe para poder borrar la portada anterior sin borrar nada ajeno**
 * (26/12/2026). En `courses.imagen` conviven tres cosas: una ruta de la
 * biblioteca (`/portadas/x.svg`), una URL externa —los seis cursos sembrados
 * llevan fotos de Unsplash— y la URL publica de una imagen subida. Solo la
 * tercera es nuestra y solo esa se puede borrar.
 *
 * Es deliberadamente estricta: ante la duda devuelve `null`. Equivocarse
 * hacia este lado deja un archivo de mas en el bucket; hacia el otro, borra
 * la portada de alguien.
 */
export function pathDeImagenCursoSubida(valor: string | null | undefined): string | null {
  if (typeof valor !== "string") return null;

  const marca = `/storage/v1/object/public/${BUCKET_IMAGENES_CURSO}/`;
  const corte = valor.indexOf(marca);
  if (corte === -1) return null;

  const crudo = valor.slice(corte + marca.length).split("?")[0];
  if (crudo === "") return null;

  let path: string;
  try {
    path = decodeURIComponent(crudo);
  } catch {
    // Un porcentaje suelto rompe decodeURIComponent: no es una ruta nuestra.
    return null;
  }

  // Nada de subir de carpeta ni de rutas absolutas, aunque el valor venga de
  // nuestra propia base: lo que se le pasa a `remove()` no se adivina.
  if (path.startsWith("/") || path.includes("..")) return null;

  return path;
}

export async function eliminarImagenCursoDeStorage(path: string): Promise<void> {
  await supabaseAdmin.storage.from(BUCKET_IMAGENES_CURSO).remove([path]);
}

/**
 * US33 (27/12/2026) — Sube la foto de perfil del Tutor al bucket público
 * `imagenes-cursos` bajo la carpeta `perfiles/{userId}/`, evitando crear un
 * bucket nuevo en Supabase y reutilizando `pathDeImagenCursoSubida` /
 * `eliminarImagenCursoDeStorage` para limpiar fotos anteriores.
 */
export async function subirFotoPerfilTutorAStorage(
  userId: string,
  archivo: File
): Promise<{ path: string; url: string }> {
  const path = `perfiles/${userId}/${randomUUID()}-${sanearNombreArchivo(archivo.name)}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET_IMAGENES_CURSO)
    .upload(path, archivo, { contentType: archivo.type, upsert: false });

  if (error) {
    throw new Error(`No se pudo subir la foto de perfil: ${error.message}`);
  }

  const {
    data: { publicUrl },
  } = supabaseAdmin.storage.from(BUCKET_IMAGENES_CURSO).getPublicUrl(path);

  return { path, url: publicUrl };
}
