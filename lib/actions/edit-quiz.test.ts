import { beforeEach, describe, expect, it, vi } from "vitest";
import { Rol } from "@prisma/client";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    quizzes: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { editarQuiz } from "./edit-quiz";

function crearForm(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("editarQuiz (US74)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza a un usuario sin sesión y devuelve lo escrito (Reglas 9 y 22)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    const res = await editarQuiz(
      null,
      crearForm({
        quizId: "q1",
        titulo: "Evaluación de algoritmos",
        descripcion: "Preguntas del primer periodo",
        intentosMaximos: "2",
      })
    );

    expect(res).toMatchObject({
      success: false,
      valores: {
        titulo: "Evaluación de algoritmos",
        intentosMaximos: "2",
      },
    });
  });

  it("rechaza editar una evaluación que pertenece a otro tutor", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.quizzes.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "q1",
      courseId: "c1",
      course: { tutorId: "otro-tutor" },
    });

    const res = await editarQuiz(
      null,
      crearForm({
        quizId: "q1",
        titulo: "Evaluación ajena",
        intentosMaximos: "3",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Esta evaluación no existe o no te pertenece.",
    });
  });

  it("rechaza un límite de intentos fuera del rango permitido (1..20) conservando valores", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });

    const res = await editarQuiz(
      null,
      crearForm({
        quizId: "q1",
        titulo: "Evaluación válida",
        intentosMaximos: "25",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "El máximo es 20 intentos",
      valores: { titulo: "Evaluación válida", intentosMaximos: "25" },
    });
  });

  it("actualiza título, descripción y límite de intentos numérico y revalida rutas", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.quizzes.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "q1",
      courseId: "c1",
      course: { tutorId: "tutor-1" },
    });

    const res = await editarQuiz(
      null,
      crearForm({
        quizId: "q1",
        titulo: "Comprobación de circuitos",
        descripcion: "Repaso antes del laboratorio",
        intentosMaximos: "2",
      })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.quizzes.update).toHaveBeenCalledWith({
      where: { id: "q1" },
      data: {
        titulo: "Comprobación de circuitos",
        descripcion: "Repaso antes del laboratorio",
        intentosMaximos: 2,
      },
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1/quizzes/q1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/c1/quizzes/q1");
  });

  it("permite dejar intentosMaximos en blanco para volver a intentos sin límite (null)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.quizzes.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "q1",
      courseId: "c1",
      course: { tutorId: "tutor-1" },
    });

    const res = await editarQuiz(
      null,
      crearForm({
        quizId: "q1",
        titulo: "Evaluación abierta",
        descripcion: "",
        intentosMaximos: "",
      })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.quizzes.update).toHaveBeenCalledWith({
      where: { id: "q1" },
      data: {
        titulo: "Evaluación abierta",
        descripcion: null,
        intentosMaximos: null,
      },
    });
  });
});
