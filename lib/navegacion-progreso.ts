/**
 * Utilidad pura para la barra superior discreta de navegación (27/12/2026).
 *
 * Decide si un clic sobre un enlace `<a>` va a disparar una navegación interna
 * hacia otra ruta de la plataforma, evitando falsos positivos (anclas `#`,
 * enlaces externos, descargas, nueva pestaña o la misma URL actual).
 */

export type CandidatoEnlaceNavegacion = {
  href: string | null;
  target: string | null;
  tieneDownload: boolean;
  urlActual: string;
};

export function debeMostrarProgresoNavegacion(candidato: CandidatoEnlaceNavegacion): boolean {
  const href = candidato.href?.trim() ?? "";
  if (href.length === 0) return false;
  if (candidato.tieneDownload) return false;
  if (candidato.target && candidato.target !== "_self") return false;

  const lower = href.toLowerCase();
  if (
    lower.startsWith("#") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:") ||
    lower.startsWith("javascript:")
  ) {
    return false;
  }

  try {
    const actual = new URL(candidato.urlActual);
    const destino = new URL(href, actual.href);

    if (destino.origin !== actual.origin) return false;

    const mismaRuta =
      destino.pathname === actual.pathname && destino.search === actual.search;
    if (mismaRuta) return false;

    return true;
  } catch {
    return false;
  }
}
