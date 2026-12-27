import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  getUserMock,
  findUniqueUserMock,
  findUniquePerfilMock,
  upsertPerfilMock,
  updatePerfilMock,
  subirFotoMock,
  eliminarFotoMock,
  revalidatePathMock,
} = vi.hoisted(() => ({
  getUserMock: vi.fn(),
  findUniqueUserMock: vi.fn(),
  findUniquePerfilMock: vi.fn(),
  upsertPerfilMock: vi.fn(),
  updatePerfilMock: vi.fn(),
  subirFotoMock: vi.fn(),
  eliminarFotoMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: revalidatePathMock,
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { getUser: getUserMock },
  }),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: findUniqueUserMock },
    perfilesTutor: {
      findUnique: findUniquePerfilMock,
      upsert: upsertPerfilMock,
      update: updatePerfilMock,
    },
  },
}));

vi.mock("@/lib/supabase/storage", async (importOriginal) => {
  const real = await importOriginal<typeof import("@/lib/supabase/storage")>();
  return {
    ...real,
    subirFotoPerfilTutorAStorage: subirFotoMock,
    eliminarImagenCursoDeStorage: eliminarFotoMock,
  };
});

import {
  actualizarFotoPerfilTutor,
  guardarPerfilTutor,
  quitarFotoPerfilTutor,
} from "./tutor-profile";

function mockTutor(rol: string = "TUTOR") {
  getUserMock.mockResolvedValue({ data: { user: { id: "auth-t1" } } });
  findUniqueUserMock.mockResolvedValue({ id: "tutor-1", rol });
}

describe("lib/actions/tutor-profile (US33)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza a un ESTUDIANTE o visitante sin sesión sin tocar BD ni Storage", async () => {
    getUserMock.mockResolvedValue({ data: { user: null } });
    const resAnon = await guardarPerfilTutor(null, new FormData());
    expect(resAnon.success).toBe(false);

    mockTutor("ESTUDIANTE");
    const resEst = await guardarPerfilTutor(null, new FormData());
    expect(resEst.success).toBe(false);
    expect(upsertPerfilMock).not.toHaveBeenCalled();
    expect(subirFotoMock).not.toHaveBeenCalled();
  });

  it("rechaza enlaces inseguros en redes sociales (solo https://)", async () => {
    mockTutor("TUTOR");
    const fd = new FormData();
    fd.set("titular", "Docente de Robótica");
    fd.set(
      "redesSocialesJson",
      JSON.stringify([{ plataforma: "web", url: "javascript:alert(1)" }])
    );

    const res = await guardarPerfilTutor(null, fd);
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.error).toContain("https://");
    }
    expect(upsertPerfilMock).not.toHaveBeenCalled();
  });

  it("guarda hoja de vida completa con upsert y revalida rutas del tutor y estudiante", async () => {
    mockTutor("TUTOR");
    upsertPerfilMock.mockResolvedValue({ id: "perfil-1" });

    const fd = new FormData();
    fd.set("titular", "Licenciado en Tecnología");
    fd.set("mensajeMotivador", "Cada error es un paso hacia un gran proyecto.");
    fd.set("biografia", "Apasionado por enseñar programación y robótica.");
    fd.set("visibleParaEstudiantes", "true");
    fd.set(
      "formacionJson",
      JSON.stringify([{ titulo: "Licenciatura", institucion: "Univalle", anio: "2018" }])
    );
    fd.set("interesesJson", JSON.stringify(["Robótica", "Ajedrez"]));
    fd.set(
      "redesSocialesJson",
      JSON.stringify([{ plataforma: "youtube", url: "https://youtube.com/@profefabio" }])
    );

    const res = await guardarPerfilTutor(null, fd);
    expect(res).toMatchObject({ success: true });
    expect(upsertPerfilMock).toHaveBeenCalledTimes(1);
    expect(revalidatePathMock).toHaveBeenCalledWith("/tutor/perfil");
    expect(revalidatePathMock).toHaveBeenCalledWith("/estudiante/cursos", "layout");
  });

  it("rechaza fotos con formato inválido o mayores a 2 MB sin tocar Storage", async () => {
    mockTutor("TUTOR");

    const fdPdf = new FormData();
    fdPdf.set("foto", new File(["pdf"], "hv.pdf", { type: "application/pdf" }));
    const r1 = await actualizarFotoPerfilTutor(fdPdf);
    expect(r1.success).toBe(false);
    expect(subirFotoMock).not.toHaveBeenCalled();

    const fdGrande = new FormData();
    const grande = new Uint8Array(2 * 1024 * 1024 + 10);
    fdGrande.set("foto", new File([grande], "enorme.jpg", { type: "image/jpeg" }));
    const r2 = await actualizarFotoPerfilTutor(fdGrande);
    expect(r2.success).toBe(false);
    expect(subirFotoMock).not.toHaveBeenCalled();
  });

  it("sube foto válida, borra la foto anterior y hace rollback si falla BD", async () => {
    mockTutor("TUTOR");
    findUniquePerfilMock.mockResolvedValue({
      fotoUrl:
        "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/perfiles/tutor-1/vieja.jpg",
    });
    subirFotoMock.mockResolvedValue({
      path: "perfiles/tutor-1/nueva.webp",
      url: "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/perfiles/tutor-1/nueva.webp",
    });
    upsertPerfilMock.mockResolvedValue({ id: "perfil-1" });

    const fd = new FormData();
    fd.set("foto", new File(["img"], "avatar.webp", { type: "image/webp" }));
    const ok = await actualizarFotoPerfilTutor(fd);
    expect(ok).toMatchObject({ success: true });
    expect(eliminarFotoMock).toHaveBeenCalledWith("perfiles/tutor-1/vieja.jpg");

    // Caso de fallo en BD: debe borrar la nueva imagen recién subida (rollback)
    vi.clearAllMocks();
    mockTutor("TUTOR");
    findUniquePerfilMock.mockResolvedValue(null);
    subirFotoMock.mockResolvedValue({
      path: "perfiles/tutor-1/huerfana.png",
      url: "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/perfiles/tutor-1/huerfana.png",
    });
    upsertPerfilMock.mockRejectedValue(new Error("fallo db"));

    const fdFail = new FormData();
    fdFail.set("foto", new File(["img"], "avatar.png", { type: "image/png" }));
    const fail = await actualizarFotoPerfilTutor(fdFail);
    expect(fail.success).toBe(false);
    expect(eliminarFotoMock).toHaveBeenCalledWith("perfiles/tutor-1/huerfana.png");
  });

  it("quitarFotoPerfilTutor limpia fotoUrl y elimina el archivo del bucket", async () => {
    mockTutor("TUTOR");
    findUniquePerfilMock.mockResolvedValue({
      fotoUrl:
        "https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/perfiles/tutor-1/actual.png",
    });
    updatePerfilMock.mockResolvedValue({ id: "perfil-1" });

    const res = await quitarFotoPerfilTutor();
    expect(res).toMatchObject({ success: true, fotoUrl: null });
    expect(updatePerfilMock).toHaveBeenCalledWith({
      where: { userId: "tutor-1" },
      data: { fotoUrl: null },
    });
    expect(eliminarFotoMock).toHaveBeenCalledWith("perfiles/tutor-1/actual.png");
  });
});
