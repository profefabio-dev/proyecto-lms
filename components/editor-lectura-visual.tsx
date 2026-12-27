"use client";

import { useRef, useState } from "react";
import {
  Bold,
  Code2,
  Columns2,
  Columns3,
  Eye,
  Gamepad2,
  Heading2,
  HelpCircle,
  Lightbulb,
  Link2,
  List,
  ListOrdered,
  PencilLine,
  PlayCircle,
  Puzzle,
  Quote,
  Wrench,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeccionConBloques } from "@/components/leccion-con-bloques";
import { ConstructorJuegosDialog } from "@/components/constructor-juegos-dialog";
import {
  analizarLecturaEnVivo,
  aplicarAccionEditor,
  insertarBloqueCrudoEnTexto,
  insertarVideoEnTexto,
  type AccionEditorLectura,
} from "@/lib/editor-lectura";
import { esUrlDeYoutubeValida } from "@/lib/youtube";
import { cn } from "@/lib/utils";

type ModoEditor = "escribir" | "dividido" | "vista_previa";

/**
 * Ola 1 — Editor Visual de Lectura (estilo Notion + Thinkific).
 *
 * Permite redactar clases ricas sin memorizar sintaxis:
 *   - Botones de 1 clic para formato (Título, Negrita, Lista, Consejo, Código)
 *     y bloques interactivos/multimedia (+ Video YouTube, + Pregunta rápida,
 *     + Inténtalo tú, + Dato curioso).
 *   - Vista Previa en vivo (en pestaña o pantalla dividida lado a lado) usando
 *     el mismo `LeccionConBloques` que ven los estudiantes.
 *   - Mantiene siempre `name={name}` en el formulario (via `<textarea>` o
 *     `<input type="hidden">`), así enviar desde cualquier vista guarda intacto.
 */
