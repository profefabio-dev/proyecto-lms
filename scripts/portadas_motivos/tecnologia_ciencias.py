"""Motivos ilustrados Pop Educativo — Tecnología e Informática (20) y Ciencias (14)."""
from __future__ import annotations

from portadas_base import (
    cohete,
    engranaje,
    escudo,
    estrella4,
    motivo,
    poligono_estrella,
    sombra,
    ventana_app,
)

# =============================================================================
# TECNOLOGÍA E INFORMÁTICA (20: 14 rediseñadas + 6 nuevas)
# =============================================================================

@motivo("programacion")
def _(p):
    return f'''
<g transform="translate(36 28) rotate(-7)">
  <rect width="84" height="56" rx="10" fill="#ffffff" opacity="0.18"/>
  <rect x="8" y="12" width="32" height="5" rx="2.5" fill="#fde047"/>
  <rect x="8" y="23" width="54" height="5" rx="2.5" fill="#67e8f9"/>
  <rect x="16" y="34" width="42" height="5" rx="2.5" fill="#f9a8d4"/>
  <rect x="8" y="44" width="26" height="5" rx="2.5" fill="#86efac"/>
</g>
{sombra(160, 152, 92, 11, p["sombra"])}
<rect x="84" y="42" width="152" height="92" rx="12" fill="#e2e8f0"/>
<rect x="90" y="48" width="140" height="80" rx="8" fill="#0f172a"/>
<circle cx="100" cy="57" r="3" fill="#fb7185"/><circle cx="110" cy="57" r="3" fill="#fbbf24"/><circle cx="120" cy="57" r="3" fill="#34d399"/>
<g stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
  <path d="M134 78 L119 92 L134 106" stroke="#38bdf8"/>
  <path d="M186 78 L201 92 L186 106" stroke="#38bdf8"/>
  <path d="M167 72 L153 112" stroke="#fde047"/>
</g>
<rect x="114" y="116" width="40" height="5" rx="2.5" fill="#34d399"/>
<rect x="160" y="116" width="24" height="5" rx="2.5" fill="#f472b6"/>
<rect x="190" y="116" width="14" height="5" rx="2.5" fill="#fde047"/>
<path d="M68 134 H252 L242 146 A8 8 0 0 1 235 149 H85 A8 8 0 0 1 78 146 Z" fill="#cbd5e1"/>
<rect x="142" y="134" width="36" height="4" rx="2" fill="#64748b"/>
<g transform="translate(226 78) rotate(8)">
  <rect width="54" height="44" rx="11" fill="#fb7185"/>
  <rect x="2" y="2" width="50" height="18" rx="9" fill="#ffffff" opacity="0.22"/>
  <path d="M22 15 L35 22 L22 29 Z" fill="#ffffff"/>
</g>
{estrella4(248, 52, 9, "#fde047")}{estrella4(58, 112, 7, "#67e8f9")}'''


@motivo("pensamiento-computacional")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<g stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.85">
  <path d="M160 52 V70 M160 112 V132"/>
  <path d="M118 91 H78 V136"/><path d="M202 91 H242 V136"/>
</g>
<!-- Inicio -->
<rect x="108" y="22" width="104" height="32" rx="16" fill="#38bdf8"/>
<rect x="128" y="34" width="64" height="7" rx="3.5" fill="#ffffff"/>
<!-- Decisión rombo vibrante -->
<polygon points="160,64 210,91 160,118 110,91" fill="#fbbf24"/>
<polygon points="160,64 210,91 160,91" fill="#fef08a" opacity="0.45"/>
<circle cx="160" cy="91" r="10" fill="#1e1b4b"/>
<circle cx="160" cy="91" r="4.5" fill="#fde047"/>
<!-- Ramas de salida -->
<rect x="46" y="126" width="64" height="28" rx="10" fill="#4ade80"/>
<path d="M68 140 L76 147 L90 133" fill="none" stroke="#064e3b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="210" y="126" width="64" height="28" rx="10" fill="#fb7185"/>
<path d="M234 133 L250 147 M250 133 L234 147" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
<rect x="122" y="128" width="76" height="28" rx="12" fill="#ffffff"/>
<circle cx="144" cy="142" r="4.5" fill="#6366f1"/><circle cx="160" cy="142" r="4.5" fill="#ec4899"/><circle cx="176" cy="142" r="4.5" fill="#10b981"/>
{estrella4(72, 46, 8, "#fde047")}{estrella4(248, 52, 7, "#67e8f9")}'''


@motivo("robotica")
def _(p):
    return f'''
{engranaje(74, 114, 22, 8, "#fb923c", "#0284c7", "#ffffff")}
{engranaje(248, 102, 15, 8, "#fde047", "#1d4ed8", "#ffffff")}
{sombra(160, 156, 68, 10, p["sombra"])}
<path d="M160 44 V24" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>
<circle cx="160" cy="20" r="9" fill="#fbbf24"/><circle cx="157" cy="17" r="3" fill="#ffffff"/>
<path d="M108 116 Q82 108 82 86" fill="none" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
<circle cx="82" cy="82" r="9" fill="#fb923c"/>
<path d="M212 116 Q236 122 242 140" fill="none" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
<rect x="122" y="114" width="76" height="36" rx="16" fill="#93c5fd"/>
<rect x="122" y="110" width="76" height="36" rx="16" fill="#ffffff"/>
<rect x="142" y="122" width="36" height="12" rx="6" fill="#38bdf8"/>
<circle cx="151" cy="128" r="3" fill="#fde047"/><circle cx="160" cy="128" r="3" fill="#4ade80"/><circle cx="169" cy="128" r="3" fill="#fb7185"/>
<rect x="96" y="66" width="14" height="30" rx="7" fill="#fb923c"/>
<rect x="210" y="66" width="14" height="30" rx="7" fill="#fb923c"/>
<rect x="108" y="44" width="104" height="72" rx="26" fill="#93c5fd"/>
<rect x="108" y="40" width="104" height="72" rx="26" fill="#ffffff"/>
<rect x="120" y="54" width="80" height="44" rx="16" fill="#0f172a"/>
<path d="M134 76 Q143 64 152 76" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
<path d="M168 76 Q177 64 186 76" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
<circle cx="132" cy="84" r="3.5" fill="#f472b6" opacity="0.85"/><circle cx="188" cy="84" r="3.5" fill="#f472b6" opacity="0.85"/>
<path d="M151 84 Q160 92 169 84" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
<path d="M72 48 L64 62 H72 L67 74 L82 58 H74 Z" fill="#fde047"/>'''


@motivo("datos")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
{ventana_app(46, 28, 174, 120, "#ffffff", "#0f172a", 12)}
<!-- Celdas de hoja de cálculo -->
<g fill="#e2e8f0">
  <rect x="58" y="58" width="44" height="12" rx="3"/><rect x="108" y="58" width="44" height="12" rx="3"/><rect x="158" y="58" width="48" height="12" rx="3"/>
</g>
<rect x="58" y="58" width="44" height="12" rx="3" fill="#34d399"/>
<!-- Barras vivas dentro de la hoja -->
<rect x="64" y="106" width="22" height="32" rx="5" fill="#38bdf8"/>
<rect x="94" y="88" width="22" height="50" rx="5" fill="#a78bfa"/>
<rect x="124" y="96" width="22" height="42" rx="5" fill="#fb7185"/>
<rect x="154" y="76" width="22" height="62" rx="5" fill="#fbbf24"/>
<path d="M72 100 L105 80 L135 88 L165 68" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="165" cy="68" r="5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
<!-- Tarjeta pastel flotante -->
<g transform="translate(202 74)">
  <rect width="74" height="72" rx="14" fill="#1e293b"/>
  <circle cx="37" cy="36" r="24" fill="#38bdf8"/>
  <path d="M37 36 V12 A24 24 0 0 1 60 44 Z" fill="#fde047"/>
  <path d="M37 36 L60 44 A24 24 0 0 1 20 53 Z" fill="#fb7185"/>
  <circle cx="37" cy="36" r="10" fill="#1e293b"/>
</g>
{estrella4(248, 42, 8, "#fde047")}'''


