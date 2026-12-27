"use client";

import { useState } from "react";
import {
  Columns3,
  FlaskConical,
  Link2,
  ListOrdered,
  Plus,
  Puzzle,
  Sparkles,
  Trash2,
  Wand2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { detectarProveedorSimulador } from "@/lib/bloques-de-leccion";
import { cn } from "@/lib/utils";

type TipoConstructor =
  | "relacionar"
  | "completar"
  | "ordenar"
  | "clasificar"
  | "vf"
  | "simulador";

const PESTANAS: { id: TipoConstructor; label: string; icon: typeof Link2 }[] = [
  { id: "relacionar", label: "Relacionar", icon: Link2 },
  { id: "completar", label: "Completar", icon: Puzzle },
  { id: "ordenar", label: "Ordenar", icon: ListOrdered },
  { id: "clasificar", label: "Clasificar", icon: Columns3 },
  { id: "vf", label: "Mito / Realidad", icon: Zap },
  { id: "simulador", label: "Simulador STEAM", icon: FlaskConical },
];

/**
 * US82 (27/12/2026) — Constructor Visual de Juegos sin sintaxis `:::` ni IA.
 *
 * Permite que cualquier docente (de cualquier área, sin saber Markdown) cree
 * actividades interactivas estilo Educaplay / Wordwall llenando casillas
 * claras; al confirmar, inserta el bloque exacto en el editor de lectura.
 */
export function ConstructorJuegosDialog({
  onInsertarBloque,
}: {
  onInsertarBloque: (bloqueMarkdown: string) => void;
}) {
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState<TipoConstructor>("relacionar");
  const [error, setError] = useState<string | null>(null);

  // 1. Relacionar
  const [relTitulo, setRelTitulo] = useState("Relaciona cada concepto con su función");
  const [relPares, setRelPares] = useState<{ izq: string; der: string }[]>([
    { izq: "", der: "" },
    { izq: "", der: "" },
    { izq: "", der: "" },
  ]);

  // 2. Completar (hacer clic en palabras para volverlas hueco)
  const [compTitulo, setCompTitulo] = useState("Completa los espacios con las palabras clave");
  const [compFrase, setCompFrase] = useState(
    "Un algoritmo es una secuencia ordenada de pasos para resolver un problema."
  );
  const [indicesHueco, setIndicesHueco] = useState<number[]>([1, 7]);

  // 3. Ordenar
  const [ordTitulo, setOrdTitulo] = useState("Ordena los pasos del proceso");
  const [ordPasos, setOrdPasos] = useState<string[]>(["", "", ""]);

  // 4. Clasificar
  const [clasTitulo, setClasTitulo] = useState("Clasifica cada elemento en su grupo");
  const [clasGrupos, setClasGrupos] = useState<{ nombre: string; elementos: string }[]>([
    { nombre: "Grupo A", elementos: "" },
    { nombre: "Grupo B", elementos: "" },
  ]);

  // 5. Mito o Realidad (V/F)
  const [vfTitulo, setVfTitulo] = useState("¿Mito o Realidad?");
  const [vfItems, setVfItems] = useState<
    { enunciado: string; esVerdadero: boolean; explicacion: string }[]
  >([
    { enunciado: "", esVerdadero: true, explicacion: "" },
    { enunciado: "", esVerdadero: false, explicacion: "" },
  ]);

  // 6. Simulador STEAM
  const [simTitulo, setSimTitulo] = useState("Laboratorio interactivo");
  const [simUrl, setSimUrl] = useState("");

  const palabrasFrase = compFrase
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);

  const alternarPalabraHueco = (idx: number) => {
    setIndicesHueco((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const construirEInsertar = () => {
    setError(null);

    if (tipo === "relacionar") {
      const validos = relPares
        .map((p) => ({ izq: p.izq.trim(), der: p.der.trim() }))
        .filter((p) => p.izq && p.der);
      if (validos.length < 2) {
        setError("Completa al menos 2 parejas (concepto y definición).");
        return;
      }
      const bloque = [
        `::: relacionar ${relTitulo.trim() || "Relaciona las columnas"}`,
        ...validos.map((p) => `${p.izq} = ${p.der}`),
        ":::",
      ].join("\n");
      onInsertarBloque(bloque);
      setAbierto(false);
      return;
    }

    if (tipo === "completar") {
      const huecosValidos = indicesHueco.filter((i) => i >= 0 && i < palabrasFrase.length);
      if (palabrasFrase.length === 0 || huecosValidos.length === 0) {
        setError("Escribe una frase y toca al menos 1 palabra para convertirla en hueco.");
        return;
      }
      const fraseConHuecos = palabrasFrase
        .map((palabra, idx) => {
          if (!huecosValidos.includes(idx)) return palabra;
          const m = /^([^.,;:!?¿¡"']+)([.,;:!?]*)$/.exec(palabra);
          if (!m) return `[${palabra}]`;
          return `[${m[1]}]${m[2]}`;
        })
        .join(" ");
      const bloque = [
        `::: completar ${compTitulo.trim() || "Completa los espacios"}`,
        fraseConHuecos,
        ":::",
      ].join("\n");
      onInsertarBloque(bloque);
      setAbierto(false);
      return;
    }

    if (tipo === "ordenar") {
      const pasos = ordPasos.map((p) => p.trim()).filter(Boolean);
      if (pasos.length < 3) {
        setError("Escribe al menos 3 pasos en el orden correcto.");
        return;
      }
      const bloque = [
        `::: ordenar ${ordTitulo.trim() || "Ordena la secuencia"}`,
        ...pasos.map((p, i) => `${i + 1}. ${p}`),
        ":::",
      ].join("\n");
      onInsertarBloque(bloque);
      setAbierto(false);
      return;
    }

    if (tipo === "clasificar") {
      const gruposValidos = clasGrupos
        .map((g) => ({
          nombre: g.nombre.trim(),
          items: g.elementos
            .split(/[,;]/)
            .map((x) => x.trim())
            .filter(Boolean),
        }))
        .filter((g) => g.nombre && g.items.length > 0);
      const totalItems = gruposValidos.reduce((acc, g) => acc + g.items.length, 0);
      if (gruposValidos.length < 2 || totalItems < 3) {
        setError("Completa al menos 2 grupos y 3 elementos en total (separados por coma).");
        return;
      }
      const bloque = [
        `::: clasificar ${clasTitulo.trim() || "Clasifica los elementos"}`,
        ...gruposValidos.map((g) => `${g.nombre}: ${g.items.join(", ")}`),
        ":::",
      ].join("\n");
      onInsertarBloque(bloque);
      setAbierto(false);
      return;
    }

    if (tipo === "vf") {
      const validas = vfItems
        .map((i) => ({
          enunciado: i.enunciado.trim(),
          esVerdadero: i.esVerdadero,
          explicacion: i.explicacion.trim(),
        }))
        .filter((i) => i.enunciado.length > 0);
      if (validas.length < 2) {
        setError("Escribe al menos 2 afirmaciones para Mito o Realidad.");
        return;
      }
      const bloque = [
        `::: vf ${vfTitulo.trim() || "¿Mito o Realidad?"}`,
        ...validas.map(
          (i) =>
            `[${i.esVerdadero ? "V" : "F"}] ${i.enunciado}${i.explicacion ? ` | ${i.explicacion}` : ""}`
        ),
        ":::",
      ].join("\n");
      onInsertarBloque(bloque);
      setAbierto(false);
      return;
    }

    // simulador
    const proveedor = detectarProveedorSimulador(simUrl);
    if (!proveedor) {
      setError(
        "Pega un enlace https:// de una plataforma educativa permitida: PhET Colorado, Scratch, Tinkercad, Wokwi o GeoGebra."
      );
      return;
    }
    const bloque = [
      `::: simulador ${simTitulo.trim() || `Laboratorio ${proveedor}`}`,
      simUrl.trim(),
      ":::",
    ].join("\n");
    onInsertarBloque(bloque);
    setAbierto(false);
  };

  return (
    <Dialog open={abierto} onOpenChange={setAbierto}>
      <DialogTrigger
        render={
          <button
            type="button"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Wand2 className="size-3.5" aria-hidden="true" />
            Constructor visual
          </button>
        }
      />

      <DialogContent
        titulo="Constructor visual de juegos y actividades"
        descripcion="Crea juegos interactivos llenando casillas simples, sin escribir códigos ni sintaxis especial."
        className="sm:max-w-3xl"
      >
        <div className="space-y-4">
          {/* Pestañas de tipo de actividad */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Tipo de juego">
            {PESTANAS.map((tab) => {
              const Icono = tab.icon;
              const activa = tipo === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activa}
                  onClick={() => {
                    setTipo(tab.id);
                    setError(null);
                  }}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors",
                    activa
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/80 bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icono className="size-3.5" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 1. RELACIONAR */}
          {tipo === "relacionar" && (
            <div className="space-y-3">
              <Input
                value={relTitulo}
                onChange={(e) => setRelTitulo(e.target.value)}
                placeholder="Título de la actividad"
                aria-label="Título de relacionar"
              />
              <div className="space-y-2">
                {relPares.map((par, idx) => (
                  <div key={`rel-${idx}`} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <Input
                      value={par.izq}
                      onChange={(e) =>
                        setRelPares((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, izq: e.target.value } : p))
                        )
                      }
                      placeholder={`Concepto ${idx + 1}`}
                      className="h-9 text-xs"
                    />
                    <Input
                      value={par.der}
                      onChange={(e) =>
                        setRelPares((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, der: e.target.value } : p))
                        )
                      }
                      placeholder={`Definición o pareja ${idx + 1}`}
                      className="h-9 text-xs"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      disabled={relPares.length <= 2}
                      onClick={() => setRelPares((prev) => prev.filter((_, i) => i !== idx))}
                      className="size-9 p-0"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={relPares.length >= 8}
                onClick={() => setRelPares((prev) => [...prev, { izq: "", der: "" }])}
                className="gap-1 text-xs"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Agregar pareja
              </Button>
            </div>
          )}

          {/* 2. COMPLETAR HUECOS (clic en palabras) */}
          {tipo === "completar" && (
            <div className="space-y-3">
              <Input
                value={compTitulo}
                onChange={(e) => setCompTitulo(e.target.value)}
                placeholder="Título de la actividad"
                aria-label="Título de completar"
              />
              <textarea
                rows={3}
                value={compFrase}
                onChange={(e) => {
                  setCompFrase(e.target.value);
                  setIndicesHueco([]);
                }}
                placeholder="Escribe o pega el texto que completará el estudiante..."
                className="w-full rounded-2xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary"
              />
              <div className="space-y-1.5 rounded-2xl border border-border/70 bg-muted/20 p-3">
                <p className="text-xs font-semibold text-foreground">
                  Toca las palabras que quieras ocultar como huecos ({indicesHueco.length}{" "}
                  elegidas):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {palabrasFrase.map((palabra, idx) => {
                    const esHueco = indicesHueco.includes(idx);
                    return (
                      <button
                        key={`w-${idx}-${palabra}`}
                        type="button"
                        onClick={() => alternarPalabraHueco(idx)}
                        className={cn(
                          "rounded-lg border px-2 py-1 text-xs font-semibold transition-colors",
                          esHueco
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-card text-foreground hover:border-primary/60"
                        )}
                      >
                        {palabra}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 3. ORDENAR */}
          {tipo === "ordenar" && (
            <div className="space-y-3">
              <Input
                value={ordTitulo}
                onChange={(e) => setOrdTitulo(e.target.value)}
                placeholder="Título de la secuencia"
                aria-label="Título de ordenar"
              />
              <p className="text-xs text-muted-foreground">
                Escribe los pasos en el <strong>orden correcto</strong> (el estudiante los recibirá
                desordenados):
              </p>
              <div className="space-y-2">
                {ordPasos.map((paso, idx) => (
                  <div key={`ord-${idx}`} className="flex items-center gap-2">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted font-mono text-xs font-bold">
                      {idx + 1}
                    </span>
                    <Input
                      value={paso}
                      onChange={(e) =>
                        setOrdPasos((prev) => prev.map((p, i) => (i === idx ? e.target.value : p)))
                      }
                      placeholder={`Paso ${idx + 1}`}
                      className="h-9 text-xs"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      disabled={ordPasos.length <= 3}
                      onClick={() => setOrdPasos((prev) => prev.filter((_, i) => i !== idx))}
                      className="size-9 p-0"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={ordPasos.length >= 8}
                onClick={() => setOrdPasos((prev) => [...prev, ""])}
                className="gap-1 text-xs"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Agregar paso
              </Button>
            </div>
          )}

          {/* 4. CLASIFICAR */}
          {tipo === "clasificar" && (
            <div className="space-y-3">
              <Input
                value={clasTitulo}
                onChange={(e) => setClasTitulo(e.target.value)}
                placeholder="Título de clasificación"
                aria-label="Título de clasificar"
              />
              <div className="space-y-2">
                {clasGrupos.map((g, idx) => (
                  <div key={`clas-${idx}`} className="grid gap-2 sm:grid-cols-[180px_1fr_auto]">
                    <Input
                      value={g.nombre}
                      onChange={(e) =>
                        setClasGrupos((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, nombre: e.target.value } : x))
                        )
                      }
                      placeholder="Nombre del grupo"
                      className="h-9 text-xs font-semibold"
                    />
                    <Input
                      value={g.elementos}
                      onChange={(e) =>
                        setClasGrupos((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, elementos: e.target.value } : x))
                        )
                      }
                      placeholder="Elementos separados por coma (ej. Teclado, Monitor, Mouse)"
                      className="h-9 text-xs"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      disabled={clasGrupos.length <= 2}
                      onClick={() => setClasGrupos((prev) => prev.filter((_, i) => i !== idx))}
                      className="size-9 p-0"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={clasGrupos.length >= 4}
                onClick={() => setClasGrupos((prev) => [...prev, { nombre: "", elementos: "" }])}
                className="gap-1 text-xs"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Agregar grupo
              </Button>
            </div>
          )}

          {/* 5. MITO O REALIDAD (V/F) */}
          {tipo === "vf" && (
            <div className="space-y-3">
              <Input
                value={vfTitulo}
                onChange={(e) => setVfTitulo(e.target.value)}
                placeholder="Título de Mito o Realidad"
                aria-label="Título de Mito o Realidad"
              />
              <div className="space-y-2.5">
                {vfItems.map((item, idx) => (
                  <div
                    key={`vf-${idx}`}
                    className="space-y-2 rounded-2xl border border-border/70 bg-muted/20 p-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Input
                        value={item.enunciado}
                        onChange={(e) =>
                          setVfItems((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, enunciado: e.target.value } : x
                            )
                          )
                        }
                        placeholder={`Afirmación ${idx + 1}`}
                        className="h-9 flex-1 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setVfItems((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, esVerdadero: !x.esVerdadero } : x
                            )
                          )
                        }
                        className={cn(
                          "min-h-9 rounded-xl border px-3 text-xs font-bold",
                          item.esVerdadero
                            ? "border-success/50 bg-success-soft text-success"
                            : "border-warning/50 bg-warning/15 text-warning"
                        )}
                      >
                        {item.esVerdadero ? "Verdadero" : "Falso"}
                      </button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={vfItems.length <= 2}
                        onClick={() => setVfItems((prev) => prev.filter((_, i) => i !== idx))}
                        className="size-9 p-0"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                    <Input
                      value={item.explicacion}
                      onChange={(e) =>
                        setVfItems((prev) =>
                          prev.map((x, i) =>
                            i === idx ? { ...x, explicacion: e.target.value } : x
                          )
                        )
                      }
                      placeholder="Explicación corta al responder (opcional)"
                      className="h-8 text-xs"
                    />
                  </div>
                ))}
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={vfItems.length >= 8}
                onClick={() =>
                  setVfItems((prev) => [
                    ...prev,
                    { enunciado: "", esVerdadero: true, explicacion: "" },
                  ])
                }
                className="gap-1 text-xs"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Agregar afirmación
              </Button>
            </div>
          )}

          {/* 6. SIMULADOR STEAM */}
          {tipo === "simulador" && (
            <div className="space-y-3">
              <Input
                value={simTitulo}
                onChange={(e) => setSimTitulo(e.target.value)}
                placeholder="Nombre del laboratorio (ej. Simulador de circuitos DC)"
                aria-label="Título del simulador"
              />
              <Input
                type="url"
                value={simUrl}
                onChange={(e) => setSimUrl(e.target.value)}
                placeholder="https://phet.colorado.edu/sims/html/..."
                aria-label="Enlace del simulador STEAM"
              />
              <p className="text-xs text-muted-foreground">
                Plataformas educativas permitidas por seguridad escolar:{" "}
                <strong>PhET Colorado</strong>, <strong>Scratch</strong>,{" "}
                <strong>Tinkercad</strong>, <strong>Wokwi (Arduino/Python)</strong> y{" "}
                <strong>GeoGebra</strong>.
              </p>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-3">
            <DialogClose
              render={
                <Button type="button" variant="outline" size="sm">
                  Cancelar
                </Button>
              }
            />
            <Button type="button" size="sm" onClick={construirEInsertar} className="gap-1.5 font-bold">
              <Sparkles className="size-4" aria-hidden="true" />
              Insertar en la lección
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
