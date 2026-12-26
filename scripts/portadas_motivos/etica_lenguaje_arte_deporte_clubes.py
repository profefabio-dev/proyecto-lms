"""Motivos Pop Educativo — Ética/Bienestar (10), Lenguaje (12), Arte (11), Deporte (8) y Clubes (9)."""
from __future__ import annotations

from portadas_base import (
    engranaje,
    estrella4,
    globo,
    lapiz,
    libro_abierto,
    motivo,
    persona_amigable,
    poligono_estrella,
    sombra,
    trofeo,
)

# =============================================================================
# ÉTICA, FILOSOFÍA Y BIENESTAR (10: 6 rediseñadas + 4 nuevas)
# =============================================================================

@motivo("filosofia")
def _(p):
    return f'''
{sombra(156, 156, 94, 10, p["sombra"])}
{persona_amigable(114, 150, 96, "#38bdf8", "#fde68a", "#1e293b")}
<!-- Nube de pensamiento luminosa con signo de interrogación vibrante -->
<circle cx="212" cy="64" r="44" fill="#ffffff"/>
<circle cx="168" cy="102" r="11" fill="#ffffff"/>
<circle cx="152" cy="118" r="6.5" fill="#ffffff"/>
<path d="M198 52 A16 16 0 0 1 228 59 C228 70 212 72 212 81" fill="none" stroke="#7c3aed" stroke-width="9" stroke-linecap="round"/>
<circle cx="212" cy="93" r="5" fill="#fb7185"/>
{estrella4(72, 44, 8, "#fde047")}{estrella4(264, 118, 7, "#fde047")}'''


@motivo("etica-valores")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Balanza de justicia dorada con corazón y estrella en equilibrio -->
<rect x="154" y="44" width="12" height="96" rx="6" fill="#fde047"/>
<rect x="118" y="136" width="84" height="14" rx="7" fill="#fbbf24"/>
<rect x="64" y="54" width="192" height="10" rx="5" fill="#ffffff"/>
<line x1="90" y1="64" x2="90" y2="96" stroke="#ffffff" stroke-width="3.5"/>
<line x1="230" y1="64" x2="230" y2="96" stroke="#ffffff" stroke-width="3.5"/>
<path d="M58 96 H122 A32 22 0 0 1 58 96 Z" fill="#38bdf8"/>
<path d="M198 96 H262 A32 22 0 0 1 198 96 Z" fill="#4ade80"/>
<!-- Corazón en plato izq, estrella en plato der -->
<path d="M90 92 L78 80 A7 7 0 0 1 90 72 A7 7 0 0 1 102 80 Z" fill="#fb7185"/>
<polygon points="{poligono_estrella(230, 82, 12, 5.5)}" fill="#fde047"/>
<circle cx="160" cy="40" r="12" fill="#fb7185" stroke="#ffffff" stroke-width="3"/>'''


@motivo("religion")
def _(p):
    rayos = "".join(
        f'<line x1="160" y1="54" x2="{160 + dx}" y2="{54 + dy}" stroke="#fde047" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/>'
        for dx, dy in [(-46, -22), (-24, -36), (0, -40), (24, -36), (46, -22)]
    )
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
{rayos}
<circle cx="160" cy="56" r="18" fill="#fde047"/>
<circle cx="160" cy="56" r="11" fill="#ffffff" opacity="0.65"/>
{libro_abierto(160, 118, 96, 52, "#fbbf24", "#fef3c7", "#ffffff", "#0d9488")}
{estrella4(66, 52, 7, "#ffffff")}{estrella4(254, 52, 7, "#ffffff")}'''


@motivo("catedra-de-paz")
def _(p):
    return f'''
{sombra(160, 156, 88, 10, p["sombra"])}
<!-- Paloma blanca de la paz estilizada llevando ramita verde -->
<g transform="translate(154 90)">
  <circle r="54" fill="#ffffff" opacity="0.18"/>
  <!-- Alas abiertas -->
  <path d="M-10 4 C-34 -30 -56 -22 -52 -4 C-48 12 -24 18 -10 14 Z" fill="#e0f2fe"/>
  <path d="M-2 0 C10 -42 42 -42 46 -18 C48 -2 24 12 4 12 Z" fill="#ffffff"/>
  <!-- Cuerpo y cabeza -->
  <path d="M-36 20 C-18 32 18 32 34 10 C42 -2 48 -6 56 -6 C48 -14 34 -14 26 -2 C10 12 -18 14 -36 20 Z" fill="#ffffff"/>
  <circle cx="38" cy="-6" r="2.5" fill="#0f172a"/>
  <polygon points="50,-8 62,-4 50,0" fill="#fbbf24"/>
  <!-- Ramita de olivo verde -->
  <path d="M56 -4 Q70 8 82 2" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="70" cy="-2" rx="6" ry="3.5" fill="#4ade80" transform="rotate(-24 70 -2)"/>
  <ellipse cx="78" cy="7" rx="6" ry="3.5" fill="#bef264" transform="rotate(24 78 7)"/>
</g>
{estrella4(72, 46, 8, "#fde047")}'''


@motivo("proyecto-de-vida")
def _(p):
    return f'''
<!-- Camino curvo hacia las metas -->
<path d="M24 156 Q78 134 114 106 T186 78 T296 58" fill="none" stroke="#fde047" stroke-width="14" stroke-linecap="round"/>
<path d="M24 156 Q78 134 114 106 T186 78 T296 58" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-dasharray="6 12" stroke-linecap="round"/>
<!-- Hitos del recorrido -->
<circle cx="106" cy="112" r="11" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
<circle cx="176" cy="80" r="11" fill="#4ade80" stroke="#ffffff" stroke-width="3"/>
<!-- Bandera de meta en la cima -->
<line x1="242" y1="126" x2="242" y2="38" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
<path d="M242 40 H288 L274 56 L288 72 H242 Z" fill="#fb7185"/>
<!-- Brújula / estrella guía -->
<polygon points="{poligono_estrella(78, 52, 16, 7)}" fill="#fde047"/>'''


@motivo("orientacion-escolar")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
{persona_amigable(96, 150, 88, "#fde047", "#fed7aa", "#1e293b")}
<!-- Poste de caminos con 3 flechas de colores vivos -->
<rect x="200" y="38" width="12" height="114" rx="6" fill="#ffffff"/>
<path d="M148 48 H212 L226 60 L212 72 H148 Z" fill="#38bdf8"/>
<path d="M264 80 H200 L186 92 L200 104 H264 Z" fill="#4ade80"/>
<path d="M158 112 H212 L226 122 L212 132 H158 Z" fill="#fb7185"/>
{estrella4(152, 34, 8, "#fde047")}'''


@motivo("educacion-socioemocional")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Sol cálido + 3 caritas emocionales amigables conectadas -->
<g transform="translate(88 94)">
  <circle r="28" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
  <circle cx="-9" cy="-5" r="3.5" fill="#0f172a"/><circle cx="9" cy="-5" r="3.5" fill="#0f172a"/>
  <path d="M-9 8 H9" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
</g>
<g transform="translate(232 94)">
  <circle r="28" fill="#4ade80" stroke="#ffffff" stroke-width="3"/>
  <circle cx="-9" cy="-5" r="3.5" fill="#0f172a"/><circle cx="9" cy="-5" r="3.5" fill="#0f172a"/>
  <path d="M-10 6 Q0 14 10 6" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
</g>
<g transform="translate(160 88)">
  <circle r="38" fill="#fde047" stroke="#ffffff" stroke-width="4"/>
  <path d="M-16 -6 Q-10 -14 -4 -6" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <path d="M4 -6 Q10 -14 16 -6" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <path d="M-14 8 Q0 22 14 8" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="-18" cy="4" r="4" fill="#fb7185" opacity="0.7"/><circle cx="18" cy="4" r="4" fill="#fb7185" opacity="0.7"/>
</g>
{estrella4(160, 32, 9, "#ffffff")}'''


