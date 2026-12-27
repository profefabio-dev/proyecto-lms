/**
 * US79 (Fase A1, 26/12/2026) — Mapa de dificultad pregunta por pregunta en Evaluaciones.
 *
 * Aprovecha `IntentosQuiz.respuestas` (JSON `{ [preguntaId]: opcionId }`) que la
 * plataforma ya guarda desde US40, sin migraciones de BD. Permite al Tutor ver
 * en segundos qué pregunta falló más el salón y cuál fue el distractor más
 * elegido para reforzar ese concepto en la próxima clase.
 */

export type PreguntaParaAnalitica = {
  id: string;
  enunciado: string;
  opciones: {
    id: string;
    texto: string;
    esCorrecta: boolean;
  }[];
};

export type IntentoParaAnalitica = {
  respuestas?: unknown;
  puntaje: number;
};

export type NivelDificultadPregunta = "facil" | "media" | "dificil" | "sin_datos";

export type AnaliticaPregunta = {
  preguntaId: string;
  numero: number;
  enunciado: string;
  totalRespuestas: number;
  aciertos: number;
  porcentajeAcierto: number | null;
  nivel: NivelDificultadPregunta;
  distractorPrincipal: { texto: string; veces: number } | null;
};

export type ResumenAnaliticaQuiz = {
  totalIntentos: number;
  promedioPuntaje: number | null;
  porPregunta: Map<string, AnaliticaPregunta>;
  paraReforzar: AnaliticaPregunta[];
};

function extraerMapaRespuestas(valor: unknown): Record<string, string> {
  if (!valor || typeof valor !== "object" || Array.isArray(valor)) {
    return {};
  }
  const resultado: Record<string, string> = {};
  for (const [k, v] of Object.entries(valor as Record<string, unknown>)) {
    if (typeof v === "string") {
      resultado[k] = v;
    }
  }
  return resultado;
}

export function clasificarDificultad(porcentajeAcierto: number | null): NivelDificultadPregunta {
  if (porcentajeAcierto === null) return "sin_datos";
  if (porcentajeAcierto >= 80) return "facil";
  if (porcentajeAcierto >= 50) return "media";
  return "dificil";
}

export function analizarPreguntasQuiz(
  preguntas: readonly PreguntaParaAnalitica[],
  intentos: readonly IntentoParaAnalitica[]
): ResumenAnaliticaQuiz {
  const porPregunta = new Map<string, AnaliticaPregunta>();
  const mapasIntentos = intentos.map((i) => extraerMapaRespuestas(i.respuestas));

  const promedioPuntaje =
    intentos.length > 0
      ? Math.round(intentos.reduce((acc, i) => acc + i.puntaje, 0) / intentos.length)
      : null;

  preguntas.forEach((pregunta, idx) => {
    const opcionesPorId = new Map<string, { texto: string; esCorrecta: boolean }>(
      pregunta.opciones.map((o) => [o.id, { texto: o.texto, esCorrecta: o.esCorrecta }])
    );

    let totalRespuestas = 0;
    let aciertos = 0;
    const conteoErroneas = new Map<string, number>();

    for (const respuestas of mapasIntentos) {
      const opcionElegidaId = respuestas[pregunta.id];
      if (!opcionElegidaId) continue;

      const opcion = opcionesPorId.get(opcionElegidaId);
      if (!opcion) continue;

      totalRespuestas += 1;
      if (opcion.esCorrecta) {
        aciertos += 1;
      } else {
        conteoErroneas.set(opcion.texto, (conteoErroneas.get(opcion.texto) ?? 0) + 1);
      }
    }

    const porcentajeAcierto =
      totalRespuestas > 0 ? Math.round((aciertos / totalRespuestas) * 100) : null;

    let distractorPrincipal: { texto: string; veces: number } | null = null;
    for (const [texto, veces] of conteoErroneas.entries()) {
      if (!distractorPrincipal || veces > distractorPrincipal.veces) {
        distractorPrincipal = { texto, veces };
      }
    }

    porPregunta.set(pregunta.id, {
      preguntaId: pregunta.id,
      numero: idx + 1,
      enunciado: pregunta.enunciado,
      totalRespuestas,
      aciertos,
      porcentajeAcierto,
      nivel: clasificarDificultad(porcentajeAcierto),
      distractorPrincipal,
    });
  });

  const paraReforzar = [...porPregunta.values()]
    .filter((p) => p.porcentajeAcierto !== null && p.porcentajeAcierto < 60)
    .sort((a, b) => (a.porcentajeAcierto ?? 100) - (b.porcentajeAcierto ?? 100));

  return {
    totalIntentos: intentos.length,
    promedioPuntaje,
    porPregunta,
    paraReforzar,
  };
}
