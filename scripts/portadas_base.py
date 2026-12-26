"""Base gráfica del sistema de portadas «Pop Educativo» (US65, 23/12/2026).

Define las 20 micro-paletas luminosas, las 6 atmósferas de fondo y las piezas
ilustradas reutilizables que comparten las 116 portadas del LMS.

Reglas de diseño (coherentes con `DESIGN.md`):
  · Fondos luminosos y saturados que iluminan el tema oscuro de la plataforma.
  · Cero texto literal: las letras/signos se dibujan como formas geométricas.
  · Zona segura en esquinas: esquina superior derecha (badge Activo/Completado)
    y esquina inferior izquierda (badge de progreso) despejadas del foco.
  · IDs de degradado únicos por archivo (se prefijan con `clave_`) para que
    múltiples portadas incrustadas en la misma página nunca colisionen.
"""
from __future__ import annotations

import math

ANCHO, ALTO = 320, 180

# 20 micro-paletas vibrantes para que incluso dos cursos de la misma área
# se distingan a primera vista en el panel del estudiante.
PALETAS: dict[str, dict[str, str]] = {
    "electrico": dict(
        bg1="#2563eb", bg2="#4f46e5", bg3="#7c3aed",
        glow="#38bdf8", sombra="#0f172a",
        ac1="#fde047", ac2="#fb7185", ac3="#34d399", soft="#dbeafe",
    ),
    "ciber": dict(
        bg1="#06b6d4", bg2="#0284c7", bg3="#1d4ed8",
        glow="#a5f3fc", sombra="#082f49",
        ac1="#fb923c", ac2="#fde047", ac3="#4ade80", soft="#e0f2fe",
    ),
    "neon_indigo": dict(
        bg1="#0ea5e9", bg2="#6366f1", bg3="#a855f7",
        glow="#67e8f9", sombra="#1e1b4b",
        ac1="#fde047", ac2="#f472b6", ac3="#34d399", soft="#e0e7ff",
    ),
    "arcade": dict(
        bg1="#4f46e5", bg2="#7e22ce", bg3="#db2777",
        glow="#f472b6", sombra="#2e1065",
        ac1="#fde047", ac2="#22d3ee", ac3="#4ade80", soft="#f3e8ff",
    ),
    "esmeralda": dict(
        bg1="#059669", bg2="#0d9488", bg3="#0284c7",
        glow="#6ee7b7", sombra="#064e3b",
        ac1="#fde047", ac2="#fb7185", ac3="#a7f3d0", soft="#d1fae5",
    ),
    "selva": dict(
        bg1="#16a34a", bg2="#10b981", bg3="#0d9488",
        glow="#bef264", sombra="#052e16",
        ac1="#fde047", ac2="#fb923c", ac3="#38bdf8", soft="#dcfce7",
    ),
    "oceano": dict(
        bg1="#0369a1", bg2="#0891b2", bg3="#0d9488",
        glow="#67e8f9", sombra="#0c4a6e",
        ac1="#fde047", ac2="#fb7185", ac3="#bef264", soft="#cffafe",
    ),
    "cosmos": dict(
        bg1="#312e81", bg2="#6d28d9", bg3="#db2777",
        glow="#38bdf8", sombra="#1e1b4b",
        ac1="#fde047", ac2="#fb923c", ac3="#22d3ee", soft="#ede9fe",
    ),
    "violeta_pop": dict(
        bg1="#4338ca", bg2="#7c3aed", bg3="#9333ea",
        glow="#22d3ee", sombra="#2e1065",
        ac1="#fde047", ac2="#f43f5e", ac3="#4ade80", soft="#ede9fe",
    ),
    "coral_ritmo": dict(
        bg1="#f43f5e", bg2="#ec4899", bg3="#f97316",
        glow="#fde047", sombra="#881337",
        ac1="#fde047", ac2="#22d3ee", ac3="#ffffff", soft="#ffe4e6",
    ),
    "atardecer": dict(
        bg1="#ea580c", bg2="#f97316", bg3="#db2777",
        glow="#fef08a", sombra="#7c2d12",
        ac1="#fde047", ac2="#38bdf8", ac3="#ffffff", soft="#ffedd5",
    ),
    "comic_sol": dict(
        bg1="#f59e0b", bg2="#f97316", bg3="#ef4444",
        glow="#fef08a", sombra="#7c2d12",
        ac1="#fde047", ac2="#38bdf8", ac3="#22c55e", soft="#fef3c7",
    ),
    "terracota": dict(
        bg1="#d97706", bg2="#ea580c", bg3="#9a3412",
        glow="#fef08a", sombra="#78350f",
        ac1="#fde047", ac2="#14b8a6", ac3="#fef3c7", soft="#fef3c7",
    ),
    "berry": dict(
        bg1="#c026d3", bg2="#9333ea", bg3="#4f46e5",
        glow="#f9a8d4", sombra="#3b0764",
        ac1="#fde047", ac2="#38bdf8", ac3="#4ade80", soft="#fae8ff",
    ),
    "magenta_pop": dict(
        bg1="#db2777", bg2="#e11d48", bg3="#9333ea",
        glow="#fbcfe8", sombra="#500724",
        ac1="#fde047", ac2="#22d3ee", ac3="#a7f3d0", soft="#fce7f3",
    ),
    "turquesa_sol": dict(
        bg1="#0d9488", bg2="#06b6d4", bg3="#0284c7",
        glow="#fde047", sombra="#134e4a",
        ac1="#fde047", ac2="#fb7185", ac3="#ffffff", soft="#ccfbf1",
    ),
    "menta_oro": dict(
        bg1="#059669", bg2="#10b981", bg3="#0d9488",
        glow="#fde047", sombra="#064e3b",
        ac1="#fde047", ac2="#bef264", ac3="#ffffff", soft="#d1fae5",
    ),
    "oro_turquesa": dict(
        bg1="#0f766e", bg2="#0e7490", bg3="#1e40af",
        glow="#fde047", sombra="#083344",
        ac1="#fbbf24", ac2="#fb7185", ac3="#a7f3d0", soft="#fef3c7",
    ),
    "cielo_verde": dict(
        bg1="#0284c7", bg2="#06b6d4", bg3="#10b981",
        glow="#fef08a", sombra="#0c4a6e",
        ac1="#fde047", ac2="#4ade80", ac3="#ffffff", soft="#e0f2fe",
    ),
    "rubi_oro": dict(
        bg1="#be123c", bg2="#e11d48", bg3="#ea580c",
        glow="#fde047", sombra="#4c0519",
        ac1="#fde047", ac2="#38bdf8", ac3="#ffffff", soft="#ffe4e6",
    ),
}


