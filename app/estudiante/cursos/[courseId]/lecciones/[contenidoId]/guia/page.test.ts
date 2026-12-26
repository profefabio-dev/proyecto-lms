import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  redirect: vi.fn(() => {
    throw new Error("NEXT_REDIRECT");
  }),
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    courseUsers: { findFirst: vi.fn() },
  },
}));

import GuiaLeccionPage, { generateMetadata } from "./page";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

function mockSesion(authUserId: string | null) {
  (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
    auth: {
      getUser: vi
        .fn()
        .mockResolvedValue({ data: { user: authUserId ? { id: authUserId } : null } }),
    },
  });
}

function params(contenidoId: string) {
  return Promise.resolve({ courseId: "curso-1", contenidoId });
}

function cursoDePrueba() {
  return {
    id: "curso-1",
    titulo: "Datos en acción",
    tutorId: "tutor-1",
    origenAutor: null,
    tutor: { nombre: "FABIO ANDRES", apellido: "AGUIRRE" },
    glosario: [
      { id: "g1", termino: "Promedio", definicion: "Suma dividida entre el total." },
      { id: "g2", termino: "Algoritmo", definicion: "Pasos ordenados para resolver un problema." },
    ],
    secciones: [
      {
        id: "s1",
        titulo: "Bloque 1: Pensar con datos",
        orden: 0,
        estado: "DISPONIBLE",
        esActual: true,
        color: "ambar",
        icono: "datos",
      },
      {
        id: "s2",
        titulo: "Bloque 2: Próximamente",
        orden: 1,
        estado: "NO_DISPONIBLE",
        esActual: false,
        color: "violeta",
        icono: "codigo",
      },
    ],
    contenidos: [
      {
        id: "leccion-texto",
        titulo: "Qué es un promedio",
        descripcion: "Aprende a resumir un grupo de datos.",
        tipo: "TEXTO",
        contenido: [
          "El promedio resume varios números en uno solo.",
          "",
          "::: pregunta ¿Cuál es el promedio de 2 y 6?",
          "- [ ] 3",
          "- [x] 4",
          "> Sumas 2 + 6 = 8 y divides entre 2.",
          ":::",
        ].join("\n"),
        orden: 0,
        visible: true,
        seccionId: "s1",
        documentos: [],
      },
      {
        id: "leccion-video",
        titulo: "Video sobre datos",
        descripcion: null,
        tipo: "VIDEO",
        contenido: "https://youtu.be/dQw4w9WgXcQ",
        orden: 1,
        visible: true,
        seccionId: "s1",
        documentos: [],
      },
      {
        id: "oculta",
        titulo: "Lección oculta",
        descripcion: null,
        tipo: "TEXTO",
        contenido: "Borrador",
        orden: 2,
        visible: false,
        seccionId: "s1",
        documentos: [],
      },
      {
        id: "cerrada",
        titulo: "Lección en bloque cerrado",
        descripcion: null,
        tipo: "TEXTO",
        contenido: "No debe salir",
        orden: 3,
        visible: true,
        seccionId: "s2",
        documentos: [],
      },
    ],
  };
}

describe("GuiaLeccionPage — seguridad, privacidad y contrato (US55)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSesion("auth-est-1");
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      rol: "ESTUDIANTE",
      nombre: "MateoSecreto",
      apellido: "GomezPrivado",
      email: "mateo.privado@colegio.local",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(cursoDePrueba());
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue({ id: "insc-1" });
  });

  it("redirige al login sin sesión o con rol ADMINISTRADOR", async () => {
    mockSesion(null);
    await expect(GuiaLeccionPage({ params: params("leccion-texto") })).rejects.toThrow(
      "NEXT_REDIRECT"
    );

    mockSesion("auth-admin");
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "admin-1",
      rol: "ADMINISTRADOR",
    });
    await expect(GuiaLeccionPage({ params: params("leccion-texto") })).rejects.toThrow(
      "NEXT_REDIRECT"
    );
  });

  it("da 404 si el estudiante no está inscrito", async () => {
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(GuiaLeccionPage({ params: params("leccion-texto") })).rejects.toThrow(
      "NEXT_NOT_FOUND"
    );
  });

  it("da 404 en una lección oculta o dentro de una sección NO_DISPONIBLE", async () => {
    await expect(GuiaLeccionPage({ params: params("oculta") })).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(GuiaLeccionPage({ params: params("cerrada") })).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("permite al Tutor dueño abrir la guía en vista previa, pero nunca salta guardas de sección cerrada", async () => {
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(GuiaLeccionPage({ params: params("leccion-texto") })).resolves.toBeTruthy();
    await expect(GuiaLeccionPage({ params: params("cerrada") })).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("da 404 a un Tutor que NO es dueño del curso", async () => {
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-ajeno",
      rol: "TUTOR",
    });
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(GuiaLeccionPage({ params: params("leccion-texto") })).rejects.toThrow(
      "NEXT_NOT_FOUND"
    );
  });

  it("jamás pasa nombre, apellido ni correo del estudiante a la guía imprimible (privacidad de menores)", async () => {
    const arbol = await GuiaLeccionPage({ params: params("leccion-texto") });
    const serializado = JSON.stringify(arbol);

    expect(serializado).not.toContain("MateoSecreto");
    expect(serializado).not.toContain("GomezPrivado");
    expect(serializado).not.toContain("mateo.privado@colegio.local");

    // Y sí arma correctamente los datos de la guía (bloque, glosario, docente normalizado, clave).
    const props = (arbol as { props: Record<string, unknown> }).props;
    expect(props.curso).toEqual({
      titulo: "Datos en acción",
      docente: "Fabio Andres Aguirre",
      origenAutor: null,
    });
    expect(props.bloque).toEqual({
      titulo: "Bloque 1: Pensar con datos",
      color: "ambar",
      icono: "datos",
    });
    expect(props.clavesDeRespuesta).toHaveLength(1);
    expect((props.glosario as { origen: string; terminos: { termino: string }[] }).origen).toBe(
      "leccion"
    );
    expect(
      (props.glosario as { terminos: { termino: string }[] }).terminos.map((t) => t.termino)
    ).toEqual(["Promedio"]);
  });

  it("genera el código QR vectorial en servidor para una lección de VIDEO", async () => {
    const arbol = await GuiaLeccionPage({ params: params("leccion-video") });
    const props = (arbol as { props: Record<string, unknown> }).props;
    const recursoQr = props.recursoQr as {
      info: { url: string };
      svg: { viewBox: string; path: string };
    } | null;

    expect(recursoQr).not.toBeNull();
    expect(recursoQr!.info.url).toBe("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    expect(recursoQr!.svg.path.startsWith("M")).toBe(true);
  });

  it("generateMetadata formatea el título solo si tiene acceso y no filtra títulos privados sin permiso", async () => {
    const ok = await generateMetadata({ params: params("leccion-texto") });
    expect(ok.title).toBe("Guía L01 — Qué es un promedio · Datos en acción");

    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    const denegado = await generateMetadata({ params: params("leccion-texto") });
    expect(denegado.title).toBe("Guía imprimible — Plataforma Educativa");
    expect(String(denegado.title)).not.toContain("Datos en acción");
  });
});