@motivo("convivencia-empatia")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Dos globos de diálogo entrelazados con un corazón brillante -->
{globo(48, 52, 108, 62, "#38bdf8", True)}
{globo(164, 64, 108, 62, "#fde047", False)}
<!-- Corazón central de empatía -->
<circle cx="160" cy="86" r="28" fill="#ffffff"/>
<path d="M160 100 L144 84 A10 10 0 0 1 160 72 A10 10 0 0 1 176 84 Z" fill="#fb7185"/>
{estrella4(96, 36, 8, "#fde047")}{estrella4(228, 44, 7, "#ffffff")}'''


@motivo("escuela-familias")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Casa acogedora con corazón en el techo y silueta familiar -->
<path d="M84 86 L160 32 L236 86 V150 H84 Z" fill="#ffffff"/>
<path d="M72 90 L160 28 L248 90" fill="none" stroke="#fb923c" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
{persona_amigable(126, 148, 52, "#38bdf8", "#fde68a", "#1e293b")}
{persona_amigable(194, 148, 52, "#fb7185", "#fed7aa", "#451a03")}
{persona_amigable(160, 148, 40, "#4ade80", "#fde68a", "#0f172a")}
<path d="M160 74 L150 64 A6 6 0 0 1 160 56 A6 6 0 0 1 170 64 Z" fill="#f43f5e"/>'''


@motivo("habitos-estudio")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Reloj Pomodoro / temporizador amigable + lista de tareas cumplidas -->
<circle cx="110" cy="96" r="46" fill="#ffffff" stroke="#fde047" stroke-width="6"/>
<path d="M110 96 V58 A38 38 0 0 1 146 108 Z" fill="#fb7185"/>
<line x1="110" y1="96" x2="110" y2="66" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
<line x1="110" y1="96" x2="132" y2="96" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
<circle cx="110" cy="96" r="5" fill="#0f172a"/>
<!-- Tarjeta de checklist a la derecha -->
<rect x="172" y="46" width="96" height="98" rx="14" fill="#ffffff"/>
<g stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M186 72 L192 78 L202 66"/><path d="M186 96 L192 102 L202 90"/><path d="M186 120 L192 126 L202 114"/>
</g>
<g fill="#cbd5e1">
  <rect x="210" y="70" width="44" height="6" rx="3"/><rect x="210" y="94" width="40" height="6" rx="3"/><rect x="210" y="118" width="32" height="6" rx="3"/>
</g>
{estrella4(110, 34, 8, "#fde047")}'''


# =============================================================================
# LENGUAJE (12: 5 rediseñadas + 7 nuevas)
# =============================================================================

@motivo("castellano")
def _(p):
    return f'''
<g transform="translate(52 28) rotate(-8)">
  {globo(0, 0, 78, 42, "#fde047", True)}
  <rect x="14" y="13" width="46" height="5" rx="2.5" fill="#92400e" opacity="0.6"/>
  <rect x="14" y="24" width="32" height="5" rx="2.5" fill="#92400e" opacity="0.45"/>
</g>
<g transform="translate(206 32) rotate(7)">
  {globo(0, 0, 64, 36, "#38bdf8", False)}
  <circle cx="20" cy="18" r="3.5" fill="#ffffff"/><circle cx="32" cy="18" r="3.5" fill="#ffffff"/><circle cx="44" cy="18" r="3.5" fill="#ffffff"/>
</g>
{sombra(160, 154, 92, 11, p["sombra"])}
{libro_abierto(160, 116, 102, 54, "#fb7185", "#fbcfe8", "#ffffff", "#a855f7")}
<g transform="translate(178 46) rotate(24)">
  <path d="M16 0 C32 14 28 46 8 68 L0 74 L4 62 C6 34 6 12 16 0 Z" fill="#4ade80"/>
  <path d="M16 0 C12 24 8 48 4 62" stroke="#065f46" stroke-width="2.5" fill="none"/>
</g>
{estrella4(150, 48, 8, "#fde047")}'''


@motivo("literatura")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Castillo/estrella fantástica saliendo de un libro abierto -->
<g transform="translate(160 66)">
  <rect x="-32" y="-12" width="16" height="36" fill="#fde047"/>
  <polygon points="-36,-12 -24,-30 -12,-12" fill="#fb7185"/>
  <rect x="16" y="-12" width="16" height="36" fill="#fde047"/>
  <polygon points="12,-12 24,-30 36,-12" fill="#fb7185"/>
  <rect x="-16" y="-22" width="32" height="46" fill="#ffffff"/>
  <polygon points="-20,-22 0,-42 20,-22" fill="#38bdf8"/>
</g>
{libro_abierto(160, 120, 102, 52, "#7c3aed", "#ede9fe", "#ffffff", "#db2777")}
{estrella4(84, 52, 9, "#fde047")}{estrella4(236, 48, 8, "#67e8f9")}'''


@motivo("lectura")
def _(p):
    return f'''
{sombra(156, 156, 94, 10, p["sombra"])}
<!-- Pila alegre de 4 libros coloridos con marcapáginas dorado -->
<rect x="74" y="122" width="168" height="24" rx="7" fill="#38bdf8"/>
<rect x="86" y="130" width="110" height="6" rx="3" fill="#ffffff" opacity="0.65"/>
<rect x="88" y="96" width="152" height="24" rx="7" fill="#fb7185"/>
<rect x="102" y="104" width="96" height="6" rx="3" fill="#ffffff" opacity="0.65"/>
<rect x="68" y="70" width="164" height="24" rx="7" fill="#4ade80"/>
<rect x="82" y="78" width="104" height="6" rx="3" fill="#064e3b" opacity="0.45"/>
<rect x="82" y="44" width="144" height="24" rx="7" fill="#fde047"/>
<rect x="96" y="52" width="88" height="6" rx="3" fill="#92400e" opacity="0.45"/>
<!-- Marcapáginas colgando -->
<path d="M214 30 H242 V94 L228 82 L214 94 Z" fill="#f43f5e" stroke="#ffffff" stroke-width="3"/>
{estrella4(64, 42, 8, "#fde047")}'''


