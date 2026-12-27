import type { TerminoDelGlosario } from "@/lib/glosario";

/**
 * US80 (Fase A2, 26/12/2026) — Motores puros de juegos automáticos del Glosario:
 *   1. **Memoria de parejas** (término ↔ definición)
 *   2. **Sopa de letras interactiva** (cuadrícula generada desde el glosario del curso)
 *
 * Cero migraciones de BD y cero trabajo manual extra para el docente: cualquier
 * curso que tenga glosario (incluidos los 36 temas de Biblioteca) gana estos
 * juegos automáticamente.
 */

export type CartaMemoria = {
  cartaId: string;
  parId: string;
  tipo: "termino" | "definicion";
  texto: string;
};

export type CoordenadaSopa = {
  fila: number;
  col: number;
};

export type PalabraEnSopa = {
  id: string;
  palabra: string;
  terminoOriginal: string;
  definicion: string;
  celdas: CoordenadaSopa[];
};

export type TableroSopaDeLetras = {
  tamano: number;
  cuadricula: string[][];
  palabras: PalabraEnSopa[];
};

const LETRAS_RELLENO = "AEIOUAAEEIORSTNLCDMPBGVF";

function mezclar<T>(items: readonly T[], aleatorio: () => number): T[] {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia;
}

export function limpiarTextoPlano(texto: string, maxCaracteres = 96): string {
  const sinMarkdown = texto
    .replace(/[*_`#>[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (sinMarkdown.length <= maxCaracteres) return sinMarkdown;
  return `${sinMarkdown.slice(0, maxCaracteres - 1).trimEnd()}…`;
}

export function crearCartasMemoria(
  terminos: readonly TerminoDelGlosario[],
  opciones?: { maxPares?: number; aleatorio?: () => number }
): CartaMemoria[] {
  const aleatorio = opciones?.aleatorio ?? Math.random;
  const maxPares = Math.max(2, Math.min(8, opciones?.maxPares ?? 6));
  const seleccionados = mezclar(terminos, aleatorio).slice(0, maxPares);

  const cartas: CartaMemoria[] = [];
  for (const t of seleccionados) {
    cartas.push({
      cartaId: `${t.id}:termino`,
      parId: t.id,
      tipo: "termino",
      texto: t.termino,
    });
    cartas.push({
      cartaId: `${t.id}:definicion`,
      parId: t.id,
      tipo: "definicion",
      texto: limpiarTextoPlano(t.definicion, 92),
    });
  }

  return mezclar(cartas, aleatorio);
}

/**
 * Extrae una palabra limpia en mayúsculas (A–Z, 3 a 11 letras) apta para una
 * sopa de letras escolar. Si el término tiene varias palabras, toma primero la
 * versión sin espacios si cabe en 11 letras; si no, la palabra principal más larga.
 */
export function normalizarPalabraSopa(termino: string): string | null {
  const plegado = termino
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();

  const junto = plegado.replace(/[^A-Z]/g, "");
  if (junto.length >= 3 && junto.length <= 11) {
    return junto;
  }

  const partes = plegado
    .split(/[^A-Z]+/)
    .filter((p) => p.length >= 3 && p.length <= 11)
    .sort((a, b) => b.length - a.length);

  return partes[0] ?? null;
}

export function generarSopaDeLetras(
  terminos: readonly TerminoDelGlosario[],
  opciones?: { maxPalabras?: number; aleatorio?: () => number }
): TableroSopaDeLetras {
  const aleatorio = opciones?.aleatorio ?? Math.random;
  const maxPalabras = Math.max(2, Math.min(8, opciones?.maxPalabras ?? 6));

  const candidatas: { termino: TerminoDelGlosario; palabra: string }[] = [];
  const usadas = new Set<string>();

  for (const termino of mezclar(terminos, aleatorio)) {
    const palabra = normalizarPalabraSopa(termino.termino);
    if (!palabra || usadas.has(palabra)) continue;
    usadas.add(palabra);
    candidatas.push({ termino, palabra });
    if (candidatas.length >= maxPalabras) break;
  }

  if (candidatas.length === 0) {
    return { tamano: 0, cuadricula: [], palabras: [] };
  }

  const largoMaximo = Math.max(...candidatas.map((c) => c.palabra.length));
  const tamano = Math.max(9, Math.min(12, largoMaximo + 2));

  const cuadricula: (string | null)[][] = Array.from({ length: tamano }, () =>
    Array.from({ length: tamano }, () => null)
  );

  // Colocamos primero las palabras más largas para maximizar éxito de encaje.
  const ordenadas = [...candidatas].sort((a, b) => b.palabra.length - a.palabra.length);
  const palabrasColocadas: PalabraEnSopa[] = [];

  for (const { termino, palabra } of ordenadas) {
    const posicionesPosibles: { fila: number; col: number; dFila: number; dCol: number }[] = [];

    // Horizontal (izquierda -> derecha) y Vertical (arriba -> abajo)
    for (let fila = 0; fila < tamano; fila++) {
      for (let col = 0; col <= tamano - palabra.length; col++) {
        posicionesPosibles.push({ fila, col, dFila: 0, dCol: 1 });
      }
    }
    for (let fila = 0; fila <= tamano - palabra.length; fila++) {
      for (let col = 0; col < tamano; col++) {
        posicionesPosibles.push({ fila, col, dFila: 1, dCol: 0 });
      }
    }

    for (const candidato of mezclar(posicionesPosibles, aleatorio)) {
      let cabe = true;
      const celdas: CoordenadaSopa[] = [];

      for (let k = 0; k < palabra.length; k++) {
        const f = candidato.fila + candidato.dFila * k;
        const c = candidato.col + candidato.dCol * k;
        const existente = cuadricula[f][c];
        if (existente !== null && existente !== palabra[k]) {
          cabe = false;
          break;
        }
        celdas.push({ fila: f, col: c });
      }

      if (cabe) {
        celdas.forEach((celda, k) => {
          cuadricula[celda.fila][celda.col] = palabra[k];
        });
        palabrasColocadas.push({
          id: termino.id,
          palabra,
          terminoOriginal: termino.termino,
          definicion: limpiarTextoPlano(termino.definicion, 180),
          celdas,
        });
        break;
      }
    }
  }

  const final: string[][] = cuadricula.map((fila) =>
    fila.map(
      (celda) =>
        celda ?? LETRAS_RELLENO[Math.floor(aleatorio() * LETRAS_RELLENO.length) % LETRAS_RELLENO.length]
    )
  );

  return {
    tamano,
    cuadricula: final,
    palabras: palabrasColocadas,
  };
}

/**
 * Devuelve las celdas de un tramo recto horizontal o vertical entre `inicio` y
 * `fin` (en cualquier sentido), o `null` si no están alineadas.
 */
export function celdasEnLinea(
  inicio: CoordenadaSopa,
  fin: CoordenadaSopa
): CoordenadaSopa[] | null {
  if (inicio.fila === fin.fila) {
    const paso = fin.col >= inicio.col ? 1 : -1;
    const celdas: CoordenadaSopa[] = [];
    for (let c = inicio.col; paso > 0 ? c <= fin.col : c >= fin.col; c += paso) {
      celdas.push({ fila: inicio.fila, col: c });
    }
    return celdas;
  }

  if (inicio.col === fin.col) {
    const paso = fin.fila >= inicio.fila ? 1 : -1;
    const celdas: CoordenadaSopa[] = [];
    for (let f = inicio.fila; paso > 0 ? f <= fin.fila : f >= fin.fila; f += paso) {
      celdas.push({ fila: f, col: inicio.col });
    }
    return celdas;
  }

  return null;
}

function firmaCeldas(celdas: readonly CoordenadaSopa[]): string {
  return celdas.map((c) => `${c.fila},${c.col}`).join("|");
}

export function verificarSeleccionSopa(
  palabras: readonly PalabraEnSopa[],
  encontradasIds: readonly string[],
  seleccion: readonly CoordenadaSopa[]
): PalabraEnSopa | null {
  if (seleccion.length < 3) return null;
  const firmaDirecta = firmaCeldas(seleccion);
  const firmaInversa = firmaCeldas([...seleccion].reverse());

  for (const p of palabras) {
    if (encontradasIds.includes(p.id)) continue;
    const firmaObjetivo = firmaCeldas(p.celdas);
    if (firmaObjetivo === firmaDirecta || firmaObjetivo === firmaInversa) {
      return p;
    }
  }
  return null;
}
