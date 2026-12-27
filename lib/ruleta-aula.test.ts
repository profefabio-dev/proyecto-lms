import { describe, expect, it } from "vitest";
import {
  armarEquiposEquilibrados,
  formatearEquiposParaCopiar,
  sortearSiguienteEstudiante,
  type EstudianteRuleta,
} from "./ruleta-aula";

const SALON: EstudianteRuleta[] = [
  { id: "1", nombre: "Ana Gómez", grado: "7A" },
  { id: "2", nombre: "Bruno Díaz", grado: "7A" },
  { id: "3", nombre: "Camila Ruiz", grado: "7A" },
  { id: "4", nombre: "Diego Pérez", grado: "7A" },
  { id: "5", nombre: "Elena Mora", grado: "7A" },
];

describe("lib/ruleta-aula (Ruleta de participación y Armador de equipos, US82)", () => {
  it("sortea sin repetir hasta completar toda la ronda", () => {
    const elegidos = new Set<string>();
    for (let i = 0; i < SALON.length; i += 1) {
      const elegido = sortearSiguienteEstudiante(SALON, elegidos, () => 0);
      expect(elegido).not.toBeNull();
      expect(elegidos.has(elegido!.id)).toBe(false);
      elegidos.add(elegido!.id);
    }
    expect(elegidos.size).toBe(SALON.length);
    expect(sortearSiguienteEstudiante(SALON, elegidos, () => 0)).toBeNull();
  });

  it("arma equipos equilibrados sin dejar a nadie solo con 5 estudiantes en parejas", () => {
    const equipos = armarEquiposEquilibrados(SALON, 2, () => 0.42);
    expect(equipos).toHaveLength(2);
    expect(equipos.every((e) => e.integrantes.length >= 2)).toBe(true);
    const totalAsignados = equipos.reduce((acc, e) => acc + e.integrantes.length, 0);
    expect(totalAsignados).toBe(5);

    const texto = formatearEquiposParaCopiar(equipos);
    expect(texto).toContain("Equipo 1:");
    expect(texto).toContain("(7A)");
  });

  it("devuelve lista vacía si no hay estudiantes inscritos", () => {
    expect(armarEquiposEquilibrados([], 3)).toEqual([]);
    expect(sortearSiguienteEstudiante([], new Set())).toBeNull();
  });
});