@motivo("ingles")
def _(p):
    return f'''
{sombra(154, 156, 96, 10, p["sombra"])}
<!-- Globo terráqueo brillante izquierda -->
<circle cx="102" cy="96" r="46" fill="#38bdf8" stroke="#ffffff" stroke-width="4"/>
<ellipse cx="102" cy="96" rx="22" ry="46" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.6"/>
<line x1="56" y1="96" x2="148" y2="96" stroke="#ffffff" stroke-width="2.5" opacity="0.6"/>
<path d="M62 76 H142 M62 116 H142" stroke="#ffffff" stroke-width="2.5" opacity="0.5"/>
<!-- Dos burbujas de conversación internacional -->
{globo(158, 34, 114, 52, "#fde047", True)}
<path d="M188 70 L204 44 L220 70 M194 61 H214" fill="none" stroke="#1e1b4b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="242" cy="58" r="7" fill="#fb7185"/>
{globo(178, 102, 92, 42, "#fb7185", False)}
<circle cx="204" cy="123" r="5" fill="#ffffff"/><circle cx="224" cy="123" r="5" fill="#ffffff"/><circle cx="244" cy="123" r="5" fill="#ffffff"/>'''


@motivo("comunicacion")
def _(p):
    return f'''
{sombra(156, 156, 94, 10, p["sombra"])}
<!-- Megáfono vibrante emitiendo ondas y estrellas -->
<g transform="translate(148 92) rotate(-14)">
  <rect x="-52" y="-14" width="38" height="28" rx="8" fill="#1e293b"/>
  <rect x="-36" y="10" width="14" height="34" rx="6" fill="#fbbf24" transform="rotate(14 -36 10)"/>
  <polygon points="-14,-18 54,-46 54,46 -14,18" fill="#ffffff"/>
  <ellipse cx="54" cy="0" rx="12" ry="46" fill="#fde047"/>
  <ellipse cx="54" cy="0" rx="6" ry="28" fill="#fb7185"/>
</g>
<g fill="none" stroke="#fde047" stroke-width="5.5" stroke-linecap="round">
  <path d="M222 68 A26 26 0 0 1 222 104"/>
  <path d="M242 54 A44 44 0 0 1 242 118" opacity="0.75"/>
</g>
{estrella4(264, 48, 8, "#ffffff")}{estrella4(66, 48, 7, "#fde047")}'''


@motivo("escritura-creativa")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Hoja voladora con arcoíris de tinta saliendo de una pluma estilográfica -->
<rect x="64" y="34" width="132" height="114" rx="14" fill="#ffffff" transform="rotate(-6 130 91)"/>
<path d="M84 68 Q120 58 156 68" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
<path d="M86 88 Q126 78 166 88" fill="none" stroke="#fb7185" stroke-width="5" stroke-linecap="round"/>
<path d="M88 108 Q122 98 150 108" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
<!-- Pluma fuente dorada -->
<g transform="translate(226 84) rotate(32)">
  <rect x="-10" y="-44" width="20" height="54" rx="8" fill="#1e293b"/>
  <polygon points="-10,10 10,10 14,32 0,52 -14,32" fill="#fde047"/>
  <circle cx="0" cy="28" r="3.5" fill="#1e293b"/>
</g>
{estrella4(248, 38, 9, "#fde047")}{estrella4(52, 134, 7, "#67e8f9")}'''


@motivo("comic-novela-grafica")
def _(p):
    return f'''
<g transform="translate(46 28) rotate(-4)">
  <rect x="6" y="6" width="222" height="118" rx="10" fill="#1e1b4b"/>
  <rect width="222" height="118" rx="10" fill="#ffffff" stroke="#1e1b4b" stroke-width="4"/>
  <rect x="10" y="10" width="96" height="98" rx="4" fill="#38bdf8" stroke="#1e1b4b" stroke-width="3"/>
  <rect x="114" y="10" width="98" height="46" rx="4" fill="#fde047" stroke="#1e1b4b" stroke-width="3"/>
  <rect x="114" y="62" width="98" height="46" rx="4" fill="#f472b6" stroke="#1e1b4b" stroke-width="3"/>
  <polygon points="58,24 67,44 89,42 74,58 84,78 62,70 46,84 48,62 28,54 47,44" fill="#fde047" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="164,18 150,36 162,36 154,50 176,30 164,30" fill="#ef4444" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="162" cy="84" rx="30" ry="15" fill="#ffffff" stroke="#1e1b4b" stroke-width="2.5"/>
  <circle cx="152" cy="84" r="3" fill="#1e1b4b"/><circle cx="162" cy="84" r="3" fill="#1e1b4b"/><circle cx="172" cy="84" r="3" fill="#1e1b4b"/>
</g>
{lapiz(248, 92, 30, 62, "#22c55e", "#fb7185")}'''


@motivo("oratoria-debate")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Atril de orador + micrófono + dos globos de debate -->
<rect x="128" y="88" width="64" height="62" rx="8" fill="#1e293b"/>
<polygon points="110,74 210,74 198,94 122,94" fill="#ffffff"/>
<path d="M160 74 V56 Q160 44 172 44" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
<circle cx="174" cy="44" r="7" fill="#fb7185"/>
{globo(44, 38, 72, 40, "#38bdf8", True)}
{globo(204, 42, 72, 40, "#fde047", False)}
{estrella4(160, 24, 8, "#fde047")}'''


@motivo("periodismo-podcast")
def _(p):
    return f'''
{sombra(156, 156, 86, 10, p["sombra"])}
<!-- Micrófono de estudio podcast luminoso -->
<rect x="132" y="28" width="56" height="80" rx="28" fill="#ffffff"/>
<rect x="142" y="42" width="36" height="6" rx="3" fill="#4f46e5"/>
<rect x="142" y="56" width="36" height="6" rx="3" fill="#fb7185"/>
<rect x="142" y="70" width="36" height="6" rx="3" fill="#38bdf8"/>
<path d="M112 88 A48 48 0 0 0 208 88" fill="none" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
<line x1="160" y1="136" x2="160" y2="152" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
<rect x="128" y="146" width="64" height="10" rx="5" fill="#ffffff"/>
<!-- Ondas de audio en ambos lados -->
<g fill="none" stroke="#67e8f9" stroke-width="5" stroke-linecap="round">
  <path d="M90 60 A26 26 0 0 0 90 96"/><path d="M72 46 A42 42 0 0 0 72 110" opacity="0.6"/>
  <path d="M230 60 A26 26 0 0 1 230 96"/><path d="M248 46 A42 42 0 0 1 248 110" opacity="0.6"/>
</g>'''


@motivo("frances-idiomas")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Torre estilizada + boina / globos de idioma -->
<g transform="translate(114 94)">
  <polygon points="0,-66 8,-20 30,52 14,52 6,24 -6,24 -14,52 -30,52 -8,-20" fill="#fde047"/>
  <rect x="-24" y="14" width="48" height="8" rx="4" fill="#fb7185"/>
  <rect x="-14" y="-14" width="28" height="7" rx="3.5" fill="#38bdf8"/>
