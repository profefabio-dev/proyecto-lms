/**
 * US56 capa B — los bloques de una lección (02/12/2026).
 *
 * Lo que de verdad se prueba acá no es que un bloque bien escrito funcione
 * —eso sale a la primera—, sino que **uno mal escrito no se coma la
 * lección**. El docente va a equivocarse con las marcas, y el costo de
 * equivocarse tiene que ser un bloque feo, nunca una pantalla en blanco.
 */
import { describe, it, expect } from "vitest";
import {
  detectarProveedorSimulador,
  ordenDesordenadoDeterminista,
  partirEnBloques,
  tieneBloques,
} from "./bloques-de-leccion";

const PREGUNTA = `::: pregunta ¿Qué hace el bloque "repetir"?
- [ ] Suma dos números
- [x] Repite instrucciones
- [ ] Borra el proyecto
> Repetir ahorra escribir veinte veces lo mismo.
:::`;

describe("lecciones sin bloques", () => {
  it("devuelve el texto idéntico, en un solo tramo", () => {
    // Es el caso de todas las lecciones que ya existen: esta historia no
    // puede cambiarles ni un carácter.
    const texto = "# Título\n\nUn párrafo.\n\n- uno\n- dos\n";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
    expect(tieneBloques(texto)).toBe(false);
  });

  it("un texto vacío no produce tramos", () => {
    expect(partirEnBloques("   \n\n  ")).toEqual([]);
  });
});

