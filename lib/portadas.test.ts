/**
 * US58 -> US59 -> US65 — la biblioteca de portadas (01/12/2026 -> 23/12/2026).
 */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  AREAS_DE_PORTADA,
  PORTADAS,
  PORTADA_POR_OMISION,
  esPortadaDeBiblioteca,
  normalizarTextoPortada,
  portadaPorId,
  rutaDePortada,
  sugerirPortada,
} from "./portadas";

const IDS_ORIGINALES_60 = [
  "programacion",
  "pensamiento-computacional",
  "robotica",
  "datos",
  "inteligencia-artificial",
  "redes",
  "ofimatica",
  "hardware",
  "diseno-digital",
  "informatica-general",
  "ciberseguridad",
  "bases-de-datos",
  "videojuegos",
  "modelado-3d",
  "ciencias-naturales",
  "biologia",
  "quimica",
  "fisica",
  "astronomia",
  "medio-ambiente",
  "investigacion",
  "matematicas",
  "geometria",
  "estadistica",
  "electronica",
  "mecanica",
  "dibujo-tecnico",
  "agropecuaria",
  "ciencias-sociales",
  "historia",
  "geografia",
  "ciencias-politicas",
  "ciencias-economicas",
  "emprendimiento",
  "catedra-afrocolombiana",
  "filosofia",
  "etica-valores",
  "religion",
  "catedra-de-paz",
  "proyecto-de-vida",
  "orientacion-escolar",
  "castellano",
  "literatura",
  "lectura",
  "ingles",
  "comunicacion",
  "artistica",
  "musica",
  "teatro",
  "danza",
  "educacion-fisica",
  "deportes",
  "fotografia",
  "cine",
  "salud-nutricion",
  "primeros-auxilios",
  "proyecto",
  "pruebas-saber",
  "ajedrez",
  "general",
] as const;

describe("el catálogo", () => {
  it("tiene al menos 100 portadas, que fue lo que pidió el docente en US65", () => {
    expect(PORTADAS.length).toBeGreaterThanOrEqual(100);
  });

  it("no repite ids", () => {
    expect(new Set(PORTADAS.map((p) => p.id)).size).toBe(PORTADAS.length);
  });

  it("cubre todas las áreas del colegio, no solo tecnología", () => {
    // El docente lo pidió explícitamente: la plataforma no es solo de
    // Tecnología e Informática.
    const areas = new Set(PORTADAS.map((p) => p.area));
    for (const area of [
      "Tecnología e Informática",
      "Ciencias",
      "Matemáticas",
      "Sociales y Humanidades",
      "Lenguaje",
      "Arte y Expresión",
      "Deporte y Salud",
    ]) {
      expect(areas.has(area)).toBe(true);
    }
  });

  it("cada portada declarada está en una de las áreas listadas", () => {
    for (const portada of PORTADAS) {
      expect(AREAS_DE_PORTADA).toContain(portada.area);
    }
  });

  it("existe la portada por omisión", () => {
    expect(portadaPorId(PORTADA_POR_OMISION)).toBeDefined();
  });
});