</g>
{globo(162, 42, 106, 48, "#ffffff", True)}
<rect x="180" y="57" width="44" height="6" rx="3" fill="#ec4899"/>
<rect x="180" y="70" width="68" height="6" rx="3" fill="#6366f1"/>
{globo(184, 102, 82, 38, "#38bdf8", False)}
<circle cx="208" cy="121" r="4.5" fill="#ffffff"/><circle cx="225" cy="121" r="4.5" fill="#ffffff"/><circle cx="242" cy="121" r="4.5" fill="#ffffff"/>'''


@motivo("lengua-de-senas")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Dos manos expresivas amigables rodeadas de ondas de comunicación -->
<g transform="translate(122 98) rotate(-10)">
  <rect x="-22" y="-10" width="44" height="44" rx="16" fill="#fde047"/>
  <rect x="-20" y="-40" width="9" height="36" rx="4.5" fill="#fde047"/>
  <rect x="-8" y="-46" width="9" height="42" rx="4.5" fill="#fde047"/>
  <rect x="4" y="-44" width="9" height="40" rx="4.5" fill="#fde047"/>
  <rect x="15" y="-34" width="9" height="32" rx="4.5" fill="#fde047"/>
  <rect x="-34" y="-6" width="18" height="9" rx="4.5" fill="#fbbf24" transform="rotate(-35 -25 -2)"/>
</g>
<g transform="translate(204 94) rotate(12)">
  <rect x="-20" y="-10" width="40" height="40" rx="15" fill="#ffffff"/>
  <rect x="-18" y="-38" width="8.5" height="34" rx="4.2" fill="#ffffff"/>
  <rect x="-6" y="-42" width="8.5" height="38" rx="4.2" fill="#ffffff"/>
  <rect x="6" y="-38" width="8.5" height="34" rx="4.2" fill="#ffffff"/>
  <rect x="18" y="-12" width="16" height="8.5" rx="4.2" fill="#e0f2fe" transform="rotate(30 24 -8)"/>
</g>
<path d="M160 54 L151 45 A5.5 5.5 0 0 1 160 38 A5.5 5.5 0 0 1 169 45 Z" fill="#fb7185"/>
{estrella4(72, 48, 8, "#ffffff")}{estrella4(252, 48, 8, "#fde047")}'''


@motivo("ortografia-gramatica")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Hoja corregida con sello verde brillante + tilde dorada -->
<rect x="68" y="30" width="164" height="120" rx="14" fill="#ffffff"/>
<!-- Letra A estilizada + tilde luminosa -->
<path d="M104 118 L128 60 L152 118 M112 100 H144" fill="none" stroke="#4f46e5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M122 46 L142 36" stroke="#f43f5e" stroke-width="8" stroke-linecap="round"/>
<!-- Líneas con visto bueno verde -->
<rect x="168" y="68" width="44" height="7" rx="3.5" fill="#cbd5e1"/>
<rect x="168" y="86" width="38" height="7" rx="3.5" fill="#cbd5e1"/>
<circle cx="222" cy="116" r="24" fill="#22c55e" stroke="#ffffff" stroke-width="4"/>
<path d="M212 116 L219 123 L233 108" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
{estrella4(58, 48, 8, "#fde047")}'''


# =============================================================================
# ARTE Y EXPRESIÓN (11: 6 rediseñadas + 5 nuevas)
# =============================================================================

@motivo("artistica")
def _(p):
    return f'''
{sombra(156, 156, 98, 10, p["sombra"])}
<!-- Paleta de pintor vibrante con 5 colores puros -->
<path d="M144 36 C202 36 244 64 244 98 C244 118 226 126 208 126 H188 C174 126 166 134 166 144 C166 154 152 158 136 158 C84 158 46 128 46 96 C46 64 88 36 144 36 Z" fill="#fef3c7"/>
<circle cx="94" cy="78" r="13" fill="#f43f5e"/>
<circle cx="128" cy="58" r="13" fill="#fde047"/>
<circle cx="168" cy="60" r="13" fill="#22c55e"/>
<circle cx="204" cy="82" r="13" fill="#38bdf8"/>
<circle cx="196" cy="108" r="10" fill="#a855f7"/>
<circle cx="114" cy="120" r="17" fill="#7c2d12" opacity="0.45"/>
<!-- Pincel grande diagonal -->
<g transform="translate(242 74) rotate(28)">
  <rect x="-7" y="-44" width="14" height="66" rx="6" fill="#0ea5e9"/>
  <rect x="-9" y="20" width="18" height="14" rx="3" fill="#e2e8f0"/>
  <path d="M-9 34 H9 C10 48 4 58 0 64 C-4 58 -10 48 -9 34 Z" fill="#f43f5e"/>
</g>
{estrella4(66, 44, 8, "#fde047")}'''


@motivo("musica")
def _(p):
    return f'''
<path d="M0 112 Q64 62 128 106 T256 88 T320 104" fill="none" stroke="#fde047" stroke-width="6" opacity="0.85" stroke-linecap="round"/>
<path d="M0 128 Q74 88 148 124 T320 116" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.45" stroke-linecap="round"/>
<g fill="#ffffff" opacity="0.22">
  <rect x="28" y="96" width="10" height="54" rx="5"/><rect x="44" y="72" width="10" height="78" rx="5"/>
  <rect x="60" y="108" width="10" height="42" rx="5"/><rect x="252" y="84" width="10" height="66" rx="5"/>
  <rect x="268" y="62" width="10" height="88" rx="5"/><rect x="284" y="102" width="10" height="48" rx="5"/>
</g>
{sombra(156, 154, 74, 10, p["sombra"])}
<path d="M98 106 V86 A58 58 0 0 1 214 86 V106" fill="none" stroke="#1e1b4b" stroke-width="16" stroke-linecap="round"/>
<path d="M98 104 V86 A58 58 0 0 1 214 86 V104" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
<rect x="82" y="88" width="28" height="48" rx="14" fill="#1e1b4b"/><rect x="86" y="92" width="20" height="40" rx="10" fill="#22d3ee"/>
<rect x="202" y="88" width="28" height="48" rx="14" fill="#1e1b4b"/><rect x="206" y="92" width="20" height="40" rx="10" fill="#22d3ee"/>
<g transform="translate(156 96)">
  <ellipse cx="-16" cy="24" rx="13" ry="9" transform="rotate(-20 -16 24)" fill="#fde047"/>
  <ellipse cx="18" cy="14" rx="13" ry="9" transform="rotate(-20 18 14)" fill="#fde047"/>
  <path d="M-5 22 V-18 L29 -28 V12" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M-5 -18 L29 -28 V-16 L-5 -6 Z" fill="#fde047"/>
</g>
{estrella4(62, 44, 8, "#ffffff")}<circle cx="242" cy="48" r="5" fill="#fde047"/>'''


@motivo("teatro")
def _(p):
    return f'''
