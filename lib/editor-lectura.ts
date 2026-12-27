import { partirEnBloques } from "@/lib/bloques-de-leccion";

/**
 * Utilidades puras para el Editor Visual de Lectura (Ola 1).
 *
 * Permite que cualquier docente formatee texto e inserte videos de YouTube,
 * bloques de código, preguntas rápidas, retos ("Inténtalo tú") y datos
 * curiosos en un solo clic, sin tener que memorizar Markdown ni `:::`.
 */

export type AccionEditorLectura =
  | "titulo"
  | "negrita"
  | "lista"
  | "cita"
  | "codigo"
  | "pregunta"
  | "intentalo"
  | "dato"
  | "relacionar"
  | "completar"
  | "ordenar"
  | "clasificar"
  | "vf";

export type ResultadoEdicionLectura = {
  texto: string;
  seleccionInicio: number;
  seleccionFin: number;
};

function asegurarBloqueSeparado(
  antes: string,
  bloque: string,
  despues: string,
  marcadorSeleccion?: string
): ResultadoEdicionLectura {
  const prefijo =
    antes.length === 0 ? "" : antes.endsWith("\n\n") ? "" : antes.endsWith("\n") ? "\n" : "\n\n";
  const sufijo =
    despues.length === 0
      ? "\n"
      : despues.startsWith("\n\n")
        ? ""
        : despues.startsWith("\n")
          ? "\n"
          : "\n\n";

  const texto = `${antes}${prefijo}${bloque}${sufijo}${despues}`;
  const inicioBloque = antes.length + prefijo.length;

  if (marcadorSeleccion) {
    const idx = bloque.indexOf(marcadorSeleccion);
    if (idx !== -1) {
      return {
        texto,
        seleccionInicio: inicioBloque + idx,
        seleccionFin: inicioBloque + idx + marcadorSeleccion.length,
      };
    }
  }

  return {
    texto,
    seleccionInicio: inicioBloque,
    seleccionFin: inicioBloque + bloque.length,
  };
}

export function aplicarAccionEditor(
  textoActual: string,
  inicio: number,
  fin: number,
  accion: AccionEditorLectura
): ResultadoEdicionLectura {
  const ini = Math.max(0, Math.min(inicio, textoActual.length));
  const end = Math.max(ini, Math.min(fin, textoActual.length));
  const antes = textoActual.slice(0, ini);
  const seleccion = textoActual.slice(ini, end);
  const despues = textoActual.slice(end);

  if (accion === "negrita") {
    const contenido = seleccion.trim().length > 0 ? seleccion : "idea clave";
    const insertado = `**${contenido}**`;
    const texto = `${antes}${insertado}${despues}`;
    return {
      texto,
      seleccionInicio: antes.length + 2,
      seleccionFin: antes.length + 2 + contenido.length,
    };
  }

  if (accion === "titulo") {
    const contenido = seleccion.trim().length > 0 ? seleccion.trim() : "Título de esta sección";
    return asegurarBloqueSeparado(antes, `## ${contenido}`, despues, contenido);
  }

  if (accion === "lista") {
    if (seleccion.trim().length > 0) {
      const lineas = seleccion
        .split(/\r?\n/)
        .filter((l) => l.trim().length > 0)
        .map((l) => (l.trim().startsWith("- ") ? l.trim() : `- ${l.trim()}`))
        .join("\n");
      return asegurarBloqueSeparado(antes, lineas, despues);
    }
    return asegurarBloqueSeparado(
      antes,
      "- Primer punto importante\n- Segundo punto importante",
      despues,
      "Primer punto importante"
    );
  }

  if (accion === "cita") {
    const contenido =
      seleccion.trim().length > 0
        ? seleccion.trim()
        : "Escribe aquí un consejo o idea clave para recordar.";
    return asegurarBloqueSeparado(antes, `> ${contenido}`, despues, contenido);
  }

  if (accion === "codigo") {
    const contenido = seleccion.trim().length > 0 ? seleccion : 'print("Hola, clase")';
    return asegurarBloqueSeparado(antes, `\`\`\`python\n${contenido}\n\`\`\``, despues, contenido);
  }

  if (accion === "pregunta") {
    const enunciado =
      seleccion.trim().length > 0 ? seleccion.trim() : "¿Qué aprendimos en esta parte?";
    const plantilla = [
      `::: pregunta ${enunciado}`,
      "- [ ] Primera opción (incorrecta)",
      "- [x] Segunda opción (correcta)",
      "- [ ] Tercera opción (incorrecta)",
      "> Explica brevemente por qué esta es la respuesta correcta.",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, enunciado);
  }

  if (accion === "intentalo") {
    const enunciado =
      seleccion.trim().length > 0 ? seleccion.trim() : "Pon a prueba lo que acabas de ver";
    const plantilla = [
      `::: intentalo ${enunciado}`,
      "Describe aquí el pequeño reto o ejercicio para el cuaderno.",
      "---",
      "Escribe aquí la pista o solución paso a paso.",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, enunciado);
  }

  if (accion === "relacionar") {
    const titulo =
      seleccion.trim().length > 0 ? seleccion.trim() : "Relaciona cada concepto con su función";
    const plantilla = [
      `::: relacionar ${titulo}`,
      "Concepto 1 = Definición o ejemplo del concepto 1",
      "Concepto 2 = Definición o ejemplo del concepto 2",
      "Concepto 3 = Definición o ejemplo del concepto 3",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, titulo);
  }

  if (accion === "completar") {
    const titulo =
      seleccion.trim().length > 0 ? seleccion.trim() : "Completa los espacios con las palabras clave";
    const plantilla = [
      `::: completar ${titulo}`,
      "Un [algoritmo] es una secuencia ordenada de [pasos] que resuelve un [problema] concreto.",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, titulo);
  }

  if (accion === "ordenar") {
    const titulo =
      seleccion.trim().length > 0 ? seleccion.trim() : "Ordena los pasos del proceso";
    const plantilla = [
      `::: ordenar ${titulo}`,
      "1. Primer paso en orden correcto",
      "2. Segundo paso del proceso",
      "3. Tercer paso y verificación final",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, titulo);
  }

  if (accion === "clasificar") {
    const titulo =
      seleccion.trim().length > 0 ? seleccion.trim() : "Clasifica cada elemento en su grupo";
    const plantilla = [
      `::: clasificar ${titulo}`,
      "Grupo A: Elemento 1, Elemento 2",
      "Grupo B: Elemento 3, Elemento 4",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, titulo);
  }

  if (accion === "vf") {
    const titulo = seleccion.trim().length > 0 ? seleccion.trim() : "¿Mito o Realidad?";
    const plantilla = [
      `::: vf ${titulo}`,
      "[V] Primera afirmación verdadera | Explicación breve de por qué es verdadera.",
      "[F] Segunda afirmación falsa | Explicación breve de por qué es falsa.",
      ":::",
    ].join("\n");
    return asegurarBloqueSeparado(antes, plantilla, despues, titulo);
  }

  // accion === "dato"
  const cuerpo =
    seleccion.trim().length > 0
      ? seleccion.trim()
      : "Comparte un dato curioso o una conexión con la vida cotidiana.";
  const plantilla = ["::: dato ¿Sabías que...?", cuerpo, ":::"].join("\n");
  return asegurarBloqueSeparado(antes, plantilla, despues, cuerpo);
}

