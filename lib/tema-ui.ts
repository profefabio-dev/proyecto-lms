/**
 * US75 + US90 (27/12/2026) — Sistema de Apariencia por Rol y Color Libre `#HEX`.
 *
 * Evolución sobre US75 a pedido del docente:
 *
 *   1. **Separación por rol (`puedePersonalizarColores`):**
 *      - Visitantes en portada (`/`), `/login` y **Estudiantes** solo tienen un
 *        interruptor rápido de lectura (**Claro ↔ Oscuro**) para descansar la
 *        vista o ver en proyector, sin editar los colores de marca del espacio.
 *      - **Super Administrador, Administrador y Tutor** sí pueden elegir
 *        ambiente (*Oscuro · Intermedio · Claro*) y el color predominante libre
 *        para su espacio y para cada uno de sus cursos.
 *
 *   2. **Colores desamarrados de las materias + Color Libre `#HEX`:**
 *      - Las 8 paletas rápidas son referencias visuales neutrales (sin atarlas
 *        a Robótica, Ciencias o Humanidades).
 *      - Además, el dueño del espacio o del curso puede elegir **cualquier
 *        color libre (`#RRGGBB`)** a su gusto con selector visual.
 *      - `calcularTokensColorLibre()` calcula matemáticamente la luminancia
 *        WCAG del `#HEX` elegido para asegurar siempre contraste legible en
 *        botones (`--primary-foreground`) y sobre fondos oscuros/claros.
 */

export const CLAVE_TEMA_UI = "lms-tema";
export const CLAVE_ACENTO_UI = "lms-acento";
export const CLAVE_COLOR_LIBRE_UI = "lms-color-libre";
export const CLAVE_TEMAS_CURSOS_UI = "lms-temas-cursos";
export const EVENTO_CAMBIO_TEMA_UI = "lms-tema-cambio";

export type TemaUI = "oscuro" | "intermedio" | "claro";

export type ColorAcentoUI =
  | "indigo"
  | "cian"
  | "esmeralda"
  | "ambar"
  | "coral"
  | "violeta"
  | "azul"
  | "grafito";

export type TemaCursoGuardado = {
  ambiente?: TemaUI;
  acento?: ColorAcentoUI;
  /** Color personalizado `#RRGGBB` elegido libremente por el dueño del curso. */
  colorLibre?: string;
};

export type MapaTemasCursos = Record<string, TemaCursoGuardado>;

export type DefinicionAmbienteUI = {
  id: TemaUI;
  nombre: string;
  descripcion: string;
  fondoMuestra: string;
  tarjetaMuestra: string;
  sidebarMuestra: string;
  bordeMuestra: string;
};

export const AMBIENTES_UI: readonly DefinicionAmbienteUI[] = [
  {
    id: "oscuro",
    nombre: "Oscuro",
    descripcion: "Grafito profundo, ideal para pantallas y sesiones nocturnas.",
    fondoMuestra: "oklch(0.17 0.012 265)",
    tarjetaMuestra: "oklch(0.22 0.013 265)",
    sidebarMuestra: "oklch(0.13 0.011 265)",
    bordeMuestra: "oklch(0.32 0.014 265)",
  },
  {
    id: "intermedio",
    nombre: "Intermedio",
    descripcion: "Pizarra suave equilibrada para jornadas largas y luz mixta.",
    fondoMuestra: "oklch(0.28 0.016 258)",
    tarjetaMuestra: "oklch(0.34 0.017 258)",
    sidebarMuestra: "oklch(0.22 0.017 258)",
    bordeMuestra: "oklch(0.45 0.018 258)",
  },
  {
    id: "claro",
    nombre: "Claro",
    descripcion: "Papel luminoso de alto contraste para aula y proyector.",
    fondoMuestra: "oklch(0.985 0.004 264)",
    tarjetaMuestra: "oklch(1 0 0)",
    sidebarMuestra: "oklch(0.24 0.03 264)",
    bordeMuestra: "oklch(0.88 0.014 264)",
  },
] as const;

export type DefinicionAcentoUI = {
  id: ColorAcentoUI;
  nombre: string;
  usoSugerido: string;
  muestraClaro: string;
  muestraOscuro: string;
  lineaMuestra: string;
};