@motivo("inteligencia-artificial")
def _(p):
    enlaces = "".join(
        f'<line x1="88" y1="{a}" x2="160" y2="{b}" stroke="#67e8f9" stroke-width="2.5" opacity="0.55"/>'
        f'<line x1="160" y1="{b}" x2="232" y2="{c}" stroke="#f9a8d4" stroke-width="2.5" opacity="0.55"/>'
        for a in (52, 92, 132) for b in (66, 118) for c in (52, 92, 132)
    )
    return f'''
{sombra(160, 156, 92, 10, p["sombra"])}
{enlaces}
<!-- Nodos capa entrada -->
<circle cx="88" cy="52" r="13" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
<circle cx="88" cy="92" r="13" fill="#a78bfa" stroke="#ffffff" stroke-width="3"/>
<circle cx="88" cy="132" r="13" fill="#34d399" stroke="#ffffff" stroke-width="3"/>
<!-- Núcleo central brillante -->
<circle cx="160" cy="66" r="18" fill="#fb7185" stroke="#ffffff" stroke-width="3.5"/>
<circle cx="160" cy="118" r="18" fill="#fbbf24" stroke="#ffffff" stroke-width="3.5"/>
{estrella4(160, 66, 9, "#ffffff")}{estrella4(160, 118, 8, "#ffffff")}
<!-- Nodos capa salida -->
<circle cx="232" cy="52" r="13" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
<circle cx="232" cy="92" r="13" fill="#22d3ee" stroke="#ffffff" stroke-width="3"/>
<circle cx="232" cy="132" r="13" fill="#f472b6" stroke="#ffffff" stroke-width="3"/>
<!-- Halo mágico superior -->
{estrella4(160, 26, 10, "#fde047")}{estrella4(52, 72, 6, "#ffffff")}{estrella4(268, 112, 7, "#fde047")}'''


@motivo("redes")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Arcos de señal Wi-Fi brillantes -->
<g fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round">
  <path d="M138 56 A32 32 0 0 1 182 56"/>
  <path d="M124 44 A52 52 0 0 1 196 44" opacity="0.7"/>
  <path d="M110 32 A72 72 0 0 1 210 32" opacity="0.4"/>
</g>
<!-- Conexiones hacia dispositivos -->
<g stroke="#ffffff" stroke-width="3.5" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.85">
  <line x1="160" y1="88" x2="78" y2="122"/><line x1="160" y1="88" x2="160" y2="128"/><line x1="160" y1="88" x2="242" y2="122"/>
</g>
<!-- Router central -->
<rect x="118" y="64" width="84" height="30" rx="12" fill="#ffffff"/>
<circle cx="136" cy="79" r="4" fill="#34d399"/><circle cx="150" cy="79" r="4" fill="#38bdf8"/><circle cx="164" cy="79" r="4" fill="#fbbf24"/>
<rect x="176" y="74" width="16" height="10" rx="5" fill="#fb7185"/>
<!-- 3 nodos conectados -->
<rect x="46" y="108" width="60" height="40" rx="9" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
<rect x="54" y="116" width="44" height="22" rx="4" fill="#38bdf8"/>
<rect x="134" y="114" width="52" height="36" rx="9" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
<rect x="142" y="122" width="36" height="20" rx="4" fill="#a78bfa"/>
<rect x="220" y="102" width="40" height="48" rx="9" fill="#1e293b" stroke="#ffffff" stroke-width="3"/>
<rect x="227" y="110" width="26" height="30" rx="4" fill="#34d399"/>'''


@motivo("ofimatica")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Documento texto izquierda -->
<g transform="translate(52 34) rotate(-6)">
  <rect width="98" height="114" rx="12" fill="#ffffff"/>
  <rect x="14" y="18" width="44" height="10" rx="5" fill="#3b82f6"/>
  <rect x="14" y="38" width="70" height="6" rx="3" fill="#cbd5e1"/>
  <rect x="14" y="52" width="62" height="6" rx="3" fill="#cbd5e1"/>
  <rect x="14" y="66" width="70" height="6" rx="3" fill="#cbd5e1"/>
  <rect x="14" y="84" width="32" height="16" rx="5" fill="#fde047"/>
  <rect x="52" y="84" width="32" height="16" rx="5" fill="#34d399"/>
</g>
<!-- Diapositiva / Presentación derecha -->
<g transform="translate(148 56) rotate(4)">
  <rect width="122" height="86" rx="12" fill="#1e293b" stroke="#ffffff" stroke-width="3.5"/>
  <rect x="14" y="14" width="54" height="9" rx="4.5" fill="#fb923c"/>
  <path d="M16 68 L40 42 L58 56 L82 32 L106 68 Z" fill="#38bdf8"/>
  <circle cx="92" cy="24" r="7" fill="#fde047"/>
</g>
{estrella4(258, 42, 8, "#fde047")}{estrella4(44, 134, 6, "#ffffff")}'''


@motivo("hardware")
def _(p):
    patas = "".join(
        f'<rect x="{x}" y="44" width="8" height="14" rx="3" fill="#fde047"/>'
        f'<rect x="{x}" y="124" width="8" height="14" rx="3" fill="#fde047"/>'
        for x in (116, 138, 160, 182)
    ) + "".join(
        f'<rect x="92" y="{y}" width="14" height="8" rx="3" fill="#fde047"/>'
        f'<rect x="200" y="{y}" width="14" height="8" rx="3" fill="#fde047"/>'
        for y in (68, 90, 112)
    )
    return f'''
{sombra(154, 156, 86, 10, p["sombra"])}
{patas}
<!-- Procesador CPU protagonista -->
<rect x="104" y="54" width="98" height="74" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
<rect x="120" y="68" width="66" height="46" rx="8" fill="#0f172a"/>
<rect x="130" y="78" width="24" height="26" rx="5" fill="#38bdf8"/>
<rect x="160" y="78" width="16" height="10" rx="3" fill="#fb7185"/>
<rect x="160" y="94" width="16" height="10" rx="3" fill="#4ade80"/>
<!-- Destornillador técnico vibrante -->
<g transform="translate(248 94) rotate(-28)">
  <rect x="-10" y="-44" width="20" height="44" rx="9" fill="#fb923c"/>
  <rect x="-4" y="-36" width="8" height="28" rx="4" fill="#fed7aa"/>
  <rect x="-4" y="0" width="8" height="44" rx="3" fill="#e2e8f0"/>
  <polygon points="-6,44 6,44 3,54 -3,54" fill="#94a3b8"/>
</g>
{estrella4(72, 48, 8, "#fde047")}'''


