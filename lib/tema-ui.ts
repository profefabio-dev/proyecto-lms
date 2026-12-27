/**
 * US75 (Fase 1 ampliada, 26/12/2026) — Preferencia visual de Ambiente y Color
 * predominante para toda la plataforma, todos los roles y cada curso.
 *
 * Evoluciona el interruptor Claro/Oscuro (US71) a un sistema de dos dimensiones
 * curadas y accesibles (contraste >= 4.5:1 en todos los modos):
 *
 *   1. **Ambiente de superficie (`TemaUI`):**
 *      - `oscuro` (por defecto, OP09): grafito profundo para pantallas y código.
 *      - `intermedio`: pizarra suave equilibrada para sesiones largas y luz mixta.
 *      - `claro`: papel luminoso de alto contraste para aula y proyector.
 *
 *   2. **Color predominante y líneas de espacio (`ColorAcentoUI`):**
 *      8 paletas curadas por clave (`indigo`, `cian`, `esmeralda`, `ambar`,
 *      `coral`, `violeta`, `azul`, `grafito`). Se guarda la clave y nunca un
 *      código HEX libre, igual que US64, listo para persistirse en `Users`/
 *      `Espacios` y `Courses` en la Fase 2 con migración de Prisma.
 *
 *   3. **Tema por curso (`TemaCursoGuardado`):**
 *      Cada curso puede heredar la apariencia del espacio o fijar su propio
 *      ambiente y/o color predominante (`lms-temas-cursos`), aplicado mediante
 *      `CourseThemeScope` en vistas de Tutor, Estudio y Estudiante.
 */

export const CLAVE_TEMA_UI = "lms-tema";
export const CLAVE_ACENTO_UI = "lms-acento";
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
    descripcion: "Grafito profundo, ideal para pantallas y programación.",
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

export const PALETAS_ACENTO_UI: readonly DefinicionAcentoUI[] = [
  {
    id: "indigo",
    nombre: "Índigo Tecnológico",
    usoSugerido: "Tecnología y general",
    muestraClaro: "oklch(0.52 0.19 264)",
    muestraOscuro: "oklch(0.66 0.18 272)",
    lineaMuestra: "oklch(0.62 0.16 268)",
  },
  {
    id: "cian",
    nombre: "Cian Robótica",
    usoSugerido: "Robótica y STEAM",
    muestraClaro: "oklch(0.48 0.14 215)",
    muestraOscuro: "oklch(0.73 0.14 212)",
    lineaMuestra: "oklch(0.64 0.14 214)",
  },
  {
    id: "esmeralda",
    nombre: "Esmeralda Ciencia",
    usoSugerido: "Biología y ambiente",
    muestraClaro: "oklch(0.46 0.14 156)",
    muestraOscuro: "oklch(0.74 0.15 156)",
    lineaMuestra: "oklch(0.62 0.14 156)",
  },
  {
    id: "ambar",
    nombre: "Ámbar Humanidades",
    usoSugerido: "Sociales y lenguaje",
    muestraClaro: "oklch(0.54 0.15 62)",
    muestraOscuro: "oklch(0.78 0.15 68)",
    lineaMuestra: "oklch(0.68 0.15 65)",
  },
  {
    id: "coral",
    nombre: "Coral Arte",
    usoSugerido: "Artística y diseño",
    muestraClaro: "oklch(0.52 0.18 18)",
    muestraOscuro: "oklch(0.72 0.17 20)",
    lineaMuestra: "oklch(0.64 0.17 19)",
  },
  {
    id: "violeta",
    nombre: "Violeta Creativo",
    usoSugerido: "Multimedia e inglés",
    muestraClaro: "oklch(0.50 0.19 302)",
    muestraOscuro: "oklch(0.72 0.17 302)",
    lineaMuestra: "oklch(0.64 0.17 302)",
  },
  {
    id: "azul",
    nombre: "Azul Institucional",
    usoSugerido: "Colegio clásico",
    muestraClaro: "oklch(0.47 0.16 246)",
    muestraOscuro: "oklch(0.70 0.16 246)",
    lineaMuestra: "oklch(0.60 0.15 246)",
  },
  {
    id: "grafito",
    nombre: "Grafito Editorial",
    usoSugerido: "Sobrio tipo libro",
    muestraClaro: "oklch(0.34 0.02 260)",
    muestraOscuro: "oklch(0.84 0.015 260)",
    lineaMuestra: "oklch(0.56 0.02 260)",
  },
] as const;

const IDS_ACENTO_VALIDOS = new Set<string>(PALETAS_ACENTO_UI.map((p) => p.id));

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

export function alternarTemaUI(actual: TemaUI): TemaUI {
  if (actual === "oscuro") return "intermedio";
  if (actual === "intermedio") return "claro";
  return "oscuro";
}

export function buscarPaletaAcento(id: ColorAcentoUI): DefinicionAcentoUI {
  return PALETAS_ACENTO_UI.find((p) => p.id === id) ?? PALETAS_ACENTO_UI[0];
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

      if (entrada.ambiente || entrada.acento) {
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
  cambio: { ambiente?: TemaUI | "heredar"; acento?: ColorAcentoUI | "heredar" }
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
    } else {
      siguiente.acento = cambio.acento;
    }
  }

  const copia: MapaTemasCursos = { ...mapa };
  if (!siguiente.ambiente && !siguiente.acento) {
    delete copia[courseId];
  } else {
    copia[courseId] = siguiente;
  }
  return copia;
}

/**
 * Script inline síncrono para `<head>` en `app/layout.tsx`: aplica ambiente y
 * color predominante antes del primer pintado para evitar cualquier parpadeo.
 */
export function scriptInicialDeTema(): string {
  const acentosJson = JSON.stringify(PALETAS_ACENTO_UI.map((p) => p.id));
  return `(function(){try{var r=document.documentElement;var t=localStorage.getItem("${CLAVE_TEMA_UI}");if(t==="claro"){r.classList.remove("dark","intermedio");}else if(t==="intermedio"){r.classList.add("dark","intermedio");}else{r.classList.add("dark");r.classList.remove("intermedio");}var a=localStorage.getItem("${CLAVE_ACENTO_UI}");if(a&&${acentosJson}.indexOf(a)!==-1&&a!=="indigo"){r.setAttribute("data-acento",a);}else{r.removeAttribute("data-acento");}}catch(e){}})();`;
}
