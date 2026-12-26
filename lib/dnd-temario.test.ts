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
  it("reconoce la zona de bloque nuevo con seccionDestinoId null", () => {
    expect(resolverDestinoTema("drop-tema-nuevo-bloque")).toEqual({
      valido: true,
      seccionDestinoId: null,
    });
  });

  it("reconoce un bloque existente por prefijo drop-bloque:", () => {
    expect(resolverDestinoTema("drop-bloque:sec-123")).toEqual({
      valido: true,
      seccionDestinoId: "sec-123",
    });
  });

  it("rechaza ids que no sean zonas válidas de tema (lecciones, bloque sortable o null)", () => {
    expect(resolverDestinoTema(null)).toEqual({ valido: false });
    expect(resolverDestinoTema(undefined)).toEqual({ valido: false });
    expect(resolverDestinoTema("leccion:abc")).toEqual({ valido: false });
    expect(resolverDestinoTema("bloque:sec-123")).toEqual({ valido: false });
    expect(resolverDestinoTema("drop-bloque:")).toEqual({ valido: false });
  });
});

describe("detectarColisionTemario (US67 + US68)", () => {
  const rectNuevoBloque = crearRect(0, 0, 500, 80);
  const rectBloque1 = crearRect(0, 100, 500, 200);
  const rectLeccion1 = crearRect(20, 150, 460, 60);

  const contenedores = [
    crearContenedor("drop-tema-nuevo-bloque", rectNuevoBloque),
    crearContenedor("bloque:s1", rectBloque1),
    crearContenedor("drop-bloque:s1", rectBloque1),
    crearContenedor("leccion:l1", rectLeccion1),
  ];

  const droppableRects = new Map([
    ["drop-tema-nuevo-bloque", rectNuevoBloque],
    ["bloque:s1", rectBloque1],
    ["drop-bloque:s1", rectBloque1],
    ["leccion:l1", rectLeccion1],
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

  it("al arrastrar un tema sobre la zona de bloque nuevo, colisiona exactamente con drop-tema-nuevo-bloque", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(100, 10, 280, 60),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 40 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["drop-tema-nuevo-bloque"]);
  });

  it("al arrastrar un tema sobre un bloque existente, colisiona solo con drop-bloque:s1 (nunca con leccion:l1 ni bloque:s1)", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "tema-biblioteca:python-variables-condicionales",
        data: { current: { tipo: "tema-biblioteca", temaId: "python-variables-condicionales" } },
      } as never,
      collisionRect: crearRect(100, 140, 280, 60),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 170 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["drop-bloque:s1"]);
  });

  it("al arrastrar una lección sobre otra lección, prioriza la lección exacta sobre el contenedor del bloque", () => {
    const colisiones = detectarColisionTemario({
      active: {
        id: "leccion:l2",
        data: { current: { tipo: "leccion", contentId: "l2", seccionId: "s1" } },
      } as never,
      collisionRect: crearRect(30, 160, 440, 50),
      droppableRects,
      droppableContainers: contenedores as never,
      pointerCoordinates: { x: 200, y: 175 },
    });

    expect(colisiones.map((c) => c.id)).toEqual(["leccion:l1"]);
  });
});