@motivo("diseno-digital")
def _(p):
    return f'''
{sombra(156, 156, 94, 10, p["sombra"])}
<!-- Lienzo con capas flotantes -->
<rect x="64" y="42" width="156" height="104" rx="14" fill="#1e1b4b" transform="rotate(-7 142 94)" opacity="0.4"/>
<rect x="60" y="34" width="156" height="104" rx="14" fill="#ffffff"/>
<!-- Formas vectoriales y curva Bézier -->
<circle cx="102" cy="72" r="20" fill="#fb7185"/>
<rect x="128" y="54" width="38" height="38" rx="9" fill="#38bdf8"/>
<polygon points="184,54 204,92 164,92" fill="#fde047"/>
<!-- Curva Bézier con manejadores -->
<path d="M78 122 C114 96 156 134 198 106" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
<circle cx="78" cy="122" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/>
<circle cx="198" cy="106" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/>
<!-- Pluma digital / Stylus -->
<g transform="translate(242 84) rotate(32)">
  <rect x="-9" y="-46" width="18" height="72" rx="7" fill="#1e293b"/>
  <rect x="-9" y="-34" width="18" height="12" fill="#22d3ee"/>
  <polygon points="-9,26 9,26 0,48" fill="#fde047"/>
</g>
{estrella4(258, 38, 8, "#fde047")}'''


@motivo("informatica-general")
def _(p):
    return f'''
{sombra(160, 156, 92, 10, p["sombra"])}
<!-- Monitor moderno luminoso -->
<rect x="66" y="28" width="188" height="102" rx="14" fill="#ffffff"/>
<rect x="74" y="36" width="172" height="86" rx="8" fill="#0f172a"/>
<!-- Tarjetas internas del escritorio -->
<rect x="86" y="48" width="70" height="28" rx="6" fill="#38bdf8"/>
<rect x="86" y="84" width="70" height="26" rx="6" fill="#a78bfa"/>
<rect x="166" y="48" width="68" height="62" rx="8" fill="#1e293b"/>
<circle cx="200" cy="79" r="18" fill="#fbbf24"/>
<path d="M195 71 L209 79 L195 87 Z" fill="#1e1b4b"/>
<!-- Soporte -->
<path d="M144 130 H176 L184 146 H136 Z" fill="#cbd5e1"/>
<rect x="114" y="144" width="92" height="9" rx="4.5" fill="#ffffff"/>
{estrella4(44, 52, 8, "#fde047")}{estrella4(276, 84, 7, "#67e8f9")}'''


@motivo("ciberseguridad")
def _(p):
    return f'''
{sombra(160, 158, 74, 10, p["sombra"])}
{escudo(160, 90, 1.04, "#0ea5e9", "#ffffff")}
<!-- Candado dorado brillante dentro del escudo -->
<path d="M142 84 V70 A18 18 0 0 1 178 70 V84" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
<rect x="132" y="82" width="56" height="44" rx="10" fill="#fbbf24"/>
<rect x="132" y="82" width="56" height="16" rx="8" fill="#fef08a" opacity="0.55"/>
<circle cx="160" cy="100" r="6.5" fill="#1e1b4b"/>
<rect x="157" y="102" width="6" height="13" rx="3" fill="#1e1b4b"/>
<!-- Chispas y check verde de protección -->
<circle cx="216" cy="54" r="15" fill="#22c55e" stroke="#ffffff" stroke-width="3"/>
<path d="M209 54 L214 59 L224 48" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
{estrella4(90, 56, 8, "#fde047")}{estrella4(246, 126, 7, "#67e8f9")}'''


@motivo("bases-de-datos")
def _(p):
    cilindros = ""
    for y, c_top, c_body in [(114, "#a78bfa", "#7c3aed"), (84, "#38bdf8", "#0284c7"), (54, "#34d399", "#059669")]:
        cilindros += (
            f'<path d="M96 {y} H204 V{y + 24} A54 13 0 0 1 96 {y + 24} Z" fill="{c_body}"/>'
            f'<ellipse cx="150" cy="{y}" rx="54" ry="13" fill="{c_top}"/>'
            f'<ellipse cx="150" cy="{y - 1}" rx="38" ry="7" fill="#ffffff" opacity="0.28"/>'
            f'<circle cx="190" cy="{y + 16}" r="3.5" fill="#fde047"/>'
        )
    return f'''
{sombra(156, 156, 86, 10, p["sombra"])}
{cilindros}
<!-- Lupa de consulta SQL brillante -->
<g transform="translate(226 104)">
  <line x1="16" y1="16" x2="36" y2="36" stroke="#fde047" stroke-width="11" stroke-linecap="round"/>
  <circle r="24" fill="#0f172a" opacity="0.55" stroke="#ffffff" stroke-width="6"/>
  <path d="M-12 -8 A14 14 0 0 1 4 -14" fill="none" stroke="#67e8f9" stroke-width="3.5" stroke-linecap="round"/>
</g>
{estrella4(72, 48, 8, "#fde047")}'''


@motivo("videojuegos")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Control arcade/consola juvenil vibrante -->
<path d="M108 56 H212 C234 56 248 72 254 100 L260 124 C264 144 248 152 234 144 L204 126 H116 L86 144 C72 152 56 144 60 124 L66 100 C72 72 86 56 108 56 Z" fill="#1e1b4b" transform="translate(0 6)" opacity="0.45"/>
<path d="M108 56 H212 C234 56 248 72 254 100 L260 124 C264 144 248 152 234 144 L204 126 H116 L86 144 C72 152 56 144 60 124 L66 100 C72 72 86 56 108 56 Z" fill="#ffffff"/>
<!-- Cruceta D-pad -->
<g fill="#4f46e5">
  <rect x="86" y="88" width="40" height="12" rx="5"/><rect x="100" y="74" width="12" height="40" rx="5"/>
