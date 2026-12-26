import QRCode from "qrcode";

/**
 * US55 — generador de código QR vectorial en servidor (26/12/2026).
 *
 * Se genera acá y no con un servicio externo de imágenes: las guías nunca
 * envían URLs ni peticiones a terceros al imprimirse, funcionan sin conexión
 * y el QR sale nítido a cualquier resolución de impresora o PDF.
 *
 * Devuelve los datos para pintar un `<svg><path d={path} /></svg>` directo en
 * JSX — sin `dangerouslySetInnerHTML`.
 */

export type DatosQrSvg = {
  viewBox: string;
  path: string;
  modulos: number;
};

const MARGEN_MODULOS = 2;

export function generarDatosQrSvg(texto: string): DatosQrSvg | null {
  const limpio = texto.trim();
  if (limpio.length === 0) return null;

  try {
    const qr = QRCode.create(limpio, { errorCorrectionLevel: "M" });
    const tamano = qr.modules.size;
    const total = tamano + MARGEN_MODULOS * 2;
    const segmentos: string[] = [];

    // Agrupamos módulos contiguos en cada fila en un solo rectángulo para que
    // el `<path>` sea compacto y no tenga líneas fantasma entre celdas al
    // imprimir en PDF.
    for (let fila = 0; fila < tamano; fila += 1) {
      let col = 0;
      while (col < tamano) {
        if (!qr.modules.get(fila, col)) {
          col += 1;
          continue;
        }

        const inicio = col;
        while (col < tamano && qr.modules.get(fila, col)) {
          col += 1;
        }
        const ancho = col - inicio;
        const x = inicio + MARGEN_MODULOS;
        const y = fila + MARGEN_MODULOS;
        segmentos.push(`M${x} ${y}h${ancho}v1h-${ancho}z`);
      }
    }

    return {
      viewBox: `0 0 ${total} ${total}`,
      path: segmentos.join(""),
      modulos: tamano,
    };
  } catch {
    return null;
  }
}