export function insertarVideoEnTexto(
  textoActual: string,
  inicio: number,
  fin: number,
  url: string,
  titulo?: string
): ResultadoEdicionLectura {
  const ini = Math.max(0, Math.min(inicio, textoActual.length));
  const end = Math.max(ini, Math.min(fin, textoActual.length));
  const antes = textoActual.slice(0, ini);
  const despues = textoActual.slice(end);
  const tituloLimpio = titulo?.trim() ?? "";
  const urlLimpia = url.trim();
  const cabecera = tituloLimpio.length > 0 ? `::: video ${tituloLimpio}` : "::: video";
  const bloque = `${cabecera}\n${urlLimpia}\n:::`;
  return asegurarBloqueSeparado(antes, bloque, despues);
}

export function insertarBloqueCrudoEnTexto(
  textoActual: string,
  inicio: number,
  fin: number,
  bloqueMarkdown: string
): ResultadoEdicionLectura {
  const ini = Math.max(0, Math.min(inicio, textoActual.length));
  const end = Math.max(ini, Math.min(fin, textoActual.length));
  const antes = textoActual.slice(0, ini);
  const despues = textoActual.slice(end);
  return asegurarBloqueSeparado(antes, bloqueMarkdown.trim(), despues);
}

export type EstadisticasLectura = {
  palabras: number;
  minutosLectura: number;
  videos: number;
  preguntas: number;
  retos: number;
  datos: number;
  juegos: number;
  simuladores: number;
};

export function analizarLecturaEnVivo(texto: string): EstadisticasLectura {
  const limpio = texto.trim();
  const palabras = limpio.length === 0 ? 0 : limpio.split(/\s+/).length;
  const minutosLectura = palabras === 0 ? 0 : Math.max(1, Math.round(palabras / 180));
  const bloques = partirEnBloques(texto);

  let videos = 0;
  let preguntas = 0;
  let retos = 0;
  let datos = 0;
  let juegos = 0;
  let simuladores = 0;

  for (const bloque of bloques) {
    if (bloque.tipo === "video") videos += 1;
    else if (bloque.tipo === "pregunta") preguntas += 1;
    else if (bloque.tipo === "intentalo") retos += 1;
    else if (bloque.tipo === "dato") datos += 1;
    else if (bloque.tipo === "simulador") simuladores += 1;
    else if (
      bloque.tipo === "relacionar" ||
      bloque.tipo === "completar" ||
      bloque.tipo === "ordenar" ||
      bloque.tipo === "clasificar" ||
      bloque.tipo === "vf"
    ) {
      juegos += 1;
    }
  }

  return { palabras, minutosLectura, videos, preguntas, retos, datos, juegos, simuladores };
}
