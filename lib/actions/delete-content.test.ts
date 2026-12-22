/**
 * US61 (22/12/2026) — eliminar una lección.
 *
 * Lo que se prueba es sobre todo quién puede: una lección la borra el dueño
 * de su curso y nadie más. Y que lo que cuelga de ella —documentos y
 * vistas— se va en la misma transacción, porque si quedara una vista
 * apuntando a una lección que ya no existe, el avance del estudiante se
 * calcularía sobre algo que no está.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { eliminarContenido } from "./delete-content";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { eliminarDocumentoDeStorage } from "@/lib/supabase/storage";

vi.mock("@/lib/supabase/server");
vi.mock("@/lib/supabase/storage", () => ({
  eliminarDocumentoDeStorage: vi.fn().mockResolvedValue(undefined),
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    contents: { findUnique: vi.fn(), delete: vi.fn() },
    contentViews: { deleteMany: vi.fn() },
    documents: { deleteMany: vi.fn() },
    $transaction: vi.fn().mockResolvedValue([]),
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

function formData(contentId: string) {
  const fd = new FormData();
  fd.append("contentId", contentId);
  return fd;
}

function contenido(extra: Record<string, unknown> = {}) {
  return {
    id: "contenido-1",
    courseId: "curso-1",
    course: { id: "curso-1", tutorId: "tutor-1" },
    documentos: [],
    _count: { vistos: 0 },
    ...extra,
  };
}

function mockSesionTutor(id = "tutor-1") {
  vi.mocked(createClient).mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
  } as never);
  vi.mocked(prisma.users.findUnique).mockResolvedValue({ id, rol: "TUTOR" } as never);
}

describe("eliminarContenido (US61)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(prisma.$transaction).mockResolvedValue([] as never);
  });

  it("rechaza si no hay sesión", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
    } as never);

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza si el usuario no es tutor", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }) },
    } as never);
    vi.mocked(prisma.users.findUnique).mockResolvedValue({ id: "u1", rol: "ESTUDIANTE" } as never);

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza si la lección no existe", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(null);

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("NO deja borrar la lección de un curso de otro tutor", async () => {
    // La comprobación que sostiene la historia: con el id basta para pedirlo,
    // así que lo que lo impide es esto y nada más.
    mockSesionTutor("tutor-1");
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(
      contenido({ course: { id: "curso-1", tutorId: "OTRO-tutor" } }) as never
    );

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(false);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("borra la lección con sus vistas y sus documentos, en una sola transacción", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(
      contenido({ documentos: [{ archivo: "ruta/uno.pdf" }], _count: { vistos: 3 } }) as never
    );

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r).toEqual({ success: true, vistasBorradas: 3 });
    expect(prisma.contentViews.deleteMany).toHaveBeenCalledWith({
      where: { contentId: "contenido-1" },
    });
    expect(prisma.documents.deleteMany).toHaveBeenCalledWith({
      where: { contentId: "contenido-1" },
    });
    expect(prisma.contents.delete).toHaveBeenCalledWith({ where: { id: "contenido-1" } });
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
  });

  it("borra los archivos de Storage DESPUÉS de la base, y nunca antes", async () => {
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(
      contenido({ documentos: [{ archivo: "ruta/uno.pdf" }] }) as never
    );
    const orden: string[] = [];
    vi.mocked(prisma.$transaction).mockImplementation((async () => {
      orden.push("base");
      return [];
    }) as never);
    vi.mocked(eliminarDocumentoDeStorage).mockImplementation((async () => {
      orden.push("storage");
    }) as never);

    await eliminarContenido(null, formData("contenido-1"));

    expect(orden).toEqual(["base", "storage"]);
  });

  it("si falla la base de datos, no toca Storage", async () => {
    // Al revés sería lo caro: archivos borrados de una lección que sigue ahí.
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(
      contenido({ documentos: [{ archivo: "ruta/uno.pdf" }] }) as never
    );
    vi.mocked(prisma.$transaction).mockRejectedValue(new Error("se cayó la base") as never);

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(false);
    expect(eliminarDocumentoDeStorage).not.toHaveBeenCalled();
  });

  it("un archivo que no se pudo borrar NO deshace la eliminación", async () => {
    // Queda huérfano en Storage, que es un desperdicio y no un dato roto.
    mockSesionTutor();
    vi.mocked(prisma.contents.findUnique).mockResolvedValue(
      contenido({ documentos: [{ archivo: "ruta/uno.pdf" }] }) as never
    );
    vi.mocked(eliminarDocumentoDeStorage).mockRejectedValue(new Error("storage caído") as never);

    const r = await eliminarContenido(null, formData("contenido-1"));

    expect(r.success).toBe(true);
  });
});