<!-- Telón escénico arriba -->
<path d="M0 0 H320 V26 Q280 42 240 24 T160 26 T80 24 T0 26 Z" fill="#be123c"/>
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Máscara comedia dorada izquierda -->
<g transform="translate(114 94) rotate(-8)">
  <path d="M-38 -36 H38 V-6 C38 26 20 48 0 48 C-20 48 -38 26 -38 -6 Z" fill="#fde047"/>
  <path d="M-22 -8 Q-14 -16 -6 -8" fill="none" stroke="#1e1b4b" stroke-width="5" stroke-linecap="round"/>
  <path d="M6 -8 Q14 -16 22 -8" fill="none" stroke="#1e1b4b" stroke-width="5" stroke-linecap="round"/>
  <path d="M-18 12 Q0 28 18 12 Z" fill="#f43f5e"/>
</g>
<!-- Máscara drama turquesa derecha -->
<g transform="translate(206 98) rotate(8)">
  <path d="M-38 -36 H38 V-6 C38 26 20 48 0 48 C-20 48 -38 26 -38 -6 Z" fill="#38bdf8"/>
  <ellipse cx="-14" cy="-8" rx="7" ry="5" fill="#1e1b4b"/><ellipse cx="14" cy="-8" rx="7" ry="5" fill="#1e1b4b"/>
  <path d="M-16 20 Q0 6 16 20" fill="none" stroke="#1e1b4b" stroke-width="5" stroke-linecap="round"/>
</g>
{estrella4(160, 44, 9, "#ffffff")}'''


@motivo("danza")
def _(p):
    return f'''
<!-- Cintas de movimiento vibrantes -->
<path d="M24 130 Q90 36 164 96 T296 56" fill="none" stroke="#fde047" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
<path d="M36 150 Q120 74 202 126 T304 92" fill="none" stroke="#67e8f9" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>
{sombra(160, 156, 84, 10, p["sombra"])}
<!-- Figura bailando estilizada con falda amplia colorida -->
<circle cx="158" cy="40" r="14" fill="#fde047"/>
<path d="M150 56 H166 L172 90 H144 Z" fill="#ffffff"/>
<path d="M142 88 H174 L206 132 Q160 144 114 132 Z" fill="#fde047"/>
<g stroke="#ffffff" stroke-width="11" stroke-linecap="round" fill="none">
  <path d="M150 64 Q124 56 112 34"/><path d="M168 64 Q194 68 214 52"/>
  <path d="M146 132 L134 150"/><path d="M174 132 L198 146"/>
</g>
{estrella4(94, 58, 8, "#ffffff")}{estrella4(236, 118, 8, "#fde047")}'''


@motivo("fotografia")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Cámara moderna colorida -->
<path d="M120 42 H174 L184 58 H234 A18 18 0 0 1 252 76 V132 A18 18 0 0 1 234 150 H86 A18 18 0 0 1 68 132 V76 A18 18 0 0 1 86 58 H110 Z" fill="#ffffff"/>
<rect x="68" y="84" width="184" height="22" fill="#38bdf8"/>
<!-- Lente con brillo multicolor -->
<circle cx="160" cy="102" r="36" fill="#1e293b" stroke="#fde047" stroke-width="5"/>
<circle cx="160" cy="102" r="24" fill="#0ea5e9"/>
<circle cx="160" cy="102" r="12" fill="#0f172a"/>
<circle cx="150" cy="92" r="5" fill="#ffffff" opacity="0.85"/>
<!-- Flash brillando -->
<rect x="210" y="68" width="24" height="10" rx="5" fill="#fb7185"/>
{estrella4(238, 44, 11, "#fde047")}{estrella4(72, 44, 7, "#67e8f9")}'''


@motivo("cine")
def _(p):
    dientes = "".join(
        f'<polygon points="{64 + i * 32},34 {84 + i * 32},28 {92 + i * 32},46 {72 + i * 32},52" fill="#fde047"/>'
        for i in range(6)
    )
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Claqueta de cine vibrante -->
<rect x="58" y="58" width="204" height="92" rx="14" fill="#1e293b" stroke="#ffffff" stroke-width="3.5"/>
<g transform="rotate(-10 160 44)">
  <rect x="58" y="28" width="204" height="26" rx="7" fill="#0f172a" stroke="#ffffff" stroke-width="3"/>
  {dientes}
</g>
<!-- Botón Play grande brillante -->
<circle cx="160" cy="104" r="26" fill="#fb7185"/>
<polygon points="152,91 174,104 152,117" fill="#ffffff"/>
<g fill="#38bdf8" opacity="0.7">
  <rect x="74" y="76" width="44" height="7" rx="3.5"/><rect x="74" y="92" width="32" height="7" rx="3.5"/>
</g>
{estrella4(250, 128, 8, "#fde047")}'''


@motivo("dibujo-ilustracion")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Libreta de bocetos con trazos coloridos + lápices de colores -->
<rect x="52" y="34" width="166" height="114" rx="14" fill="#ffffff"/>
<path d="M74 114 Q108 56 146 92 T202 68" fill="none" stroke="#ec4899" stroke-width="6" stroke-linecap="round"/>
<path d="M74 128 Q116 86 154 116 T202 98" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
<circle cx="108" cy="64" r="14" fill="#fde047"/>
<!-- 3 lápices de colores en abanico -->
{lapiz(234, 92, -8, 66, "#38bdf8", "#fb7185")}
{lapiz(256, 96, 14, 62, "#fde047", "#a855f7")}
{estrella4(72, 46, 7, "#fb7185")}'''


@motivo("escultura-ceramica")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Vasija artesanal colorida sobre torno cerámico -->
<rect x="94" y="138" width="132" height="14" rx="7" fill="#ffffff"/>
<path d="M126 138 C100 120 100 84 124 64 L132 42 H188 L196 64 C220 84 220 120 194 138 Z" fill="#fb923c"/>
<path d="M160 42 H188 L196 64 C220 84 220 120 194 138 H160 Z" fill="#ea580c" opacity="0.45"/>
<rect x="124" y="34" width="72" height="14" rx="7" fill="#fde047"/>
<!-- Bandas decorativas -->
<path d="M108 92 Q134 80 160 92 T212 92" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
<path d="M110 112 Q135 124 160 112 T210 112" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
{estrella4(76, 56, 8, "#fde047")}{estrella4(246, 62, 8, "#67e8f9")}'''


@motivo("produccion-musical")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Controlador MIDI / mesa de mezclas juvenil con pads luminosos -->
<rect x="46" y="42" width="228" height="104" rx="16" fill="#0f172a" stroke="#ffffff" stroke-width="3.5"/>
<!-- 8 pads coloridos neón -->
<rect x="64" y="60" width="32" height="28" rx="6" fill="#fb7185"/>
<rect x="104" y="60" width="32" height="28" rx="6" fill="#fde047"/>
<rect x="64" y="96" width="32" height="28" rx="6" fill="#38bdf8"/>
<rect x="104" y="96" width="32" height="28" rx="6" fill="#4ade80"/>
<!-- 3 faders deslizantes -->
<g stroke="#334155" stroke-width="6" stroke-linecap="round">
  <line x1="168" y1="62" x2="168" y2="124"/><line x1="204" y1="62" x2="204" y2="124"/><line x1="240" y1="62" x2="240" y2="124"/>
</g>
<rect x="158" y="84" width="20" height="12" rx="4" fill="#38bdf8"/>
<rect x="194" y="68" width="20" height="12" rx="4" fill="#fb7185"/>
<rect x="230" y="98" width="20" height="12" rx="4" fill="#fde047"/>
{estrella4(246, 26, 8, "#fde047")}'''


