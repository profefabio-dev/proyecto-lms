/**
 * US33 (27/12/2026) — Contrato, validación y utilidades puras del Perfil y
 * Hoja de Vida del Tutor.
 *
 * 100 % libre de Prisma y Supabase (Regla 32): lo comparten el panel de
 * edición (`/tutor/perfil`), las Server Actions y la tarjeta desplegable del
 * estudiante.
 *
 * **Privacidad:** este módulo nunca incluye correo electrónico ni teléfono del
 * docente. Los enlaces externos de redes sociales solo aceptan `https://`.
 */

export const TIPOS_FOTO_PERFIL_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_TAMANO_FOTO_PERFIL_BYTES = 2 * 1024 * 1024; // 2 MB

export const PLATAFORMAS_RED_SOCIAL = [
  { id: "youtube", label: "YouTube educativo" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "github", label: "GitHub" },
  { id: "web", label: "Sitio web / Portafolio" },
  { id: "instagram", label: "Instagram" },
  { id: "x", label: "X (Twitter)" },
  { id: "tiktok", label: "TikTok educativo" },
  { id: "otro", label: "Otro enlace" },
] as const;

export type PlataformaRedSocial = (typeof PLATAFORMAS_RED_SOCIAL)[number]["id"];

export const CATEGORIAS_LOGRO = [
  { id: "academico", label: "Logro académico" },
  { id: "insignia", label: "Insignia / Distinción" },
  { id: "proyecto", label: "Proyecto destacado" },
  { id: "alcance", label: "Alcance e impacto" },
] as const;

export type CategoriaLogro = (typeof CATEGORIAS_LOGRO)[number]["id"];

export type FormacionItem = {
  titulo: string;
  institucion: string;
  anio?: string;
};

export type CapacitacionItem = {
  nombre: string;
  entidad: string;
  anio?: string;
};

export type ExperienciaItem = {
  cargo: string;
  lugar: string;
  periodo?: string;
  actual?: boolean;
};

export type LogroItem = {
  titulo: string;
  descripcion?: string;
  categoria?: CategoriaLogro;
};

export type RedSocialItem = {
  plataforma: PlataformaRedSocial;
  etiqueta?: string;
  url: string;
};

export type PerfilTutorDatos = {
  fotoUrl: string | null;
  titular: string | null;
  mensajeMotivador: string | null;
  biografia: string | null;
  formacion: FormacionItem[];
  capacitaciones: CapacitacionItem[];
  experiencia: ExperienciaItem[];
  logros: LogroItem[];
  intereses: string[];
  redesSociales: RedSocialItem[];
  visibleParaEstudiantes: boolean;
};

export const PERFIL_TUTOR_VACIO: PerfilTutorDatos = {
  fotoUrl: null,
  titular: null,
  mensajeMotivador: null,
  biografia: null,
  formacion: [],
  capacitaciones: [],
  experiencia: [],
  logros: [],
  intereses: [],
  redesSociales: [],
  visibleParaEstudiantes: true,
};

export function esTipoFotoPerfilPermitido(mimeType: string): boolean {
  return (TIPOS_FOTO_PERFIL_PERMITIDOS as readonly string[]).includes(mimeType);
}

/**
 * Valida que una URL de red social o portafolio use estrictamente `https://`
 * y tenga un dominio válido (bloquea `javascript:`, `data:`, `http:`, etc.).
 */
export function esUrlRedSocialSegura(urlCruda: string): boolean {
  const limpia = urlCruda.trim();
  if (limpia.length === 0 || limpia.length > 300) return false;
  try {
    const parsed = new URL(limpia);
    return parsed.protocol === "https:" && parsed.hostname.includes(".");
  } catch {
    return false;
  }
}

function textoLimpio(valor: unknown, max: number): string | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim();
  if (limpio.length === 0) return null;
  return limpio.slice(0, max);
}

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function leerFormacion(valor: unknown): FormacionItem[] {
  if (!Array.isArray(valor)) return [];
  const salida: FormacionItem[] = [];
  for (const item of valor) {
    if (!esObjeto(item)) continue;
    const titulo = textoLimpio(item.titulo, 120);
    const institucion = textoLimpio(item.institucion, 120);
    const anio = textoLimpio(item.anio, 24);
    if (!titulo || !institucion) continue;
    salida.push(anio ? { titulo, institucion, anio } : { titulo, institucion });
    if (salida.length >= 12) break;
  }
  return salida;
}

function leerCapacitaciones(valor: unknown): CapacitacionItem[] {
  if (!Array.isArray(valor)) return [];
  const salida: CapacitacionItem[] = [];
  for (const item of valor) {
    if (!esObjeto(item)) continue;
    const nombre = textoLimpio(item.nombre, 120);
    const entidad = textoLimpio(item.entidad, 120);
    const anio = textoLimpio(item.anio, 24);
    if (!nombre || !entidad) continue;
    salida.push(anio ? { nombre, entidad, anio } : { nombre, entidad });
    if (salida.length >= 15) break;
  }
  return salida;
}

function leerExperiencia(valor: unknown): ExperienciaItem[] {
  if (!Array.isArray(valor)) return [];
  const salida: ExperienciaItem[] = [];
  for (const item of valor) {
    if (!esObjeto(item)) continue;
    const cargo = textoLimpio(item.cargo, 120);
    const lugar = textoLimpio(item.lugar, 120);
    const periodo = textoLimpio(item.periodo, 60);
    const actual = item.actual === true;
    if (!cargo || !lugar) continue;
    salida.push({
      cargo,
      lugar,
      ...(periodo ? { periodo } : {}),
      ...(actual ? { actual: true } : {}),
    });
    if (salida.length >= 12) break;
  }
  return salida;
}