</g>
<!-- Botones ABXY coloridos -->
<circle cx="206" cy="80" r="8.5" fill="#fde047"/>
<circle cx="224" cy="96" r="8.5" fill="#fb7185"/>
<circle cx="206" cy="110" r="8.5" fill="#34d399"/>
<circle cx="188" cy="96" r="8.5" fill="#38bdf8"/>
<!-- Pantalla mini central + corazón / estrella -->
<rect x="142" y="78" width="36" height="22" rx="6" fill="#0f172a"/>
<polygon points="{poligono_estrella(160, 89, 7, 3.2)}" fill="#fde047"/>
<!-- Estrellas y pixel-sparks arriba -->
<polygon points="{poligono_estrella(78, 36, 11, 5)}" fill="#fde047"/>
<rect x="234" y="34" width="12" height="12" rx="3" fill="#22d3ee" transform="rotate(15 240 40)"/>
{estrella4(160, 32, 8, "#f472b6")}'''


@motivo("modelado-3d")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Ejes XYZ luminosos -->
<g stroke-width="3" stroke-linecap="round" opacity="0.75">
  <line x1="160" y1="90" x2="160" y2="26" stroke="#4ade80"/>
  <line x1="160" y1="90" x2="72" y2="136" stroke="#fb7185"/>
  <line x1="160" y1="90" x2="248" y2="136" stroke="#38bdf8"/>
</g>
<!-- Cubo isométrico protagonista multicolor -->
<polygon points="160,38 224,72 160,106 96,72" fill="#fde047"/>
<polygon points="96,72 160,106 160,152 96,118" fill="#fb7185"/>
<polygon points="224,72 160,106 160,152 224,118" fill="#38bdf8"/>
<!-- Malla wireframe encima -->
<g fill="none" stroke="#ffffff" stroke-width="2" opacity="0.55">
  <line x1="128" y1="55" x2="192" y2="89"/><line x1="192" y1="55" x2="128" y2="89"/>
</g>
<!-- Nodos vértices -->
<circle cx="160" cy="38" r="5.5" fill="#ffffff"/>
<circle cx="224" cy="72" r="5.5" fill="#ffffff"/>
<circle cx="96" cy="72" r="5.5" fill="#ffffff"/>
<circle cx="160" cy="106" r="5.5" fill="#ffffff"/>
<!-- Esfera satélite 3D -->
<circle cx="250" cy="54" r="16" fill="#a78bfa"/>
<circle cx="244" cy="48" r="5" fill="#ffffff" opacity="0.6"/>
{estrella4(70, 50, 8, "#fde047")}'''


@motivo("desarrollo-web")
def _(p):
    return f'''
{sombra(154, 154, 94, 10, p["sombra"])}
{ventana_app(64, 34, 180, 112, "#ffffff", "#1e293b", 14)}
<rect x="120" y="41" width="96" height="8" rx="4" fill="#334155"/>
<rect x="78" y="68" width="90" height="36" rx="8" fill="#38bdf8"/>
<rect x="78" y="112" width="42" height="22" rx="6" fill="#fde047"/>
<rect x="126" y="112" width="42" height="22" rx="6" fill="#a78bfa"/>
<rect x="176" y="68" width="54" height="66" rx="8" fill="#f1f5f9"/>
<circle cx="203" cy="88" r="11" fill="#fb7185"/>
<rect x="184" y="106" width="38" height="6" rx="3" fill="#94a3b8"/>
<rect x="188" y="118" width="30" height="8" rx="4" fill="#4f46e5"/>
<g transform="translate(216 92) rotate(6)">
  <rect width="58" height="36" rx="9" fill="#10b981"/>
  <path d="M18 18 L26 25 L41 11" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<path d="M160 98 L160 132 L170 123 L178 136 L184 132 L176 119 L188 119 Z" fill="#1e1b4b" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>'''


@motivo("python")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Terminal código detrás -->
<g transform="translate(44 38) rotate(-5)">
  <rect width="124" height="88" rx="12" fill="#0f172a" opacity="0.82"/>
  <rect x="12" y="16" width="42" height="5" rx="2.5" fill="#38bdf8"/>
  <rect x="12" y="30" width="66" height="5" rx="2.5" fill="#fde047"/>
  <rect x="24" y="44" width="52" height="5" rx="2.5" fill="#4ade80"/>
  <rect x="24" y="58" width="38" height="5" rx="2.5" fill="#f472b6"/>
</g>
<!-- Dos serpientes geométricas amigables entrelazadas (azul + amarillo) -->
<g transform="translate(182 88)">
  <path d="M-26 -42 H14 A22 22 0 0 1 36 -20 V4 A16 16 0 0 1 20 20 H-18 A18 18 0 0 0 -36 38 V16 A22 22 0 0 1 -14 -6 H12 V-16 H-26 A14 14 0 0 1 -26 -42 Z" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
  <circle cx="-12" cy="-29" r="4" fill="#ffffff"/>
  <path d="M26 42 H-14 A22 22 0 0 1 -36 20 V-4 A16 16 0 0 1 -20 -20 H18 A18 18 0 0 0 36 -38 V-16 A22 22 0 0 1 14 6 H-12 V16 H26 A14 14 0 0 1 26 42 Z" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
  <circle cx="12" cy="29" r="4" fill="#1e293b"/>
</g>
{estrella4(260, 44, 9, "#fde047")}{estrella4(52, 134, 7, "#67e8f9")}'''


@motivo("scratch-bloques")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Bloques encajables de colores vivos estilo Scratch/Blockly -->
<g transform="translate(68 30)">
  <!-- Bloque Evento amarillo con sombrero -->
  <path d="M0 18 Q40 -6 84 12 H152 A10 10 0 0 1 162 22 V38 H60 L52 46 H32 L24 38 H10 A10 10 0 0 1 0 28 Z" fill="#fbbf24"/>
  <rect x="16" y="18" width="64" height="7" rx="3.5" fill="#ffffff" opacity="0.85"/>
  <!-- Bloque Movimiento azul -->
  <path d="M10 42 H24 L32 50 H52 L60 42 H174 A10 10 0 0 1 184 52 V68 A10 10 0 0 1 174 78 H60 L52 86 H32 L24 78 H10 A10 10 0 0 1 0 68 V52 A10 10 0 0 1 10 42 Z" fill="#38bdf8"/>
  <rect x="18" y="57" width="84" height="7" rx="3.5" fill="#ffffff" opacity="0.85"/>
  <rect x="112" y="53" width="32" height="15" rx="7.5" fill="#ffffff"/>
  <!-- Bloque Control coral-naranja -->
  <path d="M10 82 H24 L32 90 H52 L60 82 H164 A10 10 0 0 1 174 92 V108 A10 10 0 0 1 164 118 H10 A10 10 0 0 1 0 108 V92 A10 10 0 0 1 10 82 Z" fill="#fb7185"/>
  <rect x="18" y="97" width="72" height="7" rx="3.5" fill="#ffffff" opacity="0.85"/>
  <circle cx="150" cy="100" r="8" fill="#4ade80"/>
  <path d="M148 96 L154 100 L148 104 Z" fill="#064e3b"/>
</g>
{estrella4(264, 58, 9, "#fde047")}{estrella4(44, 96, 7, "#ffffff")}'''