@motivo("animacion")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Tira de fotogramas mostrando una pelota rebotando (squash & stretch) -->
<rect x="40" y="42" width="240" height="98" rx="14" fill="#1e293b" stroke="#ffffff" stroke-width="3.5"/>
<!-- Perforaciones de película -->
<g fill="#ffffff" opacity="0.5">
  <rect x="56" y="48" width="16" height="6" rx="2"/><rect x="104" y="48" width="16" height="6" rx="2"/>
  <rect x="152" y="48" width="16" height="6" rx="2"/><rect x="200" y="48" width="16" height="6" rx="2"/><rect x="248" y="48" width="16" height="6" rx="2"/>
  <rect x="56" y="128" width="16" height="6" rx="2"/><rect x="104" y="128" width="16" height="6" rx="2"/>
  <rect x="152" y="128" width="16" height="6" rx="2"/><rect x="200" y="128" width="16" height="6" rx="2"/><rect x="248" y="128" width="16" height="6" rx="2"/>
</g>
<!-- Trayectoria de rebote -->
<path d="M76 74 Q118 124 156 112 Q196 58 242 74" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="5 5"/>
<circle cx="76" cy="74" r="14" fill="#38bdf8" opacity="0.55"/>
<ellipse cx="152" cy="112" rx="20" ry="11" fill="#fb7185"/>
<circle cx="238" cy="74" r="16" fill="#fde047"/>
{estrella4(238, 44, 7, "#ffffff")}'''


@motivo("origami-manualidades")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Grulla / ave de origami geométrica multicolor -->
<g transform="translate(160 92)">
  <polygon points="-64,-12 -8,-22 -24,22" fill="#38bdf8"/>
  <polygon points="-8,-22 52,-46 18,8" fill="#fde047"/>
  <polygon points="-24,22 -8,-22 24,14 -8,38" fill="#fb7185"/>
  <polygon points="18,8 66,-6 46,24" fill="#4ade80"/>
  <polygon points="-64,-12 -84,-24 -52,-4" fill="#fbbf24"/>
</g>
<!-- Tijeras / estrella de papel -->
<polygon points="{poligono_estrella(72, 46, 12, 5.5)}" fill="#fde047"/>
<polygon points="{poligono_estrella(248, 128, 10, 4.5)}" fill="#ffffff"/>'''


# =============================================================================
# DEPORTE Y SALUD (8: 4 rediseñadas + 4 nuevas)
# =============================================================================

@motivo("educacion-fisica")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Líneas de velocidad -->
<g stroke="#fde047" stroke-width="5.5" stroke-linecap="round" opacity="0.85">
  <line x1="36" y1="62" x2="78" y2="62"/><line x1="26" y1="88" x2="82" y2="88"/><line x1="42" y1="114" x2="76" y2="114"/>
</g>
<!-- Corredor dinámico + cronómetro / balón -->
<circle cx="164" cy="40" r="15" fill="#fde047"/>
<path d="M154 58 L134 94 L164 110 L144 146" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M134 92 L106 104 M150 68 L188 76 M160 112 L198 134" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>
<circle cx="240" cy="108" r="24" fill="#fb923c" stroke="#ffffff" stroke-width="3.5"/>
<path d="M216 108 H264 M240 84 V132" stroke="#7c2d12" stroke-width="3" opacity="0.5"/>'''


@motivo("deportes")
def _(p):
    return f'''
{sombra(160, 156, 92, 10, p["sombra"])}
{trofeo(146, 96, 1.04)}
<!-- Balón dinámico a la derecha -->
<circle cx="236" cy="116" r="28" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
<polygon points="236,102 248,110 244,124 228,124 224,110" fill="#1e293b"/>
{estrella4(72, 46, 9, "#fde047")}{estrella4(238, 48, 8, "#ffffff")}'''


@motivo("salud-nutricion")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Plato saludable colorido + manzana y vegetales frescos -->
<circle cx="160" cy="96" r="56" fill="#ffffff"/>
<circle cx="160" cy="96" r="44" fill="#f1f5f9"/>
<!-- Manzana roja brillante -->
<circle cx="142" cy="96" r="20" fill="#f43f5e"/>
<path d="M142 76 Q146 64 156 66" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="152" cy="68" rx="8" ry="4.5" fill="#4ade80" transform="rotate(-24 152 68)"/>
<!-- Aguacate / hojas verdes + naranja -->
<ellipse cx="182" cy="102" rx="15" ry="20" fill="#22c55e" transform="rotate(14 182 102)"/>
<circle cx="182" cy="106" r="7" fill="#92400e"/>
<circle cx="162" cy="120" r="11" fill="#fbbf24"/>
<!-- Tenedor y cuchara estilizados -->
<rect x="74" y="54" width="10" height="84" rx="5" fill="#fde047"/>
<ellipse cx="246" cy="70" rx="12" ry="18" fill="#fde047"/>
<rect x="241" y="84" width="10" height="54" rx="5" fill="#fde047"/>'''


@motivo("primeros-auxilios")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Botiquín moderno brillante con cruz blanca/roja -->
<path d="M126 54 V40 A10 10 0 0 1 136 30 H184 A10 10 0 0 1 194 40 V54" fill="none" stroke="#ffffff" stroke-width="10"/>
<rect x="70" y="54" width="180" height="96" rx="18" fill="#ffffff"/>
<rect x="70" y="96" width="180" height="12" fill="#e2e8f0"/>
<rect x="146" y="72" width="28" height="62" rx="6" fill="#ef4444"/>
<rect x="129" y="89" width="62" height="28" rx="6" fill="#ef4444"/>
<!-- Corazón de cuidado -->
<circle cx="242" cy="54" r="16" fill="#4ade80" stroke="#ffffff" stroke-width="3"/>
<path d="M242 62 L234 54 A5 5 0 0 1 242 47 A5 5 0 0 1 250 54 Z" fill="#ffffff"/>'''


@motivo("futbol")
def _(p):
    return f'''
<!-- Cancha verde con líneas blancas -->
<path d="M0 128 H320 V180 H0 Z" fill="#15803d"/>
<line x1="0" y1="146" x2="320" y2="146" stroke="#ffffff" stroke-width="3" opacity="0.5"/>
{sombra(160, 152, 62, 10, "#052e16")}
<!-- Estela de disparo potente -->
<path d="M36 74 H116 M48 94 H104 M28 114 H112" stroke="#fde047" stroke-width="5.5" stroke-linecap="round"/>
<!-- Balón de fútbol clásico vibrante en el aire -->
<g transform="translate(172 86)">
  <circle r="48" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
  <polygon points="0,-16 15,-5 9,13 -9,13 -15,-5" fill="#0f172a"/>
  <polygon points="0,-48 12,-38 -12,-38" fill="#0f172a"/>
  <polygon points="44,-14 32,-18 36,2" fill="#0f172a"/>
  <polygon points="-44,-14 -32,-18 -36,2" fill="#0f172a"/>
  <polygon points="28,38 18,28 36,22" fill="#0f172a"/>
  <polygon points="-28,38 -18,28 -36,22" fill="#0f172a"/>
