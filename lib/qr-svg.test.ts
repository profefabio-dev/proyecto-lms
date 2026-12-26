import { describe, expect, it } from "vitest";
import { generarDatosQrSvg } from "./qr-svg";

describe("generarDatosQrSvg (US55)", () => {
  it("genera un path SVG determinista y válido para una URL de YouTube", () => {
    const a = generarDatosQrSvg("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    const b = generarDatosQrSvg("https://www.youtube.com/watch?v=dQw4w9WgXcQ");

    expect(a).not.toBeNull();
    expect(a).toEqual(b);
    expect(a!.modulos).toBeGreaterThanOrEqual(21);
    expect(a!.viewBox).toBe(`0 0 ${a!.modulos + 4} ${a!.modulos + 4}`);
    expect(a!.path.startsWith("M")).toBe(true);
    expect(a!.path.length).toBeGreaterThan(100);
  });

  it("devuelve null cuando el texto está vacío o solo tiene espacios", () => {
    expect(generarDatosQrSvg("")).toBeNull();
    expect(generarDatosQrSvg("   \n\t  ")).toBeNull();
  });
});
