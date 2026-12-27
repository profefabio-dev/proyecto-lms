import { beforeEach, describe, expect, it, vi } from "vitest";

const { redirectMock, notFoundMock, getUserMock, findUniqueUserMock } = vi.hoisted(() => ({
  redirectMock: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
  notFoundMock: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  getUserMock: vi.fn(),
  findUniqueUserMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect: redirectMock,
  notFound: notFoundMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { getUser: getUserMock },
  }),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: findUniqueUserMock },
    courses: { findUnique: vi.fn() },
    rutas: { findUnique: vi.fn() },
  },
}));

import AdminPage from "@/app/admin/page";
import SeguimientoPage from "@/app/tutor/cursos/[courseId]/seguimiento/page";
import RutaTutorPage from "@/app/tutor/rutas/[rutaId]/page";
import SuperadminPage from "@/app/superadmin/page";

/**
 * Pruebas integrales de aislamiento entre los 4 roles (27/12/2026):
 * garantizan que ninguna pantalla administrativa o docente permita la entrada
 * sin sesión o con un rol distinto al autorizado (Regla 9).
 */
describe("Aislamiento de acceso entre los 4 roles (Superadmin, Admin, Tutor, Estudiante)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login en AdminPage, SuperadminPage, SeguimientoPage y RutaTutorPage sin sesión", async () => {
    getUserMock.mockResolvedValue({ data: { user: null } });

    await expect(AdminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(SuperadminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(
      SeguimientoPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("REDIRECT:/login");
    await expect(
      RutaTutorPage({ params: Promise.resolve({ rutaId: "r1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("bloquea a un ESTUDIANTE en /superadmin, /admin, /seguimiento y /tutor/rutas/[rutaId]", async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: "auth-est" } } });
    findUniqueUserMock.mockResolvedValue({
      id: "u-est",
      rol: "ESTUDIANTE",
      espacioId: null,
    });

    await expect(SuperadminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(AdminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(
      SeguimientoPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("REDIRECT:/login");
    await expect(
      RutaTutorPage({ params: Promise.resolve({ rutaId: "r1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("bloquea a un TUTOR en /superadmin y /admin", async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: "auth-tut" } } });
    findUniqueUserMock.mockResolvedValue({
      id: "u-tut",
      rol: "TUTOR",
      espacioId: "esp-1",
    });

    await expect(SuperadminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(AdminPage()).rejects.toThrow("REDIRECT:/login");
  });

  it("bloquea a un ADMINISTRADOR sin espacioId en /admin y en rutas exclusivas de SUPERADMIN o TUTOR", async () => {
    getUserMock.mockResolvedValue({ data: { user: { id: "auth-adm" } } });
    findUniqueUserMock.mockResolvedValue({
      id: "u-adm",
      rol: "ADMINISTRADOR",
      espacioId: null,
    });

    await expect(AdminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(SuperadminPage()).rejects.toThrow("REDIRECT:/login");
    await expect(
      SeguimientoPage({ params: Promise.resolve({ courseId: "c1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });
});
