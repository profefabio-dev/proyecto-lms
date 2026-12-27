import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

const txMock = {
  secciones: { create: vi.fn(), update: vi.fn() },
  contents: { create: vi.fn() },
  actividades: { create: vi.fn() },
  quizzes: { create: vi.fn() },
  preguntasQuiz: { create: vi.fn() },
  opcionesQuiz: { create: vi.fn() },
  glosario: { create: vi.fn() },
};

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), findMany: vi.fn() },
    contents: { findMany: vi.fn() },
    actividades: { findFirst: vi.fn() },
    quizzes: { findFirst: vi.fn() },
    glosario: { findMany: vi.fn() },
    $transaction: vi.fn(async (cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock)),
  },
}));

import {
  insertarTemaBiblioteca,
  insertarVariosTemasBiblioteca,
} from "./insertar-tema-biblioteca";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

function mockTutor(tutorId = "tutor-1") {
  (createClient as ReturnType<typeof vi.fn>).mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: { id: "auth-1" } } }),
    },
  });
  (prisma.users.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
    id: tutorId,
    rol: "TUTOR",
  });
  (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
    id: "curso-1",
    tutorId: "tutor-1",
  });
}

describe("insertarTemaBiblioteca (US68)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTutor("tutor-1");
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    (prisma.contents.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    (prisma.actividades.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.quizzes.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.glosario.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    txMock.secciones.create.mockResolvedValue({
      id: "sec-nueva",
      titulo: "Python desde cero: variables y condicionales",
    });
    txMock.quizzes.create.mockResolvedValue({ id: "quiz-1" });
    txMock.preguntasQuiz.create.mockResolvedValue({ id: "preg-1" });
  });

  it("rechaza un tema inexistente en la biblioteca", async () => {
    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "no-existe",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza a un tutor que no es dueño del curso", async () => {
    mockTutor("otro-tutor");

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza insertar en un bloque destino que pertenece a otro curso", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "sec-ajena",
      titulo: "Ajena",
      courseId: "curso-ajeno",
    });

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
      seccionDestinoId: "sec-ajena",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("crea un bloque nuevo con sus lecciones, actividad, quiz y glosario sin duplicados", async () => {
    // El curso ya tiene "Variable" (en minúscula y sin tilde), así que no se debe duplicar.
    (prisma.glosario.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { termino: "variable" },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.seccionId).toBe("sec-nueva");
      expect(res.resumen.bloqueNuevo).toBe(true);
      expect(res.resumen.leccionesCreadas).toBe(2);
      expect(res.resumen.titulosLecciones).toHaveLength(2);
      expect(res.resumen.actividadCreada).toBe(true);
      expect(res.resumen.quizCreado).toBe(true);
      // El tema trae 3 términos; "Variable" ya existía, así que agrega 2.
      expect(res.resumen.terminosAgregados).toBe(2);
    }

    expect(txMock.secciones.create).toHaveBeenCalledTimes(1);
    expect(txMock.contents.create).toHaveBeenCalledTimes(2);
    expect(txMock.actividades.create).toHaveBeenCalledTimes(1);
    expect(txMock.quizzes.create).toHaveBeenCalledTimes(1);
    expect(txMock.glosario.create).toHaveBeenCalledTimes(2);
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1");
    expect(revalidatePath).toHaveBeenCalledWith("/estudiante/cursos/curso-1/glosario");
  });

  it("inserta dentro de un bloque existente sin crear bloque nuevo cuando se pasa seccionDestinoId", async () => {
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "sec-1",
      titulo: "Unidad 1",
      courseId: "curso-1",
    });

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
      seccionDestinoId: "sec-1",
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.bloqueNuevo).toBe(false);
      expect(res.resumen.bloqueTitulo).toBe("Unidad 1");
    }
    expect(txMock.secciones.create).not.toHaveBeenCalled();
  });

  it("inserta al comienzo (posicionBloque: 0) desplazando los bloques existentes", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Unidad 1", orden: 0 },
      { id: "sec-2", titulo: "Unidad 2", orden: 1 },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
      posicionBloque: 0,
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.numeroBloque).toBe(1);
      expect(res.resumen.ubicacionTexto).toContain("al comienzo");
    }
    expect(txMock.secciones.update).toHaveBeenCalledWith({
      where: { id: "sec-1" },
      data: { orden: 1 },
    });
    expect(txMock.secciones.update).toHaveBeenCalledWith({
      where: { id: "sec-2" },
      data: { orden: 2 },
    });
    expect(txMock.secciones.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ orden: 0 }),
      })
    );
  });

  it("inserta entre bloques existentes (posicionBloque: 1) dejando el nuevo como Bloque 02", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Unidad 1", orden: 0 },
      { id: "sec-2", titulo: "Unidad 2", orden: 1 },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
      posicionBloque: 1,
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.numeroBloque).toBe(2);
      expect(res.resumen.ubicacionTexto).toBe("como Tema 02");
    }
    expect(txMock.secciones.update).toHaveBeenCalledTimes(1);
    expect(txMock.secciones.update).toHaveBeenCalledWith({
      where: { id: "sec-2" },
      data: { orden: 2 },
    });
    expect(txMock.secciones.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ orden: 1 }),
      })
    );
  });

  it("impide duplicar un tema que ya existe como bloque en el curso", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Algoritmos y pensamiento paso a paso", orden: 0 },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "algoritmos-vida-diaria",
    });

    expect(res).toMatchObject({ success: false });
    if (!res.success) {
      expect(res.error).toContain("ya está incluido");
    }
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("impide duplicar un tema aunque se haya agregado antes dentro de otro bloque", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Unidad 1", orden: 0 },
    ]);
    (prisma.contents.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { titulo: "Variables: cajas con nombre para guardar información", orden: 0 },
      { titulo: "Ejemplo comentado: calculadora de aprobación en Python", orden: 1 },
    ]);

    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("permite insertar una selección parcial (solo 1 subtema y la evaluación, sin tarea ni glosario)", async () => {
    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
      seleccion: {
        indicesLecciones: [0],
        incluirActividad: false,
        incluirQuiz: true,
        incluirGlosario: false,
      },
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.leccionesCreadas).toBe(1);
      expect(res.resumen.actividadCreada).toBe(false);
      expect(res.resumen.quizCreado).toBe(true);
      expect(res.resumen.terminosAgregados).toBe(0);
    }
    expect(txMock.contents.create).toHaveBeenCalledTimes(1);
    expect(txMock.actividades.create).not.toHaveBeenCalled();
    expect(txMock.quizzes.create).toHaveBeenCalledTimes(1);
    expect(txMock.glosario.create).not.toHaveBeenCalled();
  });

  it("rechaza una selección vacía (sin subtemas, sin tarea y sin evaluación)", async () => {
    const res = await insertarTemaBiblioteca({
      courseId: "curso-1",
      temaId: "python-variables-condicionales",
      seleccion: {
        indicesLecciones: [],
        incluirActividad: false,
        incluirQuiz: false,
        incluirGlosario: false,
      },
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});

describe("insertarVariosTemasBiblioteca (Catálogo Amplio multi-selección)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTutor("tutor-1");
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    (prisma.contents.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    (prisma.actividades.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.quizzes.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    (prisma.glosario.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    let secCount = 0;
    txMock.secciones.create.mockImplementation(async ({ data }: { data: { titulo: string } }) => {
      secCount += 1;
      return { id: `sec-lote-${secCount}`, titulo: data.titulo };
    });
    txMock.quizzes.create.mockResolvedValue({ id: "quiz-lote" });
    txMock.preguntasQuiz.create.mockResolvedValue({ id: "preg-lote" });
  });

  it("inserta varios temas en una sola transacción y devuelve conteos reales", async () => {
    const res = await insertarVariosTemasBiblioteca({
      courseId: "curso-1",
      temaIds: ["algoritmos-vida-diaria", "python-variables-condicionales"],
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.temasInsertados).toHaveLength(2);
      expect(res.resumen.temasInsertados.map((t) => t.numeroBloque)).toEqual([1, 2]);
      expect(res.resumen.temasOmitidos).toEqual([]);
      expect(res.resumen.totalLecciones).toBeGreaterThanOrEqual(4);
    }
    expect(txMock.secciones.create).toHaveBeenCalledTimes(2);
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
  });

  it("omite automáticamente los temas que ya existen en el curso y solo inserta los nuevos", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Algoritmos y pensamiento paso a paso", orden: 0 },
    ]);

    const res = await insertarVariosTemasBiblioteca({
      courseId: "curso-1",
      temaIds: ["algoritmos-vida-diaria", "python-variables-condicionales"],
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.temasInsertados).toHaveLength(1);
      expect(res.resumen.temasInsertados[0].temaId).toBe("python-variables-condicionales");
      expect(res.resumen.temasInsertados[0].numeroBloque).toBe(2);
      expect(res.resumen.temasOmitidos).toEqual(["Algoritmos y pensamiento paso a paso"]);
    }
    expect(txMock.secciones.create).toHaveBeenCalledTimes(1);
  });

  it("desplaza los temas existentes cuando el tutor elige insertar el lote al comienzo", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Unidad existente", orden: 0 },
    ]);

    const res = await insertarVariosTemasBiblioteca({
      courseId: "curso-1",
      temaIds: ["algoritmos-vida-diaria", "python-variables-condicionales"],
      alComienzo: true,
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.resumen.temasInsertados.map((t) => t.numeroBloque)).toEqual([1, 2]);
    }
    expect(txMock.secciones.update).toHaveBeenCalledWith({
      where: { id: "sec-1" },
      data: { orden: 2 },
    });
  });

  it("rechaza el lote si todos los temas seleccionados ya existen en el curso", async () => {
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", titulo: "Algoritmos y pensamiento paso a paso", orden: 0 },
    ]);

    const res = await insertarVariosTemasBiblioteca({
      courseId: "curso-1",
      temaIds: ["algoritmos-vida-diaria"],
    });

    expect(res).toMatchObject({ success: false });
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
