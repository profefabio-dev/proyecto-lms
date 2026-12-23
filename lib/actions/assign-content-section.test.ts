import { describe, it, expect, vi, beforeEach } from "vitest";
import { asignarContenidoASeccion } from "./assign-content-section";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

vi.mock("@/lib/supabase/server");
vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    contents: { findUnique: vi.fn(), update: vi.fn() },
    secciones: { findUnique: vi.fn() },
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

function buildFormData(contentId: string, seccionId: string) {
  const fd = new FormData();
  fd.append("contentId", contentId);
  fd.append("seccionId", seccionId);
  return fd;
}

function mockSesionTutor() {
  vi.mocked(createClient).mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
  } as any);
  vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" } as any);
}

describe("asignarContenidoASeccion (US30)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza si no hay sesión", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si el usuario no es tutor", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
    } as any);
    vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "u1", rol: "ESTUDIANTE" } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si el contenido no existe", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(null);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si el curso del contenido no pertenece al tutor", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "otro-tutor",
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(false);
  });

  it("rechaza si la sección elegida es de otro curso", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "otro-curso",
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(false);
    expect(prisma.contents.update).not.toHaveBeenCalled();
  });

  it("asigna el contenido a la sección cuando todo es válido", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    vi.mocked(prisma.secciones.findUnique).mockResolvedValue({
      id: "seccion-1",
      courseId: "curso-1",
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "seccion-1"));

    expect(resultado.success).toBe(true);
    expect(prisma.contents.update).toHaveBeenCalledWith({
      where: { id: "cont-1" },
      data: { seccionId: "seccion-1" },
    });
  });

  // US64 (23/12/2026) invirtió esta prueba. Hasta esa fecha, enviar vacío
  // sacaba la lección de su bloque y la dejaba suelta, y era la opción más
  // fácil de dejar puesta en el desplegable: por eso la mitad del material
  // de un curso terminaba fuera de su bloque. Ahora el servidor la rechaza,
  // que es la parte que de verdad lo impide —quitar la opción del
  // desplegable sola no sería una restricción, la misma lección de US50.
  it("rechaza dejar una lección sin bloque", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", ""));

    expect(resultado.success).toBe(false);
    expect(prisma.contents.update).not.toHaveBeenCalled();
  });

  it("y tampoco acepta espacios en blanco", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", "   "));

    expect(resultado.success).toBe(false);
    expect(prisma.contents.update).not.toHaveBeenCalled();
  });

  it("propaga el error si la base de datos falla", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue({
      id: "cont-1",
      courseId: "curso-1",
    } as any);
    vi.mocked(prisma.courses.findUnique).mockResolvedValue({
      id: "curso-1",
      tutorId: "tutor-1",
    } as any);
    vi.mocked(prisma.contents.update).mockRejectedValue(new Error("fallo db"));

    const resultado = await asignarContenidoASeccion(null, buildFormData("cont-1", ""));

    expect(resultado.success).toBe(false);
  });
});