@motivo("apps-moviles")
def _(p):
    return f'''
{sombra(160, 158, 72, 10, p["sombra"])}
<!-- Smartphone protagonista -->
<rect x="116" y="22" width="88" height="136" rx="18" fill="#0f172a" stroke="#ffffff" stroke-width="4"/>
<rect x="148" y="30" width="24" height="5" rx="2.5" fill="#475569"/>
<rect x="124" y="40" width="72" height="106" rx="10" fill="#f8fafc"/>
<!-- Iconos coloridos de app en cuadrícula -->
<rect x="132" y="48" width="24" height="24" rx="7" fill="#38bdf8"/>
<rect x="164" y="48" width="24" height="24" rx="7" fill="#fb7185"/>
<rect x="132" y="80" width="24" height="24" rx="7" fill="#fde047"/>
<rect x="164" y="80" width="24" height="24" rx="7" fill="#34d399"/>
<rect x="132" y="114" width="56" height="22" rx="8" fill="#6366f1"/>
<rect x="142" y="122" width="36" height="6" rx="3" fill="#ffffff"/>
<!-- Tarjetas flotantes a los lados -->
<g transform="translate(46 66) rotate(-9)">
  <rect width="58" height="36" rx="10" fill="#fde047"/>
  <circle cx="16" cy="18" r="7" fill="#f97316"/>
  <rect x="28" y="14" width="22" height="8" rx="4" fill="#92400e" opacity="0.5"/>
</g>
<g transform="translate(218 82) rotate(8)">
  <rect width="56" height="36" rx="10" fill="#34d399"/>
  <path d="M18 18 L25 25 L39 11" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</g>
{estrella4(248, 44, 8, "#fde047")}'''


@motivo("iot")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Líneas de conexión inteligentes -->
<g stroke="#fde047" stroke-width="3" stroke-dasharray="5 5" opacity="0.85">
  <line x1="160" y1="88" x2="78" y2="54"/><line x1="160" y1="88" x2="242" y2="54"/>
  <line x1="160" y1="88" x2="78" y2="128"/><line x1="160" y1="88" x2="242" y2="128"/>
</g>
<!-- Casa inteligente central con ondas -->
<path d="M116 86 L160 50 L204 86 V136 H116 Z" fill="#ffffff"/>
<path d="M108 90 L160 46 L212 90" fill="none" stroke="#fb923c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="145" y="102" width="30" height="34" rx="6" fill="#0284c7"/>
<!-- Ondas Wi-Fi dentro de la casa -->
<path d="M148 84 A16 16 0 0 1 172 84" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
<circle cx="160" cy="91" r="3.5" fill="#10b981"/>
<!-- 4 sensores periféricos -->
<circle cx="78" cy="54" r="18" fill="#fde047"/><circle cx="78" cy="54" r="8" fill="#ea580c"/>
<circle cx="242" cy="54" r="18" fill="#38bdf8"/><rect x="234" y="46" width="16" height="16" rx="4" fill="#ffffff"/>
<circle cx="78" cy="128" r="18" fill="#4ade80"/><path d="M72 134 C72 122 80 118 86 122 C84 132 78 136 72 134 Z" fill="#065f46"/>
<circle cx="242" cy="128" r="18" fill="#fb7185"/><circle cx="242" cy="128" r="7" fill="#ffffff"/>'''


@motivo("ciudadania-digital")
def _(p):
    return f'''
{sombra(160, 156, 92, 10, p["sombra"])}
<!-- Planeta conectado amigable -->
<circle cx="152" cy="92" r="52" fill="#38bdf8"/>
<path d="M116 68 Q138 56 154 74 T192 70 L186 98 Q160 110 140 94 T112 96 Z" fill="#4ade80"/>
<path d="M132 118 Q154 108 176 124 L168 138 Q148 142 130 132 Z" fill="#4ade80"/>
<ellipse cx="152" cy="92" rx="76" ry="20" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="7 6" transform="rotate(-14 152 92)" opacity="0.8"/>
<!-- Corazón de respeto digital -->
<g transform="translate(226 68)">
  <circle r="22" fill="#fb7185" stroke="#ffffff" stroke-width="3"/>
  <path d="M0 9 L-10 -1 A6 6 0 0 1 0 -9 A6 6 0 0 1 10 -1 Z" fill="#ffffff"/>
</g>
<!-- Check de verificación / buena convivencia -->
<g transform="translate(88 122)">
  <circle r="20" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
  <path d="M-8 0 L-2 6 L9 -6" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</g>
{estrella4(72, 42, 8, "#fde047")}{estrella4(258, 132, 7, "#67e8f9")}'''


# =============================================================================
# CIENCIAS (14: 7 rediseñadas + 7 nuevas)
# =============================================================================

@motivo("ciencias-naturales")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Sol cálido -->
<circle cx="246" cy="48" r="22" fill="#fde047"/>
<!-- Colinas suaves -->
<path d="M24 150 Q94 114 168 136 T296 130 V156 H24 Z" fill="#15803d" opacity="0.5"/>
<!-- Hoja grande protagonista + mariposa alegre -->
<path d="M160 148 V64" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>
<path d="M160 118 C112 118 88 86 92 48 C134 46 160 72 160 118 Z" fill="#4ade80"/>
<path d="M160 118 C134 94 114 74 96 54" stroke="#065f46" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>
<path d="M160 98 C164 56 194 38 232 46 C228 84 198 104 160 98 Z" fill="#86efac"/>
<path d="M160 98 C184 80 206 64 226 50" stroke="#065f46" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.45"/>
<!-- Mariposa naranja-coral -->
<g transform="translate(80 62) rotate(-18)">
  <ellipse cx="-10" cy="-6" rx="11" ry="8" fill="#fb923c"/>
  <ellipse cx="10" cy="-6" rx="11" ry="8" fill="#fb923c"/>
  <ellipse cx="-8" cy="6" rx="8" ry="6" fill="#fde047"/>
  <ellipse cx="8" cy="6" rx="8" ry="6" fill="#fde047"/>
  <rect x="-2.5" y="-10" width="5" height="22" rx="2.5" fill="#1e293b"/>
</g>
{estrella4(122, 34, 7, "#ffffff")}'''


