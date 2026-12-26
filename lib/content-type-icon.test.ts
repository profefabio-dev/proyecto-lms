import { describe, expect, it } from "vitest";
import {
  ESTILO_HITO,
  ICONO_POR_TIPO,
  estimarMinutosLectura,
  etiquetaDuracionLeccion,
} from "./content-type-icon";

describe("ICONO_POR_TIPO y ESTILO_HITO (US66)", () => {
  it("define los 5 tipos de lección con etiqueta legible y tinte semántico propio", () => {
    const tipos = ["VIDEO", "DOCUMENTO", "TEXTO", "ENLACE", "CODIGO"] as const;
    for (const tipo of tipos) {
      expect(ICONO_POR_TIPO[tipo].etiqueta.length).toBeGreaterThan(0);
      expect(ICONO_POR_TIPO[tipo].clase).toContain("--tipo-");
      expect(ICONO_POR_TIPO[tipo].badgeClase).toContain("--tipo-");
    }
    expect(ICONO_POR_TIPO.TEXTO.etiqueta).toBe("Lectura");
    expect(ICONO_POR_TIPO.ENLACE.etiqueta).toBe("Recurso web");
  });

  // 26/12/2026: la plataforma llama "evaluación" a lo que el modelo de datos
  // llama Quiz y esta constante llama EXAMEN. Los nombres internos se dejaron
  // como estaban —renombrarlos es un diff grande sin beneficio para nadie—,
  // pero **lo que se muestra en pantalla dice "evaluación" en todas partes**,
  // que era la inconsistencia que notó el docente: el mismo bloque decía
  // "1 examen" para él y "1 evaluación" para sus estudiantes.
  it("diferencia las dos familias evaluativas (Tarea y Evaluación)", () => {
    expect(ESTILO_HITO.ACTIVIDAD.etiqueta).toBe("Tarea · Entrega");
    expect(ESTILO_HITO.EXAMEN.etiqueta).toBe("Evaluación · Nota automática");
    expect(ESTILO_HITO.ACTIVIDAD.bordeIzquierdo).toContain("--tipo-actividad");
    expect(ESTILO_HITO.EXAMEN.bordeIzquierdo).toContain("--tipo-examen");
  });
});

describe("estimarMinutosLectura y etiquetaDuracionLeccion (US66)", () => {
  it("devuelve null para textos muy cortos o vacíos", () => {
    expect(estimarMinutosLectura("")).toBeNull();
    expect(estimarMinutosLectura("Hola mundo")).toBeNull();
  });

  it("estima minutos de lectura a ~180 palabras/min ignorando sintaxis de bloques", () => {
    const palabras360 = Array.from({ length: 360 }, (_, i) => `palabra${i}`).join(" ");
    expect(estimarMinutosLectura(`::: dato Título\n${palabras360}\n:::`)).toBe(2);
    expect(etiquetaDuracionLeccion("TEXTO", palabras360)).toBe("~2 min de lectura");
  });

  it("cuenta líneas reales de código sin incluir el encabezado lenguaje:", () => {
    expect(etiquetaDuracionLeccion("CODIGO", "lenguaje:python\nx = 1\nprint(x)\n")).toBe(
      "2 líneas"
    );
    expect(etiquetaDuracionLeccion("VIDEO", "https://youtu.be/abc123456")).toBeNull();
  });
});
