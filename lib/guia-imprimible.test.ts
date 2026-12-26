import { describe, expect, it } from "vitest";
import {
  extraerClaveDeRespuestas,
  extraerDominioLimpio,
  resolverRecursoQr,
  seleccionarTerminosParaGuia,
  tituloDocumentoGuia,
} from "./guia-imprimible";

const GLOSARIO_MUESTRA = [
  { id: "1", termino: "Algoritmo", definicion: "Secuencia ordenada de pasos." },
  { id: "2", termino: "Diseño", definicion: "Planeación visual o técnica." },
  { id: "3", termino: "Promedio", definicion: "Suma dividida entre la cantidad." },
  { id: "4", termino: "Red", definicion: "Conjunto de equipos conectados." },
  { id: "5", termino: "Variable", definicion: "Espacio con nombre para guardar un dato." },
  { id: "6", termino: "Protoboard", definicion: "Tablero de pruebas sin soldadura." },
];

describe("seleccionarTerminosParaGuia (US55)", () => {
  it("prioriza los términos mencionados en la lección, plegando acentos, ñ y plurales", () => {
    const texto =
      "Hoy veremos cómo calcular promedios con algoritmos sencillos y buen diseno de datos.";

    const res = seleccionarTerminosParaGuia(GLOSARIO_MUESTRA, texto);

    expect(res.origen).toBe("leccion");
    expect(res.totalCurso).toBe(6);
    expect(res.terminos.map((t) => t.termino)).toEqual(["Algoritmo", "Diseño", "Promedio"]);
  });

  it("evita falsos positivos con términos cortos dentro de otras palabras", () => {
    const texto = "Pintamos la pared del salón con colores claros y líneas redondas.";

    const res = seleccionarTerminosParaGuia(GLOSARIO_MUESTRA, texto);

    // "Red" no debe coincidir con "pared" ni "redondas": cae a respaldo del curso.
    expect(res.origen).toBe("curso");
    expect(res.terminos.length).toBe(4);
  });

  it("devuelve lista vacía si el curso no tiene glosario", () => {
    const res = seleccionarTerminosParaGuia([], "Cualquier texto");

    expect(res).toEqual({ origen: "curso", terminos: [], totalCurso: 0 });
  });

  it("respeta el límite máximo de términos en el margen", () => {
    const texto = "Algoritmo diseño promedio red variable protoboard.";

    const res = seleccionarTerminosParaGuia(GLOSARIO_MUESTRA, texto, 3);

    expect(res.origen).toBe("leccion");
    expect(res.terminos).toHaveLength(3);
  });
});

describe("extraerClaveDeRespuestas (US55 + US56-B)", () => {
  it("extrae letras correctas, explicaciones y soluciones de los bloques interactivos", () => {
    const markdown = [
      "Texto normal de la lección.",
      "",
      "::: pregunta ¿Cuál es el promedio de 4 y 6?",
      "- [ ] 4",
      "- [x] 5",
      "- [ ] 10",
      "> Sumas 4 + 6 = 10 y divides entre 2.",
      ":::",
      "",
      "::: intentalo Calcula el promedio de 10, 20 y 30",
      "Haz la operación en tu cuaderno.",
      "---",
      "La suma es 60 y 60 / 3 = 20.",
      ":::",
      "",
      "::: intentalo Reto abierto sin solución",
      "Escribe un ejemplo de tu vida diaria.",
      ":::",
    ].join("\n");

    const claves = extraerClaveDeRespuestas(markdown);

    expect(claves).toEqual([
      {
        tipo: "pregunta",
        numero: 1,
        enunciado: "¿Cuál es el promedio de 4 y 6?",
        letrasCorrectas: ["B"],
        textosCorrectos: ["5"],
        explicacion: "Sumas 4 + 6 = 10 y divides entre 2.",
      },
      {
        tipo: "intentalo",
        numero: 1,
        enunciado: "Calcula el promedio de 10, 20 y 30",
        solucion: "La suma es 60 y 60 / 3 = 20.",
      },
    ]);
  });

  it("devuelve arreglo vacío cuando la lección no tiene bloques con respuesta", () => {
    expect(extraerClaveDeRespuestas("# Solo lectura\n\nUn párrafo cualquiera.")).toEqual([]);
  });
});

describe("resolverRecursoQr (US55)", () => {
  it("normaliza enlaces de YouTube en lecciones de VIDEO", () => {
    const qr = resolverRecursoQr("VIDEO", "https://youtu.be/abc123XYZ");

    expect(qr).toEqual({
      url: "https://www.youtube.com/watch?v=abc123XYZ",
      etiqueta: "Escanea para ver el video",
      textoCorto: "youtube.com/watch?v=abc123XYZ",
    });
  });

  it("acepta URLs http/https en lecciones de ENLACE y rechaza protocolos inseguros", () => {
    const ok = resolverRecursoQr("ENLACE", "https://phet.colorado.edu/es/simulations");
    expect(ok?.url).toBe("https://phet.colorado.edu/es/simulations");
    expect(ok?.etiqueta).toBe("Escanea para abrir el recurso");

    expect(resolverRecursoQr("ENLACE", "javascript:alert(1)")).toBeNull();
  });

  it("detecta un video de YouTube citado dentro de una lección de TEXTO", () => {
    const qr = resolverRecursoQr(
      "TEXTO",
      "Puedes complementar viendo https://youtu.be/video12345 antes del taller."
    );

    expect(qr).toEqual({
      url: "https://www.youtube.com/watch?v=video12345",
      etiqueta: "Video citado en la lección",
      textoCorto: "youtube.com/watch?v=video12345",
    });
  });

  it("no genera QR para DOCUMENTO ni CODIGO (las URLs firmadas de documentos caducan)", () => {
    expect(resolverRecursoQr("DOCUMENTO", "archivo.pdf")).toBeNull();
    expect(resolverRecursoQr("CODIGO", "lenguaje:python\nprint('hola')")).toBeNull();
  });
});

describe("helpers de metadatos de guía", () => {
  it("formatea un título limpio con número de lección de dos dígitos", () => {
    expect(
      tituloDocumentoGuia({
        tituloCurso: "Datos en acción",
        numeroLeccion: 3,
        tituloLeccion: "Qué es un promedio",
      })
    ).toBe("Guía L03 — Qué es un promedio · Datos en acción");
  });

  it("extrae el dominio limpio sin www", () => {
    expect(extraerDominioLimpio("https://www.scratch.mit.edu/projects")).toBe("scratch.mit.edu");
    expect(extraerDominioLimpio("no-es-url")).toBe("no-es-url");
  });
});
