import type { TerminoDelGlosario } from "@/lib/glosario";

/**
 * US82 (27/12/2026) — Motores puros de dos juegos automáticos adicionales del
 * Glosario del Estudiante (sin IA y sin migraciones de BD):
 *   1. **Adivina la palabra (Ahorcado amigable):** el estudiante destapa letras
 *      A–Z + Ñ usando la definición del glosario como pista, con 6 intentos.
 *   2. **Rosco de palabras (estilo Pasapalabra):** recorre los conceptos del
 *      glosario por su letra inicial, permitiendo pasar palabra a segunda
 *      vuelta y validando respuestas plegando tildes y mayúsculas (Regla 21).
 */

export const ALFABETO_ESPANOL = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "Ñ",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
] as const;

export const MAX_ERRORES_ADIVINA = 6;

export type RetoAdivina = {
  id: string;
  terminoOriginal: string;
  /** Palabra en mayúsculas respetando Ñ y sin tildes, para jugar con el teclado. */
  palabraObjetivo: string;
  pista: string;
};

export type ItemRosco = {
  id: string;
  letra: string;
  terminoOriginal: string;
  pista: string;
};

function limpiarDefinicion(texto: string, max = 220): string {
  const plano = texto
    .replace(/[*_`>#]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  return plano.length > max ? `${plano.slice(0, max - 1)}…` : plano;
}

/**
 * Normaliza una letra/palabra para el teclado del juego preservando `Ñ` como
 * letra propia del español (Regla 21) y retirando únicamente tildes agudas/diéresis.
 */
export function normalizarParaTeclado(texto: string): string {
  return texto
    .trim()
    .replace(/ñ/g, "\u0001")
    .replace(/Ñ/g, "\u0001")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0001/g, "Ñ")
    .toUpperCase()
    .replace(/[^A-ZÑ\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normaliza respuestas escritas en el Rosco (plegando tildes y `ñ` según Regla 21,
 * para que escribir «diseno» coincida con «Diseño» sin frustrar al estudiante).
 */
export function normalizarRespuestaRosco(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function prepararRetosAdivina(terminos: readonly TerminoDelGlosario[]): RetoAdivina[] {
  const salida: RetoAdivina[] = [];
  for (const t of terminos) {
    const objetivo = normalizarParaTeclado(t.termino);
    const soloLetras = objetivo.replace(/\s/g, "");
    if (soloLetras.length < 3 || soloLetras.length > 22) continue;
    salida.push({
      id: t.id,
      terminoOriginal: t.termino,
      palabraObjetivo: objetivo,
      pista: limpiarDefinicion(t.definicion),
    });
  }
  return salida;
}

export function evaluarAdivina(
  palabraObjetivo: string,
  letrasProbadas: ReadonlySet<string>
): {
  errores: number;
  ganado: boolean;
  perdido: boolean;
  mascara: string[];
} {
  const caracteres = [...palabraObjetivo];
  const letrasObjetivo = new Set(caracteres.filter((c) => c !== " "));
  let errores = 0;

  for (const letra of letrasProbadas) {
    if (!letrasObjetivo.has(letra)) {
      errores += 1;
    }
  }

  const mascara = caracteres.map((c) => (c === " " ? " " : letrasProbadas.has(c) ? c : "_"));
  const ganado = [...letrasObjetivo].every((l) => letrasProbadas.has(l));
  const perdido = !ganado && errores >= MAX_ERRORES_ADIVINA;

  return { errores, ganado, perdido, mascara };
}

export function prepararRosco(terminos: readonly TerminoDelGlosario[]): ItemRosco[] {
  const porLetra = new Map<string, ItemRosco>();
  const ordenados = [...terminos].sort((a, b) => a.termino.localeCompare(b.termino, "es"));

  for (const t of ordenados) {
    const limpio = normalizarParaTeclado(t.termino);
    const letra = limpio[0];
    if (!letra || !/[A-ZÑ]/.test(letra)) continue;
    if (porLetra.has(letra)) continue;
    porLetra.set(letra, {
      id: t.id,
      letra,
      terminoOriginal: t.termino,
      pista: limpiarDefinicion(t.definicion),
    });
  }

  return [...porLetra.values()];
}

export function respuestaRoscoEsCorrecta(respuestaUsuario: string, terminoOriginal: string): boolean {
  const usuario = normalizarRespuestaRosco(respuestaUsuario);
  const esperado = normalizarRespuestaRosco(terminoOriginal);
  if (usuario.length === 0 || esperado.length === 0) return false;
  return usuario === esperado;
}
