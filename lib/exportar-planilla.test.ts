import { describe, expect, it } from "vitest";
import {
  construirCsvPlanilla,
  escaparCeldaCsv,
  nombreArchivoPlanilla,
} from "./exportar-planilla";

describe("exportar-planilla (US76)", () => {
  it("escapa separadores, comillas y neutraliza fórmulas peligrosas para Excel", () => {
    expect(escaparCeldaCsv("Sofía Muñoz")).toBe("Sofía Muñoz");
    expect(escaparCeldaCsv('Taller "A"; parte 1')).toBe('"Taller ""A""; parte 1"');
    expect(escaparCeldaCsv("=CMD()")).toBe("'=CMD()");
    expect(escaparCeldaCsv("+1+1")).toBe("'+1+1");
  });

  it("construye un CSV con BOM UTF-8, separador ';' y escala colombiana 1.0–5.0", () => {
    const csv = construirCsvPlanilla({
      columnas: [
        { id: "a1", titulo: "Taller LED", tipo: "ACTIVIDAD" },
        { id: "q1", titulo: "Quiz Sensores", tipo: "EVALUACION" },
      ],
      filas: [
        {
          nombre: "Sofía Muñoz",
          grado: "7A",
          avanceTexto: "4/4 (100%)",
          celdas: [
            { estado: "calificada", porcentaje: 80 },
            { estado: "calificada", porcentaje: 100 },
          ],
          promedio: 90,
          sinEntregar: 0,
        },
        {
          nombre: "Mateo Silva",
          grado: "7A",
          avanceTexto: "1/4 (25%)",
          celdas: [{ estado: "sin_calificar" }, { estado: "sin_entregar" }],
          promedio: null,
          sinEntregar: 1,
        },
      ],
    });

    expect(csv.startsWith("\uFEFF")).toBe(true);
    const lineas = csv.slice(1).split("\r\n");
    expect(lineas[0]).toBe(
      "Estudiante;Grado;Avance lecciones;Tarea: Taller LED;Evaluación: Quiz Sensores;Promedio (%);Nota (1.0-5.0);Sin entregar"
    );
    expect(lineas[1]).toBe("Sofía Muñoz;7A;4/4 (100%);80%;100%;90%;4.5;0");
    expect(lineas[2]).toBe("Mateo Silva;7A;1/4 (25%);Por calificar;Sin entregar;;;1");
  });

  it("genera nombres de archivo limpios sin tildes ni caracteres raros", () => {
    expect(nombreArchivoPlanilla("Diseño y Robótica 7°")).toBe("planilla-diseno-y-robotica-7.csv");
    expect(nombreArchivoPlanilla("Matemáticas", "7A")).toBe("planilla-matematicas-7a.csv");
  });
});