/**
 * 8 tonos rápidos neutrales (sin amarrarlos a materias ni áreas: el dueño del
 * curso o del espacio decide libremente el estilo que prefiera, o usa el
 * selector de color personalizado `#HEX`).
 */
export const PALETAS_ACENTO_UI: readonly DefinicionAcentoUI[] = [
  {
    id: "indigo",
    nombre: "Índigo",
    usoSugerido: "Predeterminado clásico",
    muestraClaro: "oklch(0.52 0.19 264)",
    muestraOscuro: "oklch(0.66 0.18 272)",
    lineaMuestra: "oklch(0.62 0.16 268)",
  },
  {
    id: "cian",
    nombre: "Cian",
    usoSugerido: "Fresco y luminoso",
    muestraClaro: "oklch(0.48 0.14 215)",
    muestraOscuro: "oklch(0.73 0.14 212)",
    lineaMuestra: "oklch(0.64 0.14 214)",
  },
  {
    id: "esmeralda",
    nombre: "Esmeralda",
    usoSugerido: "Verde limpio y vivo",
    muestraClaro: "oklch(0.46 0.14 156)",
    muestraOscuro: "oklch(0.74 0.15 156)",
    lineaMuestra: "oklch(0.62 0.14 156)",
  },
  {
    id: "ambar",
    nombre: "Ámbar",
    usoSugerido: "Cálido y energético",
    muestraClaro: "oklch(0.54 0.15 62)",
    muestraOscuro: "oklch(0.78 0.15 68)",
    lineaMuestra: "oklch(0.68 0.15 65)",
  },
  {
    id: "coral",
    nombre: "Coral",
    usoSugerido: "Expresivo y vibrante",
    muestraClaro: "oklch(0.52 0.18 18)",
    muestraOscuro: "oklch(0.72 0.17 20)",
    lineaMuestra: "oklch(0.64 0.17 19)",
  },
  {
    id: "violeta",
    nombre: "Violeta",
    usoSugerido: "Intenso y moderno",
    muestraClaro: "oklch(0.50 0.19 302)",
    muestraOscuro: "oklch(0.72 0.17 302)",
    lineaMuestra: "oklch(0.64 0.17 302)",
  },
  {
    id: "azul",
    nombre: "Azul",
    usoSugerido: "Sobrio e institucional",
    muestraClaro: "oklch(0.47 0.16 246)",
    muestraOscuro: "oklch(0.70 0.16 246)",
    lineaMuestra: "oklch(0.60 0.15 246)",
  },
  {
    id: "grafito",
    nombre: "Grafito",
    usoSugerido: "Neutro tipo editorial",
    muestraClaro: "oklch(0.34 0.02 260)",
    muestraOscuro: "oklch(0.84 0.015 260)",
    lineaMuestra: "oklch(0.56 0.02 260)",
  },
] as const;

const IDS_ACENTO_VALIDOS = new Set<string>(PALETAS_ACENTO_UI.map((p) => p.id));

/**
 * Solo Super Administrador, Administrador y Tutor pueden editar colores de
 * espacio/curso. Visitantes sin sesión y Estudiantes solo disponen del modo de
 * lectura (Claro / Oscuro).
 */
export function puedePersonalizarColores(rol: string | null | undefined): boolean {
  return rol === "SUPERADMIN" || rol === "ADMINISTRADOR" || rol === "TUTOR";
}

export function normalizarTemaUI(valor: string | null | undefined): TemaUI {
  if (valor === "claro" || valor === "intermedio" || valor === "oscuro") {
    return valor;
  }
  return "oscuro";
}

export function normalizarAcentoUI(valor: string | null | undefined): ColorAcentoUI {
  if (valor && IDS_ACENTO_VALIDOS.has(valor)) {
    return valor as ColorAcentoUI;
  }
  return "indigo";
}

/**
 * Valida y normaliza un color hexadecimal libre (`#RGB` o `#RRGGBB`) a
 * `#RRGGBB` en mayúsculas. Devuelve `null` ante cualquier otro texto para
 * impedir inyección de estilos CSS.
 */
