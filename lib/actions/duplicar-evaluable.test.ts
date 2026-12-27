import { beforeEach, describe, expect, it, vi } from "vitest";
import { Rol } from "@prisma/client";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

const txMock = {
  quizzes: { create: vi.fn() },
  preguntasQuiz: { create: vi.fn() },
};

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    actividades: {
      findUnique: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
    },
    quizzes: {
      findUnique: vi.fn(),
      count: vi.fn(),
    },
    $transaction: vi.fn(async (fn: (tx: typeof txMock) => Promise<unknown>) => fn(txMock)),
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { duplicarActividad, duplicarQuiz } from "./duplicar-evaluable";

function crearForm(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("duplicarActividad y duplicarQuiz (US76)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza duplicar actividad a un tutor que no es dueño del curso (Regla 9)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "a1",
      courseId: "c1",
      course: { tutorId: "otro-tutor" },
    });

    const res = await duplicarActividad(null, crearForm({ actividadId: "a1" }));
    expect(res).toMatchObject({
      success: false,
      error: "Esta actividad no existe o no te pertenece.",
    });
  });

  it("duplica una actividad sin fechas vencidas y oculta para revisión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "a1",
      courseId: "c1",
      seccionId: "s1",
      titulo: "Taller circuitos",
      descripcion: "Práctica",
      instrucciones: "Arma el circuito en protoboard.",
      puntajeMaximo: 100,
      tipoEntrega: "SOLO_ARCHIVO",
      fechaLimite: new Date("2026-10-01T23:59:00Z"),
      fechaCierre: new Date("2026-10-02T23:59:00Z"),
      course: { tutorId: "tutor-1" },
    });
    (prisma.actividades.count as ReturnType<typeof vi.fn>).mockResolvedValue(2);
    (prisma.actividades.create as ReturnType<typeof vi.fn>).mockResolvedValue({ id: "a2" });

    const res = await duplicarActividad(null, crearForm({ actividadId: "a1" }));

    expect(res).toEqual({ success: true, nuevoId: "a2", courseId: "c1" });
    expect(prisma.actividades.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        courseId: "c1",
        seccionId: "s1",
        titulo: "Taller circuitos (copia)",
        fechaLimite: null,
        fechaCierre: null,
        visible: false,
        orden: 2,
      }),
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1");
  });

  it("duplica una evaluación con todas sus preguntas y opciones, naciendo oculta", async () => {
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
      seccionId: "s1",
      titulo: "Evaluación 1",
      descripcion: "Repaso",
      intentosMaximos: 2,
      course: { tutorId: "tutor-1" },
      preguntas: [
        {
          enunciado: "¿Qué es un LED?",
          orden: 0,
          opciones: [
            { texto: "Diodo emisor de luz", esCorrecta: true, orden: 0 },
            { texto: "Un cable", esCorrecta: false, orden: 1 },
          ],
        },
      ],
    });
    (prisma.quizzes.count as ReturnType<typeof vi.fn>).mockResolvedValue(1);
    txMock.quizzes.create.mockResolvedValue({ id: "q2" });

    const res = await duplicarQuiz(null, crearForm({ quizId: "q1" }));

    expect(res).toEqual({ success: true, nuevoId: "q2", courseId: "c1" });
    expect(txMock.quizzes.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        titulo: "Evaluación 1 (copia)",
        visible: false,
        intentosMaximos: 2,
        orden: 1,
      }),
    });
    expect(txMock.preguntasQuiz.create).toHaveBeenCalledWith({
      data: {
        quizId: "q2",
        enunciado: "¿Qué es un LED?",
        orden: 0,
        opciones: {
          create: [
            { texto: "Diodo emisor de luz", esCorrecta: true, orden: 0 },
            { texto: "Un cable", esCorrecta: false, orden: 1 },
          ],
        },
      },
    });
  });
});
