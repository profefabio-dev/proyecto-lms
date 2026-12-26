/**
 * US58 / US65 — pruebas de `cambiarPortadaCurso` (biblioteca + subida propia).
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: {
      findUnique: vi.fn(),
    },
    courses: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock("@/lib/supabase/storage", async (importOriginal) => {
  const real = await importOriginal<typeof import("@/lib/supabase/storage")>();
  return {
    ...real,
    subirImagenCursoAStorage: vi.fn(),
    eliminarImagenCursoDeStorage: vi.fn(),
  };
});

import { cambiarPortadaCurso } from "./set-course-cover";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import {
  eliminarImagenCursoDeStorage,
  subirImagenCursoAStorage,
} from "@/lib/supabase/storage";

function mockSesion(authId: string | null) {
  (createClient as any).mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({
        data: { user: authId ? { id: authId } : null },
      }),
    },
  });
}

function formCon(campos: Record<string, string | File>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(campos)) {
    fd.append(k, v);
  }
  return fd;
}

describe("cambiarPortadaCurso (US58 / US65)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza si no hay sesión activa", async () => {
    mockSesion(null);
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", portadaBiblioteca: "robotica" })
    );
    expect(res).toMatchObject({ success: false });
  });

  it("rechaza si el usuario no es TUTOR", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "u1", rol: "ESTUDIANTE" });

    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", portadaBiblioteca: "robotica" })
    );
    expect(res).toMatchObject({ success: false });
  });

  it("rechaza cambiar la portada de un curso ajeno SIN subir archivos a Storage", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "otro-tutor" });

    const archivo = new File(["img"], "portada.png", { type: "image/png" });
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", imagenArchivo: archivo })
    );

    expect(res).toMatchObject({ success: false });
    expect(subirImagenCursoAStorage).not.toHaveBeenCalled();
    expect(prisma.courses.update).not.toHaveBeenCalled();
  });

  it("guarda una portada válida de la biblioteca y revalida las rutas clave", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });
    (prisma.courses.update as any).mockResolvedValue({ id: "c1" });

    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", portadaBiblioteca: "desarrollo-web" })
    );

    expect(res).toEqual({ success: true, imagen: "/portadas/desarrollo-web.svg" });
    expect(prisma.courses.update).toHaveBeenCalledWith({
      where: { id: "c1" },
      data: { imagen: "/portadas/desarrollo-web.svg" },
    });
    expect(revalidatePath).toHaveBeenCalledWith("/");
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/c1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante");
  });

  // 26/12/2026: hasta hoy cada cambio de portada dejaba el archivo anterior
  // en el bucket para siempre.
  it("borra la portada anterior si era una imagen que subimos nosotros", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({
      tutorId: "tutor-1",
      imagen:
        "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/vieja-portada.png",
    });
    (prisma.courses.update as any).mockResolvedValue({ id: "c1" });

    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", portadaBiblioteca: "desarrollo-web" })
    );

    expect(res.success).toBe(true);
    expect(eliminarImagenCursoDeStorage).toHaveBeenCalledWith("vieja-portada.png");
  });

  // Equivocarse hacia este lado deja un archivo de mas; hacia el otro, borra
  // la portada de otro curso o un documento.
  it("NO borra nada si la portada anterior era de la biblioteca o una URL externa", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.update as any).mockResolvedValue({ id: "c1" });

    for (const anterior of [
      "/portadas/robotica.svg",
      "https://images.unsplash.com/photo-123",
      null,
    ]) {
      (prisma.courses.findUnique as any).mockResolvedValue({
        tutorId: "tutor-1",
        imagen: anterior,
      });

      await cambiarPortadaCurso(
        null,
        formCon({ courseId: "c1", portadaBiblioteca: "desarrollo-web" })
      );
    }

    expect(eliminarImagenCursoDeStorage).not.toHaveBeenCalled();
  });

  // Un borrado fallido no puede decirle al docente que su cambio no se
  // guardo, porque si se guardo.
  it("si falla el borrado de la anterior, el cambio sigue siendo un exito", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({
      tutorId: "tutor-1",
      imagen:
        "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/vieja-portada.png",
    });
    (prisma.courses.update as any).mockResolvedValue({ id: "c1" });
    (eliminarImagenCursoDeStorage as any).mockRejectedValueOnce(new Error("storage caido"));

    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", portadaBiblioteca: "desarrollo-web" })
    );

    expect(res.success).toBe(true);
  });

  it("rechaza una URL externa libre en portadaBiblioteca", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });

    const res = await cambiarPortadaCurso(
      null,
      formCon({
        courseId: "c1",
        portadaBiblioteca: "https://externo.ejemplo.com/maliciosa.jpg",
      })
    );

    expect(res).toMatchObject({ success: false });
    expect(prisma.courses.update).not.toHaveBeenCalled();
  });

  it("sube una imagen propia válida (JPG/PNG/WEBP <= 5 MB) a Storage y actualiza el curso", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });
    (subirImagenCursoAStorage as any).mockResolvedValue({
      path: "uuid-portada.webp",
      url: "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/uuid-portada.webp",
    });
    (prisma.courses.update as any).mockResolvedValue({ id: "c1" });

    const archivo = new File(["contenido-webp"], "mi-portada.webp", { type: "image/webp" });
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", imagenArchivo: archivo })
    );

    expect(res).toEqual({
      success: true,
      imagen:
        "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/uuid-portada.webp",
    });
    expect(subirImagenCursoAStorage).toHaveBeenCalledWith(archivo);
    expect(prisma.courses.update).toHaveBeenCalledWith({
      where: { id: "c1" },
      data: {
        imagen:
          "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/uuid-portada.webp",
      },
    });
  });

  it("rechaza tipos de archivo no permitidos sin tocar Storage", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });

    const archivo = new File(["<svg/>"], "truco.svg", { type: "image/svg+xml" });
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", imagenArchivo: archivo })
    );

    expect(res).toMatchObject({ success: false });
    expect(subirImagenCursoAStorage).not.toHaveBeenCalled();
  });

  it("rechaza imágenes que superan 5 MB sin tocar Storage", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });

    const grande = new File([new Uint8Array(5 * 1024 * 1024 + 1)], "enorme.jpg", {
      type: "image/jpeg",
    });
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", imagenArchivo: grande })
    );

    expect(res).toMatchObject({ success: false });
    expect(subirImagenCursoAStorage).not.toHaveBeenCalled();
  });

  it("borra el archivo recién subido de Storage si falla el guardado en base de datos", async () => {
    mockSesion("auth-1");
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol: "TUTOR" });
    (prisma.courses.findUnique as any).mockResolvedValue({ tutorId: "tutor-1" });
    (subirImagenCursoAStorage as any).mockResolvedValue({
      path: "uuid-huerfana.png",
      url: "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/uuid-huerfana.png",
    });
    (prisma.courses.update as any).mockRejectedValue(new Error("fallo db"));

    const archivo = new File(["img"], "portada.png", { type: "image/png" });
    const res = await cambiarPortadaCurso(
      null,
      formCon({ courseId: "c1", imagenArchivo: archivo })
    );

    expect(res).toMatchObject({ success: false });
    expect(eliminarImagenCursoDeStorage).toHaveBeenCalledWith("uuid-huerfana.png");
  });
});
