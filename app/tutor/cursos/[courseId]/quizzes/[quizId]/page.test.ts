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

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    quizzes: { findUnique: vi.fn() },
  },
}));

import EditarQuizPage from "./page";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

describe("EditarQuizPage — seguridad y carga del Tutor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login si no hay sesión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    await expect(
      EditarQuizPage({ params: Promise.resolve({ courseId: "c1", quizId: "q1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("redirige a /login si entra un estudiante", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-e1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      rol: "ESTUDIANTE",
    });

    await expect(
      EditarQuizPage({ params: Promise.resolve({ courseId: "c1", quizId: "q1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("responde 404 si la evaluación pertenece al curso de otro tutor (Regla 9)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });
    (prisma.quizzes.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "q1",
      courseId: "c1",
      titulo: "Evaluación ajena",
      descripcion: null,
      visible: true,
      intentosMaximos: null,
      course: { id: "c1", titulo: "Otro curso", tutorId: "otro-tutor" },
      preguntas: [],
      intentos: [],
    });

    await expect(
      EditarQuizPage({ params: Promise.resolve({ courseId: "c1", quizId: "q1" }) })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("carga correctamente cuando el tutor es dueño del curso", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      nombre: "Fabio",
      apellido: "Aguirre",
      rol: "TUTOR",
    });
    (prisma.quizzes.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "q1",
      courseId: "c1",
      titulo: "Evaluación 1",
      descripcion: "Repaso",
      visible: true,
      intentosMaximos: 2,
      course: { id: "c1", titulo: "Robótica 7A", tutorId: "tutor-1" },
      preguntas: [
        {
          id: "p1",
          enunciado: "¿Qué es un sensor?",
          opciones: [
            { id: "o1", texto: "Entrada física", esCorrecta: true },
            { id: "o2", texto: "Un motor", esCorrecta: false },
          ],
        },
      ],
      intentos: [
        {
          id: "i1",
          userId: "e1",
          puntaje: 100,
          realizadoEn: new Date("2026-12-20T15:00:00Z"),
          user: { nombre: "Ana", apellido: "Pérez" },
        },
      ],
    });

    const vista = await EditarQuizPage({
      params: Promise.resolve({ courseId: "c1", quizId: "q1" }),
    });
    expect(vista).toBeTruthy();
  });
});