</g>
{estrella4(248, 46, 9, "#fde047")}'''


@motivo("baloncesto-voleibol")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Aro y red de baloncesto a la derecha -->
<rect x="218" y="34" width="60" height="44" rx="6" fill="#ffffff" stroke="#fb7185" stroke-width="4"/>
<rect x="234" y="50" width="28" height="20" rx="2" fill="none" stroke="#fb7185" stroke-width="3"/>
<line x1="202" y1="74" x2="254" y2="74" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>
<path d="M208 76 L216 106 H240 L248 76" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="4 4"/>
<!-- Balón naranja en arco de tiro perfecto -->
<path d="M56 128 Q128 16 218 68" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/>
<g transform="translate(124 88)">
  <circle r="38" fill="#f97316" stroke="#ffffff" stroke-width="3.5"/>
  <path d="M-38 0 H38 M0 -38 V38" stroke="#7c2d12" stroke-width="3.5"/>
  <path d="M-24 -28 Q-6 0 -24 28 M24 -28 Q6 0 24 28" fill="none" stroke="#7c2d12" stroke-width="3.5"/>
</g>'''


@motivo("atletismo")
def _(p):
    return f'''
<!-- Pista curva roja/blanca -->
<path d="M0 132 Q160 94 320 132 V180 H0 Z" fill="#be123c"/>
<path d="M0 148 Q160 112 320 148" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
<path d="M0 164 Q160 128 320 164" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5"/>
<!-- Cronómetro deportivo protagonista -->
<g transform="translate(160 84)">
  <rect x="-12" y="-58" width="24" height="10" rx="4" fill="#fde047"/>
  <circle r="44" fill="#ffffff" stroke="#fde047" stroke-width="6"/>
  <path d="M0 0 V-32 A32 32 0 0 1 28 14 Z" fill="#38bdf8"/>
  <line x1="0" y1="0" x2="18" y2="-18" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
  <circle r="5" fill="#fb7185"/>
</g>
<!-- Rayos de velocidad -->
<path d="M62 66 H98 M52 86 H94 M68 106 H98" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
{estrella4(248, 48, 9, "#fde047")}'''


@motivo("yoga-movilidad")
def _(p):
    return f'''
<!-- Sol de amanecer suave + ondas de calma -->
<circle cx="160" cy="94" r="56" fill="#fde047" opacity="0.28"/>
<circle cx="160" cy="94" r="38" fill="#fef08a" opacity="0.32"/>
{sombra(160, 152, 74, 9, p["sombra"])}
<!-- Silueta en postura de loto / equilibrio -->
<circle cx="160" cy="48" r="14" fill="#ffffff"/>
<path d="M160 66 C146 66 138 80 142 104 H178 C182 80 174 66 160 66 Z" fill="#ffffff"/>
<path d="M142 78 Q116 96 102 84 M178 78 Q204 96 218 84" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
<path d="M114 128 Q160 108 206 128 Q160 146 114 128 Z" fill="#fde047"/>
<!-- Hojas flotantes de serenidad -->
<ellipse cx="78" cy="60" rx="11" ry="6" fill="#4ade80" transform="rotate(-30 78 60)"/>
<ellipse cx="242" cy="60" rx="11" ry="6" fill="#4ade80" transform="rotate(30 242 60)"/>'''


# =============================================================================
# CLUBES, RETOS Y GENERAL (9: 4 rediseñadas + 5 nuevas)
# =============================================================================

@motivo("proyecto")
def _(p):
    return f'''
{sombra(160, 156, 102, 10, p["sombra"])}
<!-- Tablero Kanban de proyecto escolar con notas adhesivas vivas -->
<rect x="46" y="28" width="228" height="122" rx="14" fill="#ffffff"/>
<rect x="46" y="28" width="228" height="24" rx="12" fill="#1e293b"/>
<circle cx="64" cy="40" r="4" fill="#fb7185"/><circle cx="78" cy="40" r="4" fill="#fde047"/><circle cx="92" cy="40" r="4" fill="#4ade80"/>
<!-- Notas adhesivas de colores -->
<rect x="62" y="64" width="56" height="36" rx="7" fill="#fde047" transform="rotate(-3 90 82)"/>
<rect x="132" y="64" width="56" height="36" rx="7" fill="#38bdf8" transform="rotate(2 160 82)"/>
<rect x="202" y="64" width="56" height="36" rx="7" fill="#4ade80" transform="rotate(-2 230 82)"/>
<rect x="92" y="106" width="56" height="32" rx="7" fill="#fb7185" transform="rotate(3 120 122)"/>
<rect x="170" y="106" width="56" height="32" rx="7" fill="#a78bfa" transform="rotate(-3 198 122)"/>'''


@motivo("pruebas-saber")
def _(p):
    burbujas = ""
    for f_ in range(4):
        y = 56 + f_ * 22
        for c in range(4):
            x = 80 + c * 22
            lleno = c == (f_ + 1) % 4
            burbujas += f'<circle cx="{x}" cy="{y}" r="7.5" fill="{"#22c55e" if lleno else "#e2e8f0"}"/>'
    return f'''
{sombra(156, 156, 98, 10, p["sombra"])}
<!-- Hoja de respuestas con estrella de logro -->
<rect x="56" y="28" width="144" height="122" rx="14" fill="#ffffff"/>
{burbujas}
<g fill="#cbd5e1">
  <rect x="166" y="52" width="22" height="6" rx="3"/><rect x="166" y="74" width="22" height="6" rx="3"/>
  <rect x="166" y="96" width="22" height="6" rx="3"/><rect x="166" y="118" width="22" height="6" rx="3"/>
</g>
{lapiz(234, 96, 28, 70, "#fde047", "#fb7185")}
<polygon points="{poligono_estrella(248, 40, 12, 5.5)}" fill="#fde047"/>'''


@motivo("ajedrez")
def _(p):
    casillas = "".join(
        f'<rect x="{64 + c * 24}" y="{130 + f_ * 12}" width="24" height="12" fill="{"#ffffff" if (c + f_) % 2 else "#1e293b"}"/>'
        for f_ in range(2) for c in range(8)
    )
    return f'''
{sombra(160, 158, 100, 10, p["sombra"])}
{casillas}
<!-- Rey dorado protagonista -->
<path d="M138 130 H182 L174 102 H146 Z" fill="#fde047"/>
<path d="M144 102 H176 L184 58 H136 Z" fill="#fbbf24"/>
<rect x="132" y="50" width="56" height="12" rx="6" fill="#fde047"/>
<path d="M160 50 V24 M148 35 H172" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
<!-- Peón turquesa acompañando -->
<path d="M90 130 H122 L116 98 H96 Z" fill="#38bdf8"/>
<circle cx="106" cy="84" r="14" fill="#67e8f9"/>
{estrella4(236, 56, 9, "#fde047")}'''