@motivo("biologia")
def _(p):
    return f'''
<circle cx="52" cy="48" r="32" fill="#a7f3d0" opacity="0.18"/>
<circle cx="52" cy="48" r="14" fill="#fde047" opacity="0.32"/>
<circle cx="272" cy="138" r="38" fill="#67e8f9" opacity="0.2"/>
<path d="M22 152 C28 106 62 84 98 94 C94 134 62 158 22 152 Z" fill="#4ade80"/>
<path d="M22 152 C48 134 72 114 96 96" stroke="#065f46" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>
<path d="M294 64 C264 56 244 72 246 98 C272 102 292 86 294 64 Z" fill="#86efac" opacity="0.85"/>
<g transform="rotate(-14 160 90)">
  <g stroke-width="6" stroke-linecap="round">
    <line x1="88" y1="70" x2="88" y2="110" stroke="#fde047"/>
    <line x1="112" y1="62" x2="112" y2="118" stroke="#fb7185"/>
    <line x1="136" y1="74" x2="136" y2="106" stroke="#67e8f9"/>
    <line x1="184" y1="74" x2="184" y2="106" stroke="#fde047"/>
    <line x1="208" y1="62" x2="208" y2="118" stroke="#a7f3d0"/>
    <line x1="232" y1="70" x2="232" y2="110" stroke="#fb7185"/>
  </g>
  <path d="M58 90 C84 44 136 44 160 90 C184 136 236 136 262 90" fill="none" stroke="#f43f5e" stroke-width="13" stroke-linecap="round"/>
  <path d="M58 90 C84 44 136 44 160 90 C184 136 236 136 262 90" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
  <path d="M58 90 C84 136 136 136 160 90 C184 44 236 44 262 90" fill="none" stroke="#e0f2fe" stroke-width="13" stroke-linecap="round"/>
  <path d="M58 90 C84 136 136 136 160 90 C184 44 236 44 262 90" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <circle cx="112" cy="56" r="5" fill="#ffffff"/><circle cx="208" cy="124" r="5" fill="#fde047"/><circle cx="160" cy="90" r="6" fill="#fde047"/>
</g>
{estrella4(196, 40, 8, "#fef08a")}<circle cx="122" cy="34" r="5" fill="#fde047"/>'''


@motivo("quimica")
def _(p):
    return f'''
{sombra(156, 156, 94, 10, p["sombra"])}
<!-- Matraz Erlenmeyer protagonista con líquido mágico burbujeante -->
<path d="M132 32 H168 V64 L206 132 A14 14 0 0 1 194 152 H106 A14 14 0 0 1 94 132 L132 64 Z" fill="#ffffff" opacity="0.26" stroke="#ffffff" stroke-width="4"/>
<path d="M114 102 H186 L204 132 A12 12 0 0 1 194 149 H106 A12 12 0 0 1 96 132 Z" fill="#fb7185"/>
<ellipse cx="150" cy="102" rx="36" ry="7" fill="#fda4af"/>
<rect x="124" y="24" width="52" height="12" rx="6" fill="#ffffff"/>
<!-- Burbujas subiendo -->
<circle cx="136" cy="126" r="6" fill="#fde047"/><circle cx="162" cy="134" r="4.5" fill="#ffffff" opacity="0.8"/>
<circle cx="150" cy="78" r="6" fill="#67e8f9"/><circle cx="160" cy="54" r="4.5" fill="#fde047"/>
<circle cx="144" cy="16" r="5" fill="#a7f3d0"/>
<!-- Tubo de ensayo verde neón inclinado -->
<g transform="translate(234 94) rotate(14)">
  <rect x="-15" y="-44" width="30" height="88" rx="15" fill="#ffffff" opacity="0.28" stroke="#ffffff" stroke-width="3.5"/>
  <path d="M-13 0 H13 V28 A13 13 0 0 1 -13 28 Z" fill="#4ade80"/>
  <rect x="-19" y="-50" width="38" height="10" rx="5" fill="#fde047"/>
</g>
<!-- Molécula flotando izquierda -->
<g transform="translate(66 78)">
  <line x1="0" y1="0" x2="-18" y2="-16" stroke="#ffffff" stroke-width="3.5"/>
  <line x1="0" y1="0" x2="18" y2="-14" stroke="#ffffff" stroke-width="3.5"/>
  <circle r="11" fill="#fde047"/><circle cx="-18" cy="-16" r="7" fill="#38bdf8"/><circle cx="18" cy="-14" r="7" fill="#fb7185"/>
</g>
{estrella4(204, 42, 8, "#fde047")}'''


@motivo("fisica")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Órbitas atómicas luminosas -->
<g fill="none" stroke-width="5.5">
  <ellipse cx="160" cy="90" rx="84" ry="30" stroke="#38bdf8"/>
  <ellipse cx="160" cy="90" rx="84" ry="30" stroke="#fde047" transform="rotate(60 160 90)"/>
  <ellipse cx="160" cy="90" rx="84" ry="30" stroke="#fb7185" transform="rotate(-60 160 90)"/>
