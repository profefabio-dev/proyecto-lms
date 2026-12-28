import { describe, expect, it } from "vitest";
import { debeMostrarProgresoNavegacion } from "./navegacion-progreso";

const BASE = "https://plataforma.ejemplo.edu.co/tutor/cursos";

describe("debeMostrarProgresoNavegacion", () => {
  it("activa la barra al navegar a otra ruta interna o con otros query params", () => {
    expect(
      debeMostrarProgresoNavegacion({
        href: "/tutor/estudiantes",
        target: null,
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(true);

    expect(
      debeMostrarProgresoNavegacion({
        href: "/tutor/cursos?estado=PUBLICADO",
        target: "_self",
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(true);
  });

  it("ignora la misma ruta, anclas, descargas, nueva pestaña y enlaces externos", () => {
    expect(
      debeMostrarProgresoNavegacion({
        href: "/tutor/cursos",
        target: null,
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(false);

    expect(
      debeMostrarProgresoNavegacion({
        href: "#cursos",
        target: null,
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(false);

    expect(
      debeMostrarProgresoNavegacion({
        href: "/tutor/cursos#ancla",
        target: null,
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(false);

    expect(
      debeMostrarProgresoNavegacion({
        href: "/tutor/estudiantes",
        target: "_blank",
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(false);

    expect(
      debeMostrarProgresoNavegacion({
        href: "/archivo.pdf",
        target: null,
        tieneDownload: true,
        urlActual: BASE,
      })
    ).toBe(false);

    expect(
      debeMostrarProgresoNavegacion({
        href: "https://phet.colorado.edu/es/",
        target: null,
        tieneDownload: false,
        urlActual: BASE,
      })
    ).toBe(false);
  });
});
