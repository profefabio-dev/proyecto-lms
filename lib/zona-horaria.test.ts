/**
 * La zona horaria del colegio (01/12/2026).
 *
 * Estas pruebas existen por un defecto concreto encontrado probando en
 * producción: las fechas de una actividad se corrían **cinco horas cada vez
 * que se abría y guardaba** el editor, porque cada pieza usaba la hora
 * local de donde corría — Colombia en el computador del docente, UTC en el
 * servidor.
 *
 * Por eso todas fijan **instantes absolutos** (con `Z`) y lo que debe verse
 * en Colombia. Una prueba que construya la fecha con la hora local y
 * espere la hora local pasa siempre y no comprueba nada: es la que había.
 */
import { describe, it, expect } from "vitest";
import {
  DESFASE_DEL_COLEGIO,
  ZONA_DEL_COLEGIO,
  fechaDesdeCampoLocal,
  formatearFecha,
  formatearFechaHora,
  valorParaCampoDeFecha,
} from "./zona-horaria";

describe("fechaDesdeCampoLocal", () => {
  it("lee la hora escrita como hora de Colombia, no como UTC", () => {
    // Las 11:59 de la noche del 10 en Bogotá son las 4:59 de la madrugada
    // del 11 en UTC. Si esto diera 2026-12-10T23:59:00.000Z, el servidor
    // estaría guardando cinco horas antes de lo que el docente escribió.
    const fecha = fechaDesdeCampoLocal("2026-12-10T23:59");

    expect(fecha).toBeInstanceOf(Date);
    expect((fecha as Date).toISOString()).toBe("2026-12-11T04:59:00.000Z");
  });

  it("acepta el valor con segundos, que algunos navegadores agregan", () => {
    const fecha = fechaDesdeCampoLocal("2026-12-10T23:59:30");

    expect((fecha as Date).toISOString()).toBe("2026-12-11T04:59:00.000Z");
  });

  it("un campo vacío quita la fecha", () => {
    // Es la única forma de volver atrás después de poner un plazo por error.
    expect(fechaDesdeCampoLocal("")).toBeNull();
    expect(fechaDesdeCampoLocal("   ")).toBeNull();
  });

  it("avisa cuando no se entiende, en vez de inventar una fecha", () => {
    expect(fechaDesdeCampoLocal("mañana")).toBe("invalida");
    expect(fechaDesdeCampoLocal("2026-13-45T99:99")).toBe("invalida");
    expect(fechaDesdeCampoLocal("2026-12-10")).toBe("invalida");
  });
});

describe("valorParaCampoDeFecha", () => {
  it("muestra la hora de Colombia de ese instante", () => {
    // El mismo instante de arriba tiene que volver a verse como 23:59.
    const fecha = new Date("2026-12-11T04:59:00.000Z");

    expect(valorParaCampoDeFecha(fecha)).toBe("2026-12-10T23:59");
  });

  it("sin fecha, el campo va vacío", () => {
    expect(valorParaCampoDeFecha(null)).toBe("");
  });

  it("la medianoche se escribe 00:00 y no 24:00", () => {
    // Algunos motores devuelven "24" con hour12:false.
    const medianoche = new Date("2026-12-11T05:00:00.000Z");

    expect(valorParaCampoDeFecha(medianoche)).toBe("2026-12-11T00:00");
  });

  it("IDA Y VUELTA: lo que se muestra es lo que se vuelve a guardar", () => {
    // **Esta es la prueba del defecto.** Abrir el editor y guardar sin
    // tocar nada tiene que dejar la fecha exactamente igual. Antes restaba
    // cinco horas en cada vuelta, y se notaba solo después de la segunda.
    const original = new Date("2026-12-11T04:59:00.000Z");

    let actual = original;
    for (let vuelta = 0; vuelta < 3; vuelta += 1) {
      const enElCampo = valorParaCampoDeFecha(actual);
      actual = fechaDesdeCampoLocal(enElCampo) as Date;
    }

    expect(actual.toISOString()).toBe(original.toISOString());
  });
});

describe("formatear para mostrar", () => {
  it("muestra el día de Colombia, no el de UTC", () => {
    // Las 9 de la noche del 10 en Bogotá ya son el 11 en UTC. Si esto
    // dijera 11, el estudiante vería un plazo un día después del real.
    const fecha = new Date("2026-12-11T02:00:00.000Z");

    expect(formatearFecha(fecha)).toBe("10/12/2026");
  });

  it("muestra la hora de Colombia", () => {
    const fecha = new Date("2026-12-11T04:59:00.000Z");

    // Se comprueba el contenido y no la puntuación exacta, que cambia entre
    // versiones de Node.
    const texto = formatearFechaHora(fecha);
    expect(texto).toContain("10/12/2026");
    expect(texto).toContain("11:59");
  });
});

describe("la zona declarada", () => {
  it("es la de Colombia y no tiene horario de verano", () => {
    expect(ZONA_DEL_COLEGIO).toBe("America/Bogota");
    expect(DESFASE_DEL_COLEGIO).toBe("-05:00");

    // En junio y en diciembre el desfase es el mismo: si algún día deja de
    // serlo, esta prueba avisa antes que un docente.
    const junio = new Date("2026-06-15T12:00:00.000Z");
    const diciembre = new Date("2026-12-15T12:00:00.000Z");

    expect(valorParaCampoDeFecha(junio)).toBe("2026-06-15T07:00");
    expect(valorParaCampoDeFecha(diciembre)).toBe("2026-12-15T07:00");
  });
});