export function normalizarColorHex(valor: string | null | undefined): string | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim();
  const corto = /^#([0-9a-fA-F]{3})$/.exec(limpio);
  if (corto) {
    const [r, g, b] = corto[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  const largo = /^#([0-9a-fA-F]{6})$/.exec(limpio);
  if (largo) {
    return `#${largo[1]}`.toUpperCase();
  }
  return null;
}

export function alternarTemaUI(actual: TemaUI): TemaUI {
  if (actual === "oscuro") return "intermedio";
  if (actual === "intermedio") return "claro";
  return "oscuro";
}

/** Alternancia simple de 1 clic para portada, login y estudiantes (Claro ↔ Oscuro). */
export function alternarClaroOscuro(actual: TemaUI): "claro" | "oscuro" {
  return actual === "claro" ? "oscuro" : "claro";
}

export function buscarPaletaAcento(id: ColorAcentoUI): DefinicionAcentoUI {
  return PALETAS_ACENTO_UI.find((p) => p.id === id) ?? PALETAS_ACENTO_UI[0];
}

function hexARgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbAHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((c) => c.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function luminanciaRelativa(r: number, g: number, b: number): number {
  const lin = (canal: number) => {
    const s = canal / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function mezclarRgb(
  rgb: [number, number, number],
  objetivo: [number, number, number],
  pesoObjetivo: number
): [number, number, number] {
  const w = Math.max(0, Math.min(1, pesoObjetivo));
  return [
    rgb[0] * (1 - w) + objetivo[0] * w,
    rgb[1] * (1 - w) + objetivo[1] * w,
    rgb[2] * (1 - w) + objetivo[2] * w,
  ];
}

export type TokensColorLibre = {
  primary: string;
  primaryForeground: "#FFFFFF" | "#111827";
  ring: string;
  sidebarPrimary: string;
  sidebarRing: string;
  ajustadoPorContraste: boolean;
};

/**
 * Calcula los tokens CSS seguros a partir de un color `#HEX` libre elegido por
 * el docente o administrador.
 *
 * - En `oscuro`/`intermedio`, aclara suavemente colores demasiado oscuros
 *   (luminancia < 0.14) para que sigan siendo legibles sobre grafito.
 * - En `claro`, oscurece suavemente colores demasiado pálidos (luminancia > 0.58)
 *   para que no desaparezcan sobre papel blanco.
 * - Elige automáticamente texto blanco (`#FFFFFF`) u oscuro (`#111827`) según
 *   el mayor ratio de contraste WCAG sobre el color final del botón.
 */
export function calcularTokensColorLibre(
  hexCrudo: string | null | undefined,
  ambiente: TemaUI
): TokensColorLibre | null {
  const hex = normalizarColorHex(hexCrudo);
  if (!hex) return null;

  let rgb = hexARgb(hex);
  let lum = luminanciaRelativa(rgb[0], rgb[1], rgb[2]);
  let ajustadoPorContraste = false;

  if (ambiente !== "claro" && lum < 0.14) {
    // Aclaramos hacia blanco hasta alcanzar contraste cómodo sobre fondo oscuro
    for (let paso = 0.15; paso <= 0.75 && lum < 0.18; paso += 0.1) {
      rgb = mezclarRgb(hexARgb(hex), [255, 255, 255], paso);
      lum = luminanciaRelativa(rgb[0], rgb[1], rgb[2]);
    }
    ajustadoPorContraste = true;
  } else if (ambiente === "claro" && lum > 0.58) {
    // Oscurecemos hacia grafito profundo para que sea legible sobre blanco
    for (let paso = 0.15; paso <= 0.75 && lum > 0.42; paso += 0.1) {
      rgb = mezclarRgb(hexARgb(hex), [17, 24, 39], paso);
      lum = luminanciaRelativa(rgb[0], rgb[1], rgb[2]);
    }
    ajustadoPorContraste = true;
  }

  const primary = rgbAHex(rgb[0], rgb[1], rgb[2]);
  const contrasteBlanco = (1.0 + 0.05) / (lum + 0.05);
  const contrasteOscuro = (lum + 0.05) / (0.015 + 0.05);
  const primaryForeground: "#FFFFFF" | "#111827" =
    contrasteBlanco >= contrasteOscuro ? "#FFFFFF" : "#111827";

  return {
    primary,
    primaryForeground,
    ring: primary,
    sidebarPrimary: primary,
    sidebarRing: primary,
    ajustadoPorContraste,
  };
}

export function parsearTemasCursos(raw: string | null | undefined): MapaTemasCursos {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const limpio: MapaTemasCursos = {};
    for (const [courseId, valor] of Object.entries(parsed as Record<string, unknown>)) {
      if (!courseId || !valor || typeof valor !== "object" || Array.isArray(valor)) continue;
      const registro = valor as Record<string, unknown>;
      const entrada: TemaCursoGuardado = {};

      if (
        registro.ambiente === "oscuro" ||
        registro.ambiente === "intermedio" ||
        registro.ambiente === "claro"
      ) {
        entrada.ambiente = registro.ambiente;
      }

      if (typeof registro.acento === "string" && IDS_ACENTO_VALIDOS.has(registro.acento)) {
        entrada.acento = registro.acento as ColorAcentoUI;
      }

      const hexLimpio =
        typeof registro.colorLibre === "string"
          ? normalizarColorHex(registro.colorLibre)
          : null;
      if (hexLimpio) {
        entrada.colorLibre = hexLimpio;
      }

      if (entrada.ambiente || entrada.acento || entrada.colorLibre) {
        limpio[courseId] = entrada;
      }
    }
    return limpio;
  } catch {
    return {};
  }
}

export function actualizarTemaDeCurso(
  mapa: MapaTemasCursos,
  courseId: string,
  cambio: {
    ambiente?: TemaUI | "heredar";
    acento?: ColorAcentoUI | "heredar";
    colorLibre?: string | null | "heredar";
  }
): MapaTemasCursos {
  const actual = mapa[courseId] ?? {};
  const siguiente: TemaCursoGuardado = { ...actual };

  if (cambio.ambiente !== undefined) {
    if (cambio.ambiente === "heredar") {
      delete siguiente.ambiente;
    } else {
      siguiente.ambiente = cambio.ambiente;
    }
  }

  if (cambio.acento !== undefined) {
    if (cambio.acento === "heredar") {
      delete siguiente.acento;
      delete siguiente.colorLibre;
    } else {
      siguiente.acento = cambio.acento;
      delete siguiente.colorLibre;
    }
  }

  if (cambio.colorLibre !== undefined) {
    if (cambio.colorLibre === "heredar" || cambio.colorLibre === null) {
      delete siguiente.colorLibre;
    } else {
      const hex = normalizarColorHex(cambio.colorLibre);
      if (hex) {
        siguiente.colorLibre = hex;
        delete siguiente.acento;
      }
    }
  }

  const copia: MapaTemasCursos = { ...mapa };
  if (!siguiente.ambiente && !siguiente.acento && !siguiente.colorLibre) {
    delete copia[courseId];
  } else {
    copia[courseId] = siguiente;
  }
  return copia;
}

/**
 * Script inline síncrono para `<head>` en `app/layout.tsx`: aplica ambiente,
 * paleta rápida o color libre `#HEX` antes del primer pintado sin parpadeo.
 */
export function scriptInicialDeTema(): string {
  const acentosJson = JSON.stringify(PALETAS_ACENTO_UI.map((p) => p.id));
  return `(function(){try{var r=document.documentElement;var t=localStorage.getItem("${CLAVE_TEMA_UI}");if(t==="claro"){r.classList.remove("dark","intermedio");}else if(t==="intermedio"){r.classList.add("dark","intermedio");}else{r.classList.add("dark");r.classList.remove("intermedio");}var c=localStorage.getItem("${CLAVE_COLOR_LIBRE_UI}");if(c&&/^#[0-9A-Fa-f]{6}$/.test(c)){r.removeAttribute("data-acento");var n=parseInt(c.slice(1),16),R=(n>>16)&255,G=(n>>8)&255,B=n&255;var lin=function(v){var s=v/255;return s<=0.03928?s/12.92:Math.pow((s+0.055)/1.055,2.4);};var L=0.2126*lin(R)+0.7152*lin(G)+0.0722*lin(B);var fg=(1.05/(L+0.05))>=((L+0.05)/0.065)?"#FFFFFF":"#111827";r.style.setProperty("--primary",c);r.style.setProperty("--ring",c);r.style.setProperty("--sidebar-primary",c);r.style.setProperty("--sidebar-ring",c);r.style.setProperty("--primary-foreground",fg);}else{var a=localStorage.getItem("${CLAVE_ACENTO_UI}");if(a&&${acentosJson}.indexOf(a)!==-1&&a!=="indigo"){r.setAttribute("data-acento",a);}else{r.removeAttribute("data-acento");}}}catch(e){}})();`;
}
