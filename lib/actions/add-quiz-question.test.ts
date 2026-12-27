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
    quizzes: { findUnique: vi.fn() },
    preguntasQuiz: {
      count: vi.fn(),
      create: vi.fn(),
    },
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { agregarPreguntaQuiz } from "./add-quiz-question";

function crearForm(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("agregarPreguntaQuiz (US40 + US72)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("conserva enunciado y las cuatro opciones opcion0..opcion3 si falla la validación (Regla 22)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });

    const res = await agregarPreguntaQuiz(
      null,
      crearForm({
        quizId: "q1",
        enunciado: "Un algoritmo es finito",
        correcta: "3",
        opcion0: "Verdadero",
        opcion1: "Falso",
        opcion2: "",
        opcion3: "",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Marca cuál de las opciones que escribiste es la correcta.",
      valores: {
        enunciado: "Un algoritmo es finito",
        opcion0: "Verdadero",
        opcion1: "Falso",
      },
    });
  });

  it("rechaza a un tutor que intenta agregar preguntas en la evaluación de otro docente", async () => {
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

    const res = await agregarPreguntaQuiz(
      null,
      crearForm({
        quizId: "q1",
        enunciado: "¿Qué es un bit?",
        correcta: "0",
        opcion0: "La unidad mínima de información",
        opcion1: "Un tipo de cable",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Esta evaluación no existe o no te pertenece.",
    });
  });

  it("crea una pregunta Verdadero / Falso (2 opciones) con índice orden incremental", async () => {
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
    (prisma.preguntasQuiz.count as ReturnType<typeof vi.fn>).mockResolvedValue(2);

    const res = await agregarPreguntaQuiz(
      null,
      crearForm({
        quizId: "q1",
        enunciado: "HTML sirve para dar estructura a una página web",
        correcta: "0",
        opcion0: "Verdadero",
        opcion1: "Falso",
        opcion2: "",
        opcion3: "",
      })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.preguntasQuiz.create).toHaveBeenCalledWith({
      data: {
        quizId: "q1",
        enunciado: "HTML sirve para dar estructura a una página web",
        orden: 2,
        opciones: {
          create: [
            { texto: "Verdadero", esCorrecta: true, orden: 0 },
            { texto: "Falso", esCorrecta: false, orden: 1 },
          ],
        },
      },
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1/quizzes/q1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/c1/quizzes/q1");
  });
});
