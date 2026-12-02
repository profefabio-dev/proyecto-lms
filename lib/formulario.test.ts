/**
 * Que un error no borre lo escrito (02/12/2026).
 *
 * Acá solo se prueba la mitad del servidor, `loQueEscribio`, que es pura.
 * La del navegador —`useFormularioRecordado`— se verifica en el navegador:
 * este proyecto no monta componentes en las pruebas.
 */
import { describe, it, expect } from "vitest";
import { loQueEscribio } from "./formulario";

function formulario(campos: Record<string, string | File>) {
  const fd = new FormData();
  for (const [clave, valor] of Object.entries(campos)) fd.set(clave, valor);
  return fd;
}

describe("loQueEscribio", () => {
  it("devuelve tal cual lo que venía escrito", () => {
    const fd = formulario({
      titulo: "  Circuitos en serie ",
      instrucciones: "Línea uno\nLínea dos",
    });

    // Sin recortar ni normalizar: lo que vuelve al formulario tiene que ser
    // idéntico a lo que la persona tenía en pantalla, espacios incluidos.
    expect(loQueEscribio(fd, ["titulo", "instrucciones"])).toEqual({
      titulo: "  Circuitos en serie ",
      instrucciones: "Línea uno\nLínea dos",
    });
  });

  it("un campo que no vino sale vacío, no indefinido", () => {
    // Importa: el formulario lo usa como `defaultValue`, y `undefined` ahí
    // convierte un campo controlado en no controlado a mitad de camino.
    expect(loQueEscribio(formulario({}), ["titulo"])).toEqual({ titulo: "" });
  });

  it("un archivo sale vacío, porque no se puede devolver", () => {
    // El navegador no deja que una página le asigne un archivo a un campo.
    // Lo que no se puede restaurar no se finge: sale vacío y el formulario
    // avisa que hay que volver a elegirlo.
    const fd = formulario({
      texto: "mi respuesta",
      archivo: new File(["x"], "tarea.pdf", { type: "application/pdf" }),
    });

    expect(loQueEscribio(fd, ["texto", "archivo"])).toEqual({
      texto: "mi respuesta",
      archivo: "",
    });
  });

  it("solo devuelve los campos pedidos", () => {
    // Nada de volcar el FormData entero: un `courseId` oculto o un token no
    // tienen por qué viajar de vuelta a la pantalla.
    const fd = formulario({ titulo: "Algo", courseId: "curso-1" });

    expect(loQueEscribio(fd, ["titulo"])).toEqual({ titulo: "Algo" });
  });
});
