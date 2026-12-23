import { describe, it, expect, vi, beforeEach } from "vitest";
import { eliminarSeccion } from "./delete-section";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

vi.mock("@/lib/supabase/server");
vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), findFirst: vi.fn(), delete: vi.fn() },
    contents: { updateMany: vi.fn(), count: vi.fn() },
    actividades: { updateMany: vi.fn(), count: vi.fn() },
    quizzes: { updateMany: vi.fn(), count: vi.fn() },
    $transaction: vi.fn(),
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

function buildFormData(seccionId: string) {
  const fd = new FormData();
  fd.append("seccionId", seccionId);
  return fd;
}

function mockSesionTutor() {
  vi.mocked(createClient).mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
  } as any);
  vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" } as any);
}

// US64: la accion ya no manda el material a `seccionId: null`; busca un
// bloque vecino y lo muda. Estos ayudantes arman ese escenario.
function mockBloqueVecino(vecino: { id: string; titulo: string } | null) {
  vi.mocked(prisma.secciones.findFirst).mockResolvedValue(vecino as any);
}

function mockMaterial(contenidos: number, actividades = 0, quizzes = 0) {
  vi.mocked(prisma.contents.count).mockResolvedValue(contenidos as any);
  vi.mocked(prisma.actividades.count).mockResolvedValue(actividades as any);
  vi.mocked(prisma.quizzes.count).mockResolvedValue(quizzes as any);
}

describe("eliminarSeccion (US30)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza si no hay sesión", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    } as any);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si el usuario no es tutor", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
    } as any);
    vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "u1", rol: "ESTUDIANTE" } as any);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si la sección no existe", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue(null);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si el curso de la sección no pertenece al tutor", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "otro-tutor",
    } as any);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("muda el material al bloque vecino y elimina la sección en una transacción", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    mockBloqueVecino({ id: "seccion-2", titulo: "Manos a la obra" });
    mockMaterial(2, 1, 0);
    vi.mocked(prisma.$transaction).mockResolvedValue([{}, {}, {}, {}] as any);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado).toEqual({ success: true, movidos: 3, destino: "Manos a la obra" });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    expect(prisma.contents.updateMany).toHaveBeenCalledWith({
      where: { seccionId: "seccion-1" },
      data: { seccionId: "seccion-2" },
    });
  });

  // El defecto que US64 encontró: hasta el 23/12/2026 esta acción solo
  // reasignaba `contents`, y las actividades y evaluaciones de la sección
  // se quedaban colgando del ON DELETE SET NULL de su clave foránea.
  it("muda también las actividades y las evaluaciones, no solo las lecciones", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    mockBloqueVecino({ id: "seccion-2", titulo: "Manos a la obra" });
    mockMaterial(0, 1, 1);
    vi.mocked(prisma.$transaction).mockResolvedValue([] as any);

    await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(prisma.actividades.updateMany).toHaveBeenCalledWith({
      where: { seccionId: "seccion-1" },
      data: { seccionId: "seccion-2" },
    });
    expect(prisma.quizzes.updateMany).toHaveBeenCalledWith({
      where: { seccionId: "seccion-1" },
      data: { seccionId: "seccion-2" },
    });
  });

  // Borrar lecciones publicadas por eliminar la agrupación que las
  // contenía sería la peor lectura posible de "eliminar una sección".
  it("se niega si es el único bloque del curso y tiene material", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    mockBloqueVecino(null);
    mockMaterial(3);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("pero sí elimina el único bloque cuando está vacío", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    mockBloqueVecino(null);
    mockMaterial(0);
    vi.mocked(prisma.$transaction).mockResolvedValue([{}] as any);

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado).toEqual({ success: true, movidos: 0, destino: null });
    expect(prisma.contents.updateMany).not.toHaveBeenCalled();
  });

  it("propaga el error si la base de datos falla", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    mockBloqueVecino({ id: "seccion-2", titulo: "Otro bloque" });
    mockMaterial(1);
    vi.mocked(prisma.$transaction).mockRejectedValue(new Error("fallo db"));

    const resultado = await eliminarSeccion(null, buildFormData("seccion-1"));

    expect(resultado.success).toBe(false);
  });
});
