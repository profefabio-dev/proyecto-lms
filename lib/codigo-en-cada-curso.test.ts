/**
 * US51 (03/12/2026) — ningún curso se crea sin código de clase.
 *
 * **Por qué esta prueba lee el código fuente en vez de llamar a algo.**
 * `codigo` es `NOT NULL` en la base, así que un `courses.create` que no lo
 * mande falla en producción. Quien normalmente avisa de eso es TypeScript,
 * pero solo cuando el cliente de Prisma está generado: donde no se puede
 * generar, `prisma` queda sin tipos y el error pasa de largo. Eso fue
 * exactamente lo que ocurrió el 03/12/2026 — tres scripts de siembra se
 * fueron sin `codigo`, la compilación de Vercel falló, el despliegue se
 * quedó atrás y **crear un curso dejó de funcionar en producción**, porque
 * la migración sí había corrido.
 *
 * Esta prueba no necesita cliente generado ni base de datos: mira el texto
 * de los archivos. Es tosca a propósito; su trabajo es que el próximo
 * `courses.create` no se escape.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const CARPETAS = ["lib", "scripts", "app"];
const RAIZ = process.cwd();

function archivosTs(dir: string): string[] {
  let encontrados: string[] = [];

  for (const entrada of readdirSync(dir)) {
    if (entrada === "node_modules" || entrada.startsWith(".")) continue;

    const ruta = join(dir, entrada);

    if (statSync(ruta).isDirectory()) {
      encontrados = encontrados.concat(archivosTs(ruta));
    } else if (/\.tsx?$/.test(entrada) && !/\.test\.tsx?$/.test(entrada)) {
      encontrados.push(ruta);
    }
  }

  return encontrados;
}

describe("todo courses.create pasa por conCodigoLibre", () => {
  it("no hay ninguna creación de curso sin código", () => {
    const sinCodigo: string[] = [];

    for (const ruta of CARPETAS.flatMap((c) => archivosTs(join(RAIZ, c)))) {
      const texto = readFileSync(ruta, "utf8");
      let desde = 0;

      for (;;) {
        const i = texto.indexOf(".courses.create(", desde);
        if (i === -1) break;
        desde = i + 1;

        // `conCodigoLibre` envuelve la llamada, así que su nombre está unas
        // líneas más arriba. 400 caracteres cubren el comentario de la
        // historia y la firma, sin llegar a la operación anterior.
        const antes = texto.slice(Math.max(0, i - 400), i);

        if (!antes.includes("conCodigoLibre(")) {
          const linea = texto.slice(0, i).split("\n").length;
          sinCodigo.push(`${ruta.replace(RAIZ, "").replace(/\\/g, "/")}:${linea}`);
        }
      }
    }

    expect(sinCodigo).toEqual([]);
  });
});