export function EditorLecturaVisual({
  id,
  name = "contenido",
  value,
  defaultValue = "",
  onChange,
  required = true,
  rows = 11,
  modoInicial = "dividido",
  placeholder = "Escribe tu explicación aquí o usa los botones de arriba para insertar títulos, videos de YouTube, preguntas rápidas y retos.",
}: {
  id: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (nuevoTexto: string) => void;
  required?: boolean;
  rows?: number;
  modoInicial?: ModoEditor;
  placeholder?: string;
}) {
  const esControlado = value !== undefined;
  const [textoInterno, setTextoInterno] = useState(defaultValue);
  const texto = esControlado ? value : textoInterno;

  const [modo, setModo] = useState<ModoEditor>(modoInicial);
  const [panelVideoAbierto, setPanelVideoAbierto] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitulo, setVideoTitulo] = useState("");
  const [errorVideo, setErrorVideo] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const actualizarTexto = (nuevo: string) => {
    if (!esControlado) {
      setTextoInterno(nuevo);
    }
    onChange?.(nuevo);
  };

  const enfocarRango = (inicio: number, fin: number) => {
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(inicio, fin);
    });
  };

  const ejecutarAccion = (accion: AccionEditorLectura) => {
    const el = textareaRef.current;
    const inicio = el ? el.selectionStart : texto.length;
    const fin = el ? el.selectionEnd : texto.length;
    const res = aplicarAccionEditor(texto, inicio, fin, accion);
    actualizarTexto(res.texto);
    if (modo === "vista_previa") {
      setModo("dividido");
    }
    enfocarRango(res.seleccionInicio, res.seleccionFin);
  };

  const manejarInsertarVideo = () => {
    const limpia = videoUrl.trim();
    if (!esUrlDeYoutubeValida(limpia)) {
      setErrorVideo("Pega un enlace válido de YouTube (youtube.com/watch?v=... o youtu.be/...).");
      return;
    }

    const el = textareaRef.current;
    const inicio = el ? el.selectionStart : texto.length;
    const fin = el ? el.selectionEnd : texto.length;
    const res = insertarVideoEnTexto(texto, inicio, fin, limpia, videoTitulo);

    actualizarTexto(res.texto);
    setVideoUrl("");
    setVideoTitulo("");
    setErrorVideo(null);
    setPanelVideoAbierto(false);
    if (modo === "vista_previa") {
      setModo("dividido");
    }
    enfocarRango(res.seleccionFin, res.seleccionFin);
  };

  const manejarInsertarBloqueConstructor = (bloqueMarkdown: string) => {
    const el = textareaRef.current;
    const inicio = el ? el.selectionStart : texto.length;
    const fin = el ? el.selectionEnd : texto.length;
    const res = insertarBloqueCrudoEnTexto(texto, inicio, fin, bloqueMarkdown);
    actualizarTexto(res.texto);
    if (modo === "vista_previa") {
      setModo("dividido");
    }
    enfocarRango(res.seleccionFin, res.seleccionFin);
  };

  const stats = analizarLecturaEnVivo(texto);
  const mostrarEditor = modo === "escribir" || modo === "dividido";
  const mostrarPreview = modo === "vista_previa" || modo === "dividido";

  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-background">
      {/* BARRA DE HERRAMIENTAS VISUAL */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-muted/30 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          {/* Grupo 1: Formato básico */}
          <BotonToolbar
            icon={Heading2}
            etiqueta="Título"
            onClick={() => ejecutarAccion("titulo")}
          />
          <BotonToolbar
            icon={Bold}
            etiqueta="Negrita"
            onClick={() => ejecutarAccion("negrita")}
          />
          <BotonToolbar
            icon={List}
            etiqueta="Lista"
            onClick={() => ejecutarAccion("lista")}
          />
          <BotonToolbar
            icon={Quote}
            etiqueta="Consejo"
            onClick={() => ejecutarAccion("cita")}
          />
          <BotonToolbar
            icon={Code2}
            etiqueta="Código"
            onClick={() => ejecutarAccion("codigo")}
          />

          <span className="mx-1 hidden h-5 w-px bg-border/80 sm:inline-block" aria-hidden="true" />

          {/* Grupo 2: Bloques multimedia e interactivos en 1 clic */}
          <BotonToolbar
            icon={PlayCircle}
            etiqueta="+ Video"
            acento="text-[var(--tipo-video)]"
            activo={panelVideoAbierto}
            onClick={() => {
              setErrorVideo(null);
              setPanelVideoAbierto((v) => !v);
            }}
          />
          <BotonToolbar
            icon={HelpCircle}
            etiqueta="+ Pregunta"
            acento="text-[var(--tipo-examen)]"
            onClick={() => ejecutarAccion("pregunta")}
          />
          <BotonToolbar
            icon={Wrench}
            etiqueta="+ Inténtalo"
            acento="text-[var(--tipo-actividad)]"
            onClick={() => ejecutarAccion("intentalo")}
          />
          <BotonToolbar
            icon={Lightbulb}
            etiqueta="+ Dato"
            acento="text-duo-gold"
            onClick={() => ejecutarAccion("dato")}
          />
        </div>

        {/* Interruptor de modo: Escribir / Dividido / Vista previa */}
        <div
          role="group"
          aria-label="Modo del editor de lectura"
          className="inline-flex items-center rounded-xl border border-border/70 bg-background/80 p-0.5 text-[11px]"
        >
          <button
            type="button"
            onClick={() => setModo("escribir")}
            aria-pressed={modo === "escribir"}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-lg px-2 font-semibold transition-colors",
              modo === "escribir"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <PencilLine className="size-3.5" aria-hidden="true" />
            Escribir
          </button>
          <button
            type="button"
            onClick={() => setModo("dividido")}
            aria-pressed={modo === "dividido"}
            className={cn(
              "hidden min-h-8 items-center gap-1 rounded-lg px-2 font-semibold transition-colors lg:inline-flex",
              modo === "dividido"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Columns2 className="size-3.5" aria-hidden="true" />
            Dividido
          </button>
          <button
            type="button"
            onClick={() => setModo("vista_previa")}
            aria-pressed={modo === "vista_previa"}
            className={cn(
              "inline-flex min-h-8 items-center gap-1 rounded-lg px-2 font-semibold transition-colors",
              modo === "vista_previa"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            Vista previa
          </button>
        </div>
      </div>

      {/* FILA DE JUEGOS INTERACTIVOS EN 1 CLIC + CONSTRUCTOR VISUAL (US81 + US82) */}
      <div className="flex flex-wrap items-center gap-1 border-b border-border/60 bg-primary/[0.03] px-3 py-1.5">
        <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-primary uppercase">
          <Gamepad2 className="size-3.5" aria-hidden="true" />
          Juegos interactivos:
        </span>
        <ConstructorJuegosDialog onInsertarBloque={manejarInsertarBloqueConstructor} />
        <BotonToolbar
          icon={Link2}
          etiqueta="+ Relacionar"
          acento="text-[var(--tipo-lectura)]"
          onClick={() => ejecutarAccion("relacionar")}
        />
        <BotonToolbar
          icon={Puzzle}
          etiqueta="+ Completar"
          acento="text-primary"
          onClick={() => ejecutarAccion("completar")}
        />
        <BotonToolbar
          icon={ListOrdered}
          etiqueta="+ Ordenar"
          acento="text-[var(--tipo-actividad)]"
          onClick={() => ejecutarAccion("ordenar")}
        />
        <BotonToolbar
          icon={Columns3}
          etiqueta="+ Clasificar"
          acento="text-duo-gold"
          onClick={() => ejecutarAccion("clasificar")}
        />
        <BotonToolbar
          icon={Zap}
          etiqueta="+ Mito/Realidad"
          acento="text-primary"
          onClick={() => ejecutarAccion("vf")}
        />
      </div>

      {/* PANEL RÁPIDO PARA INCRUSTAR VIDEO DE YOUTUBE EN 1 CLIC */}
      {panelVideoAbierto && (
        <div className="space-y-2.5 border-b border-primary/25 bg-primary/5 px-3.5 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-xs font-bold text-foreground">
              <PlayCircle className="size-4 text-[var(--tipo-video)]" aria-hidden="true" />
              Incrustar video de YouTube dentro de esta lectura
            </p>
            <button
              type="button"
              onClick={() => {
                setPanelVideoAbierto(false);
                setErrorVideo(null);
              }}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cerrar
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <Input
              type="url"
              value={videoUrl}
              onChange={(e) => {
                setVideoUrl(e.target.value);
                if (errorVideo) setErrorVideo(null);
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              aria-label="Enlace del video de YouTube"
              className="h-9 text-xs"
            />
            <Input
              type="text"
              value={videoTitulo}
              onChange={(e) => setVideoTitulo(e.target.value)}
              placeholder="Título corto (opcional, ej. Explicación en 3 min)"
              aria-label="Título opcional del video"
              className="h-9 text-xs"
            />
            <Button
              type="button"
              size="sm"
              onClick={manejarInsertarVideo}
              className="h-9 px-3 text-xs font-bold"
            >
              Insertar video
            </Button>
          </div>

          {errorVideo && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorVideo}
            </p>
          )}
        </div>
      )}

      {/* ÁREA DE TRABAJO: EDITOR Y/O VISTA PREVIA EN VIVO */}
      <div
        className={cn(
          "grid",
          modo === "dividido" ? "grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-border/70" : ""
        )}
      >
        {mostrarEditor ? (
          <div className="min-w-0">
            <textarea
              ref={textareaRef}
              id={id}
              name={name}
              required={required}
              rows={rows}
              value={texto}
              onChange={(e) => actualizarTexto(e.target.value)}
              placeholder={placeholder}
              className="block min-h-64 w-full resize-y bg-transparent px-4 py-3 font-sans text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/80"
            />
          </div>
        ) : (
          <input type="hidden" name={name} value={texto} />
        )}

        {mostrarPreview && (
          <div
            className={cn(
              "min-h-64 min-w-0 overflow-y-auto bg-card/60 px-5 py-4",
              modo === "dividido" && "hidden max-h-[28rem] lg:block",
              modo === "vista_previa" && "max-h-[32rem]"
            )}
          >
            <p className="mb-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
              Así lo verá el estudiante
            </p>
            {texto.trim().length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border/70 p-6 text-center text-xs text-muted-foreground">
                Escribe a la izquierda o pulsa un botón de arriba (<strong>+ Video</strong>,{" "}
                <strong>+ Pregunta</strong>, <strong>+ Inténtalo</strong>) para ver la vista previa
                en vivo.
              </p>
            ) : (
              <LeccionConBloques contenido={texto} variante="compacta" />
            )}
          </div>
        )}
      </div>

      {/* PIE CON CONTADOR EN VIVO DE PALABRAS Y BLOQUES RECONOCIDOS */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 bg-muted/20 px-3.5 py-2 text-[11px] text-muted-foreground">
        <span>
          {stats.palabras} {stats.palabras === 1 ? "palabra" : "palabras"}
          {stats.minutosLectura > 0 ? ` · ~${stats.minutosLectura} min de lectura` : ""}
        </span>

        <div className="flex flex-wrap items-center gap-2 font-medium">
          {stats.videos > 0 && (
            <span className="text-[var(--tipo-video)]">
              {stats.videos} {stats.videos === 1 ? "video" : "videos"}
            </span>
          )}
          {stats.preguntas > 0 && (
            <span className="text-[var(--tipo-examen)]">
              {stats.preguntas} {stats.preguntas === 1 ? "pregunta rápida" : "preguntas rápidas"}
            </span>
          )}
          {stats.retos > 0 && (
            <span className="text-[var(--tipo-actividad)]">
              {stats.retos} {stats.retos === 1 ? "reto" : "retos"}
            </span>
          )}
          {stats.datos > 0 && (
            <span className="text-duo-gold">
              {stats.datos} {stats.datos === 1 ? "dato curioso" : "datos curiosos"}
            </span>
          )}
          {stats.juegos > 0 && (
            <span className="text-primary">
              {stats.juegos} {stats.juegos === 1 ? "juego interactivo" : "juegos interactivos"}
            </span>
          )}
          {stats.simuladores > 0 && (
            <span className="text-[var(--tipo-codigo)]">
              {stats.simuladores} {stats.simuladores === 1 ? "simulador" : "simuladores"}
            </span>
          )}
          {stats.videos === 0 &&
            stats.preguntas === 0 &&
            stats.retos === 0 &&
            stats.datos === 0 &&
            stats.juegos === 0 &&
            stats.simuladores === 0 && (
              <span>
                Tip: puedes combinar texto, video, código, preguntas y juegos interactivos en una
                sola lectura.
              </span>
            )}
        </div>
      </div>
    </div>
  );
}

function BotonToolbar({
  icon: Icon,
  etiqueta,
  acento,
  activo = false,
  onClick,
}: {
  icon: typeof Bold;
  etiqueta: string;
  acento?: string;
  activo?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-8 items-center gap-1 rounded-xl border px-2 py-1 text-[11px] font-semibold transition-colors",
        activo
          ? "border-primary bg-primary/15 text-primary"
          : "border-transparent bg-background/70 text-foreground/90 hover:border-border/80 hover:bg-background"
      )}
    >
      <Icon className={cn("size-3.5 shrink-0", acento)} aria-hidden="true" />
      <span>{etiqueta}</span>
    </button>
  );
}
