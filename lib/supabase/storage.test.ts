import { describe, it, expect, vi, beforeEach } from "vitest";

const uploadMock = vi.fn();
const removeMock = vi.fn();
const createSignedUrlMock = vi.fn();
const getPublicUrlMock = vi.fn();
const fromMock = vi.fn((_bucket: string) => ({
  upload: uploadMock,
  remove: removeMock,
  createSignedUrl: createSignedUrlMock,
  getPublicUrl: getPublicUrlMock,
}));

vi.mock("./admin", () => ({
  supabaseAdmin: {
    storage: {
      from: (bucket: string) => fromMock(bucket),
    },
  },
}));

import {
  esTipoDocumentoPermitido,
  subirDocumentoAStorage,
  eliminarDocumentoDeStorage,
  crearUrlDescarga,
  BUCKET_DOCUMENTOS,
  esTipoImagenPermitido,
  subirImagenCursoAStorage,
  eliminarImagenCursoDeStorage,
  pathDeImagenCursoSubida,
  BUCKET_IMAGENES_CURSO,
} from "./storage";
import { esDocumentoPdf } from "@/lib/documentos";

function buildFile(name: string, type: string, content = "contenido") {
  return new File([content], name, { type });
}

describe("esTipoDocumentoPermitido", () => {
  it("acepta PDF y Word", () => {
    expect(esTipoDocumentoPermitido("application/pdf")).toBe(true);
    expect(esTipoDocumentoPermitido("application/msword")).toBe(true);
    expect(
      esTipoDocumentoPermitido(
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      )
    ).toBe(true);
  });

  it("rechaza otros tipos (imagenes, ejecutables, etc.)", () => {
    expect(esTipoDocumentoPermitido("image/png")).toBe(false);
    expect(esTipoDocumentoPermitido("application/x-msdownload")).toBe(false);
  });
});

describe("esDocumentoPdf (US16)", () => {
  it("reconoce application/pdf como previsualizable", () => {
    expect(esDocumentoPdf("application/pdf")).toBe(true);
  });

  it("no marca los documentos Word como previsualizables", () => {
    expect(esDocumentoPdf("application/msword")).toBe(false);
    expect(
      esDocumentoPdf("application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ).toBe(false);
  });

  it("no marca otros tipos de archivo como previsualizables", () => {
    expect(esDocumentoPdf("image/png")).toBe(false);
    expect(esDocumentoPdf("")).toBe(false);
  });
});

describe("subirDocumentoAStorage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sube el archivo al bucket de documentos y devuelve el path generado", async () => {
    uploadMock.mockResolvedValue({ data: { path: "irrelevante" }, error: null });

    const archivo = buildFile("Guia de clase.pdf", "application/pdf");
    const resultado = await subirDocumentoAStorage("curso-1", archivo);

    expect(fromMock).toHaveBeenCalledWith(BUCKET_DOCUMENTOS);
    expect(uploadMock).toHaveBeenCalledTimes(1);
    const [path, subido, opciones] = uploadMock.mock.calls[0];
    expect(path).toMatch(/^curso-1\/.+-Guia_de_clase\.pdf$/);
    expect(subido).toBe(archivo);
    expect(opciones).toEqual({ contentType: "application/pdf", upsert: false });
    expect(resultado.path).toBe(path);
  });

  it("lanza un error si Storage rechaza la subida", async () => {
    uploadMock.mockResolvedValue({ data: null, error: { message: "bucket no existe" } });

    const archivo = buildFile("doc.pdf", "application/pdf");

    await expect(subirDocumentoAStorage("curso-1", archivo)).rejects.toThrow(
      /No se pudo subir el archivo/
    );
  });
});

describe("eliminarDocumentoDeStorage", () => {
  it("llama a remove con el path indicado", async () => {
    removeMock.mockResolvedValue({ data: null, error: null });

    await eliminarDocumentoDeStorage("curso-1/algo.pdf");

    expect(fromMock).toHaveBeenCalledWith(BUCKET_DOCUMENTOS);
    expect(removeMock).toHaveBeenCalledWith(["curso-1/algo.pdf"]);
  });
});

describe("crearUrlDescarga", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("devuelve la URL firmada cuando Storage responde bien", async () => {
    createSignedUrlMock.mockResolvedValue({
      data: { signedUrl: "https://ejemplo.test/firmada" },
      error: null,
    });

    const url = await crearUrlDescarga("curso-1/algo.pdf", 120);

    expect(createSignedUrlMock).toHaveBeenCalledWith("curso-1/algo.pdf", 120);
    expect(url).toBe("https://ejemplo.test/firmada");
  });

  it("devuelve null si Storage responde con error", async () => {
    createSignedUrlMock.mockResolvedValue({ data: null, error: { message: "no existe" } });

    const url = await crearUrlDescarga("curso-1/algo.pdf");

    expect(url).toBeNull();
  });
});