</g>
<!-- Núcleo con brillo -->
<circle cx="160" cy="90" r="22" fill="#ffffff"/>
<circle cx="160" cy="90" r="14" fill="#fb923c"/>
<circle cx="155" cy="85" r="4.5" fill="#fef08a"/>
<!-- Electrones en movimiento -->
<circle cx="238" cy="76" r="9" fill="#fde047" stroke="#ffffff" stroke-width="2.5"/>
<circle cx="94" cy="118" r="9" fill="#22d3ee" stroke="#ffffff" stroke-width="2.5"/>
<circle cx="136" cy="36" r="8" fill="#4ade80" stroke="#ffffff" stroke-width="2.5"/>
<!-- Rayo de energía -->
<path d="M62 34 L50 56 H62 L54 74 L76 48 H64 Z" fill="#fde047"/>
{estrella4(256, 126, 8, "#ffffff")}'''


@motivo("astronomia")
def _(p):
    return f'''
{estrella4(56, 54, 9, "#fde047")}{estrella4(268, 78, 7, "#67e8f9")}
<circle cx="248" cy="124" r="16" fill="#22d3ee"/>
<circle cx="243" cy="119" r="5" fill="#a5f3fc" opacity="0.7"/>
<ellipse cx="176" cy="96" rx="86" ry="22" fill="none" stroke="#fde047" stroke-width="9" transform="rotate(-18 176 96)" opacity="0.9"/>
<circle cx="176" cy="94" r="44" fill="#fb923c"/>
<path d="M176 50 A44 44 0 0 1 220 94 A44 44 0 0 1 176 138 Z" fill="#e11d48" opacity="0.45"/>
<path d="M138 78 Q176 92 216 74" fill="none" stroke="#fef08a" stroke-width="6" opacity="0.55" stroke-linecap="round"/>
<path d="M136 106 Q176 118 214 102" fill="none" stroke="#9f1239" stroke-width="5" opacity="0.3" stroke-linecap="round"/>
<path d="M90 96 A86 22 0 0 0 262 96" fill="none" stroke="#fef08a" stroke-width="9" transform="rotate(-18 176 96)"/>
{cohete(86, 88, 32, 0.96, "#f43f5e")}'''


@motivo("medio-ambiente")
def _(p):
    return f'''
{sombra(160, 156, 84, 10, p["sombra"])}
<!-- Planeta Tierra vibrante -->
<circle cx="160" cy="90" r="52" fill="#38bdf8"/>
<path d="M122 68 Q144 54 162 72 T198 66 L192 98 Q166 112 142 94 T118 98 Z" fill="#4ade80"/>
<path d="M136 116 Q160 106 184 122 L176 138 Q154 142 134 130 Z" fill="#22c55e"/>
<!-- Dos hojas abrazando el planeta -->
<path d="M84 126 C64 94 74 58 106 46 C106 82 100 108 84 126 Z" fill="#bef264"/>
<path d="M236 126 C256 94 246 58 214 46 C214 82 220 108 236 126 Z" fill="#86efac"/>
<!-- Símbolo de reciclaje/ciclo en órbita dorada -->
<circle cx="160" cy="90" r="64" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="28 16" stroke-linecap="round"/>
{estrella4(66, 44, 8, "#fde047")}{estrella4(258, 134, 7, "#ffffff")}'''


@motivo("investigacion")
def _(p):
    return f'''
{sombra(152, 156, 94, 10, p["sombra"])}
<!-- Cuaderno de campo científico -->
<rect x="52" y="30" width="136" height="118" rx="14" fill="#ffffff"/>
<rect x="52" y="30" width="18" height="118" rx="8" fill="#fb923c"/>
<rect x="82" y="48" width="84" height="8" rx="4" fill="#0ea5e9"/>
<rect x="82" y="66" width="66" height="6" rx="3" fill="#cbd5e1"/>
<path d="M84 96 L96 108 L120 82" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="82" y="122" width="76" height="6" rx="3" fill="#cbd5e1"/>
<!-- Bombilla de hallazgo -->
<circle cx="242" cy="46" r="14" fill="#fde047"/>
<rect x="236" y="59" width="12" height="7" rx="3" fill="#e2e8f0"/>
<!-- Lupa gigante protagonista -->
<line x1="212" y1="112" x2="254" y2="148" stroke="#fbbf24" stroke-width="15" stroke-linecap="round"/>
<circle cx="188" cy="88" r="40" fill="#38bdf8" opacity="0.35" stroke="#1e293b" stroke-width="10"/>
<circle cx="188" cy="88" r="40" fill="none" stroke="#ffffff" stroke-width="4"/>
<path d="M164 74 A28 28 0 0 1 188 58" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>'''


@motivo("cuerpo-humano")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Tarjeta ECG / pulso vital detrás -->
<rect x="44" y="54" width="232" height="74" rx="18" fill="#ffffff" opacity="0.16"/>
<path d="M54 94 H104 L118 68 L134 118 L148 82 L160 94 H266" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<!-- Corazón anatómico estilizado vibrante protagonista -->
<path d="M160 140 C160 140 100 104 100 66 C100 44 118 32 136 32 C148 32 156 38 160 46 C164 38 172 32 184 32 C202 32 220 44 220 66 C220 104 160 140 160 140 Z" fill="#f43f5e"/>
<path d="M160 46 C164 38 172 32 184 32 C202 32 220 44 220 66 C220 104 160 140 160 140 Z" fill="#fb7185" opacity="0.5"/>
<path d="M118 62 A16 16 0 0 1 134 48" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
<!-- Estetoscopio / célula lateral -->
<circle cx="72" cy="48" r="14" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
<circle cx="248" cy="134" r="14" fill="#4ade80" stroke="#ffffff" stroke-width="3"/>
{estrella4(248, 44, 8, "#fde047")}'''


@motivo("botanica")
def _(p):
    return f'''
{sombra(160, 156, 82, 10, p["sombra"])}
<!-- Maceta terracota cálida -->
<polygon points="122,110 198,110 186,154 134,154" fill="#ea580c"/>
<rect x="114" y="98" width="92" height="16" rx="7" fill="#fb923c"/>
<!-- Tallo y hojas exuberantes -->
<path d="M160 98 V48" stroke="#dcfce7" stroke-width="6" stroke-linecap="round"/>
<path d="M160 88 C124 88 106 66 110 42 C138 40 158 58 160 88 Z" fill="#4ade80"/>
<path d="M160 80 C196 80 214 58 210 34 C182 32 162 50 160 80 Z" fill="#bef264"/>
<!-- Flor alegre arriba -->
<g transform="translate(160 40)">
  <circle cx="0" cy="-14" r="11" fill="#fb7185"/><circle cx="14" cy="-4" r="11" fill="#fb7185"/>
  <circle cx="9" cy="12" r="11" fill="#fb7185"/><circle cx="-9" cy="12" r="11" fill="#fb7185"/>
  <circle cx="-14" cy="-4" r="11" fill="#fb7185"/>
  <circle r="10" fill="#fde047"/>
</g>
<!-- Gotas de agua -->
<path d="M74 62 Q82 76 74 82 Q66 76 74 62 Z" fill="#38bdf8"/>
<path d="M244 74 Q250 84 244 88 Q238 84 244 74 Z" fill="#38bdf8"/>
{estrella4(240, 42, 8, "#fde047")}'''


@motivo("zoologia")
def _(p):
    return f'''
{sombra(160, 156, 88, 10, p["sombra"])}
<!-- Huella silvestre estilizada + búho/zorro curioso -->
<g transform="translate(160 94)">
  <!-- Cuerpo búho simpático -->
  <ellipse cx="0" cy="12" rx="48" ry="52" fill="#f97316"/>
  <ellipse cx="0" cy="24" rx="30" ry="32" fill="#fef3c7"/>
  <!-- Orejas -->
  <polygon points="-40,-24 -24,-52 -8,-30" fill="#ea580c"/>
  <polygon points="40,-24 24,-52 8,-30" fill="#ea580c"/>
  <!-- Alas -->
  <ellipse cx="-46" cy="18" rx="14" ry="28" fill="#c2410c" transform="rotate(14 -46 18)"/>
  <ellipse cx="46" cy="18" rx="14" ry="28" fill="#c2410c" transform="rotate(-14 46 18)"/>
  <!-- Ojos grandes expresivos -->
  <circle cx="-18" cy="-12" r="18" fill="#ffffff"/>
  <circle cx="18" cy="-12" r="18" fill="#ffffff"/>
  <circle cx="-15" cy="-12" r="9" fill="#0f172a"/><circle cx="15" cy="-12" r="9" fill="#0f172a"/>
  <circle cx="-12" cy="-15" r="3" fill="#ffffff"/><circle cx="18" cy="-15" r="3" fill="#ffffff"/>
  <!-- Pico dorado -->
  <polygon points="0,-2 8,8 0,14 -8,8" fill="#fde047"/>
</g>
<!-- Huella animal flotando izquierda -->
<g transform="translate(66 56) rotate(-18)" fill="#fde047" opacity="0.9">
  <ellipse cx="0" cy="8" rx="11" ry="8"/>
  <circle cx="-11" cy="-4" r="4.5"/><circle cx="-3.5" cy="-10" r="4.5"/>
  <circle cx="4.5" cy="-10" r="4.5"/><circle cx="12" cy="-4" r="4.5"/>
</g>
{estrella4(252, 46, 8, "#fde047")}'''


