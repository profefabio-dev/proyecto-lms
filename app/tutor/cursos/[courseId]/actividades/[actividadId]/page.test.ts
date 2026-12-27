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

vi.mock("@/lib/supabase/storage", () => ({
  crearUrlDescarga: vi.fn().mockResolvedValue("https://signed.test/entrega.pdf"),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    actividades: { findUnique: vi.fn() },
    courseUsers: { findMany: vi.fn() },
  },
}));

import RevisarActividadPage from "./page";
import { createClient } from "@/lib/supabase/server";
import { crearUrlDescarga } from "@/lib/supabase/storage";
import { prisma } from "@/lib/prisma";

describe("RevisarActividadPage — seguridad y carga de entregas del Tutor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirige a /login si no hay sesión", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    await expect(
      RevisarActividadPage({ params: Promise.resolve({ courseId: "c1", actividadId: "a1" }) })
    ).rejects.toThrow("REDIRECT:/login");
  });

  it("responde 404 si la actividad pertenece a otro tutor (Regla 9)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: "TUTOR",
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "a1",
      courseId: "c1",
      titulo: "Taller ajeno",
      course: { id: "c1", titulo: "Curso ajeno", tutorId: "otro-tutor" },
      entregas: [],
    });

    await expect(
      RevisarActividadPage({ params: Promise.resolve({ courseId: "c1", actividadId: "a1" }) })
    ).rejects.toThrow("NOT_FOUND");
  });

  it("carga entregas, genera URL firmada y lista estudiantes sin entregar para el dueño", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      nombre: "Fabio",
      apellido: "Aguirre",
      rol: "TUTOR",
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "a1",
      courseId: "c1",
      titulo: "Taller LED",
      descripcion: "Foto del circuito",
      instrucciones: "Sube la foto clara.",
      puntajeMaximo: 100,
      tipoEntrega: "AMBOS",
      fechaLimite: new Date("2026-12-19T23:59:00Z"),
      fechaCierre: null,
      course: { id: "c1", titulo: "Robótica 7A", tutorId: "tutor-1" },
      entregas: [
        {
          id: "ent-1",
          userId: "e1",
          texto: "Adjunto mi foto",
          archivo: "entregas/e1.pdf",
          nombreArchivo: "circuito.pdf",
          entregadaEn: new Date("2026-12-20T12:00:00Z"),
          nota: null,
          retroalimentacion: null,
          user: { nombre: "Sofía", apellido: "Muñoz" },
        },
      ],
    });
    (prisma.courseUsers.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "cu1", userId: "e1", user: { nombre: "Sofía", apellido: "Muñoz" } },
      { id: "cu2", userId: "e2", user: { nombre: "Mateo", apellido: "Silva" } },
    ]);

    const vista = await RevisarActividadPage({
      params: Promise.resolve({ courseId: "c1", actividadId: "a1" }),
    });

    expect(vista).toBeTruthy();
    expect(crearUrlDescarga).toHaveBeenCalledWith("entregas/e1.pdf", 300);
  });
});
