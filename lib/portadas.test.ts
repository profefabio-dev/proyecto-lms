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
    expect(sugerirPortada("Robótica y electrónica básica")).toBe("robotica");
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
    expect(sugerirPortada("Proyecto de clase", "Vamos a armar circuitos con sensores")).toBe(
      "robotica"
    );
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
