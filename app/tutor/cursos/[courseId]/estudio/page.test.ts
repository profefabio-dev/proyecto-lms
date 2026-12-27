import { beforeEach, describe, expect, it, vi } from "vitest";

const redirectMock = vi.fn((url: string) => {
  throw new Error(`REDIRECT:${url}`);
});
const notFoundMock = vi.fn(() => {
  throw new Error("NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  redirect: (url: string) => redirectMock(url),
  notFound: () => notFoundMock(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/supabase/storage", () => ({
  crearUrlDescarga: vi.fn().mockResolvedValue("https://signed.test/doc.pdf"),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
  },
}));

import EstudioCursoPage from "./page";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

describe("EstudioCursoPage (Paso 6)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige al login si no hay sesión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    await expect(
      EstudioCursoPage({
        params: Promise.resolve({ courseId: "c1" }),
        searchParams: Promise.resolve({}),
      })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("redirige al login si el usuario no es TUTOR", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-est" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      rol: "ESTUDIANTE",
    });

    await expect(
      EstudioCursoPage({
        params: Promise.resolve({ courseId: "c1" }),
        searchParams: Promise.resolve({}),
      })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("responde 404 si el curso pertenece a otro tutor (Regla 9)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "c1",
      titulo: "Curso ajeno",
      tutorId: "otro-tutor",
      secciones: [],
      contenidos: [],
    });

    await expect(
      EstudioCursoPage({
        params: Promise.resolve({ courseId: "c1" }),
        searchParams: Promise.resolve({}),
      })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("carga el estudio cuando el tutor es dueño del curso", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "c1",
      titulo: "Programación 7A",
      tutorId: "tutor-1",
      secciones: [
        { id: "s1", titulo: "Tema 1", color: "cian", icono: "libro", estado: "DISPONIBLE" },
      ],
      contenidos: [
        {
          id: "lec-1",
          seccionId: "s1",
          titulo: "Introducción",
          descripcion: "Resumen",
          tipo: "TEXTO",
          contenido: "## Hola",
          visible: true,
          documentos: [],
        },
      ],
      actividades: [
        {
          id: "act-1",
          seccionId: "s1",
          titulo: "Taller inicial",
          visible: true,
          _count: { entregas: 3 },
        },
      ],
      quizzes: [
        {
          id: "quiz-1",
          seccionId: "s1",
          titulo: "Comprobación rápida",
          visible: true,
          _count: { preguntas: 5 },
        },
      ],
    });

    const resultado = await EstudioCursoPage({
      params: Promise.resolve({ courseId: "c1" }),
      searchParams: Promise.resolve({ subtema: "lec-1" }),
    });

    expect(resultado).toBeTruthy();
  });
});
