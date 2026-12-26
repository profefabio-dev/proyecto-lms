import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/supabase/storage", () => ({
  copiarDocumentoEnStorage: vi.fn(),
  eliminarDocumentoDeStorage: vi.fn(),
}));

const txMock = {
  secciones: { create: vi.fn(), update: vi.fn() },
  contents: { create: vi.fn() },
  documents: { create: vi.fn() },
  actividades: { create: vi.fn() },
  quizzes: { create: vi.fn() },
  preguntasQuiz: { create: vi.fn() },
  opcionesQuiz: { create: vi.fn() },
};

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), findMany: vi.fn() },
    contents: { findFirst: vi.fn() },
    actividades: { findFirst: vi.fn() },
    quizzes: { findFirst: vi.fn() },
    $transaction: vi.fn(async (cb: (tx: typeof txMock) => Promise<unknown>) => cb(txMock)),
  },
}));

import { duplicarOCopiarTema } from "./duplicar-tema";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { copiarDocumentoEnStorage, eliminarDocumentoDeStorage } from "@/lib/supabase/storage";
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
}

const SECCION_ORIGEN = {
  id: "sec-1",
  courseId: "curso-1",
  titulo: "Fundamentos de Python",
  estado: "DISPONIBLE",
  color: "cian",
  icono: "codigo",
  course: { id: "curso-1", titulo: "Programación 7A", tutorId: "tutor-1" },
  contenidos: [
    {
      id: "lec-1",
      titulo: "Variables",
      descripcion: "Intro",
      tipo: "DOCUMENTO",
      contenido: "guia.pdf",
      visible: true,
      documentos: [{ id: "d1", nombre: "guia.pdf", archivo: "orig/guia.pdf", tipo: "pdf" }],
    },
  ],
  actividades: [
    {
      id: "act-1",
      titulo: "Taller 1",
      descripcion: "Haz el ejercicio",
      instrucciones: "Sube archivo",
      puntajeMaximo: 100,
      tipoEntrega: "AMBOS",
      fechaLimite: new Date("2026-10-01T00:00:00Z"),
      visible: true,
    },
  ],
  quizzes: [
    {
      id: "q-1",
      titulo: "Evaluación 1",
      descripcion: "Repaso",
      intentosMaximos: 2,
      visible: true,
      preguntas: [
        {
          id: "p-1",
          enunciado: "¿Qué es una variable?",
          orden: 0,
          opciones: [
            { id: "o-1", texto: "Un espacio en memoria", esCorrecta: true, orden: 0 },
            { id: "o-2", texto: "Un cable", esCorrecta: false, orden: 1 },
          ],
        },
      ],
    },
  ],
};

describe("duplicarOCopiarTema (Paso 4)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockTutor("tutor-1");
    (prisma.secciones.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue(SECCION_ORIGEN);
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([
      { id: "sec-1", orden: 0 },
      { id: "sec-2", orden: 1 },
    ]);
    (prisma.contents.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue({ orden: 3 });
    (prisma.actividades.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue({ orden: 0 });
    (prisma.quizzes.findFirst as ReturnType<typeof vi.fn>).mockResolvedValue({ orden: 0 });
    (copiarDocumentoEnStorage as ReturnType<typeof vi.fn>).mockResolvedValue({
      path: "copia/guia.pdf",
    });
    txMock.secciones.create.mockResolvedValue({ id: "sec-copia" });
    txMock.contents.create.mockResolvedValue({ id: "lec-copia" });
    txMock.quizzes.create.mockResolvedValue({ id: "q-copia" });
    txMock.preguntasQuiz.create.mockResolvedValue({ id: "p-copia" });
  });

  it("duplica el tema justo debajo en el mismo curso, duplicando documentos y sin fecha vencida", async () => {
    const res = await duplicarOCopiarTema({ seccionId: "sec-1" });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.esOtroCurso).toBe(false);
      expect(res.tituloCreado).toBe("Fundamentos de Python (copia)");
      expect(res.subtemasCopiados).toBe(1);
      expect(res.actividadesCopiadas).toBe(1);
      expect(res.evaluacionesCopiadas).toBe(1);
    }

    expect(txMock.secciones.update).toHaveBeenCalledWith({
      where: { id: "sec-2" },
      data: { orden: 2 },
    });
    expect(txMock.secciones.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ orden: 1, titulo: "Fundamentos de Python (copia)" }),
      })
    );
    expect(txMock.documents.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ archivo: "copia/guia.pdf" }),
      })
    );
    expect(txMock.actividades.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ fechaLimite: null }),
      })
    );
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-1");
  });

  it("copia el tema conservando su título original en otro curso del mismo tutor", async () => {
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "curso-2",
      titulo: "Programación 7B",
      tutorId: "tutor-1",
    });
    (prisma.secciones.findMany as ReturnType<typeof vi.fn>).mockResolvedValue([]);

    const res = await duplicarOCopiarTema({
      seccionId: "sec-1",
      cursoDestinoId: "curso-2",
    });

    expect(res.success).toBe(true);
    if (res.success) {
      expect(res.esOtroCurso).toBe(true);
      expect(res.cursoDestinoTitulo).toBe("Programación 7B");
      expect(res.tituloCreado).toBe("Fundamentos de Python");
    }
    expect(revalidatePath).toHaveBeenCalledWith("/tutor/cursos/curso-2");
  });

  it("rechaza copiar hacia un curso que pertenece a otro tutor (Regla 9)", async () => {
    (prisma.courses.findUnique as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: "curso-ajeno",
      titulo: "Curso de otro docente",
      tutorId: "otro-tutor",
    });

    const res = await duplicarOCopiarTema({
      seccionId: "sec-1",
      cursoDestinoId: "curso-ajeno",
    });

    expect(res).toMatchObject({ success: false });
    expect(copiarDocumentoEnStorage).not.toHaveBeenCalled();
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it("limpia los archivos duplicados en Storage si falla la transacción de base de datos", async () => {
    (prisma.$transaction as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error("fallo bd"));

    const res = await duplicarOCopiarTema({ seccionId: "sec-1" });

    expect(res).toMatchObject({ success: false });
    expect(eliminarDocumentoDeStorage).toHaveBeenCalledWith("copia/guia.pdf");
  });
});
