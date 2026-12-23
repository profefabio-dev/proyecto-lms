/**
 * US64 (23/12/2026) — el icono de un bloque, por su clave.
 *
 * La base guarda `"circuito"`, no un componente ni un nombre de lucide. Este
 * mapa es el único sitio que traduce una cosa en la otra, así que cambiar el
 * dibujo de "Electrónica" es cambiar una línea acá, sin tocar ningún curso.
 * Una clave desconocida —un icono que se quitó del catálogo— cae en el icono
 * por defecto en vez de dejar un hueco en la cabecera del bloque.
 */
import { createElement } from "react";

import {
  BookOpen,
  Calculator,
  CircuitBoard,
  Code,
  Cpu,
  FlaskConical,
  Globe,
  Hammer,
  Lightbulb,
  Palette,
  Bot,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { ICONO_BLOQUE_POR_DEFECTO, normalizarIconoBloque } from "@/lib/bloques";

const DIBUJOS: Record<string, LucideIcon> = {
  libro: BookOpen,
  idea: Lightbulb,
  circuito: CircuitBoard,
  hardware: Cpu,
  codigo: Code,
  robot: Bot,
  herramienta: Wrench,
  construir: Hammer,
  experimento: FlaskConical,
  diseno: Palette,
  web: Globe,
  datos: Calculator,
};

export function dibujoDeIcono(clave: unknown): LucideIcon {
  return DIBUJOS[normalizarIconoBloque(clave)] ?? DIBUJOS[ICONO_BLOQUE_POR_DEFECTO];
}

export function BloqueIcono({
  icono,
  className,
}: {
  icono: unknown;
  className?: string;
}) {
  // `createElement` y no `<Dibujo />`: asignar el componente a una variable
  // con mayúscula dentro del render es lo que la regla
  // `react-hooks/static-components` señala, y con razón en el caso general
  // —un componente distinto en cada render pierde el estado—. Acá el
  // componente sale de un mapa fijo, así que no hay nada que perder, pero
  // escribirlo así evita la excepción y deja la regla en pie.
  return createElement(dibujoDeIcono(icono), { className, "aria-hidden": true });
}
