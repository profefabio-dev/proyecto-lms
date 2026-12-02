/**
 * US58 — la biblioteca de portadas (01/12/2026).
 */
import { describe, it, expect } from "vitest";
import {
  AREAS_DE_PORTADA,
  PORTADAS,
  PORTADA_POR_OMISION,
  esPortadaDeBiblioteca,
  portadaPorId,
  rutaDePortada,
  sugerirPortada,
} from "./portadas";

describe("el catálogo", () => {
  it("tiene al menos 30 portadas, que fue lo que pidió el docente", () => {
    expect(PORTADAS.length).toBeGreaterThanOrEqual(30);
  });

  it("no repite ids", () => {
    expect(new Set(PORTADAS.map((p) => p.id)).size).toBe(PORTADAS.length);
  });

  it("cubre todas las áreas del colegio, no solo tecnología", () => {
    // El docente lo pidió explícitamente: la plataforma no es solo de
    // Tecnología e Informática.
    const areas = new Set(PORTADAS.map((p) => p.area));
    for (const area of ["Ciencias", "Matemáticas", "Sociales y Humanidades", "Lenguaje", "Arte y Cuerpo"]) {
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
    // "Robótica y electrónica" propone **electrónica**, que tiene su propia
    // portada desde el 02/12/2026 y es la palabra más larga. No es un error:
    // las dos encajan y el docente cambia la portada en un clic. Queda
    // escrito para que nadie lo "arregle" metiendo una regla de posición —
    // se probó, y con ella "Taller de hojas de cálculo" se iría a la
    // portada de proyecto por culpa de "taller".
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

describe("la ampliación a 60 (02/12/2026)", () => {
  // Al agregar 17 temas, el riesgo real no es que falte un dibujo sino que
  // una palabra clave nueva le robe la preselección a otra portada — o al
  // revés, que una vieja se quede con la palabra y la nueva no se use
  // nunca. Pasó con "electronica", que estaba en robótica, y con "base de
  // datos", que estaba en la de datos. Estos son los títulos que un
  // docente de colegio escribe de verdad.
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

  it("son 60 y ninguna repite palabra clave con otra", () => {
    expect(PORTADAS.length).toBe(60);

    const dueño = new Map<string, string>();
    for (const portada of PORTADAS) {
      for (const clave of portada.claves) {
        expect(dueño.get(clave), `"${clave}" está en dos portadas`).toBeUndefined();
        dueño.set(clave, portada.id);
      }
    }
  });

  it("toda portada tiene su archivo y toda área agrupa alguna", () => {
    for (const portada of PORTADAS) {
      expect(rutaDePortada(portada.id)).toBe(`/portadas/${portada.id}.svg`);
      expect(AREAS_DE_PORTADA).toContain(portada.area);
    }
    for (const area of AREAS_DE_PORTADA) {
      expect(PORTADAS.some((p) => p.area === area)).toBe(true);
    }
  });
});
