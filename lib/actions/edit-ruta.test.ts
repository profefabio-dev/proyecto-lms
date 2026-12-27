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
    rutas: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    rutaCursos: {
      update: vi.fn(),
    },
    $transaction: vi.fn(async (ops: Promise<unknown>[]) => Promise.all(ops)),
  },
}));

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { editarRuta, moverCursoEnRuta } from "./edit-ruta";

function crearForm(datos: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(datos)) {
    fd.set(k, v);
  }
  return fd;
}

describe("editarRuta y moverCursoEnRuta (US78)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza editar ruta sin sesión y devuelve los valores escritos (Reglas 9 y 22)", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    });

    const res = await editarRuta(
      null,
      crearForm({
        rutaId: "r1",
        titulo: "Ruta STEAM 7°",
        descripcion: "De lógica básica hasta robótica escolar.",
      })
    );

    expect(res).toMatchObject({
      success: false,
      valores: {
        titulo: "Ruta STEAM 7°",
        descripcion: "De lógica básica hasta robótica escolar.",
      },
    });
  });

  it("rechaza editar una ruta que pertenece a otro tutor", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.rutas.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "r1",
      tutorId: "otro-tutor",
    });

    const res = await editarRuta(
      null,
      crearForm({
        rutaId: "r1",
        titulo: "Ruta ajena",
        descripcion: "Descripción suficientemente larga para pasar validación.",
      })
    );

    expect(res).toMatchObject({
      success: false,
      error: "Esta ruta no existe o no te pertenece.",
    });
  });

  it("actualiza título y descripción de la ruta del tutor y revalida vistas", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.rutas.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "r1",
      tutorId: "tutor-1",
    });

    const res = await editarRuta(
      null,
      crearForm({
        rutaId: "r1",
        titulo: "Ruta Robótica y Programación",
        descripcion: "Recorrido completo desde Scratch hasta Arduino y sensores.",
      })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.rutas.update).toHaveBeenCalledWith({
      where: { id: "r1" },
      data: {
        titulo: "Ruta Robótica y Programación",
        descripcion: "Recorrido completo desde Scratch hasta Arduino y sensores.",
      },
    });
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/rutas/r1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/rutas/r1");
  });

  it("mueve un curso hacia arriba reindexando el orden en transacción", async () => {
    (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-t1" } } }) },
    });
    (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "tutor-1",
      rol: Rol.TUTOR,
    });
    (prisma.rutas.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "r1",
      tutorId: "tutor-1",
      cursos: [
        { id: "rc1", courseId: "c1", orden: 0 },
        { id: "rc2", courseId: "c2", orden: 1 },
        { id: "rc3", courseId: "c3", orden: 2 },
      ],
    });

    const res = await moverCursoEnRuta(
      null,
      crearForm({ rutaId: "r1", courseId: "c2", direccion: "arriba" })
    );

    expect(res).toEqual({ success: true });
    expect(prisma.rutaCursos.update).toHaveBeenNthCalledWith(1, {
      where: { id: "rc2" },
      data: { orden: 0 },
    });
    expect(prisma.rutaCursos.update).toHaveBeenNthCalledWith(2, {
      where: { id: "rc1" },
      data: { orden: 1 },
    });
    expect(prisma.rutaCursos.update).toHaveBeenNthCalledWith(3, {
      where: { id: "rc3" },
      data: { orden: 2 },
    });
  });
});
