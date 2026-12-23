import { describe, it, expect, vi, beforeEach } from "vitest";

import { actualizarAparienciaSeccion } from "./update-section-appearance";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

vi.mock("@/lib/supabase/server");
vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), update: vi.fn() },
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

function fd(seccionId: string, color: string, icono: string) {
  const f = new FormData();
  f.append("seccionId", seccionId);
  f.append("color", color);
  f.append("icono", icono);
  return f;
}

function mockSesionTutor() {
  vi.mocked(createClient).mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
  } as any);
  vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" } as any);
}

function mockBloqueDelTutor() {
  vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
    id: "b1",
    courseId: "curso-1",
  } as any);
  vi.mocked(prisma.courses.findUnique).mockResolvedValue({
    id: "curso-1",
    tutorId: "tutor-1",
  } as any);
}

describe("actualizarAparienciaSeccion (US64)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza si no hay sesión", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    } as any);

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("rechaza a quien no es Tutor", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
    } as any);
    vi.mocked(prisma.users.findUnique).mockResolvedValue({
      id: "u1",
      rol: "ESTUDIANTE",
    } as any);

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("guarda el color y el icono elegidos", async () => {
    mockSesionTutor();
    mockBloqueDelTutor();

    const r = await actualizarAparienciaSeccion(null, fd("b1", "violeta", "robot"));

    expect(r).toEqual({ success: true });
    expect(prisma.secciones.update).toHaveBeenCalledWith({
      where: { id: "b1" },
      data: { color: "violeta", icono: "robot" },
    });
  });

  // Si entrara texto libre, la cabecera del bloque leería un valor que el
  // CSS no conoce. La clase se arma con lo que haya en la base.
  it("no guarda un color que no esté en la paleta", async () => {
    mockSesionTutor();
    mockBloqueDelTutor();

    const r = await actualizarAparienciaSeccion(null, fd("b1", "turquesa", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("tampoco un color disfrazado de clase de Tailwind", async () => {
    mockSesionTutor();
    mockBloqueDelTutor();

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian bg-red-500", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("ni un icono fuera del catálogo", async () => {
    mockSesionTutor();
    mockBloqueDelTutor();

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian", "nave-espacial"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("rechaza el bloque de otro tutor", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "b1",
      courseId: "curso-ajeno",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-ajeno",
      tutorId: "OTRO-TUTOR",
    } as any);

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("rechaza un bloque que no existe", async () => {
    mockSesionTutor();
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue(null as any);

    const r = await actualizarAparienciaSeccion(null, fd("fantasma", "cian", "robot"));

    expect(r.success).toBe(false);
    expect(prisma.secciones.update).not.toHaveBeenCalled();
  });

  it("propaga el error si la base de datos falla", async () => {
    mockSesionTutor();
    mockBloqueDelTutor();
    vi.mocked(prisma.secciones.update).mockRejectedValue(new Error("fallo db"));

    const r = await actualizarAparienciaSeccion(null, fd("b1", "cian", "robot"));

    expect(r.success).toBe(false);
  });
});
