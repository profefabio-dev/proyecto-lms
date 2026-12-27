import { describe, expect, it } from "vitest";
import {
  PERFIL_TUTOR_VACIO,
  calcularCompletitudPerfil,
  esTipoFotoPerfilPermitido,
  esUrlRedSocialSegura,
  parsearPerfilTutor,
  perfilTieneContenidoVisible,
} from "./perfil-tutor";

describe("lib/perfil-tutor (US33)", () => {
  it("parsea defensivamente registros vacíos, nulos o con listas malformadas", () => {
    expect(parsearPerfilTutor(null)).toEqual(PERFIL_TUTOR_VACIO);

    const limpio = parsearPerfilTutor({
      titular: "  Docente STEAM  ",
      mensajeMotivador: "  Aprender haciendo  ",
      formacion: [
        { titulo: "Licenciado en Tecnología", institucion: "Univalle", anio: "2018" },
        { titulo: "", institucion: "Ignorar" },
      ],
      intereses: ["Robótica", "robótica", "  Ajedrez  ", ""],
      redesSociales: [
        { plataforma: "youtube", url: "https://youtube.com/@profefabio" },
        { plataforma: "web", url: "javascript:alert(1)" },
        { plataforma: "web", url: "http://inseguro.com" },
      ],
      visibleParaEstudiantes: true,
    });

    expect(limpio.titular).toBe("Docente STEAM");
    expect(limpio.formacion).toHaveLength(1);
    expect(limpio.intereses).toEqual(["Robótica", "Ajedrez"]);
    expect(limpio.redesSociales).toEqual([
      { plataforma: "youtube", url: "https://youtube.com/@profefabio" },
    ]);
  });

  it("esUrlRedSocialSegura solo acepta https:// con dominio real", () => {
    expect(esUrlRedSocialSegura("https://github.com/profefabio")).toBe(true);
    expect(esUrlRedSocialSegura("http://github.com/profefabio")).toBe(false);
    expect(esUrlRedSocialSegura("javascript:alert(1)")).toBe(false);
    expect(esUrlRedSocialSegura("mailto:profe@colegio.edu.co")).toBe(false);
    expect(esUrlRedSocialSegura("https://localhost")).toBe(false);
  });

  it("perfilTieneContenidoVisible devuelve false si está vacío o el tutor lo ocultó", () => {
    expect(perfilTieneContenidoVisible(PERFIL_TUTOR_VACIO)).toBe(false);

    const conDatos = parsearPerfilTutor({
      mensajeMotivador: "¡Tú puedes lograrlo!",
      visibleParaEstudiantes: true,
    });
    expect(perfilTieneContenidoVisible(conDatos)).toBe(true);

    const oculto = parsearPerfilTutor({
      mensajeMotivador: "¡Tú puedes lograrlo!",
      visibleParaEstudiantes: false,
    });
    expect(perfilTieneContenidoVisible(oculto)).toBe(false);
  });

  it("valida tipos de foto de perfil permitidos y calcula completitud", () => {
    expect(esTipoFotoPerfilPermitido("image/jpeg")).toBe(true);
    expect(esTipoFotoPerfilPermitido("image/png")).toBe(true);
    expect(esTipoFotoPerfilPermitido("image/webp")).toBe(true);
    expect(esTipoFotoPerfilPermitido("image/svg+xml")).toBe(false);
    expect(esTipoFotoPerfilPermitido("application/pdf")).toBe(false);

    const mitad = parsearPerfilTutor({
      fotoUrl: "https://storage.test/imagenes-cursos/perfiles/u1/foto.webp",
      titular: "Ingeniero",
      mensajeMotivador: "Nunca pares de crear",
      intereses: ["Robótica"],
    });
    expect(calcularCompletitudPerfil(mitad)).toEqual({
      completadas: 4,
      total: 8,
      porcentaje: 50,
    });
  });
});
