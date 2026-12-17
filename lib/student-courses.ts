/**
 * Clasificación de cursos en el panel del Estudiante.
 *
 * Un curso archivado por el Tutor (`ARCHIVADO`, etiquetado como "Finalizado")
 * se conserva en "Mis cursos" para que el estudiante pueda consultar lo que ya
 * cursó, pero no puede seguir sumando en "En Curso" ni sugerirse en
 * "Continuar donde lo dejaste" (hallazgo del recorrido 03/12/2026).
 */

export type CategoriaCursoEstudiante = "en_curso" | "completado" | "finalizado";

export type CursoClasificable = {
  completado: boolean;
  archivado: boolean;
};

export function clasificarCursoEstudiante(curso: CursoClasificable): CategoriaCursoEstudiante {
  if (curso.archivado) {
    return "finalizado";
  }
  if (curso.completado) {
    return "completado";
  }
  return "en_curso";
}

export function contarCursosEstudiante<T extends CursoClasificable>(cursos: T[]) {
  let enProgreso = 0;
  let completados = 0;
  let finalizados = 0;

  for (const curso of cursos) {
    const categoria = clasificarCursoEstudiante(curso);
    if (categoria === "en_curso") enProgreso += 1;
    else if (categoria === "completado") completados += 1;
    else finalizados += 1;
  }

  return {
    total: cursos.length,
    enProgreso,
    completados,
    finalizados,
  };
}