@motivo("general")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Mochila / pila de conocimiento luminosa con estrellas de aprendizaje -->
<rect x="86" y="106" width="148" height="36" rx="12" fill="#38bdf8"/>
<rect x="102" y="118" width="84" height="8" rx="4" fill="#ffffff" opacity="0.7"/>
<rect x="96" y="72" width="128" height="36" rx="12" fill="#fb7185"/>
<rect x="112" y="84" width="76" height="8" rx="4" fill="#ffffff" opacity="0.7"/>
<rect x="108" y="38" width="104" height="36" rx="12" fill="#fde047"/>
<rect x="124" y="50" width="60" height="8" rx="4" fill="#92400e" opacity="0.45"/>
<!-- Birrete pequeño alegre arriba -->
<polygon points="160,14 198,28 160,42 122,28" fill="#1e293b"/>
{estrella4(66, 62, 10, "#fde047")}{estrella4(256, 54, 9, "#ffffff")}{estrella4(248, 118, 7, "#4ade80")}'''


@motivo("retos-steam")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- 4 íconos STEAM conectados en constelación brillante -->
<g stroke="#ffffff" stroke-width="3.5" stroke-dasharray="6 6" opacity="0.8">
  <line x1="92" y1="64" x2="160" y2="92"/><line x1="228" y1="64" x2="160" y2="92"/>
  <line x1="92" y1="126" x2="160" y2="92"/><line x1="228" y1="126" x2="160" y2="92"/>
</g>
<!-- Núcleo chispa -->
<circle cx="160" cy="92" r="28" fill="#fde047" stroke="#ffffff" stroke-width="4"/>
{estrella4(160, 92, 15, "#1e1b4b")}
<!-- Ciencia, Tecnología, Arte, Mate -->
<circle cx="92" cy="64" r="22" fill="#4ade80"/><circle cx="92" cy="64" r="9" fill="#ffffff"/>
<circle cx="228" cy="64" r="22" fill="#38bdf8"/><rect x="218" y="54" width="20" height="20" rx="5" fill="#ffffff"/>
<circle cx="92" cy="126" r="22" fill="#fb7185"/><polygon points="92,114 104,134 80,134" fill="#ffffff"/>
<circle cx="228" cy="126" r="22" fill="#a78bfa"/><polygon points="{poligono_estrella(228, 126, 11, 5)}" fill="#fde047"/>'''


@motivo("club-ciencias")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Dos matraces chocando en celebración científica + átomos -->
<g transform="translate(120 98) rotate(-14)">
  <path d="M-14 -42 H14 V-14 L38 40 A10 10 0 0 1 29 54 H-29 A10 10 0 0 1 -38 40 L-14 -14 Z" fill="#ffffff" opacity="0.3" stroke="#ffffff" stroke-width="3.5"/>
  <path d="M-24 14 H24 L36 40 A8 8 0 0 1 29 51 H-29 A8 8 0 0 1 -36 40 Z" fill="#38bdf8"/>
</g>
<g transform="translate(202 98) rotate(14)">
  <path d="M-14 -42 H14 V-14 L38 40 A10 10 0 0 1 29 54 H-29 A10 10 0 0 1 -38 40 L-14 -14 Z" fill="#ffffff" opacity="0.3" stroke="#ffffff" stroke-width="3.5"/>
  <path d="M-24 14 H24 L36 40 A8 8 0 0 1 29 51 H-29 A8 8 0 0 1 -36 40 Z" fill="#fde047"/>
</g>
<!-- Explosión de estrellas en el centro -->
{estrella4(160, 42, 12, "#fde047")}{estrella4(134, 30, 6, "#fb7185")}{estrella4(188, 30, 6, "#4ade80")}'''


@motivo("club-lectura")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Libro abierto con taza humeante y corazones/estrellas -->
{libro_abierto(142, 114, 90, 50, "#38bdf8", "#e0f2fe", "#ffffff", "#4f46e5")}
<!-- Taza cálida a la derecha -->
<g transform="translate(242 118)">
  <path d="M18 -14 H28 A10 10 0 0 1 28 6 H18" fill="none" stroke="#fde047" stroke-width="5"/>
  <rect x="-20" y="-22" width="40" height="40" rx="8" fill="#fb7185"/>
  <path d="M-8 -32 Q-12 -42 -4 -48 M6 -32 Q2 -42 10 -48" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
</g>
{estrella4(104, 48, 9, "#fde047")}{estrella4(182, 42, 8, "#fb7185")}'''


@motivo("robotica-competitiva")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Robot veloz con ruedas deportivas + bandera a cuadros -->
<g transform="translate(132 102)">
  <!-- Ruedas -->
  <circle cx="-36" cy="36" r="16" fill="#0f172a" stroke="#fde047" stroke-width="4"/>
  <circle cx="36" cy="36" r="16" fill="#0f172a" stroke="#fde047" stroke-width="4"/>
  <!-- Chasis aerodinámico -->
  <rect x="-48" y="-22" width="96" height="54" rx="18" fill="#ffffff"/>
  <rect x="-36" y="-10" width="72" height="28" rx="10" fill="#0f172a"/>
  <!-- Ojos decididos brillantes -->
  <circle cx="-14" cy="4" r="6" fill="#22d3ee"/><circle cx="14" cy="4" r="6" fill="#22d3ee"/>
  <path d="M0 -22 V-42" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
  <polygon points="{poligono_estrella(0, -48, 9, 4)}" fill="#fde047"/>
</g>
<!-- Bandera de competencia -->
<line x1="224" y1="146" x2="224" y2="44" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
<rect x="224" y="46" width="48" height="36" rx="4" fill="#ffffff"/>
<rect x="224" y="46" width="16" height="12" fill="#0f172a"/><rect x="256" y="46" width="16" height="12" fill="#0f172a"/>
<rect x="240" y="58" width="16" height="12" fill="#0f172a"/>
<rect x="224" y="70" width="16" height="12" fill="#0f172a"/><rect x="256" y="70" width="16" height="12" fill="#0f172a"/>'''


@motivo("trabajo-en-equipo")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- 3 engranajes unidos + 3 personas colaborando -->
{engranaje(160, 56, 22, 8, "#fde047", "#4f46e5", "#ffffff")}
{engranaje(112, 74, 15, 6, "#38bdf8", "#4f46e5", "#ffffff")}
{engranaje(208, 74, 15, 6, "#4ade80", "#4f46e5", "#ffffff")}
{persona_amigable(96, 152, 64, "#38bdf8", "#fde68a", "#1e293b")}
{persona_amigable(224, 152, 64, "#4ade80", "#fed7aa", "#451a03")}
{persona_amigable(160, 154, 72, "#fb7185", "#fde68a", "#0f172a")}'''
