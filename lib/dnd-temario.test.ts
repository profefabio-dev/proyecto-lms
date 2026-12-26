import { describe, expect, it } from "vitest";
import { detectarColisionTemario, resolverDestinoTema } from "./dnd-temario";

function crearRect(left: number, top: number, width: number, height: number) {
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
  };
}

function crearContenedor(id: string, rect: ReturnType<typeof crearRect>) {
  return {
    id,
    data: { current: {} },
    disabled: false,
    node: { current: null },
    rect: { current: rect },
  };
}

describe("resolverDestinoTema (US68)", () => {
  it("reconoce la zona de bloque nuevo al final con posicionBloque null", () => {
    expect(resolverDestinoTema("drop-tema-nuevo-bloque")).toEqual({
      valido: true,
      seccionDestinoId: null,
      posicionBloque: null,
    });
  });

  it("reconoce zonas posicionales exactas (comienzo, entre bloques y final)", () => {
    expect(resolverDestinoTema("drop-posicion:0")).toEqual({
      valido: true,
      seccionDestinoId: null,
      posicionBloque: 0,
    });
    expect(resolverDestinoTema("drop-posicion:2")).toEqual({
      valido: true,
      seccionDestinoId: null,
      posicionBloque: 2,
    });
  });

  it("reconoce un bloque existente por prefijo drop-bloque:", () => {
    expect(resolverDestinoTema("drop-bloque:sec-123")).toEqual({
      valido: true,
      seccionDestinoId: "sec-123",
      posicionBloque: null,
    });
  });

  it("rechaza ids que no sean zonas válidas de tema (lecciones, bloque sortable, posición inválida o null)", () => {
    expect(resolverDestinoTema(null)).toEqual({ valido: false });
    expect(resolverDestinoTema(undefined)).toEqual({ valido: false });
    expect(resolverDestinoTema("leccion:abc")).toEqual({ valido: false });
    expect(resolverDestinoTema("bloque:sec-123")).toEqual({ valido: false });
    expect(resolverDestinoTema("drop-bloque:")).toEqual({ valido: false });
    expect(resolverDestinoTema("drop-posicion:-1")).toEqual({ valido: false });
    expect(resolverDestinoTema("drop-posicion:abc")).toEqual({ valido: false });
  });
});

describe("detectarColisionTemario (US67 + US68)", () => {
  const rectComienzo = crearRect(0, 0, 500, 44);
  const rectBloque1 = crearRect(0, 56, 500, 200);
  const rectLeccion1 = crearRect(20, 110, 460, 60);
  const rectFinal = crearRect(0, 268, 500, 56);

  const contenedores = [
    crearContenedor("drop-posicion:0", rectComienzo),
    crearContenedor("bloque:s1", rectBloque1),
    crearContenedor("drop-bloque:s1", rectBloque1),
    crearContenedor("leccion:l1", rectLeccion1),
    crearContenedor("drop-posicion:1", rectFinal),
  ];

  const droppableRects = new Map([
    ["drop-posicion:0", rectComienzo],
    ["bloque:s1", rectBloque1],
    ["drop-bloque:s1", rectBloque1],
    ["leccion:l1", rectLeccion1],
    ["drop-posicion:1", rectFinal],
  ]);

  it("al arrastrar un tema de biblioteca fuera de toda zona (en el panel derecho), NO devuelve colisión", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(650, 120, 280, 100),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 750, y: 150 },
    });

    expect(colisiones).toEqual([]);
  });

  it("al arrastrar un tema sobre la ranura del comienzo, colisiona exactamente con drop-posicion:0", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(100, 4, 280, 40),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 20 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["drop-posicion:0"]);
  });

  it("al arrastrar un tema sobre la ranura del final, colisiona exactamente con drop-posicion:1", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(100, 270, 280, 40),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 290 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["drop-posicion:1"]);
  });

  it("al arrastrar un tema sobre un bloque existente, colisiona solo con drop-bloque:s1 (nunca con leccion:l1 ni bloque:s1)", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(100, 110, 280, 60),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 140 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["drop-bloque:s1"]);
  });

  it("al arrastrar una lección sobre otra lección, prioriza la lección exacta sobre el contenedor del bloque", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "leccion:l2",
        data: { current: { tipo: "leccion", contentId: "l2", seccionId: "s1" } },
      } as never,
      collisionRect: crearRect(30, 120, 440, 50),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 135 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["leccion:l1"]);
  });
});