def estrella4(cx: float, cy: float, s: float = 8, color: str = "#fde047", opacity: float = 1.0) -> str:
    """Destello de 4 puntas estilo animación juvenil."""
    k = s * 0.28
    op = f' opacity="{opacity}"' if opacity < 1 else ""
    return (
        f'<path d="M{cx:.1f} {cy - s:.1f} L{cx + k:.1f} {cy - k:.1f} '
        f'L{cx + s:.1f} {cy:.1f} L{cx + k:.1f} {cy + k:.1f} '
        f'L{cx:.1f} {cy + s:.1f} L{cx - k:.1f} {cy + k:.1f} '
        f'L{cx - s:.1f} {cy:.1f} L{cx - k:.1f} {cy - k:.1f} Z" fill="{color}"{op}/>'
    )


def sombra(cx: float = 160, cy: float = 154, rx: float = 82, ry: float = 10, color: str = "#0f172a", op: float = 0.36) -> str:
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{color}" opacity="{op}"/>'


def engranaje(cx: float, cy: float, r: float, dientes: int, color: str, centro: str, borde: str | None = None) -> str:
    """Engranaje geométrico limpio y vibrante."""
    partes = []
    dw = max(4.0, r * 0.34)
    dh = r * 2 + dw * 1.45
    for i in range(dientes // 2):
        ang = 180 * i / (dientes // 2)
        partes.append(
            f'<rect x="{-dw / 2:.1f}" y="{-dh / 2:.1f}" width="{dw:.1f}" height="{dh:.1f}" '
            f'rx="{dw * 0.32:.1f}" transform="rotate({ang:.1f})"/>'
        )
    aro = f'<circle r="{r * 0.68:.1f}" fill="{borde}" opacity="0.28"/>' if borde else ""
    return (
        f'<g transform="translate({cx} {cy})">'
        f'<g fill="{color}">{"".join(partes)}<circle r="{r:.1f}"/></g>'
        f'{aro}<circle r="{r * 0.38:.1f}" fill="{centro}"/></g>'
    )


def ventana_app(x: float, y: float, w: float, h: float, body: str = "#0f172a", header: str = "#1e293b", r: float = 12) -> str:
    """Ventana moderna estilo app/editor con botones semáforo."""
    return (
        f'<rect x="{x}" y="{y + 5}" width="{w}" height="{h}" rx="{r}" fill="#090d24" opacity="0.32"/>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{body}"/>'
        f'<path d="M{x} {y + r} A{r} {r} 0 0 1 {x + r} {y} H{x + w - r} A{r} {r} 0 0 1 {x + w} {y + r} '
        f'V{y + 20} H{x} Z" fill="{header}"/>'
        f'<circle cx="{x + 14}" cy="{y + 10}" r="3.2" fill="#fb7185"/>'
        f'<circle cx="{x + 24}" cy="{y + 10}" r="3.2" fill="#fbbf24"/>'
        f'<circle cx="{x + 34}" cy="{y + 10}" r="3.2" fill="#34d399"/>'
    )


def libro_abierto(cx: float = 160, cy: float = 114, w: float = 102, h: float = 54,
                  tapa: str = "#fb7185", izq: str = "#fbcfe8", der: str = "#ffffff", linea: str = "#9333ea") -> str:
    """Libro abierto con páginas curvas y cubierta colorida."""
    x0, x1 = cx - w, cx + w
    y0, y1 = cy - h / 2, cy + h / 2
    return (
        f'<path d="M{x0 - 6} {y0 + 5} V{y1 + 6} Q{cx - w / 2} {y1 - 4} {cx} {y1 + 8} '
        f'Q{cx + w / 2} {y1 - 4} {x1 + 6} {y1 + 6} V{y0 + 5} Z" fill="{tapa}"/>'
        f'<path d="M{cx} {y0} Q{cx - w * 0.52} {y0 - 12} {x0} {y0 + 2} V{y1} '
        f'Q{cx - w * 0.52} {y1 - 12} {cx} {y1 + 2} Z" fill="{izq}"/>'
        f'<path d="M{cx} {y0} Q{cx + w * 0.52} {y0 - 12} {x1} {y0 + 2} V{y1} '
        f'Q{cx + w * 0.52} {y1 - 12} {cx} {y1 + 2} Z" fill="{der}"/>'
        f'<g stroke="{linea}" stroke-width="3" stroke-linecap="round" opacity="0.45" fill="none">'
        f'<path d="M{x0 + 16} {y0 + 15} Q{cx - w * 0.45} {y0 + 9} {cx - 16} {y0 + 16}"/>'
        f'<path d="M{x0 + 16} {y0 + 27} Q{cx - w * 0.45} {y0 + 21} {cx - 16} {y0 + 28}"/>'
        f'<path d="M{x0 + 16} {y0 + 39} Q{cx - w * 0.48} {y0 + 34} {cx - 28} {y0 + 39}"/>'
        f'<path d="M{cx + 16} {y0 + 16} Q{cx + w * 0.45} {y0 + 9} {x1 - 16} {y0 + 15}"/>'
        f'<path d="M{cx + 16} {y0 + 28} Q{cx + w * 0.45} {y0 + 21} {x1 - 16} {y0 + 27}"/>'
        f'</g>'
    )


def lapiz(cx: float, cy: float, ang: float = 30, largo: float = 64, color: str = "#22c55e", goma: str = "#fb7185") -> str:
    """Lápiz estilizado con volumen y punta limpia."""
    return (
        f'<g transform="translate({cx} {cy}) rotate({ang})">'
        f'<rect x="-9" y="{-largo * 0.65:.1f}" width="18" height="{largo:.1f}" rx="3" fill="{color}"/>'
        f'<rect x="-9" y="{-largo * 0.65:.1f}" width="6" height="{largo:.1f}" fill="#ffffff" opacity="0.22"/>'
        f'<rect x="-9" y="{-largo * 0.65 - 12:.1f}" width="18" height="14" rx="4" fill="{goma}"/>'
        f'<rect x="-9" y="{-largo * 0.65 - 2:.1f}" width="18" height="5" fill="#e2e8f0"/>'
        f'<polygon points="-9,{largo * 0.35:.1f} 9,{largo * 0.35:.1f} 0,{largo * 0.35 + 22:.1f}" fill="#fef3c7"/>'
        f'<polygon points="-3.5,{largo * 0.35 + 13:.1f} 3.5,{largo * 0.35 + 13:.1f} 0,{largo * 0.35 + 22:.1f}" fill="#1e293b"/>'
        f'</g>'
    )


def moneda_pila(cx: float, base_y: float, cantidad: int = 3, rx: float = 30, ry: float = 9.5) -> str:
    """Pila de monedas doradas brillantes."""
    partes = []
    for i in range(cantidad):
        y = base_y - i * 14
        partes.append(
            f'<ellipse cx="{cx}" cy="{y + 6}" rx="{rx}" ry="{ry}" fill="#d97706"/>'
            f'<ellipse cx="{cx}" cy="{y}" rx="{rx}" ry="{ry}" fill="#fde047"/>'
            f'<ellipse cx="{cx}" cy="{y - 1}" rx="{rx * 0.65:.1f}" ry="{ry * 0.55:.1f}" fill="#fef9c3" opacity="0.7"/>'
        )
    return "".join(partes)


def escudo(cx: float = 160, cy: float = 90, s: float = 1.0, fill: str = "#38bdf8", borde: str = "#ffffff") -> str:
    return (
        f'<g transform="translate({cx} {cy}) scale({s})">'
        f'<path d="M0 -62 L54 -40 V2 C54 36 28 56 0 68 C-28 56 -54 36 -54 2 V-40 Z" fill="#0f172a" opacity="0.28" transform="translate(0 6)"/>'
        f'<path d="M0 -62 L54 -40 V2 C54 36 28 56 0 68 C-28 56 -54 36 -54 2 V-40 Z" fill="{borde}"/>'
        f'<path d="M0 -54 L46 -34 V2 C46 31 24 49 0 60 C-24 49 -46 31 -46 2 V-34 Z" fill="{fill}"/>'
        f'<path d="M0 -54 L46 -34 V2 C46 31 24 49 0 60 Z" fill="#ffffff" opacity="0.16"/>'
        f'</g>'
    )


def cohete(cx: float, cy: float, ang: float = 32, scale: float = 1.0, acento: str = "#f43f5e") -> str:
    """Cohete estilizado con estela de fuego."""
    return (
        f'<g transform="translate({cx} {cy}) rotate({ang}) scale({scale})">'
        f'<path d="M-8 32 Q0 64 8 32 Z" fill="#fb923c"/>'
        f'<path d="M-4.5 32 Q0 52 4.5 32 Z" fill="#fef08a"/>'
        f'<path d="M-14 14 L-25 32 L-10 27 Z" fill="{acento}"/>'
        f'<path d="M14 14 L25 32 L10 27 Z" fill="{acento}"/>'
        f'<path d="M0 -36 C15 -18 16 8 14 30 H-14 C-16 8 -15 -18 0 -36 Z" fill="#ffffff"/>'
        f'<path d="M0 -36 C9 -22 12 -10 13 -4 H-13 C-12 -10 -9 -22 0 -36 Z" fill="{acento}"/>'
        f'<circle cx="0" cy="6" r="8.5" fill="#38bdf8" stroke="#1e1b4b" stroke-width="3"/>'
        f'<circle cx="-2.5" cy="3.5" r="2.6" fill="#ffffff"/>'
        f'</g>'
    )


def trofeo(cx: float = 160, cy: float = 96, s: float = 1.0) -> str:
    return (
        f'<g transform="translate({cx} {cy}) scale({s})">'
        f'<g fill="none" stroke="#fbbf24" stroke-width="8" stroke-linecap="round">'
        f'<path d="M-36 -38 H-54 A18 18 0 0 0 -34 -8"/>'
        f'<path d="M36 -38 H54 A18 18 0 0 1 34 -8"/>'
        f'</g>'
        f'<path d="M-40 -48 H40 V-16 C40 10 22 26 0 26 C-22 26 -40 10 -40 -16 Z" fill="#f59e0b"/>'
        f'<path d="M-40 -48 H40 V-16 C40 10 22 26 0 26 C-22 26 -40 10 -40 -16 Z" fill="#fde047" opacity="0.72"/>'
        f'<path d="M0 -48 H40 V-16 C40 10 22 26 0 26 Z" fill="#ffffff" opacity="0.22"/>'
        f'<rect x="-11" y="24" width="22" height="18" rx="4" fill="#d97706"/>'
        f'<rect x="-32" y="40" width="64" height="12" rx="6" fill="#1e293b"/>'
        f'<rect x="-40" y="48" width="80" height="11" rx="5.5" fill="#334155"/>'
        f'<polygon points="0,-32 5,-19 19,-19 8,-10 12,3 0,-5 -12,3 -8,-10 -19,-19 -5,-19" fill="#ffffff"/>'
        f'</g>'
    )


def persona_amigable(cx: float, base_y: float, alto: float = 68, camisa: str = "#38bdf8",
                     piel: str = "#fde68a", pelo: str = "#1e293b") -> str:
    """Personaje estilizado expresivo y amigable (sin rostro recargado, siempre legible)."""
    r = alto * 0.24
    w = alto * 0.44
    cy = base_y - w * 0.92 - r * 0.85
    return (
        f'<path d="M{cx - w:.1f} {base_y:.1f} A{w:.1f} {w * 0.92:.1f} 0 0 1 {cx + w:.1f} {base_y:.1f} Z" fill="{camisa}"/>'
        f'<path d="M{cx:.1f} {base_y - w * 0.92:.1f} A{w:.1f} {w * 0.92:.1f} 0 0 1 {cx + w:.1f} {base_y:.1f} H{cx:.1f} Z" fill="#ffffff" opacity="0.18"/>'
        f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{piel}"/>'
        f'<path d="M{cx - r:.1f} {cy - r * 0.15:.1f} A{r:.1f} {r:.1f} 0 0 1 {cx + r:.1f} {cy - r * 0.15:.1f} '
        f'Q{cx:.1f} {cy - r * 0.55:.1f} {cx - r:.1f} {cy - r * 0.15:.1f} Z" fill="{pelo}"/>'
        f'<circle cx="{cx - r * 0.3:.1f}" cy="{cy + r * 0.08:.1f}" r="{max(1.8, r * 0.12):.1f}" fill="#1e293b"/>'
        f'<circle cx="{cx + r * 0.3:.1f}" cy="{cy + r * 0.08:.1f}" r="{max(1.8, r * 0.12):.1f}" fill="#1e293b"/>'
        f'<path d="M{cx - r * 0.25:.1f} {cy + r * 0.38:.1f} Q{cx:.1f} {cy + r * 0.56:.1f} {cx + r * 0.25:.1f} {cy + r * 0.38:.1f}" '
        f'fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>'
    )


def globo(x: float, y: float, w: float, h: float, color: str = "#fde047", cola_izq: bool = True) -> str:
    r = min(11, h * 0.3)
    if cola_izq:
        return (
            f'<path d="M{x + r} {y} H{x + w - r} A{r} {r} 0 0 1 {x + w} {y + r} '
            f'V{y + h - r} A{r} {r} 0 0 1 {x + w - r} {y + h} H{x + 28} L{x + 14} {y + h + 12} '
            f'L{x + 18} {y + h} H{x + r} A{r} {r} 0 0 1 {x} {y + h - r} V{y + r} A{r} {r} 0 0 1 {x + r} {y} Z" fill="{color}"/>'
        )
    return (
        f'<path d="M{x + r} {y} H{x + w - r} A{r} {r} 0 0 1 {x + w} {y + r} '
        f'V{y + h - r} A{r} {r} 0 0 1 {x + w - r} {y + h} H{x + w - 18} L{x + w - 12} {y + h + 12} '
        f'L{x + w - 28} {y + h} H{x + r} A{r} {r} 0 0 1 {x} {y + h - r} V{y + r} A{r} {r} 0 0 1 {x + r} {y} Z" fill="{color}"/>'
    )


def fondo(p: dict[str, str], escena: str, prefijo: str) -> str:
    """Degradado vibrante + resplandor + atmósfera de escena."""
    base = (
        f'<rect width="320" height="180" fill="url(#{prefijo}_bg)"/>'
        f'<rect width="320" height="180" fill="url(#{prefijo}_gl)"/>'
    )
    if escena == "ondas":
        return base + (
            f'<circle cx="42" cy="36" r="54" fill="{p["glow"]}" opacity="0.20"/>'
            f'<circle cx="288" cy="154" r="62" fill="{p["ac2"]}" opacity="0.22"/>'
            f'<path d="M0 148 Q92 122 178 144 T320 132 V180 H0 Z" fill="{p["sombra"]}" opacity="0.26"/>'
        )
    if escena == "cosmos":
        return base + (
            f'<path d="M0 40 Q90 8 180 44 T320 26 V0 H0 Z" fill="{p["glow"]}" opacity="0.16"/>'
            f'<path d="M0 156 Q110 124 210 150 T320 138 V180 H0 Z" fill="{p["ac2"]}" opacity="0.18"/>'
            f'<g fill="#ffffff" opacity="0.75">'
            f'<circle cx="34" cy="34" r="2"/><circle cx="78" cy="24" r="1.6"/>'
            f'<circle cx="238" cy="32" r="2.2"/><circle cx="286" cy="126" r="2"/>'
            f'<circle cx="52" cy="144" r="1.8"/><circle cx="144" cy="26" r="1.6"/>'
            f'</g>'
        )
    if escena == "circuitos":
        return base + (
            f'<circle cx="282" cy="34" r="56" fill="{p["glow"]}" opacity="0.18"/>'
            f'<g stroke="{p["soft"]}" stroke-width="2.2" fill="none" opacity="0.26" stroke-linecap="round">'
            f'<path d="M16 40 H58 L74 56"/><circle cx="16" cy="40" r="3.5" fill="{p["soft"]}"/>'
            f'<path d="M304 130 H260 L244 114"/><circle cx="304" cy="130" r="3.5" fill="{p["soft"]}"/>'
            f'<path d="M22 124 H64"/><circle cx="22" cy="124" r="3" fill="{p["ac1"]}"/>'
            f'</g>'
        )
    if escena == "comic":
        return base + (
            f'<g fill="{p["ac1"]}" opacity="0.22">'
            f'<polygon points="160,90 0,0 56,0"/><polygon points="160,90 128,0 192,0"/>'
            f'<polygon points="160,90 264,0 320,0"/><polygon points="160,90 320,66 320,124"/>'
            f'<polygon points="160,90 248,180 312,180"/><polygon points="160,90 8,180 76,180"/>'
            f'</g>'
        )
    if escena == "cuadricula":
        return base + (
            f'<g stroke="#ffffff" opacity="0.13" stroke-width="1.1">'
            f'<path d="M36 22 V158 M24 144 H296"/>'
            f'<path d="M76 22 V158 M116 22 V158 M156 22 V158 M196 22 V158 M236 22 V158 M276 22 V158" stroke-dasharray="3 6"/>'
            f'<path d="M24 64 H296 M24 104 H296" stroke-dasharray="3 6"/>'
            f'</g>'
        )
    # "organico"
    return base + (
        f'<circle cx="48" cy="46" r="36" fill="{p["soft"]}" opacity="0.16"/>'
        f'<circle cx="276" cy="138" r="44" fill="{p["glow"]}" opacity="0.18"/>'
        f'<path d="M0 154 Q102 128 198 148 T320 136 V180 H0 Z" fill="{p["sombra"]}" opacity="0.22"/>'
    )


def svg_completo(ident: str, paleta_key: str, escena: str, cuerpo: str) -> str:
    p = PALETAS[paleta_key]
    prefijo = ident.replace("-", "_")
    defs = (
        f'<defs>'
        f'<linearGradient id="{prefijo}_bg" x1="0" y1="0" x2="1" y2="1">'
        f'<stop offset="0" stop-color="{p["bg1"]}"/>'
        f'<stop offset="0.54" stop-color="{p["bg2"]}"/>'
        f'<stop offset="1" stop-color="{p["bg3"]}"/>'
        f'</linearGradient>'
        f'<radialGradient id="{prefijo}_gl" cx="0.48" cy="0.46" r="0.58">'
        f'<stop offset="0" stop-color="{p["glow"]}" stop-opacity="0.48"/>'
        f'<stop offset="1" stop-color="{p["glow"]}" stop-opacity="0"/>'
        f'</radialGradient>'
        f'</defs>'
    )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" '
        'width="320" height="180" role="img">'
        + defs
        + fondo(p, escena, prefijo)
        + cuerpo
        + "</svg>"
    )


M: dict[str, object] = {}


def motivo(nombre: str):
    def envoltura(fn):
        M[nombre] = fn
        return fn
    return envoltura


def poligono_estrella(cx: float, cy: float, r_ext: float, r_int: float, puntas: int = 5) -> str:
    pts = []
    for i in range(puntas * 2):
        ang = -math.pi / 2 + math.pi * i / puntas
        r = r_ext if i % 2 == 0 else r_int
        pts.append(f"{cx + r * math.cos(ang):.1f},{cy + r * math.sin(ang):.1f}")
    return " ".join(pts)
