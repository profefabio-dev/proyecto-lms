import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { PORTADAS } from "@/lib/portadas";

const RAIZ = path.resolve(__dirname, "..");

function recorrer(carpeta: string, salida: string[] = []): string[] {
  const ruta = path.join(RAIZ, carpeta);
  if (!fs.existsSync(ruta)) return salida;
  for (const entrada of fs.readdirSync(ruta, { withFileTypes: true })) {
    const completa = path.join(ruta, entrada.name);
    if (entrada.isDirectory()) {
      recorrer(path.relative(RAIZ, completa), salida);
    } else {
      salida.push(completa);
    }
  }
  return salida;
}

/**
 * Auditoría integral de arquitectura, seguridad y calidad (27/12/2026).
 * Protege invariantes transversales de AGENTS.md (Reglas 8, 19, 25 y 32)
 * en TODOS los archivos de producción, no solo en los recién creados.
 */
describe("Auditoría integral de arquitectura, seguridad y activos", () => {
  it("ningún componente cliente en components/ importa Prisma ni clientes privilegiados de Supabase (Regla 32)", () => {
    const archivos = recorrer("components").filter(
      (f) => /\.(ts|tsx)$/.test(f) && !f.includes(".test.")
    );
    const violaciones: string[] = [];

    for (const archivo of archivos) {
      const codigo = fs.readFileSync(archivo, "utf8");
      if (!/^["']use client["']/.test(codigo)) continue;

      for (const prohibido of [
        "@/lib/prisma",
        "@/lib/supabase/admin",
        "@/lib/supabase/storage",
      ]) {
        if (codigo.includes(prohibido)) {
          violaciones.push(`${path.relative(RAIZ, archivo)} -> ${prohibido}`);
        }
      }
    }

    expect(violaciones).toEqual([]);
  });

  it("ninguna pantalla ni componente usa toLocaleDateString/toLocaleString sin zona horaria de Colombia (Regla 19)", () => {
    const archivos = ["app", "components", "lib"]
      .flatMap((d) => recorrer(d))
      .filter((f) => /\.(ts|tsx)$/.test(f) && !f.includes(".test."));
    const hallazgos: string[] = [];

    for (const archivo of archivos) {
      const rel = path.relative(RAIZ, archivo).replace(/\\/g, "/");
      if (rel === "lib/zona-horaria.ts") continue;

      const lineas = fs.readFileSync(archivo, "utf8").split(/\r?\n/);
      lineas.forEach((linea, idx) => {
        if (
          /toLocale(Date|Time)?String\s*\(/.test(linea) &&
          !linea.includes("timeZone") &&
          !linea.includes("ZONA_DEL_COLEGIO")
        ) {
          hallazgos.push(`${rel}:${idx + 1}`);
        }
      });
    }

    expect(hallazgos).toEqual([]);
  });

  it("todas las páginas protegidas de los 4 roles comprueban sesión y rol en servidor (Regla 9)", () => {
    const paginas = recorrer("app").filter((f) => path.basename(f) === "page.tsx");
    const sinGuarda: string[] = [];

    for (const pagina of paginas) {
      const rel = path.relative(RAIZ, pagina).replace(/\\/g, "/");
      if (rel === "app/page.tsx" || rel === "app/login/page.tsx") continue;

      const codigo = fs.readFileSync(pagina, "utf8");
      const tieneAuth = codigo.includes("supabase.auth.getUser");
      const tieneRedirect = codigo.includes("redirect(");
      const tieneRol = codigo.includes(".rol") || rel === "app/dashboard/page.tsx";

      if (!tieneAuth || !tieneRedirect || !tieneRol) {
        sinGuarda.push(rel);
      }
    }

    expect(sinGuarda).toEqual([]);
  });

  it("ningún archivo de código bajo app/estudiante/ selecciona ni lee esCorrecta de OpcionesQuiz (Regla 8)", () => {
    const archivos = recorrer("app/estudiante").filter(
      (f) => /\.(ts|tsx)$/.test(f) && !f.includes(".test.")
    );
    const fugas: string[] = [];

    for (const archivo of archivos) {
      const lineas = fs.readFileSync(archivo, "utf8").split(/\r?\n/);
      lineas.forEach((linea, idx) => {
        const limpia = linea.trim();
        if (limpia.startsWith("//") || limpia.startsWith("*")) return;
        if (limpia.includes("esCorrecta")) {
          fugas.push(`${path.relative(RAIZ, archivo)}:${idx + 1}`);
        }
      });
    }

    expect(fugas).toEqual([]);
  });

  it("las 116 portadas declaradas en lib/portadas.ts existen físicamente en public/portadas/ sin duplicados", () => {
    expect(PORTADAS.length).toBeGreaterThanOrEqual(116);

    const faltantes: string[] = [];
    const hashes = new Map<string, string[]>();

    for (const portada of PORTADAS) {
      const archivo = path.join(RAIZ, "public", "portadas", `${portada.id}.svg`);
      if (!fs.existsSync(archivo)) {
        faltantes.push(portada.id);
        continue;
      }
      const hash = crypto.createHash("sha256").update(fs.readFileSync(archivo)).digest("hex");
      const lista = hashes.get(hash) ?? [];
      lista.push(portada.id);
      hashes.set(hash, lista);
    }

    const duplicados = [...hashes.values()].filter((grupo) => grupo.length > 1);
    expect(faltantes).toEqual([]);
    expect(duplicados).toEqual([]);
  });

  it("ningún componente cliente importa el catálogo pesado completo @/lib/biblioteca-temas (debe usar /resumen)", () => {
    const archivos = recorrer("components").filter(
      (f) => /\.(ts|tsx)$/.test(f) && !f.includes(".test.")
    );
    const pesados: string[] = [];

    for (const archivo of archivos) {
      const codigo = fs.readFileSync(archivo, "utf8");
      if (!/^["']use client["']/.test(codigo)) continue;
      if (/from\s+["']@\/lib\/biblioteca-temas["']/.test(codigo)) {
        pesados.push(path.relative(RAIZ, archivo));
      }
    }

    expect(pesados).toEqual([]);
  });
});
