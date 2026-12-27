import { beforeEach, describe, expect, it, vi } from "vitest";

const { redirectMock, getUserMock, findUniqueUserMock, findUniquePerfilMock } = vi.hoisted(() => ({
  redirectMock: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
  getUserMock: vi.fn(),
  findUniqueUserMock: vi.fn(),
  findUniquePerfilMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect: redirectMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { getUser: getUserMock },
  }),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: findUniqueUserMock },
    perfilesTutor: { findUnique: findUniquePerfilMock },
  },
}));

import TutorPerfilPage from "./page";

describe("TutorPerfilPage (/tutor/perfil, US33)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login si no hay sesión", async () => {
    getUserMock.mockResolvedValue({ data: { user: null } });

    await expect(TutorPerfilPage()).rejects.toThrow("REDIRECT:/login");
    expect(findUniquePerfilMock).not.toHaveBeenCalled();
  });

  it("redirige a /login si entra un estudiante o administrador", async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: "auth-e1" } } });
    findUniqueUserMock.mockResolvedValue({ id: "u1", rol: "ESTUDIANTE" });

    await expect(TutorPerfilPage()).rejects.toThrow("REDIRECT:/login");
    expect(findUniquePerfilMock).not.toHaveBeenCalled();
  });

  it("consulta únicamente el perfil del tutor autenticado", async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: "auth-t1" } } });
    findUniqueUserMock.mockResolvedValue({
      id: "tutor-1",
      nombre: "Fabio",
      apellido: "Aguirre",
      rol: "TUTOR",
    });
    findUniquePerfilMock.mockResolvedValue(null);

    const vista = await TutorPerfilPage();
    expect(vista).toBeTruthy();
    expect(findUniquePerfilMock).toHaveBeenCalledWith({
      where: { userId: "tutor-1" },
    });
  });
});
