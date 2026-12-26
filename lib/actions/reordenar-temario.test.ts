import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findMany: vi.fn(), findUnique: vi.fn(), update: vi.fn() },
    contents: { findMany: vi.fn(), update: vi.fn() },
    $transaction: vi.fn(),
  },
}));

import { moverYReordenarLeccion, reordenarBloques } from "./reordenar-temario";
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

describe("reordenarBloques y moverYReordenarLeccion (US67)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTutor("tutor-1");
    (prisma.$transaction as ReturnType<typeof vi.fn>).mockResolvedValue([]);
  });

  it("rechaza a un tutor que no es dueño del curso", async () => {
    mockTutor("otro-tutor");

    const res = await reordenarBloques({
      courseId: "curso-1",
      ordenSeccionIds: ["s2", "s1"],
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza si llega un bloque ajeno al curso", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "s1" },
      { id: "s2" },
    ]);

    const res = await reordenarBloques({
      courseId: "curso-1",
      ordenSeccionIds: ["s1", "s-ajeno"],
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("reordena los bloques en transacción y revalida tutor y estudiante", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "s1" },
      { id: "s2" },
    ]);

    const res = await reordenarBloques({
      courseId: "curso-1",
      ordenSeccionIds: ["s2", "s1"],
    });

    expect(res).toEqual({ success: true });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1");
  });

  it("mueve una lección a otro bloque del mismo curso y actualiza el orden destino", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "s2",
      courseId: "curso-1",
    });
    (prisma.contents.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "c3" },
      { id: "c1" },
    ]);

    const res = await moverYReordenarLeccion({
      courseId: "curso-1",
      contentId: "c1",
      seccionDestinoId: "s2",
      ordenIdsEnDestino: ["c3", "c1"],
    });

    expect(res).toEqual({ success: true });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1");
  });

  it("rechaza mover una lección a un bloque de otro curso", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "s-ajeno",
      courseId: "curso-ajeno",
    });
    (prisma.contents.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([{ id: "c1" }]);

    const res = await moverYReordenarLeccion({
      courseId: "curso-1",
      contentId: "c1",
      seccionDestinoId: "s-ajeno",
      ordenIdsEnDestino: ["c1"],
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
