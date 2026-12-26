import type { ColorBloque, IconoBloque } from "@/lib/bloques";

/**
 * Ola 2 — Paso 5: Plantillas de estructura inicial del libro al crear un curso.
 *
 * Elimina el síndrome de la página en blanco (estilo Kajabi / Coursera) sin
 * tocar el esquema de base de datos: al crear un curso nuevo, el docente puede
 * dejarlo en blanco o arrancarlo ya dividido en temas listos para llenar.
 */

export type SeccionDePlantilla = {
  titulo: string;
  color: ColorBloque;
  icono: IconoBloque;
};

export type PlantillaCurso = {
  id: "en_blanco" | "periodos_4" | "proyecto_steam" | "unidad_practica";
  nombre: string;
  descripcion: string;
  secciones: SeccionDePlantilla[];
};

export const PLANTILLAS_CURSO: readonly PlantillaCurso[] = [
  {
    id: "en_blanco",
    nombre: "Libro en blanco",
    descripcion: "Empieza sin temas y ármalo libremente o desde la Biblioteca de Temas.",
    secciones: [],
  },
  {
    id: "periodos_4",
    nombre: "4 Periodos académicos",
    descripcion: "Estructura escolar anual lista para organizar el año completo.",
    secciones: [
      { titulo: "Periodo 1 · Fundamentos", color: "cian", icono: "libro" },
      { titulo: "Periodo 2 · Profundización", color: "verde", icono: "idea" },
      { titulo: "Periodo 3 · Aplicación práctica", color: "ambar", icono: "codigo" },
      { titulo: "Periodo 4 · Proyecto y cierre", color: "violeta", icono: "construir" },
    ],
  },
  {
    id: "proyecto_steam",
    nombre: "Proyecto STEAM (4 fases)",
    descripcion: "Recorrido guiado desde el reto hasta el prototipo y evaluación.",
    secciones: [
      { titulo: "Explora el problema", color: "cian", icono: "experimento" },
      { titulo: "Diseña la solución", color: "ambar", icono: "diseno" },
      { titulo: "Construye el prototipo", color: "verde", icono: "construir" },
      { titulo: "Evalúa y presenta", color: "violeta", icono: "datos" },
    ],
  },
  {
    id: "unidad_practica",
    nombre: "Módulo práctico (3 pasos)",
    descripcion: "Ideal para un curso corto: teoría esencial, taller guiado y evaluación.",
    secciones: [
      { titulo: "Conceptos clave", color: "cian", icono: "libro" },
      { titulo: "Taller y práctica guiada", color: "verde", icono: "herramienta" },
      { titulo: "Reto y evaluación final", color: "rosa", icono: "idea" },
    ],
  },
];

export function buscarPlantillaCurso(id: string | null | undefined): PlantillaCurso | undefined {
  if (!id) return undefined;
  return PLANTILLAS_CURSO.find((p) => p.id === id);
}

export function seccionesDePlantilla(id: string | null | undefined): SeccionDePlantilla[] {
  return buscarPlantillaCurso(id)?.secciones ?? [];
}