const IDS_CATEGORIA_LOGRO = new Set<string>(CATEGORIAS_LOGRO.map((c) => c.id));

function leerLogros(valor: unknown): LogroItem[] {
  if (!Array.isArray(valor)) return [];
  const salida: LogroItem[] = [];
  for (const item of valor) {
    if (!esObjeto(item)) continue;
    const titulo = textoLimpio(item.titulo, 120);
    const descripcion = textoLimpio(item.descripcion, 240);
    const cat =
      typeof item.categoria === "string" && IDS_CATEGORIA_LOGRO.has(item.categoria)
        ? (item.categoria as CategoriaLogro)
        : "academico";
    if (!titulo) continue;
    salida.push({
      titulo,
      categoria: cat,
      ...(descripcion ? { descripcion } : {}),
    });
    if (salida.length >= 15) break;
  }
  return salida;
}

function leerIntereses(valor: unknown): string[] {
  if (!Array.isArray(valor)) return [];
  const vistos = new Set<string>();
  const salida: string[] = [];
  for (const item of valor) {
    const limpio = textoLimpio(item, 40);
    if (!limpio) continue;
    const clave = limpio.toLowerCase();
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    salida.push(limpio);
    if (salida.length >= 20) break;
  }
  return salida;
}

const IDS_PLATAFORMA = new Set<string>(PLATAFORMAS_RED_SOCIAL.map((p) => p.id));

function leerRedesSociales(valor: unknown): RedSocialItem[] {
  if (!Array.isArray(valor)) return [];
  const salida: RedSocialItem[] = [];
  for (const item of valor) {
    if (!esObjeto(item)) continue;
    const url = textoLimpio(item.url, 300);
    if (!url || !esUrlRedSocialSegura(url)) continue;
    const plataforma =
      typeof item.plataforma === "string" && IDS_PLATAFORMA.has(item.plataforma)
        ? (item.plataforma as PlataformaRedSocial)
        : "otro";
    const etiqueta = textoLimpio(item.etiqueta, 60);
    salida.push({
      plataforma,
      url,
      ...(etiqueta ? { etiqueta } : {}),
    });
    if (salida.length >= 8) break;
  }
  return salida;
}

type RegistroPerfilCrudo = {
  fotoUrl?: string | null;
  titular?: string | null;
  mensajeMotivador?: string | null;
  biografia?: string | null;
  formacion?: unknown;
  capacitaciones?: unknown;
  experiencia?: unknown;
  logros?: unknown;
  intereses?: unknown;
  redesSociales?: unknown;
  visibleParaEstudiantes?: boolean;
};

/**
 * Convierte el registro crudo de Prisma (o `null`) en un objeto tipado y
 * defensivo listo para la interfaz del Tutor o del Estudiante.
 */
export function parsearPerfilTutor(registro: RegistroPerfilCrudo | null | undefined): PerfilTutorDatos {
  if (!registro) return { ...PERFIL_TUTOR_VACIO };

  return {
    fotoUrl: textoLimpio(registro.fotoUrl, 500),
    titular: textoLimpio(registro.titular, 140),
    mensajeMotivador: textoLimpio(registro.mensajeMotivador, 280),
    biografia: textoLimpio(registro.biografia, 1500),
    formacion: leerFormacion(registro.formacion),
    capacitaciones: leerCapacitaciones(registro.capacitaciones),
    experiencia: leerExperiencia(registro.experiencia),
    logros: leerLogros(registro.logros),
    intereses: leerIntereses(registro.intereses),
    redesSociales: leerRedesSociales(registro.redesSociales),
    visibleParaEstudiantes: registro.visibleParaEstudiantes !== false,
  };
}

/**
 * Determina si existe al menos un dato real que mostrar en la ficha desplegable.
 * Si el docente tiene `visibleParaEstudiantes: false` o dejó todo en blanco,
 * devuelve `false` para que el estudiante no vea un botón vacío.
 */
export function perfilTieneContenidoVisible(perfil: PerfilTutorDatos | null | undefined): boolean {
  if (!perfil || !perfil.visibleParaEstudiantes) return false;
  return perfilTieneAlgunDato(perfil);
}

export function perfilTieneAlgunDato(perfil: PerfilTutorDatos): boolean {
  return Boolean(
    perfil.fotoUrl ||
      perfil.titular ||
      perfil.mensajeMotivador ||
      perfil.biografia ||
      perfil.formacion.length > 0 ||
      perfil.capacitaciones.length > 0 ||
      perfil.experiencia.length > 0 ||
      perfil.logros.length > 0 ||
      perfil.intereses.length > 0 ||
      perfil.redesSociales.length > 0
  );
}

export function calcularCompletitudPerfil(perfil: PerfilTutorDatos): {
  completadas: number;
  total: number;
  porcentaje: number;
} {
  const checks = [
    Boolean(perfil.fotoUrl),
    Boolean(perfil.titular || perfil.biografia),
    Boolean(perfil.mensajeMotivador),
    perfil.formacion.length > 0,
    perfil.capacitaciones.length > 0,
    perfil.experiencia.length > 0,
    perfil.logros.length > 0,
    perfil.intereses.length > 0 || perfil.redesSociales.length > 0,
  ];
  const completadas = checks.filter(Boolean).length;
  const total = checks.length;
  return {
    completadas,
    total,
    porcentaje: Math.round((completadas / total) * 100),
  };
}

export function etiquetaPlataformaRed(plataforma: PlataformaRedSocial): string {
  return PLATAFORMAS_RED_SOCIAL.find((p) => p.id === plataforma)?.label ?? "Enlace";
}

export function etiquetaCategoriaLogro(categoria: CategoriaLogro | undefined): string {
  return CATEGORIAS_LOGRO.find((c) => c.id === categoria)?.label ?? "Logro académico";
}
