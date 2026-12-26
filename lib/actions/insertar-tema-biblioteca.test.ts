import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

const txMock = {
  secciones: { create: vi.fn() },
  contents: { create: vi.fn() },
  actividades: { create: vi.fn() },
  quizzes: { create: vi.fn() },
  preguntasQuiz: { create: vi.fn() },
  opcionesQuiz: { create: vi.fn() },
  glosario: { create: vi.fn() },
};

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), findFirst: vi.fn() },
    contents: { findFirst: vi.fn() },
    actividades: { findFirst: vi.fn() },
    quizzes: { findFirst: vi.fn() },
    glosario: { findMany: vi.fn() },
    $transaction: vi.fn(async (cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock)),
  },
}));

import { insertarTemaBiblioteca } from "./insertar-tema-biblioteca";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

function mockTutor(tutorId = "tutor-1") {
  (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }),
    },
  });
  (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
    id: tutorId,
    rol: "TUTOR",
  });
  (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
    id: "curso-1",
    tutorId: "tutor-1",
  });
}

describe("insertarTemaBiblioteca (US68)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTutor("tutor-1");
    (prisma.secciones.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.contents.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.actividades.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.quizzes.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.glosario.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    txMock.secciones.create.mockResolvedValue({
      id: "sec-nueva",
      titulo: "Python desde cero: variables y condicionales",
    });
    txMock.quizzes.create.mockResolvedValue({ id: "quiz-1" });
    txMock.preguntasQuiz.create.mockResolvedValue({ id: "preg-1" });
  });

  it("rechaza un tema inexistente en la biblioteca", async () => {
    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "no-existe",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza a un tutor que no es dueño del curso", async () => {
    mockTutor("otro-tutor");

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza insertar en un bloque destino que pertenece a otro curso", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "sec-ajena",
      titulo: "Ajena",
      courseId: "curso-ajeno",
    });

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
      seccionDestinoId: "sec-ajena",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("crea un bloque nuevo con sus lecciones, actividad, quiz y glosario sin duplicados", async () => {
    // El curso ya tiene "Variable" (en minúscula y sin tilde), así que no se debe duplicar.
    (prisma.glosario.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { termino: "variable" },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.bloqueNuevo).toBe(true);
      expect(res.resumen.leccionesCreadas).toBe(2);
      expect(res.resumen.actividadCreada).toBe(true);
      expect(res.resumen.quizCreado).toBe(true);
      // El tema trae 3 términos; "Variable" ya existía, así que agrega 2.
      expect(res.resumen.terminosAgregados).toBe(2);
    }

    expect(txMock.secciones.create).toHaveBeenCalledTimes(1);
    expect(txMock.contents.create).toHaveBeenCalledTimes(2);
    expect(txMock.actividades.create).toHaveBeenCalledTimes(1);
    expect(txMock.quizzes.create).toHaveBeenCalledTimes(1);
    expect(txMock.glosario.create).toHaveBeenCalledTimes(2);
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1/glosario");
  });

  it("inserta dentro de un bloque existente sin crear bloque nuevo cuando se pasa seccionDestinoId", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "sec-1",
      titulo: "Unidad 1",
      courseId: "curso-1",
    });

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
      seccionDestinoId: "sec-1",
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.bloqueNuevo).toBe(false);
      expect(res.resumen.bloqueTitulo).toBe("Unidad 1");
    }
    expect(txMock.secciones.create).not.toHaveBeenCalled();
  });
});