describe("sugerirPortada", () => {
  it("reconoce el área por una palabra del título", () => {
    expect(sugerirPortada("Robótica educativa")).toBe("robotica");
    expect(sugerirPortada("Química orgánica")).toBe("quimica");
    expect(sugerirPortada("Educación física y deporte")).toBe("educacion-fisica");
    expect(sugerirPortada("Inglés A2")).toBe("ingles");
  });

  it("no se pierde con los acentos ni con la ñ", () => {
    // Las claves están escritas sin acentos a propósito; acá la ñ sí se
    // convierte en n, al revés que en el glosario.
    expect(sugerirPortada("DISEÑO y creación digital")).toBe("diseno-digital");
    expect(sugerirPortada("Matemáticas 7º")).toBe("matematicas");
    expect(normalizarTextoPortada("Diseño de Cómic y Señales")).toBe(
      "diseno de comic y senales"
    );
  });

  it("gana la palabra clave más larga, no la primera que aparezca", () => {
    // "ciencias sociales" le gana a "sociales"; "hoja de calculo" le gana a
    // "calculo". Sin esta regla, el orden del catálogo decidiría.
    expect(sugerirPortada("Ciencias sociales de séptimo")).toBe("ciencias-sociales");
    expect(sugerirPortada("Datos y hojas de cálculo")).toBe("datos");
    expect(sugerirPortada("Pensamiento computacional")).toBe("pensamiento-computacional");
  });

  it("también mira la descripción cuando el título no dice nada", () => {
    expect(sugerirPortada("Clase de hoy", "Vamos a armar circuitos con sensores")).toBe(
      "electronica"
    );
  });

  it("un título que nombra dos áreas se queda con la palabra más larga", () => {
    expect(sugerirPortada("Robótica y electrónica básica")).toBe("electronica");
  });

  it("nunca devuelve vacío: sin coincidencia, la general", () => {
    // Un curso sin portada es exactamente lo que esta historia vino a quitar.
    expect(sugerirPortada("Curso")).toBe(PORTADA_POR_OMISION);
    expect(sugerirPortada("")).toBe(PORTADA_POR_OMISION);
  });
});

describe("esPortadaDeBiblioteca", () => {
  it("reconoce una ruta de la biblioteca y un id suelto", () => {
    expect(esPortadaDeBiblioteca("/portadas/quimica.svg")).toBe(true);
    expect(esPortadaDeBiblioteca("quimica")).toBe(true);
    expect(esPortadaDeBiblioteca("/portadas/desarrollo-web.svg")).toBe(true);
  });

  it("NO confunde una imagen subida por el docente con una de la biblioteca", () => {
    // Lo que sube el docente va a Storage con una URL completa. Si esto
    // devolviera true, la acción de cambiar portada aceptaría cualquier URL.
    expect(esPortadaDeBiblioteca("https://ejemplo.supabase.co/storage/v1/x.jpg")).toBe(false);
    expect(esPortadaDeBiblioteca("https://images.unsplash.com/photo-123")).toBe(false);
    expect(esPortadaDeBiblioteca("/portadas/../../etc/passwd")).toBe(false);
    expect(esPortadaDeBiblioteca("inventada")).toBe(false);
    expect(esPortadaDeBiblioteca(null)).toBe(false);
  });
});

describe("rutaDePortada", () => {
  it("arma la ruta pública del archivo", () => {
    expect(rutaDePortada("biologia")).toBe("/portadas/biologia.svg");
  });
});

describe("la ampliación a 60 (02/12/2026) sigue intacta", () => {
  const casos: [string, string][] = [
    ["Electrónica con Arduino", "electronica"],
    ["Robótica educativa", "robotica"],
    ["Bases de datos con MySQL", "bases-de-datos"],
    ["Datos y hojas de cálculo", "datos"],
    ["Preparación Pruebas Saber 11", "pruebas-saber"],
    ["Proyecto de vida grado 11", "proyecto-de-vida"],
    ["Proyecto de aula", "proyecto"],
    ["Dibujo técnico", "dibujo-tecnico"],
    ["Educación artística: dibujo", "artistica"],
    ["Fotografía digital", "fotografia"],
    ["Diseño y edición de video", "diseno-digital"],
    ["Cátedra de estudios afrocolombianos", "catedra-afrocolombiana"],
    ["Cátedra de la paz", "catedra-de-paz"],
    ["Salud y nutrición", "salud-nutricion"],
    ["Educación física y salud", "educacion-fisica"],
    ["Ciberseguridad y privacidad", "ciberseguridad"],
    ["Modelado 3D en Tinkercad", "modelado-3d"],
    ["Desarrollo de videojuegos", "videojuegos"],
    ["Huerta escolar", "agropecuaria"],
    ["Taller de mecánica automotriz", "mecanica"],
    ["Primeros auxilios", "primeros-auxilios"],
    ["Ajedrez escolar", "ajedrez"],
    ["Orientación escolar", "orientacion-escolar"],
    ["Cine y cortometraje", "cine"],
  ];

  for (const [titulo, esperada] of casos) {
    it(`"${titulo}" propone ${esperada}`, () => {
      expect(sugerirPortada(titulo)).toBe(esperada);
    });
  }
});