@motivo("geologia")
def _(p):
    return f'''
{sombra(160, 156, 102, 10, p["sombra"])}
<!-- Capas terrestres en arco -->
<path d="M26 150 H294 L276 130 H44 Z" fill="#f59e0b"/>
<!-- Volcán / montaña con núcleo brillante -->
<polygon points="62,146 144,44 176,44 258,146" fill="#78350f"/>
<polygon points="144,44 176,44 258,146 176,146" fill="#451a03" opacity="0.4"/>
<!-- Lava vibrante cayendo -->
<path d="M144 44 H176 L184 74 Q174 84 166 72 Q158 92 148 76 Q140 84 136 72 Z" fill="#fb7185"/>
<!-- Nube de ceniza estilizada + chispas -->
<circle cx="150" cy="28" r="14" fill="#fef08a"/><circle cx="170" cy="24" r="16" fill="#fde047"/><circle cx="188" cy="30" r="11" fill="#fb923c"/>
<!-- Cristal / gema mineral izquierda -->
<g transform="translate(76 82) rotate(-14)">
  <polygon points="0,-26 16,-8 10,22 -10,22 -16,-8" fill="#38bdf8"/>
  <polygon points="0,-26 16,-8 0,22" fill="#a5f3fc" opacity="0.5"/>
</g>
{estrella4(248, 56, 8, "#fde047")}'''


@motivo("oceanografia")
def _(p):
    return f'''
<!-- Rayos de luz bajo el mar -->
<polygon points="80,0 130,0 90,180 20,180" fill="#a5f3fc" opacity="0.14"/>
<polygon points="170,0 220,0 260,180 190,180" fill="#a5f3fc" opacity="0.12"/>
<!-- Olas dinámicas abajo -->
<path d="M0 132 Q60 112 120 132 T240 132 T320 124 V180 H0 Z" fill="#0284c7" opacity="0.65"/>
<path d="M0 150 Q70 134 140 150 T320 144 V180 H0 Z" fill="#38bdf8" opacity="0.5"/>
<!-- Submarino explorador amarillo juvenil -->
<g transform="translate(154 96)">
  <rect x="-12" y="-44" width="12" height="22" rx="4" fill="#fb923c"/>
  <path d="M-6 -44 V-54 H10" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="0" cy="0" rx="58" ry="30" fill="#fde047"/>
  <path d="M-54 8 A58 30 0 0 0 54 8 Z" fill="#f59e0b" opacity="0.5"/>
  <!-- Hélice trasera -->
  <rect x="-68" y="-16" width="10" height="32" rx="5" fill="#fb7185"/>
  <!-- Ventanillas -->
  <circle cx="-18" cy="-2" r="11" fill="#0f172a" stroke="#ffffff" stroke-width="3"/>
  <circle cx="12" cy="-2" r="11" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
  <circle cx="38" cy="-2" r="7" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
</g>
<!-- Pececito coral + burbujas -->
<g transform="translate(248 64)">
  <ellipse rx="14" ry="9" fill="#fb7185"/>
  <polygon points="12,0 22,-8 22,8" fill="#fb923c"/>
  <circle cx="-6" cy="-2" r="2.2" fill="#0f172a"/>
</g>
<circle cx="64" cy="64" r="6" fill="#ffffff" opacity="0.6"/><circle cx="78" cy="48" r="4" fill="#ffffff" opacity="0.5"/>'''


@motivo("energias-renovables")
def _(p):
    return f'''
<circle cx="68" cy="48" r="24" fill="#fde047"/>
<g stroke="#fef08a" stroke-width="3.5" stroke-linecap="round">
  <line x1="68" y1="14" x2="68" y2="20"/><line x1="68" y1="76" x2="68" y2="82"/>
  <line x1="34" y1="48" x2="40" y2="48"/><line x1="96" y1="48" x2="102" y2="48"/>
  <line x1="44" y1="24" x2="48" y2="28"/><line x1="88" y1="68" x2="92" y2="72"/>
</g>
<path d="M120 42 H184 A10 10 0 1 0 184 26" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5" stroke-linecap="round"/>
<path d="M134 56 H204" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.35" stroke-linecap="round"/>
<path d="M0 132 Q80 96 168 128 T320 118 V180 H0 Z" fill="#059669"/>
<path d="M0 152 Q110 118 220 144 T320 138 V180 H0 Z" fill="#22c55e"/>
<g transform="translate(54 114)">
  <rect x="26" y="28" width="8" height="22" fill="#e2e8f0"/>
  <polygon points="8,0 64,0 56,30 0,30" fill="#1d4ed8" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
  <line x1="27" y1="0" x2="21" y2="30" stroke="#93c5fd" stroke-width="2"/>
  <line x1="46" y1="0" x2="40" y2="30" stroke="#93c5fd" stroke-width="2"/>
  <line x1="4" y1="15" x2="60" y2="15" stroke="#93c5fd" stroke-width="2"/>
</g>
<g transform="translate(198 76)">
  <path d="M-4 0 L4 0 L7 76 L-7 76 Z" fill="#ffffff"/>
  <g fill="#f8fafc">
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z"/>
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z" transform="rotate(120)"/>
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z" transform="rotate(240)"/>
  </g>
  <circle r="6" fill="#fde047"/>
</g>
<g transform="translate(262 96) scale(0.68)">
  <path d="M-4 0 L4 0 L7 72 L-7 72 Z" fill="#e0f2fe"/>
  <g fill="#ffffff" transform="rotate(28)">
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z"/>
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z" transform="rotate(120)"/>
    <path d="M0,0 C-5,-14 -4,-34 0,-46 C4,-34 5,-14 0,0 Z" transform="rotate(240)"/>
  </g>
  <circle r="6" fill="#38bdf8"/>
</g>'''


@motivo("laboratorio-experimental")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Microscopio escolar moderno brillante -->
<rect x="96" y="138" width="126" height="14" rx="7" fill="#ffffff"/>
<path d="M188 138 V94 C188 64 166 52 146 54" fill="none" stroke="#e2e8f0" stroke-width="14" stroke-linecap="round"/>
<!-- Tubo óptico inclinado -->
<g transform="translate(138 66) rotate(-22)">
  <rect x="-12" y="-36" width="24" height="62" rx="8" fill="#38bdf8"/>
  <rect x="-15" y="-42" width="30" height="10" rx="5" fill="#1e293b"/>
  <rect x="-9" y="24" width="18" height="10" rx="4" fill="#fbbf24"/>
</g>
<!-- Platina y muestra luminosa -->
<rect x="108" y="110" width="66" height="9" rx="4.5" fill="#1e293b"/>
<rect x="122" y="103" width="36" height="6" rx="3" fill="#4ade80"/>
<circle cx="184" cy="96" r="12" fill="#fb7185" stroke="#ffffff" stroke-width="3"/>
<!-- Gafas de protección flotando -->
<g transform="translate(238 68) rotate(12)">
  <rect x="-26" y="-12" width="22" height="18" rx="6" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
  <rect x="4" y="-12" width="22" height="18" rx="6" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
  <path d="M-4 -4 H4" stroke="#ffffff" stroke-width="4"/>
</g>
{estrella4(76, 56, 8, "#fde047")}'''
