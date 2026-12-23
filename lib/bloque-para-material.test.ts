import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    secciones: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
    },
  },
}));

import { prisma } from "@/lib/prisma";
import { TITULO_PRIMER_BLOQUE, resolverBloqueDelMaterial } from "./bloque-para-material";
import { esColorBloque, esIconoBloque } from "./bloques";

const secciones = prisma.secciones as unknown as {
  findUnique: ReturnType<typeof vi.fn>;
  findFirst: ReturnType<typeof vi.fn>;
  create: ReturnType<typeof vi.fn>;
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("cuando el docente eligió un bloque", () => {
  it("lo usa si es de ese curso", async () => {
    secciones.findUnique.mockResolvedValue({ id: "b1", courseId: "c1" });

    await expect(resolverBloqueDelMaterial("c1", "b1")).resolves.toEqual({
      ok: true,
      seccionId: "b1",
    });
    expect(secciones.create).not.toHaveBeenCalled();
  });

  // La parte que un formulario sí puede falsear: mandar el id de un bloque
  // de otro curso, que sí existe.
  it("rechaza un bloque de otro curso", async () => {
    secciones.findUnique.mockResolvedValue({ id: "b9", courseId: "OTRO" });

    const r = await resolverBloqueDelMaterial("c1", "b9");

    expect(r.ok).toBe(false);
    expect(secciones.create).not.toHaveBeenCalled();
  });

  it("rechaza un bloque que no existe, con el mismo mensaje", async () => {
    secciones.findUnique.mockResolvedValue(null);

    const inexistente = await resolverBloqueDelMaterial("c1", "fantasma");
    secciones.findUnique.mockResolvedValue({ id: "b9", courseId: "OTRO" });
    const ajeno = await resolverBloqueDelMaterial("c1", "b9");

    expect(inexistente).toEqual(ajeno);
  });
});

describe("cuando no eligió nada", () => {
  it("una cadena vacía cuenta como no haber elegido", async () => {
    secciones.findFirst.mockResolvedValueOnce({ id: "actual" });

    await expect(resolverBloqueDelMaterial("c1", "")).resolves.toEqual({
      ok: true,
      seccionId: "actual",
    });
    expect(secciones.findUnique).not.toHaveBeenCalled();
  });

  it("espacios en blanco también", async () => {
    secciones.findFirst.mockResolvedValueOnce({ id: "actual" });

    await expect(resolverBloqueDelMaterial("c1", "   ")).resolves.toEqual({
      ok: true,
      seccionId: "actual",
    });
  });

  it("prefiere el bloque marcado como actual", async () => {
    secciones.findFirst.mockResolvedValueOnce({ id: "elDeLaSemana" });

    const r = await resolverBloqueDelMaterial("c1");

    expect(r).toEqual({ ok: true, seccionId: "elDeLaSemana" });
    expect(secciones.findFirst).toHaveBeenCalledTimes(1);
    expect(secciones.findFirst.mock.calls[0][0].where).toEqual({
      courseId: "c1",
      esActual: true,
    });
  });

  it("si ninguno está marcado, toma el primero por orden", async () => {
    secciones.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: "elPrimero" });

    const r = await resolverBloqueDelMaterial("c1");

    expect(r).toEqual({ ok: true, seccionId: "elPrimero" });
    expect(secciones.findFirst.mock.calls[1][0].orderBy).toEqual({ orden: "asc" });
    expect(secciones.create).not.toHaveBeenCalled();
  });
});

describe("cuando el curso todavía no tiene bloques", () => {
  beforeEach(() => {
    secciones.findFirst.mockResolvedValue(null);
    secciones.create.mockResolvedValue({ id: "nuevo" });
  });

  it("crea el primero en vez de fallar", async () => {
    await expect(resolverBloqueDelMaterial("c1")).resolves.toEqual({
      ok: true,
      seccionId: "nuevo",
    });
    expect(secciones.create).toHaveBeenCalledTimes(1);
  });

  // Es el único bloque del curso: es donde está pasando la clase.
  it("lo crea marcado como actual y de primero", async () => {
    await resolverBloqueDelMaterial("c1");

    const datos = secciones.create.mock.calls[0][0].data;
    expect(datos.courseId).toBe("c1");
    expect(datos.titulo).toBe(TITULO_PRIMER_BLOQUE);
    expect(datos.esActual).toBe(true);
    expect(datos.orden).toBe(0);
  });

  it("nace con un color y un icono de la paleta, no en blanco", async () => {
    await resolverBloqueDelMaterial("c1");

    const datos = secciones.create.mock.calls[0][0].data;
    expect(esColorBloque(datos.color)).toBe(true);
    expect(esIconoBloque(datos.icono)).toBe(true);
  });
});