describe("esTipoImagenPermitido", () => {
  it("acepta JPG, PNG y WEBP", () => {
    expect(esTipoImagenPermitido("image/jpeg")).toBe(true);
    expect(esTipoImagenPermitido("image/png")).toBe(true);
    expect(esTipoImagenPermitido("image/webp")).toBe(true);
  });

  it("rechaza otros tipos (documentos, gif, etc.)", () => {
    expect(esTipoImagenPermitido("application/pdf")).toBe(false);
    expect(esTipoImagenPermitido("image/gif")).toBe(false);
  });
});

describe("subirImagenCursoAStorage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sube la imagen al bucket público y devuelve el path y la URL pública", async () => {
    uploadMock.mockResolvedValue({ data: { path: "irrelevante" }, error: null });
    getPublicUrlMock.mockReturnValue({
      data: { publicUrl: "https://storage.test/imagenes-cursos/abc-portada.png" },
    });

    const archivo = buildFile("Portada curso.png", "image/png");
    const resultado = await subirImagenCursoAStorage(archivo);

    expect(fromMock).toHaveBeenCalledWith(BUCKET_IMAGENES_CURSO);
    expect(uploadMock).toHaveBeenCalledTimes(1);
    const [path, subido, opciones] = uploadMock.mock.calls[0];
    expect(path).toMatch(/^.+-Portada_curso\.png$/);
    expect(subido).toBe(archivo);
    expect(opciones).toEqual({ contentType: "image/png", upsert: false });
    expect(resultado).toEqual({
      path,
      url: "https://storage.test/imagenes-cursos/abc-portada.png",
    });
  });

  it("lanza un error si Storage rechaza la subida", async () => {
    uploadMock.mockResolvedValue({ data: null, error: { message: "bucket no existe" } });

    const archivo = buildFile("portada.png", "image/png");

    await expect(subirImagenCursoAStorage(archivo)).rejects.toThrow(/No se pudo subir la imagen/);
  });
});

describe("eliminarImagenCursoDeStorage", () => {
  it("llama a remove con el path indicado", async () => {
    removeMock.mockResolvedValue({ data: null, error: null });

    await eliminarImagenCursoDeStorage("abc-portada.png");

    expect(fromMock).toHaveBeenCalledWith(BUCKET_IMAGENES_CURSO);
    expect(removeMock).toHaveBeenCalledWith(["abc-portada.png"]);
  });
});

describe("pathDeImagenCursoSubida (26/12/2026)", () => {
  const publica = (path: string) =>
    `https://ejemplo.supabase.co/storage/v1/object/public/imagenes-cursos/${path}`;

  it("saca la ruta de una URL publica de nuestro bucket", () => {
    expect(pathDeImagenCursoSubida(publica("abc-portada.png"))).toBe("abc-portada.png");
  });

  it("decodifica el nombre: un espacio llega como %20", () => {
    expect(pathDeImagenCursoSubida(publica("abc-mi%20portada.png"))).toBe("abc-mi portada.png");
  });

  it("ignora la query que Supabase a veces agrega", () => {
    expect(pathDeImagenCursoSubida(publica("abc.png?width=400"))).toBe("abc.png");
  });

  // Las tres cosas que conviven en `courses.imagen` y que NO son nuestras.
  it("devuelve null para una portada de la biblioteca", () => {
    expect(pathDeImagenCursoSubida("/portadas/robotica.svg")).toBeNull();
  });

  it("devuelve null para una URL externa", () => {
    expect(pathDeImagenCursoSubida("https://images.unsplash.com/photo-123")).toBeNull();
  });

  it("devuelve null para otro bucket del mismo proyecto", () => {
    expect(
      pathDeImagenCursoSubida(
        "https://ejemplo.supabase.co/storage/v1/object/public/documentos/guia.pdf"
      )
    ).toBeNull();
  });

  it("devuelve null para vacio, null e indefinido", () => {
    expect(pathDeImagenCursoSubida("")).toBeNull();
    expect(pathDeImagenCursoSubida(null)).toBeNull();
    expect(pathDeImagenCursoSubida(undefined)).toBeNull();
    expect(pathDeImagenCursoSubida(publica(""))).toBeNull();
  });

  // Equivocarse hacia este lado deja un archivo de mas; hacia el otro, borra
  // la portada de alguien.
  it("devuelve null si la ruta intenta salirse del bucket", () => {
    expect(pathDeImagenCursoSubida(publica("../documentos/guia.pdf"))).toBeNull();
    expect(pathDeImagenCursoSubida(publica("%2e%2e/otro.png"))).toBeNull();
    expect(pathDeImagenCursoSubida(publica("/absoluta.png"))).toBeNull();
  });

  it("devuelve null si el porcentaje esta suelto y no se puede decodificar", () => {
    expect(pathDeImagenCursoSubida(publica("100%-listo.png"))).toBeNull();
  });
});
