import { beforeEach, describe, expect, it, vi } from "vitest";
import { Rol } from "@prisma/client";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    actividades: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { editarActividad } from "./edit-activity";

function crearForm(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("editarActividad (US73)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza a un usuario sin sesión y devuelve los valores escritos (Reglas 9 y 22)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    const res = await editarActividad(
      null,
      crearForm({
        actividadId: "act-1",
        titulo: "Taller de algoritmos",
        instrucciones: "Describe paso a paso cómo funciona el semáforo.",
        puntajeMaximo: "100",
        tipoEntrega: "AMBOS",
      })
    );

    expect(res).toMatchObject({
      success: false,
      valores: {
        titulo: "Taller de algoritmos",
        instrucciones: "Describe paso a paso cómo funciona el semáforo.",
      },
    });
  });

  it("rechaza a un estudiante que intente editar una actividad", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-est" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "est-1",
      rol: Rol.ESTUDIANTE,
    });

    const res = await editarActividad(
      null,
      crearForm({
        actividadId: "act-1",
        titulo: "Taller nuevo",
        instrucciones: "Instrucciones válidas para la actividad.",
        puntajeMaximo: "50",
        tipoEntrega: "SOLO_TEXTO",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Solo un tutor puede editar actividades.",
    });
  });

  it("rechaza editar una actividad de un curso que pertenece a otro tutor", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "act-1",
      courseId: "c1",
      course: { tutorId: "otro-tutor" },
    });

    const res = await editarActividad(
      null,
      crearForm({
        actividadId: "act-1",
        titulo: "Taller ajeno",
        instrucciones: "Instrucciones válidas para probar pertenencia.",
        puntajeMaximo: "100",
        tipoEntrega: "AMBOS",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Esta actividad no existe o no te pertenece.",
    });
  });

  it("valida puntaje máximo y longitud mínima de instrucciones devolviendo valores", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });

    const res = await editarActividad(
      null,
      crearForm({
        actividadId: "act-1",
        titulo: "Taller corto",
        instrucciones: "Corto",
        puntajeMaximo: "100",
        tipoEntrega: "AMBOS",
      })
    );

    expect(res).toMatchObject({
      success: false,
      valores: { titulo: "Taller corto", instrucciones: "Corto" },
    });
  });

  it("guarda los cambios de la tarea y revalida las rutas del tutor y del estudiante", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.actividades.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "act-1",
      courseId: "c1",
      course: { tutorId: "tutor-1" },
    });

    const res = await editarActividad(
      null,
      crearForm({
        actividadId: "act-1",
        titulo: "Proyecto circuito LED",
        descripcion: "Foto del montaje terminado",
        instrucciones: "Sube una foto clara del circuito encendido y explica los componentes.",
        puntajeMaximo: "50",
        tipoEntrega: "SOLO_ARCHIVO",
      })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.actividades.update).toHaveBeenCalledWith({
      where: { id: "act-1" },
      data: {
        titulo: "Proyecto circuito LED",
        descripcion: "Foto del montaje terminado",
        instrucciones: "Sube una foto clara del circuito encendido y explica los componentes.",
        puntajeMaximo: 50,
        tipoEntrega: "SOLO_ARCHIVO",
      },
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1/actividades/act-1");
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1");
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1/estudio");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/c1");
  });
});
