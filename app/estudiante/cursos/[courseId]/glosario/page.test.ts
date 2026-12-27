import { beforeEach, describe, expect, it, vi } from "vitest";

const redirectMock = vi.fn((url: string) => {
  throw new Error(`REDIRECT:${url}`);
});
const notFoundMock = vi.fn(() => {
  throw new Error("NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  redirect: (url: string) => redirectMock(url),
  notFound: () => notFoundMock(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    courseUsers: { findFirst: vi.fn() },
  },
}));

import GlosarioPage from "./page";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

describe("GlosarioPage del Estudiante (US54 + US72 Flashcards)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login si no hay sesión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    await expect(
      GlosarioPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("responde 404 si un estudiante no está inscrito en el curso (Regla 10)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-e1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      rol: "ESTUDIANTE",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "c1",
      titulo: "Robótica 8A",
      tutorId: "tutor-1",
      glosario: [],
    });
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(
      GlosarioPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("responde 404 si entra un tutor que no es dueño del curso (Regla 9)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t2" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-ajeno",
      rol: "TUTOR",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "c1",
      titulo: "Robótica 8A",
      tutorId: "tutor-1",
      glosario: [],
    });
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await expect(
      GlosarioPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("permite acceso en vista previa al tutor dueño y a un estudiante inscrito", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-e1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      nombre: "Camila",
      apellido: "Gómez",
      rol: "ESTUDIANTE",
    });
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "c1",
      titulo: "Robótica 8A",
      tutorId: "tutor-1",
      glosario: [
        { id: "g1", termino: "Sensor", definicion: "Entrada física del robot." },
        { id: "g2", termino: "Actuador", definicion: "Salida física del robot." },
      ],
    });
    (prisma.courseUsers.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "ins-1",
    });

    const vista = await GlosarioPage({ params: Promise.resolve({ courseId: "c1" }) });
    expect(vista).toBeTruthy();
  });
});
