import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { getUserMock } = vi.hoisted(() => ({
  getUserMock: vi.fn(),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: { getUser: getUserMock },
  }),
}));

import { middleware } from "./middleware";

describe("middleware — acceso a rutas públicas y protegidas", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://ejemplo.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key";
    getUserMock.mockResolvedValue({ data: { user: null } });
  });

  it("permite visitar la portada pública (/) y /login sin sesión", async () => {
    const resHome = await middleware(new NextRequest("http://localhost:3005/"));
    const resLogin = await middleware(new NextRequest("http://localhost:3005/login"));

    expect(resHome.status).toBe(200);
    expect(resHome.headers.get("location")).toBeNull();
    expect(resLogin.status).toBe(200);
    expect(resLogin.headers.get("location")).toBeNull();
  });

  it("redirige a /login todas las rutas privadas de los 4 roles cuando no hay sesión", async () => {
    for (const ruta of ["/tutor", "/estudiante", "/admin", "/superadmin", "/dashboard"]) {
      const res = await middleware(new NextRequest(`http://localhost:3005${ruta}`));
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe("http://localhost:3005/login");
    }
  });
});
