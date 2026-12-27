import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { PALETAS_ACENTO_UI } from "@/lib/tema-ui";

const RAIZ = resolve(__dirname, "..");

function leerArchivo(rutaRelativa: string): string {
  return readFileSync(resolve(RAIZ, rutaRelativa), "utf8");
}

/**
 * Pruebas estructurales (mismo patrón que `lib/codigo-en-cada-curso.test.ts`,
 * Regla 25 y Regla 32 de AGENTS.md): garantizan que los tokens CSS de los
 * 3 ambientes y 8 paletas estén completos, que todas las rutas de curso
 * apliquen `courseId` / `CourseThemeScope` y que ningún componente cliente
 * nuevo arrastre módulos privilegiados de servidor.
 */
describe("Consistencia de temas CSS, alcance por curso y fronteras cliente/servidor (US75)", () => {
  it("app/globals.css declara reglas claro, oscuro, intermedio y por curso para las 8 paletas", () => {
    const css = leerArchivo("app/globals.css");

    expect(css).toContain(".dark.intermedio");
    expect(css).toContain('[data-superficie="claro"]');
    expect(css).toContain('[data-superficie="intermedio"]');
    expect(css).toContain('[data-superficie="oscuro"]');

    for (const paleta of PALETAS_ACENTO_UI) {
      if (paleta.id === "indigo") continue;
      expect(css, `Falta [data-acento="${paleta.id}"] en modo claro`).toContain(
        `[data-acento="${paleta.id}"]`
      );
      expect(css, `Falta .dark[data-acento="${paleta.id}"]`).toContain(
        `.dark[data-acento="${paleta.id}"]`
      );
      expect(css, `Falta .dark.intermedio[data-acento="${paleta.id}"]`).toContain(
        `.dark.intermedio[data-acento="${paleta.id}"]`
      );
      expect(css, `Falta [data-superficie="claro"][data-acento="${paleta.id}"]`).toContain(
        `[data-superficie="claro"][data-acento="${paleta.id}"]`
      );
      expect(css, `Falta [data-superficie="oscuro"][data-acento="${paleta.id}"]`).toContain(
        `[data-superficie="oscuro"][data-acento="${paleta.id}"]`
      );
    }
  });

  it("todas las 9 rutas de curso conectan apariencia propia (AppShell courseId o CourseThemeScope)", () => {
    const rutasCurso = [
      "app/tutor/cursos/[courseId]/page.tsx",
      "app/tutor/cursos/[courseId]/estudio/page.tsx",
      "app/tutor/cursos/[courseId]/actividades/[actividadId]/page.tsx",
      "app/tutor/cursos/[courseId]/quizzes/[quizId]/page.tsx",
      "app/tutor/cursos/[courseId]/seguimiento/page.tsx",
      "app/estudiante/cursos/[courseId]/page.tsx",
      "app/estudiante/cursos/[courseId]/lecciones/[contenidoId]/page.tsx",
      "app/estudiante/cursos/[courseId]/glosario/page.tsx",
      "app/estudiante/cursos/[courseId]/quizzes/[quizId]/page.tsx",
    ];

    for (const ruta of rutasCurso) {
      const codigo = leerArchivo(ruta);
      const conectado =
        codigo.includes("courseId={") || codigo.includes("<CourseThemeScope");
      expect(conectado, `La ruta ${ruta} no aplica tema por curso`).toBe(true);
    }
  });

  it("ningún componente cliente nuevo importa prisma ni el cliente admin de Supabase (Regla 32)", () => {
    const componentesCliente = [
      "components/theme-toggle.tsx",
      "components/course-theme-scope.tsx",
      "components/course-appearance-card.tsx",
      "components/superadmin-workspace.tsx",
      "components/glossary-study-view.tsx",
      "components/activity-submissions-list.tsx",
      "components/quiz-question-item-controls.tsx",
      "components/edit-activity-details-dialog.tsx",
      "components/edit-quiz-details-dialog.tsx",
      "components/tutor-estudio-editor.tsx",
      "components/seguimiento-planilla-view.tsx",
      "components/duplicate-evaluable-button.tsx",
      "components/student-grades-view.tsx",
      "components/edit-ruta-controls.tsx",
      "components/bloques-juegos-interactivos.tsx",
      "components/bloques-juegos-extras.tsx",
      "components/constructor-juegos-dialog.tsx",
      "components/ruleta-aula-dialog.tsx",
      "components/glossary-extra-games.tsx",
      "components/navigation-progress-bar.tsx",
      "components/tutor-profile-collapsible.tsx",
      "components/tutor-profile-editor.tsx",
    ];

    for (const ruta of componentesCliente) {
      const codigo = leerArchivo(ruta);
      expect(codigo.startsWith('"use client"'), `${ruta} debe iniciar con "use client"`).toBe(true);
      expect(codigo, `${ruta} importa @/lib/prisma`).not.toContain("@/lib/prisma");
      expect(codigo, `${ruta} importa @/lib/supabase/admin`).not.toContain("@/lib/supabase/admin");
      expect(codigo, `${ruta} importa @/lib/supabase/storage`).not.toContain(
        "@/lib/supabase/storage"
      );
    }
  });

  it("US90: portada (/), /login y estudiantes usan modo simple Claro/Oscuro (sin panel completo de colores)", () => {
    expect(leerArchivo("app/page.tsx")).toContain('modo="simple"');
    expect(leerArchivo("app/login/page.tsx")).toContain('modo="simple"');
    expect(leerArchivo("components/app-shell.tsx")).toContain("puedePersonalizarColores");
  });

  it("no existen pantallas loading.tsx que reemplacen la vista actual al navegar entre roles", () => {
    const rutasProhibidas = [
      "app/loading.tsx",
      "app/tutor/loading.tsx",
      "app/tutor/cursos/[courseId]/loading.tsx",
      "app/estudiante/loading.tsx",
      "app/estudiante/cursos/[courseId]/loading.tsx",
    ];
    for (const ruta of rutasProhibidas) {
      expect(existsSync(resolve(RAIZ, ruta)), `No debe existir ${ruta}`).toBe(false);
    }
    expect(leerArchivo("app/layout.tsx")).toContain("<NavigationProgressBar />");
  });
});