describe("pregunta rápida", () => {
  it("lee el enunciado, las opciones y cuál es la correcta", () => {
    const [bloque] = partirEnBloques(PREGUNTA);

    expect(bloque).toEqual({
      tipo: "pregunta",
      enunciado: '¿Qué hace el bloque "repetir"?',
      opciones: [
        { texto: "Suma dos números", correcta: false },
        { texto: "Repite instrucciones", correcta: true },
        { texto: "Borra el proyecto", correcta: false },
      ],
      explicacion: "Repetir ahorra escribir veinte veces lo mismo.",
    });
  });

  it("acepta varias correctas y la explicación es opcional", () => {
    const [bloque] = partirEnBloques(
      "::: pregunta ¿Cuáles son pares?\n- [x] 2\n- [ ] 3\n- [x] 4\n:::"
    );

    expect(bloque).toMatchObject({ tipo: "pregunta", explicacion: null });
    expect(bloque.tipo === "pregunta" && bloque.opciones.filter((o) => o.correcta)).toHaveLength(2);
  });

  it("acepta la marca con acentos y mayúsculas", () => {
    const [bloque] = partirEnBloques("::: Pregunta ¿Sí?\n- [x] Sí\n- [ ] No\n:::");

    expect(bloque.tipo).toBe("pregunta");
  });

  it("SIN opción correcta vuelve a ser texto, no una pregunta sin respuesta", () => {
    // Olvidar la `x` es el error más fácil de cometer. Si se dibujara igual,
    // el estudiante no podría acertar nunca y el docente no sabría por qué.
    const texto = "::: pregunta ¿Cuál?\n- [ ] Una\n- [ ] Otra\n:::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });

  it("con una sola opción vuelve a ser texto", () => {
    const texto = "::: pregunta ¿Cuál?\n- [x] La única\n:::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });
});

describe("inténtalo tú", () => {
  it("separa el reto de la solución con la línea de guiones", () => {
    const [bloque] = partirEnBloques(
      "::: intentalo Calcula el promedio\nHazlo en el cuaderno.\n---\nSuma 60 y divide entre 3.\n:::"
    );

    expect(bloque).toEqual({
      tipo: "intentalo",
      enunciado: "Calcula el promedio",
      reto: "Hazlo en el cuaderno.",
      solucion: "Suma 60 y divide entre 3.",
    });
  });

  it("sin línea de guiones no hay solución que plegar", () => {
    const [bloque] = partirEnBloques("::: intentalo Dibuja un triángulo\nCon regla.\n:::");

    expect(bloque).toMatchObject({ solucion: null, reto: "Con regla." });
  });
});

describe("dato curioso", () => {
  it("el título es opcional", () => {
    const [conTitulo] = partirEnBloques("::: dato La primera programadora\nAda Lovelace.\n:::");
    const [sinTitulo] = partirEnBloques("::: dato\nAda Lovelace.\n:::");

    expect(conTitulo).toEqual({
      tipo: "dato",
      titulo: "La primera programadora",
      cuerpo: "Ada Lovelace.",
    });
    expect(sinTitulo).toMatchObject({ tipo: "dato", titulo: null });
  });

  it("vacío vuelve a ser texto", () => {
    const texto = "::: dato Sin cuerpo\n:::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });
});

describe("video de apoyo (YouTube embebido en lectura)", () => {
  it("lee título en cabecera y URL de YouTube en el cuerpo", () => {
    const [bloque] = partirEnBloques(
      "::: video Explicación de variables\nhttps://www.youtube.com/watch?v=dQw4w9WgXcQ\n:::"
    );

    expect(bloque).toEqual({
      tipo: "video",
      titulo: "Explicación de variables",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    });
  });

  it("acepta URL de YouTube directo en la cabecera", () => {
    const [bloque] = partirEnBloques("::: video https://youtu.be/dQw4w9WgXcQ\n:::");

    expect(bloque).toEqual({
      tipo: "video",
      titulo: null,
      url: "https://youtu.be/dQw4w9WgXcQ",
    });
  });

  it("rechaza enlaces que no sean de YouTube y los devuelve como texto plano", () => {
    const texto = "::: video Enlace ajeno\nhttps://ejemplo.com/video.mp4\n:::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });
});

describe("los saltos de línea de un formulario", () => {
  it("UN TEXTO CON \\r\\n se lee igual que uno con \\n", () => {
    // **Esta prueba existe por un defecto que llegó a producción.** Un
    // `<textarea>` envía los saltos como `\r\n`, así que la línea de cierre
    // llegaba como `":::\r"`, ningún bloque cerraba y la lección se dibujaba
    // con los `:::` a la vista. Las pruebas usaban `\n` y pasaban todas: el
    // texto de prueba nunca había pasado por un formulario de verdad.
    const conCrlf = PREGUNTA.replace(/\n/g, "\r\n");

    expect(partirEnBloques(conCrlf)).toEqual(partirEnBloques(PREGUNTA));
    expect(partirEnBloques(conCrlf)[0].tipo).toBe("pregunta");
  });

  it("la línea de guiones del inténtalo también sobrevive al \\r\\n", () => {
    const texto = "::: intentalo Calcula\r\nHazlo.\r\n---\r\nEs 20.\r\n:::";

    expect(partirEnBloques(texto)[0]).toEqual({
      tipo: "intentalo",
      enunciado: "Calcula",
      reto: "Hazlo.",
      solucion: "Es 20.",
    });
  });

  it("y el viejo \\r solo de Mac también", () => {
    expect(partirEnBloques(PREGUNTA.replace(/\n/g, "\r"))[0].tipo).toBe("pregunta");
  });
});

describe("lo que no puede pasar nunca", () => {
  it("UN BLOQUE SIN CERRAR no se traga el resto de la lección", () => {
    // **Esta es la prueba que importa.** Si el parser buscara el cierre y
    // al no encontrarlo se llevara todo hasta el final, al docente se le
    // desaparecería media lección por olvidar tres dos puntos.
    const texto = "Antes.\n\n::: pregunta ¿Cuál?\n- [x] Esta\n\nDespués, y esto tiene que verse.";

    const bloques = partirEnBloques(texto);

    expect(bloques).toEqual([{ tipo: "markdown", texto }]);
    expect(bloques[0].tipo === "markdown" && bloques[0].texto).toContain(
      "esto tiene que verse"
    );
  });

  it("un nombre que no existe se deja tal cual", () => {
    const texto = "::: carrusel Algo\n- [x] Uno\n- [ ] Dos\n:::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });

  it("un bloque mal escrito conserva sus marcas, para poder corregirlo", () => {
    // Si se tragara los `:::`, el docente vería el texto suelto y no
    // entendería por qué su bloque "no funciona".
    const [bloque] = partirEnBloques("::: pregunta ¿Cuál?\n- [ ] Una\n- [ ] Otra\n:::");

    expect(bloque.tipo === "markdown" && bloque.texto).toContain("::: pregunta");
  });

  it("el texto de alrededor se conserva en su orden", () => {
    const bloques = partirEnBloques(`# Lección\n\nUn párrafo.\n\n${PREGUNTA}\n\nOtro párrafo.`);

    expect(bloques.map((b) => b.tipo)).toEqual(["markdown", "pregunta", "markdown"]);
    expect(bloques[0].tipo === "markdown" && bloques[0].texto).toContain("Un párrafo.");
    expect(bloques[2].tipo === "markdown" && bloques[2].texto).toContain("Otro párrafo.");
  });

  it("varios bloques seguidos se leen todos", () => {
    const bloques = partirEnBloques(
      `${PREGUNTA}\n::: dato Ojo\nEsto es un dato.\n:::\n${PREGUNTA}`
    );

    expect(bloques.map((b) => b.tipo)).toEqual(["pregunta", "dato", "pregunta"]);
  });

  it("una cerca de código con ::: adentro no se interpreta como bloque", () => {
    // El docente enseña programación: va a pegar código con todo tipo de
    // símbolos. Lo que vaya con sangría no abre bloque.
    const texto = "    ::: pregunta esto es código\n    - [x] no\n    :::";

    expect(partirEnBloques(texto)).toEqual([{ tipo: "markdown", texto }]);
  });
});

describe("bloques interactivos tipo Hot Potatoes / Educaplay (US81)", () => {
  it("parsea ::: relacionar con = o -> y rechaza menos de 2 parejas", () => {
    const [bloque] = partirEnBloques(
      "::: relacionar Componentes del PC\nCPU = Procesa instrucciones\nRAM -> Memoria temporal\n:::"
    );
    expect(bloque).toEqual({
      tipo: "relacionar",
      titulo: "Componentes del PC",
      pares: [
        { izquierda: "CPU", derecha: "Procesa instrucciones" },
        { izquierda: "RAM", derecha: "Memoria temporal" },
      ],
    });

    const invalido = "::: relacionar Solo uno\nCPU = Procesa\n:::";
    expect(partirEnBloques(invalido)).toEqual([{ tipo: "markdown", texto: invalido }]);
  });

  it("parsea ::: completar extrayendo huecos entre corchetes y devuelve texto si no hay huecos", () => {
    const [bloque] = partirEnBloques(
      "::: completar Célula\nLa [mitocondria] genera [energía] celular.\n:::"
    );
    expect(bloque).toEqual({
      tipo: "completar",
      titulo: "Célula",
      respuestas: ["mitocondria", "energía"],
      segmentos: [
        { tipo: "texto", valor: "La " },
        { tipo: "hueco", respuesta: "mitocondria", indice: 0 },
        { tipo: "texto", valor: " genera " },
        { tipo: "hueco", respuesta: "energía", indice: 1 },
        { tipo: "texto", valor: " celular." },
      ],
    });

    const sinHuecos = "::: completar Vacío\nTexto sin corchetes.\n:::";
    expect(partirEnBloques(sinHuecos)).toEqual([{ tipo: "markdown", texto: sinHuecos }]);
  });

  it("parsea ::: ordenar limpiando numeración y exige mínimo 3 pasos", () => {
    const [bloque] = partirEnBloques(
      "::: ordenar Método científico\n1. Observar\n2. Hipótesis\n3. Experimentar\n:::"
    );
    expect(bloque).toEqual({
      tipo: "ordenar",
      titulo: "Método científico",
      pasos: ["Observar", "Hipótesis", "Experimentar"],
    });

    const corto = "::: ordenar Muy corto\n1. Paso uno\n2. Paso dos\n:::";
    expect(partirEnBloques(corto)).toEqual([{ tipo: "markdown", texto: corto }]);
  });

  it("parsea ::: clasificar con 2+ categorías y 3+ elementos", () => {
    const [bloque] = partirEnBloques(
      "::: clasificar Hardware y Software\nHardware: Teclado, Monitor\nSoftware: Linux, Navegador\n:::"
    );
    expect(bloque).toEqual({
      tipo: "clasificar",
      titulo: "Hardware y Software",
      categorias: [
        { nombre: "Hardware", elementos: ["Teclado", "Monitor"] },
        { nombre: "Software", elementos: ["Linux", "Navegador"] },
      ],
    });

    const unaCategoria = "::: clasificar Incompleto\nHardware: Teclado, Monitor, Mouse\n:::";
    expect(partirEnBloques(unaCategoria)).toEqual([{ tipo: "markdown", texto: unaCategoria }]);
  });

  it("ordenDesordenadoDeterminista es reproducible y nunca deja un juego de 2+ ítems ya resuelto", () => {
    const a = ordenDesordenadoDeterminista(4, "semilla-prueba");
    const b = ordenDesordenadoDeterminista(4, "semilla-prueba");
    expect(a).toEqual(b);
    expect([...a].sort((x, y) => x - y)).toEqual([0, 1, 2, 3]);
    expect(a).not.toEqual([0, 1, 2, 3]);
  });

  it("parsea ::: vf (Mito o Realidad) con explicaciones opcionales y exige mínimo 2 afirmaciones", () => {
    const [bloque] = partirEnBloques(
      "::: vf Ciberseguridad\n[V] El doble factor protege tu cuenta | Pide un código extra.\n[F] El modo incógnito te vuelve invisible\n:::"
    );
    expect(bloque).toEqual({
      tipo: "vf",
      titulo: "Ciberseguridad",
      afirmaciones: [
        {
          enunciado: "El doble factor protege tu cuenta",
          esVerdadero: true,
          explicacion: "Pide un código extra.",
        },
        {
          enunciado: "El modo incógnito te vuelve invisible",
          esVerdadero: false,
          explicacion: null,
        },
      ],
    });

    const unaSola = "::: vf Solo una\n[V] Algo cierto\n:::";
    expect(partirEnBloques(unaSola)).toEqual([{ tipo: "markdown", texto: unaSola }]);
  });

  it("parsea ::: simulador solo con lista blanca STEAM (PhET, Scratch, Tinkercad, Wokwi, GeoGebra)", () => {
    expect(detectarProveedorSimulador("https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_es.html")).toBe("PhET Colorado");
    expect(detectarProveedorSimulador("https://wokwi.com/projects/new/arduino-uno")).toBe("Wokwi");
    expect(detectarProveedorSimulador("https://sitio-no-autorizado.com/embed")).toBeNull();
    expect(detectarProveedorSimulador("http://phet.colorado.edu/sim")).toBeNull();

    const [ok] = partirEnBloques(
      "::: simulador Laboratorio de circuitos\nhttps://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_es.html\n:::"
    );
    expect(ok).toMatchObject({
      tipo: "simulador",
      titulo: "Laboratorio de circuitos",
      proveedor: "PhET Colorado",
    });

    const rechazado = "::: simulador Desconocido\nhttps://ejemplo.com/juego\n:::";
    expect(partirEnBloques(rechazado)).toEqual([{ tipo: "markdown", texto: rechazado }]);
  });
});