describe("US65 — rediseño Pop Educativo y ampliación a 116 portadas (23/12/2026)", () => {
  it("son 116 portadas en 10 áreas, conservan los 60 IDs previos y ninguna repite clave", () => {
    expect(PORTADAS.length).toBe(116);
    expect(AREAS_DE_PORTADA.length).toBe(10);

    for (const idPrevio of IDS_ORIGINALES_60) {
      expect(portadaPorId(idPrevio), `Se perdió el ID previo "${idPrevio}"`).toBeDefined();
    }

    const dueño = new Map<string, string>();
    for (const portada of PORTADAS) {
      for (const clave of portada.claves) {
        expect(dueño.get(clave), `"${clave}" está en dos portadas`).toBeUndefined();
        dueño.set(clave, portada.id);
      }
    }
  });

  it("cada una de las 116 portadas tiene su archivo SVG válido en public/portadas/", () => {
    const carpeta = path.resolve(process.cwd(), "public", "portadas");
    for (const portada of PORTADAS) {
      const archivo = path.join(carpeta, `${portada.id}.svg`);
      expect(fs.existsSync(archivo), `Falta el archivo ${archivo}`).toBe(true);
      const contenido = fs.readFileSync(archivo, "utf-8");
      expect(contenido.startsWith("<svg ")).toBe(true);
      expect(contenido.endsWith("</svg>")).toBe(true);
      expect(rutaDePortada(portada.id)).toBe(`/portadas/${portada.id}.svg`);
      expect(AREAS_DE_PORTADA).toContain(portada.area);
    }
    for (const area of AREAS_DE_PORTADA) {
      expect(PORTADAS.some((p) => p.area === area)).toBe(true);
    }
  });

  const casosNuevos: [string, string][] = [
    ["Desarrollo web con HTML y CSS", "desarrollo-web"],
    ["Introducción a Python", "python"],
    ["Scratch y programación por bloques", "scratch-bloques"],
    ["Creación de apps móviles en Android", "apps-moviles"],
    ["Domótica e internet de las cosas", "iot"],
    ["Ciudadanía digital responsable", "ciudadania-digital"],
    ["El cuerpo humano y anatomía", "cuerpo-humano"],
    ["Botánica y plantas nativas", "botanica"],
    ["Zoología y fauna colombiana", "zoologia"],
    ["Geología y volcanes", "geologia"],
    ["Oceanografía y vida marina", "oceanografia"],
    ["Energías renovables y panel solar", "energias-renovables"],
    ["Álgebra grado octavo", "algebra"],
    ["Olimpiadas matemáticas", "olimpiadas-matematicas"],
    ["Gastronomía y cocina escolar", "gastronomia"],
    ["Historia de Colombia", "historia-colombia"],
    ["Finanzas personales para jóvenes", "finanzas-juveniles"],
    ["Educación socioemocional", "educacion-socioemocional"],
    ["Hábitos de estudio efectivos", "habitos-estudio"],
    ["Taller de cómic y novela gráfica", "comic-novela-grafica"],
    ["Periodismo y podcast escolar", "periodismo-podcast"],
    ["Lengua de señas colombiana", "lengua-de-senas"],
    ["Producción musical y beats", "produccion-musical"],
    ["Fútbol formativo", "futbol"],
    ["Yoga y movilidad", "yoga-movilidad"],
    ["Retos STEAM interdisciplinarios", "retos-steam"],
    ["Club de lectura juvenil", "club-lectura"],
    ["Robótica competitiva y sumobot", "robotica-competitiva"],
  ];

  for (const [titulo, esperada] of casosNuevos) {
    it(`"${titulo}" propone ${esperada}`, () => {
      expect(sugerirPortada(titulo)).toBe(esperada);
    });
  }
});
