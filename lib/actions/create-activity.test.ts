/**
 * Crear una actividad (19/11/2026).
 *
 * El grueso de estas pruebas es de **01/12/2026**: que un error devuelva lo
 * que el docente escribió. Probando en producción se vio que equivocarse en
 * una fecha le borraba las instrucciones completas, que es el campo que más
 * cuesta escribir. Ver `ValoresDeActividad` en el archivo que prueba.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: vi.fn() }));

vi.mock("@/lib/prisma", () => ({
  prisma: {
    users: { findUnique: vi.fn() },
    courses: { findUnique: vi.fn() },
    secciones: { findUnique: vi.fn(), findFirst: vi.fn(), create: vi.fn() },
    actividades: { count: vi.fn(), create: vi.fn() },
  },
}));

import { crearActividad } from "./create-activity";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

function mockSesion(rol: string | null) {
  (createClient as any).mockResolvedValue({
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user: rol ? { id: "auth-1" } : null } }),
    },
  });
  if (rol) {
    (prisma.users.findUnique as any).mockResolvedValue({ id: "tutor-1", rol });
  }
}

const INSTRUCCIONES = "## Qué deben hacer\n\n- Medir el circuito\n- Anotar los valores";

function formData(campos: Record<string, string> = {}) {
  const fd = new FormData();
  fd.set("courseId", "curso-1");
  fd.set("titulo", "Medir un circuito");
  fd.set("descripcion", "Con el multímetro del laboratorio");
  fd.set("instrucciones", INSTRUCCIONES);
  fd.set("puntajeMaximo", "50");
  fd.set("fechaLimite", "2026-12-10T23:59");
  fd.set("fechaCierre", "");
  fd.set("tipoEntrega", "SOLO_ARCHIVO");
  fd.set("seccionId", "");
  for (const [clave, valor] of Object.entries(campos)) fd.set(clave, valor);
  return fd;
}

describe("crearActividad", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSesion("TUTOR");
    (prisma.courses.findUnique as any).mockResolvedValue({ id: "curso-1", tutorId: "tutor-1" });
    // US64: la actividad nace dentro de un bloque; este curso ya tiene uno.
    (prisma.secciones.findFirst as any).mockResolvedValue({ id: "bloque-1" });
    (prisma.actividades.count as any).mockResolvedValue(3);
    (prisma.actividades.create as any).mockResolvedValue({ id: "act-1" });
  });

  it("rechaza si no hay sesión", async () => {
    mockSesion(null);

    const r = await crearActividad(null, formData());

    expect(r.success).toBe(false);
    expect(prisma.actividades.create).not.toHaveBeenCalled();
  });

  it("rechaza a quien no es Tutor", async () => {
    mockSesion("ESTUDIANTE");

    const r = await crearActividad(null, formData());

    expect(r.success).toBe(false);
    expect(prisma.actividades.create).not.toHaveBeenCalled();
  });

  it("RECHAZA el curso de otro tutor", async () => {
    (prisma.courses.findUnique as any).mockResolvedValue({ id: "curso-1", tutorId: "otro" });

    const r = await crearActividad(null, formData());

    expect(r.success).toBe(false);
    expect(prisma.actividades.create).not.toHaveBeenCalled();
  });

  it("guarda la fecha límite como hora de Colombia", async () => {
    // Las 11:59 de la noche del 10 en Bogotá son las 4:59 del 11 en UTC.
    await crearActividad(null, formData());

    const datos = (prisma.actividades.create as any).mock.calls[0][0].data;
    expect(datos.fechaLimite.toISOString()).toBe("2026-12-11T04:59:00.000Z");
    expect(datos.fechaCierre).toBeNull();
  });

  describe("cuando algo falla, devuelve lo que el docente escribió", () => {
    it("en un error de validación", async () => {
      // Un título de dos letras no pasa el esquema.
      const r = await crearActividad(null, formData({ titulo: "ab" }));

      expect(r.success).toBe(false);
      if (r.success) return;

      // **Esta es la prueba del defecto**: las instrucciones largas tienen
      // que volver completas, no vacías.
      expect(r.valores.instrucciones).toBe(INSTRUCCIONES);
      expect(r.valores.titulo).toBe("ab");
      expect(r.valores.descripcion).toBe("Con el multímetro del laboratorio");
      expect(r.valores.puntajeMaximo).toBe("50");
      expect(r.valores.fechaLimite).toBe("2026-12-10T23:59");
      expect(r.valores.tipoEntrega).toBe("SOLO_ARCHIVO");
    });

    it("en un cierre anterior al vencimiento", async () => {
      const r = await crearActividad(
        null,
        formData({ fechaCierre: "2026-12-01T08:00" })
      );

      expect(r.success).toBe(false);
      if (r.success) return;

      expect(r.valores.instrucciones).toBe(INSTRUCCIONES);
      expect(r.valores.fechaCierre).toBe("2026-12-01T08:00");
    });

    it("cuando la base de datos falla", async () => {
      (prisma.actividades.create as any).mockRejectedValue(new Error("caída"));

      const r = await crearActividad(null, formData());

      expect(r.success).toBe(false);
      if (r.success) return;

      expect(r.valores.instrucciones).toBe(INSTRUCCIONES);
    });

    it("y también cuando ni siquiera hay sesión", async () => {
      // Si la sesión caducó mientras escribía, lo escrito no se pierde.
      mockSesion(null);

      const r = await crearActividad(null, formData());

      expect(r.success).toBe(false);
      if (r.success) return;

      expect(r.valores.instrucciones).toBe(INSTRUCCIONES);
    });
  });
});
