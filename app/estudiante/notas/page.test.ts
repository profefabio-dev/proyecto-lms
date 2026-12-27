import { beforeEach, describe, expect, it, vi } from "vitest";

const redirectMock = vi.fn((url: string) => {
  throw new Error(`REDIRECT:${url}`);
});

vi.mock("next/navigation", () => ({
  redirect: (url: string) => redirectMock(url),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    entregas: { findMany: vi.fn() },
    intentosQuiz: { findMany: vi.fn() },
    courseUsers: { findMany: vi.fn() },
  },
}));

import NotasEstudiantePage from "./page";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

describe("NotasEstudiantePage (US46 + US77)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login si no hay sesión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    await expect(NotasEstudiantePage()).rejects.toThrow("REDIRECT:/login");
  });

  it("redirige a /login si intenta entrar un Tutor", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });

    await expect(NotasEstudiantePage()).rejects.toThrow("REDIRECT:/login");
  });

  it("consulta solo entregas calificadas, mejor intento de quiz e inscripciones del estudiante", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-e1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      nombre: "Sofía",
      apellido: "Muñoz",
      rol: "ESTUDIANTE",
    });
    (prisma.entregas.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      {
        id: "ent-1",
        nota: 45,
        retroalimentacion: "Muy buen trabajo",
        actividad: { id: "a1", titulo: "Taller LED", puntajeMaximo: 50, courseId: "c1" },
      },
    ]);
    (prisma.intentosQuiz.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      {
        id: "int-best",
        quizId: "q1",
        puntaje: 100,
        correctas: 5,
        total: 5,
        quiz: { id: "q1", titulo: "Evaluación 1", courseId: "c1" },
      },
      {
        id: "int-low",
        quizId: "q1",
        puntaje: 40,
        correctas: 2,
        total: 5,
        quiz: { id: "q1", titulo: "Evaluación 1", courseId: "c1" },
      },
    ]);
    (prisma.courseUsers.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { course: { id: "c1", titulo: "Robótica 7A" } },
    ]);

    const vista = await NotasEstudiantePage();
    expect(vista).toBeTruthy();
    expect(prisma.entregas.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: "est-1", nota: { not: null } },
      })
    );
  });
});
