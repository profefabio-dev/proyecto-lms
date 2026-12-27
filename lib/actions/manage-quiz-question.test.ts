import { beforeEach, describe, expect, it, vi } from "vitest";
import { Rol } from "@prisma/client";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

const txMock = {
  preguntasQuiz: {
    update: vi.fn(),
    delete: vi.fn(),
    findMany: vi.fn(),
  },
  opcionesQuiz: {
    deleteMany: vi.fn(),
    createMany: vi.fn(),
  },
};

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    preguntasQuiz: {
      findUnique: vi.fn(),
      count: vi.fn(),
    },
    $transaction: vi.fn(async (fn: (tx: typeof txMock) => Promise<unknown>) => fn(txMock)),
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { editarPreguntaQuiz, eliminarPreguntaQuiz } from "./manage-quiz-question";

function crearFormData(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("editarPreguntaQuiz y eliminarPreguntaQuiz (US72)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza editar a un usuario no autenticado y conserva valores (Reglas 9 y 22)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    const res = await editarPreguntaQuiz(
      null,
      crearFormData({
        preguntaId: "p1",
        enunciado: "¿Qué es un algoritmo?",
        correcta: "0",
        opcion0: "Una secuencia de pasos",
        opcion1: "Un cable",
      })
    );

    expect(res).toMatchObject({
      success: false,
      valores: {
        enunciado: "¿Qué es un algoritmo?",
        opcion0: "Una secuencia de pasos",
      },
    });
  });

  it("rechaza editar si la pregunta pertenece al curso de otro tutor", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.preguntasQuiz.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "p1",
      quizId: "q1",
      quiz: {
        id: "q1",
        courseId: "c1",
        visible: true,
        course: { tutorId: "otro-tutor" },
      },
    });

    const res = await editarPreguntaQuiz(
      null,
      crearFormData({
        preguntaId: "p1",
        enunciado: "¿Qué es una variable?",
        correcta: "0",
        opcion0: "Un espacio en memoria",
        opcion1: "Un monitor",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Esta pregunta no existe o no te pertenece.",
    });
  });

  it("valida mínimo dos opciones y respuesta correcta sobre opción existente", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });

    const res = await editarPreguntaQuiz(
      null,
      crearFormData({
        preguntaId: "p1",
        enunciado: "¿La Tierra gira alrededor del Sol?",
        correcta: "2",
        opcion0: "Verdadero",
        opcion1: "Falso",
        opcion2: "",
        opcion3: "",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Marca cuál de las opciones que escribiste es la correcta.",
      valores: { enunciado: "¿La Tierra gira alrededor del Sol?" },
    });
  });

  it("actualiza el enunciado y reemplaza las opciones dentro de una transacción", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.preguntasQuiz.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "p1",
      quizId: "q1",
      quiz: {
        id: "q1",
        courseId: "c1",
        visible: true,
        course: { tutorId: "tutor-1" },
      },
    });

    const res = await editarPreguntaQuiz(
      null,
      crearFormData({
        preguntaId: "p1",
        enunciado: "Un algoritmo siempre es finito",
        correcta: "0",
        opcion0: "Verdadero",
        opcion1: "Falso",
      })
    );

    expect(res).toEqual({ success: true });
    expect(txMock.preguntasQuiz.update).toHaveBeenCalledWith({
      where: { id: "p1" },
      data: { enunciado: "Un algoritmo siempre es finito" },
    });
    expect(txMock.opcionesQuiz.deleteMany).toHaveBeenCalledWith({
      where: { preguntaId: "p1" },
    });
    expect(txMock.opcionesQuiz.createMany).toHaveBeenCalledWith({
      data: [
        { preguntaId: "p1", texto: "Verdadero", esCorrecta: true, orden: 0 },
        { preguntaId: "p1", texto: "Falso", esCorrecta: false, orden: 1 },
      ],
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1/quizzes/q1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/c1/quizzes/q1");
  });

  it("impide borrar la única pregunta de una evaluación publicada (US40)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.preguntasQuiz.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "p1",
      quizId: "q1",
      quiz: {
        id: "q1",
        courseId: "c1",
        visible: true,
        course: { tutorId: "tutor-1" },
      },
    });
    (prisma.preguntasQuiz.count as ReturnType<typeof vi.fn>).mockResolvedValue(1);

    const res = await eliminarPreguntaQuiz(null, crearFormData({ preguntaId: "p1" }));

    expect(res).toMatchObject({
      success: false,
      error: expect.stringContaining("única pregunta de una evaluación publicada"),
    });
    expect(txMock.preguntasQuiz.delete).not.toHaveBeenCalled();
  });

  it("elimina la pregunta, sus opciones y reordena las restantes", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.preguntasQuiz.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "p1",
      quizId: "q1",
      quiz: {
        id: "q1",
        courseId: "c1",
        visible: true,
        course: { tutorId: "tutor-1" },
      },
    });
    (prisma.preguntasQuiz.count as ReturnType<typeof vi.fn>).mockResolvedValue(3);
    txMock.preguntasQuiz.findMany.mockResolvedValue([{ id: "p2" }, { id: "p3" }]);

    const res = await eliminarPreguntaQuiz(null, crearFormData({ preguntaId: "p1" }));

    expect(res).toEqual({ success: true });
    expect(txMock.opcionesQuiz.deleteMany).toHaveBeenCalledWith({ where: { preguntaId: "p1" } });
    expect(txMock.preguntasQuiz.delete).toHaveBeenCalledWith({ where: { id: "p1" } });
    expect(txMock.preguntasQuiz.update).toHaveBeenCalledWith({
      where: { id: "p2" },
      data: { orden: 0 },
    });
    expect(txMock.preguntasQuiz.update).toHaveBeenCalledWith({
      where: { id: "p3" },
      data: { orden: 1 },
    });
  });
});
