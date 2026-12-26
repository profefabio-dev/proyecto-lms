/**
 * Lo que se puede saber de un documento sin tocar Storage (26/12/2026).
 *
 * **Por qué existe este archivo.** `esDocumentoPdf` vivía en
 * `lib/supabase/storage.ts`, que importa `lib/supabase/admin.ts` —el cliente
 * de Supabase construido con la clave de servicio—. Mientras quien la usaba
 * fue un componente de servidor, no molestó. Al convertir el temario del
 * Tutor en componente de cliente para poder arrastrar (US67), todo el árbol
 * que cuelga de él pasó a ser código de navegador, y esta comparación de una
 * línea arrastró consigo el cliente privilegiado hasta el paquete del
 * cliente. **El build se cayó con `Can't resolve 'fs'`, y se cayó haciendo
 * su trabajo:** Next se negó a cruzar al navegador un módulo de servidor.
 *
 * La regla que deja: **una función pura no comparte archivo con un cliente
 * privilegiado.** Lo que puede ejecutarse en el navegador vive donde no
 * importe nada que no pueda.
 */

/**
 * El visor embebido de la plataforma solo sabe mostrar PDF; los documentos
 * Word (.doc/.docx) no tienen esa capacidad nativa, así que para esos solo
 * se ofrece el enlace de descarga.
 */
export function esDocumentoPdf(mimeType: string): boolean {
  return mimeType === "application/pdf";
}
