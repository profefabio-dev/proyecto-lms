"""Motivos Pop Educativo — Matemáticas (9), Técnica y Oficios (10) y Sociales (13)."""
from __future__ import annotations

from portadas_base import (
    cohete,
    engranaje,
    estrella4,
    lapiz,
    moneda_pila,
    motivo,
    persona_amigable,
    poligono_estrella,
    sombra,
    trofeo,
)

# =============================================================================
# MATEMÁTICAS (9: 3 rediseñadas + 6 nuevas)
# =============================================================================

@motivo("matematicas")
def _(p):
    return f'''
<path d="M22 132 C76 132 92 42 156 88 C212 128 242 42 298 52" fill="none" stroke="#fde047" stroke-width="5.5" stroke-linecap="round"/>
<circle cx="156" cy="88" r="7" fill="#ffffff" stroke="#fde047" stroke-width="3.5"/>
<circle cx="268" cy="54" r="6" fill="#22d3ee" stroke="#ffffff" stroke-width="2.5"/>
<g transform="translate(82 92)">
  <polygon points="0,-34 32,-17 0,0 -32,-17" fill="#67e8f9"/>
  <polygon points="-32,-17 0,0 0,36 -32,19" fill="#06b6d4"/>
  <polygon points="32,-17 0,0 0,36 32,19" fill="#0e7490"/>
</g>
<g transform="translate(174 52)">
  <path d="M-26 8 C-10 -2 32 -2 48 6" fill="none" stroke="#f43f5e" stroke-width="14" stroke-linecap="round"/>
  <path d="M-8 6 V64 C-8 74 -14 78 -20 78" fill="none" stroke="#f43f5e" stroke-width="14" stroke-linecap="round"/>
  <path d="M28 6 V62 C28 74 36 78 44 74" fill="none" stroke="#f43f5e" stroke-width="14" stroke-linecap="round"/>
  <path d="M-26 5 C-10 -5 32 -5 48 3" fill="none" stroke="#fda4af" stroke-width="5" stroke-linecap="round"/>
  <path d="M-8 5 V62" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
  <path d="M28 5 V60" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
</g>
<g transform="translate(238 112) rotate(12)">
  <polygon points="0,0 44,36 0,36" fill="#4ade80"/>
  <polygon points="8,14 25,28 8,28" fill="#6d28d9"/>
</g>
<g fill="#ffffff" opacity="0.9">
  <rect x="44" y="34" width="16" height="5" rx="2.5"/><rect x="49.5" y="28.5" width="5" height="16" rx="2.5"/>
</g>
{estrella4(248, 98, 7, "#fde047")}'''


@motivo("geometria")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Triángulo vibrante + ángulo recto -->
<polygon points="62,144 148,36 232,144" fill="#38bdf8"/>
<polygon points="148,36 232,144 148,144" fill="#0284c7" opacity="0.45"/>
<path d="M148 144 V120 H172" fill="none" stroke="#fde047" stroke-width="4.5"/>
<path d="M124 72 A42 42 0 0 0 172 72" fill="none" stroke="#fde047" stroke-width="4.5" stroke-dasharray="5 5"/>
<!-- Esfera y pirámide 3D auxiliares -->
<circle cx="84" cy="64" r="22" fill="#fb7185"/>
<circle cx="77" cy="57" r="7" fill="#fda4af" opacity="0.7"/>
<!-- Compás brillante derecha -->
<g transform="translate(244 82) rotate(8)">
  <line x1="0" y1="-34" x2="-22" y2="48" stroke="#fde047" stroke-width="8" stroke-linecap="round"/>
  <line x1="0" y1="-34" x2="22" y2="48" stroke="#fbbf24" stroke-width="8" stroke-linecap="round"/>
  <circle cx="0" cy="-36" r="10" fill="#ffffff"/>
</g>
{estrella4(148, 22, 7, "#fde047")}'''


@motivo("estadistica")
def _(p):
    return f'''
{sombra(156, 156, 98, 10, p["sombra"])}
<!-- Gráfico circular tipo dona luminoso -->
<circle cx="116" cy="92" r="54" fill="#38bdf8"/>
<path d="M116 92 V38 A54 54 0 0 1 168 106 Z" fill="#fde047"/>
<path d="M116 92 L168 106 A54 54 0 0 1 82 134 Z" fill="#fb7185"/>
<circle cx="116" cy="92" r="22" fill="#1e1b4b"/>
<!-- Dado de probabilidad 3D -->
<g transform="translate(228 104) rotate(-12)">
  <rect x="-32" y="-32" width="64" height="64" rx="14" fill="#ffffff"/>
  <circle cx="-15" cy="-15" r="5.5" fill="#4f46e5"/><circle cx="15" cy="-15" r="5.5" fill="#4f46e5"/>
  <circle cx="0" cy="0" r="5.5" fill="#fb7185"/>
  <circle cx="-15" cy="15" r="5.5" fill="#4f46e5"/><circle cx="15" cy="15" r="5.5" fill="#4f46e5"/>
</g>
{estrella4(210, 42, 8, "#fde047")}{estrella4(48, 44, 7, "#67e8f9")}'''


@motivo("aritmetica")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Cuatro fichas 3D estilo juego educativo con los 4 operadores -->
<g transform="translate(56 32) rotate(-5)">
  <rect width="74" height="58" rx="14" fill="#38bdf8"/>
  <rect x="25" y="25" width="24" height="8" rx="4" fill="#ffffff"/><rect x="33" y="17" width="8" height="24" rx="4" fill="#ffffff"/>
</g>
<g transform="translate(174 28) rotate(5)">
  <rect width="74" height="58" rx="14" fill="#fb7185"/>
  <rect x="23" y="25" width="28" height="8" rx="4" fill="#ffffff"/>
</g>
<g transform="translate(68 98) rotate(4)">
  <rect width="74" height="58" rx="14" fill="#4ade80"/>
  <g transform="rotate(45 37 29)" fill="#064e3b">
    <rect x="24" y="25" width="26" height="8" rx="4"/><rect x="33" y="16" width="8" height="26" rx="4"/>
  </g>
</g>
<g transform="translate(178 96) rotate(-4)">
  <rect width="74" height="58" rx="14" fill="#fde047"/>
  <rect x="23" y="25" width="28" height="8" rx="4" fill="#92400e"/>
  <circle cx="37" cy="16" r="4.5" fill="#92400e"/><circle cx="37" cy="42" r="4.5" fill="#92400e"/>
</g>
<!-- Signo igual gigante brillante en el centro -->
<circle cx="156" cy="92" r="24" fill="#ffffff"/>
<rect x="144" y="84" width="24" height="6" rx="3" fill="#4f46e5"/>
<rect x="144" y="95" width="24" height="6" rx="3" fill="#4f46e5"/>'''


@motivo("algebra")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Balanza de ecuaciones (X = bloques) -->
<rect x="154" y="54" width="12" height="92" rx="6" fill="#ffffff"/>
<rect x="116" y="140" width="88" height="14" rx="7" fill="#fde047"/>
<rect x="66" y="68" width="188" height="10" rx="5" fill="#ffffff" transform="rotate(-6 160 73)"/>
<!-- Plato izquierdo: caja incógnita X brillante -->
<g transform="translate(92 84)">
  <rect x="-28" y="0" width="56" height="44" rx="12" fill="#fb7185"/>
  <path d="M-11 12 L11 32 M11 12 L-11 32" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/>
</g>
<!-- Plato derecho: bloques de valor -->
<g transform="translate(226 70)">
  <rect x="-26" y="18" width="24" height="24" rx="6" fill="#38bdf8"/>
  <rect x="2" y="18" width="24" height="24" rx="6" fill="#4ade80"/>
  <rect x="-12" y="-8" width="24" height="24" rx="6" fill="#fde047"/>
</g>
<circle cx="160" cy="46" r="14" fill="#38bdf8" stroke="#ffffff" stroke-width="3"/>
{estrella4(248, 36, 8, "#fde047")}'''


@motivo("trigonometria")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Círculo unitario brillante + onda seno saliendo a la derecha -->
<circle cx="102" cy="90" r="52" fill="#ffffff" opacity="0.16" stroke="#ffffff" stroke-width="4"/>
<line x1="42" y1="90" x2="294" y2="90" stroke="#ffffff" stroke-width="2" opacity="0.4"/>
<!-- Triángulo inscrito en el círculo -->
<polygon points="102,90 144,90 144,54" fill="#fde047" opacity="0.88"/>
<line x1="102" y1="90" x2="144" y2="54" stroke="#fb7185" stroke-width="5" stroke-linecap="round"/>
<circle cx="144" cy="54" r="6.5" fill="#fb7185" stroke="#ffffff" stroke-width="2.5"/>
<!-- Onda sinusoidal propagándose -->
<path d="M144 54 C168 32 184 148 214 90 C238 40 264 136 290 88" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
<circle cx="214" cy="90" r="6" fill="#4ade80" stroke="#ffffff" stroke-width="2.5"/>
{estrella4(268, 44, 8, "#fde047")}'''


@motivo("calculo")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Área bajo la curva (integrales coloridas) -->
<path d="M44 144 C78 138 110 52 162 66 C206 78 232 34 276 46 V144 Z" fill="#38bdf8" opacity="0.28"/>
<!-- Rectángulos de Riemann vibrantes -->
<rect x="78" y="106" width="22" height="38" rx="4" fill="#4ade80" opacity="0.9"/>
<rect x="104" y="78" width="22" height="66" rx="4" fill="#38bdf8" opacity="0.9"/>
<rect x="130" y="64" width="22" height="80" rx="4" fill="#a78bfa" opacity="0.9"/>
<rect x="156" y="66" width="22" height="78" rx="4" fill="#fb7185" opacity="0.9"/>
<rect x="182" y="62" width="22" height="82" rx="4" fill="#fbbf24" opacity="0.9"/>
<!-- Curva y recta tangente luminosa -->
<path d="M44 144 C78 138 110 52 162 66 C206 78 232 34 276 46" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
<line x1="186" y1="82" x2="278" y2="24" stroke="#fde047" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
<circle cx="232" cy="52" r="7" fill="#fde047" stroke="#1e1b4b" stroke-width="3"/>'''


@motivo("logica-acertijos")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- 4 piezas de rompecabezas coloridas encajando -->
<g transform="translate(160 92)">
  <rect x="-64" y="-56" width="60" height="52" rx="12" fill="#38bdf8"/>
  <circle cx="-4" cy="-30" r="11" fill="#38bdf8"/>
  <rect x="0" y="-56" width="60" height="52" rx="12" fill="#fde047"/>
  <circle cx="30" cy="-4" r="11" fill="#fde047"/>
  <rect x="-64" y="0" width="60" height="52" rx="12" fill="#fb7185"/>
  <circle cx="-34" cy="0" r="11" fill="#fb7185"/>
  <!-- Pieza cuarta despegando en diagonal con chispa -->
  <g transform="translate(14 10) rotate(9)">
    <rect x="0" y="0" width="58" height="50" rx="12" fill="#4ade80"/>
    <circle cx="0" cy="25" r="11" fill="#4ade80"/>
    {estrella4(30, 25, 9, "#ffffff")}
  </g>
</g>
<!-- Bombilla de Eureka -->
<circle cx="62" cy="48" r="16" fill="#fde047"/>
<rect x="56" y="63" width="12" height="7" rx="3" fill="#ffffff"/>'''


@motivo("olimpiadas-matematicas")
def _(p):
    return f'''
{sombra(160, 156, 84, 10, p["sombra"])}
{trofeo(160, 96, 1.05)}
<!-- Formas geométricas de reto volando alrededor -->
<polygon points="62,48 86,86 38,86" fill="#38bdf8"/>
<rect x="236" y="54" width="32" height="32" rx="8" fill="#fb7185" transform="rotate(18 252 70)"/>
<circle cx="82" cy="126" r="14" fill="#4ade80"/>
{estrella4(98, 42, 9, "#fde047")}{estrella4(228, 38, 8, "#ffffff")}{estrella4(254, 122, 8, "#fde047")}'''


# =============================================================================
# TÉCNICA Y OFICIOS (10: 4 rediseñadas + 6 nuevas)
# =============================================================================

@motivo("electronica")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Placa Arduino / PCB moderna verde-turquesa -->
<rect x="52" y="42" width="216" height="100" rx="16" fill="#0f766e" stroke="#ffffff" stroke-width="3.5"/>
<!-- Pistas doradas -->
<g stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85">
  <path d="M74 68 H116 V92 H138"/><path d="M74 116 H112 V102 H138"/>
  <path d="M246 72 H204 V92 H182"/><path d="M246 116 H206"/>
</g>
<!-- Chip central -->
<rect x="136" y="72" width="48" height="44" rx="8" fill="#0f172a"/>
<rect x="148" y="84" width="24" height="20" rx="4" fill="#38bdf8"/>
<!-- LED encendido brillante con halo -->
<circle cx="214" cy="68" r="18" fill="#fde047" opacity="0.32"/>
<circle cx="214" cy="68" r="11" fill="#fb7185" stroke="#ffffff" stroke-width="3"/>
<!-- Pines laterales -->
<g fill="#fde047">
  <circle cx="74" cy="68" r="5"/><circle cx="74" cy="116" r="5"/>
  <circle cx="246" cy="72" r="5"/><circle cx="246" cy="116" r="5"/>
</g>
{estrella4(214, 34, 8, "#fde047")}'''


@motivo("mecanica")
def _(p):
    return f'''
{sombra(156, 156, 96, 10, p["sombra"])}
{engranaje(106, 84, 38, 8, "#38bdf8", "#0f172a", "#ffffff")}
{engranaje(178, 122, 24, 8, "#fbbf24", "#0f172a", "#ffffff")}
{engranaje(172, 54, 17, 6, "#fb7185", "#0f172a", "#ffffff")}
<!-- Llave inglesa estilizada -->
<g transform="translate(244 86) rotate(32)">
  <rect x="-9" y="-12" width="18" height="72" rx="8" fill="#ffffff"/>
  <path d="M-20 -40 H-8 V-22 H8 V-40 H20 V-14 A20 20 0 0 1 9 4 H-9 A20 20 0 0 1 -20 -14 Z" fill="#e2e8f0"/>
  <circle cx="0" cy="48" r="5" fill="#0284c7"/>
</g>
{estrella4(62, 38, 8, "#fde047")}'''


@motivo("dibujo-tecnico")
def _(p):
    return f'''
{sombra(160, 156, 100, 10, p["sombra"])}
<!-- Plano azul técnico (blueprint) luminoso -->
<rect x="44" y="28" width="194" height="122" rx="12" fill="#1d4ed8" stroke="#ffffff" stroke-width="3.5"/>
<rect x="56" y="40" width="170" height="98" rx="4" fill="none" stroke="#93c5fd" stroke-width="1.5" opacity="0.6"/>
<!-- Pieza técnica acotada -->
<circle cx="122" cy="88" r="30" fill="none" stroke="#ffffff" stroke-width="4.5"/>
<circle cx="122" cy="88" r="14" fill="none" stroke="#67e8f9" stroke-width="3"/>
<g stroke="#fde047" stroke-width="2.5" stroke-linecap="round">
  <line x1="92" y1="126" x2="152" y2="126"/><line x1="92" y1="120" x2="92" y2="132"/><line x1="152" y1="120" x2="152" y2="132"/>
</g>
<!-- Escuadra amarilla brillante -->
<polygon points="186,44 276,134 186,134" fill="#fde047" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
<polygon points="200,82 238,120 200,120" fill="#1d4ed8"/>
{estrella4(258, 42, 8, "#ffffff")}'''


@motivo("agropecuaria")
def _(p):
    return f'''
<!-- Sol cálido y campos verdes en capas -->
<circle cx="250" cy="44" r="22" fill="#fde047"/>
<path d="M0 132 Q80 108 160 132 T320 124 V180 H0 Z" fill="#15803d"/>
<path d="M0 150 Q110 128 220 150 T320 144 V180 H0 Z" fill="#166534"/>
<!-- Brote grande saludable + regadera/tomates -->
<path d="M160 142 V72" stroke="#fef08a" stroke-width="8" stroke-linecap="round"/>
<path d="M160 106 C116 106 94 78 96 46 C136 44 158 68 160 106 Z" fill="#4ade80"/>
<path d="M160 88 C164 50 192 34 226 40 C222 76 196 92 160 88 Z" fill="#bef264"/>
<!-- Canasta/fruto rojo vivo -->
<circle cx="96" cy="134" r="14" fill="#fb7185"/><path d="M96 120 L92 113 M96 120 L100 113" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
<circle cx="222" cy="136" r="12" fill="#fb923c"/>
{estrella4(72, 48, 8, "#fde047")}'''


@motivo("electricidad")
def _(p):
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Halo eléctrico -->
<circle cx="160" cy="84" r="56" fill="#fde047" opacity="0.24"/>
<!-- Bombilla luminosa protagonista con rayo dentro -->
<path d="M160 28 C128 28 106 50 106 80 C106 100 118 112 128 122 V132 H192 V122 C202 112 214 100 214 80 C214 50 192 28 160 28 Z" fill="#fde047"/>
<path d="M160 28 C192 28 214 50 214 80 C214 100 202 112 192 122 V132 H160 Z" fill="#fbbf24" opacity="0.5"/>
<!-- Rayo eléctrico central -->
<polygon points="164,46 138,84 158,84 150,114 184,74 164,74" fill="#ffffff"/>
<!-- Rosca metálica -->
<rect x="132" y="132" width="56" height="12" rx="5" fill="#94a3b8"/>
<rect x="140" y="144" width="40" height="10" rx="5" fill="#64748b"/>
<!-- Rayos de luz alrededor -->
<g stroke="#ffffff" stroke-width="5" stroke-linecap="round">
  <line x1="76" y1="80" x2="90" y2="80"/><line x1="230" y1="80" x2="244" y2="80"/>
  <line x1="94" y1="42" x2="106" y2="52"/><line x1="226" y1="42" x2="214" y2="52"/>
</g>'''


@motivo("carpinteria-maker")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Tablero de madera cálido -->
<rect x="52" y="88" width="216" height="58" rx="12" fill="#f59e0b"/>
<rect x="52" y="88" width="216" height="16" rx="8" fill="#fcd34d"/>
<g stroke="#b45309" stroke-width="2.5" opacity="0.45" fill="none">
  <path d="M72 116 Q120 108 168 118 T248 114"/><path d="M72 132 Q130 124 196 134"/>
</g>
<!-- Martillo y regla cruzados -->
<g transform="translate(132 76) rotate(-32)">
  <rect x="-7" y="-12" width="14" height="72" rx="6" fill="#fef3c7"/>
  <rect x="-26" y="-28" width="52" height="22" rx="6" fill="#1e293b"/>
  <rect x="12" y="-28" width="14" height="22" rx="4" fill="#38bdf8"/>
</g>
<g transform="translate(200 72) rotate(28)">
  <rect x="-12" y="-44" width="24" height="86" rx="5" fill="#fde047"/>
  <g stroke="#92400e" stroke-width="2.5">
    <line x1="-12" y1="-28" x2="-2" y2="-28"/><line x1="-12" y1="-12" x2="-2" y2="-12"/>
    <line x1="-12" y1="4" x2="-2" y2="4"/><line x1="-12" y1="20" x2="-2" y2="20"/>
  </g>
</g>
{estrella4(72, 46, 8, "#fde047")}'''


@motivo("gastronomia")
def _(p):
    return f'''
{sombra(160, 156, 88, 10, p["sombra"])}
<!-- Gorro de chef alegre protagonista -->
<circle cx="126" cy="58" r="24" fill="#ffffff"/>
<circle cx="160" cy="46" r="28" fill="#ffffff"/>
<circle cx="194" cy="58" r="24" fill="#ffffff"/>
<rect x="114" y="66" width="92" height="36" rx="8" fill="#f8fafc"/>
<rect x="114" y="92" width="92" height="12" rx="4" fill="#fb7185"/>
<!-- Plato delicioso + cubiertos -->
<ellipse cx="160" cy="134" rx="74" ry="20" fill="#ffffff"/>
<ellipse cx="160" cy="132" rx="54" ry="12" fill="#fde047"/>
<!-- Vapor cálido -->
<g stroke="#fef08a" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.85">
  <path d="M74 112 Q66 96 76 82"/><path d="M246 112 Q254 96 244 82"/>
</g>
{estrella4(72, 48, 8, "#fde047")}{estrella4(248, 52, 7, "#ffffff")}'''


@motivo("contabilidad")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Calculadora moderna izquierda -->
<rect x="64" y="30" width="96" height="120" rx="14" fill="#ffffff"/>
<rect x="76" y="42" width="72" height="28" rx="7" fill="#0f172a"/>
<rect x="108" y="52" width="32" height="8" rx="4" fill="#4ade80"/>
<g fill="#e2e8f0">
  <rect x="76" y="80" width="20" height="16" rx="4"/><rect x="102" y="80" width="20" height="16" rx="4"/>
  <rect x="76" y="102" width="20" height="16" rx="4"/><rect x="102" y="102" width="20" height="16" rx="4"/>
  <rect x="76" y="124" width="46" height="16" rx="4"/>
</g>
<rect x="128" y="80" width="20" height="38" rx="5" fill="#fb923c"/>
<rect x="128" y="124" width="20" height="16" rx="4" fill="#38bdf8"/>
<!-- Monedas y recibo con check verde -->
{moneda_pila(224, 136, 4, 28, 9)}
<circle cx="224" cy="64" r="18" fill="#22c55e" stroke="#ffffff" stroke-width="3"/>
<path d="M216 64 L222 70 L233 58" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'''


@motivo("gestion-empresarial")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Maletín ejecutivo juvenil + diana de metas -->
<path d="M132 54 V42 A10 10 0 0 1 142 32 H178 A10 10 0 0 1 188 42 V54" fill="none" stroke="#fde047" stroke-width="8"/>
<rect x="78" y="54" width="164" height="94" rx="16" fill="#1e293b" stroke="#ffffff" stroke-width="3.5"/>
<path d="M78 82 Q160 104 242 82 V68 A14 14 0 0 0 228 54 H92 A14 14 0 0 0 78 68 Z" fill="#38bdf8"/>
<rect x="148" y="84" width="24" height="18" rx="5" fill="#fde047"/>
<!-- Flecha de crecimiento sobrepuesta -->
<path d="M52 134 L94 114 L126 124 L256 44" fill="none" stroke="#4ade80" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M236 42 L258 42 L254 64" fill="none" stroke="#4ade80" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>'''


@motivo("diseno-industrial")
def _(p):
    return f'''
{sombra(160, 156, 96, 10, p["sombra"])}
<!-- Prototipo 3D + calibrador y bombilla de innovación -->
<g transform="translate(116 96)">
  <polygon points="0,-42 46,-20 0,2 -46,-20" fill="#fde047"/>
  <polygon points="-46,-20 0,2 0,46 -46,24" fill="#fb923c"/>
  <polygon points="46,-20 0,2 0,46 46,24" fill="#38bdf8"/>
  <circle cx="0" cy="-20" r="12" fill="#ffffff" opacity="0.5"/>
</g>
{engranaje(222, 114, 24, 8, "#ffffff", "#0284c7", "#38bdf8")}
{lapiz(234, 62, 34, 48, "#fb7185", "#fde047")}
{estrella4(66, 46, 8, "#fde047")}'''


# =============================================================================
# SOCIALES Y HUMANIDADES (13: 7 rediseñadas + 6 nuevas)
# =============================================================================

@motivo("ciencias-sociales")
def _(p):
    return f'''
{sombra(160, 156, 102, 10, p["sombra"])}
<!-- Arco de conexión comunitaria -->
<path d="M72 78 Q160 22 248 78" fill="none" stroke="#fde047" stroke-width="4.5" stroke-dasharray="7 7" stroke-linecap="round"/>
<!-- Grupo diverso de 3 personas amigables -->
{persona_amigable(86, 148, 66, "#38bdf8", "#fde68a", "#1e293b")}
{persona_amigable(234, 148, 66, "#fb7185", "#fed7aa", "#451a03")}
{persona_amigable(160, 152, 82, "#4ade80", "#d97706", "#0f172a")}
{estrella4(160, 32, 9, "#fde047")}{estrella4(52, 54, 6, "#ffffff")}'''


@motivo("historia")
def _(p):
    return f'''
<circle cx="72" cy="52" r="28" fill="#fef08a" opacity="0.9"/>
<path d="M0 144 Q82 110 166 134 T320 124 V180 H0 Z" fill="#7c2d12" opacity="0.45"/>
<polygon points="184,136 238,54 292,136" fill="#fbbf24"/>
<polygon points="238,54 292,136 248,136" fill="#d97706"/>
<g transform="translate(38 82) rotate(-5)">
  <rect x="0" y="6" width="124" height="62" rx="8" fill="#92400e" opacity="0.45"/>
  <rect x="0" y="0" width="124" height="62" rx="8" fill="#fef3c7"/>
  <rect x="-6" y="-4" width="14" height="70" rx="7" fill="#f59e0b"/>
  <rect x="116" y="-4" width="14" height="70" rx="7" fill="#f59e0b"/>
  <path d="M18 44 Q46 18 68 34 T106 20" fill="none" stroke="#ea580c" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round"/>
  <circle cx="18" cy="44" r="4.5" fill="#0d9488"/>
  <path d="M101 15 L111 25 M111 15 L101 25" stroke="#e11d48" stroke-width="3.5" stroke-linecap="round"/>
</g>
<g transform="translate(178 96)">
  <circle r="38" fill="#78350f" opacity="0.35" cy="5"/>
  <circle r="38" fill="#fde047"/><circle r="31" fill="#0f766e"/><circle r="27" fill="#14b8a6"/>
  <polygon points="0,-22 7,0 -7,0" fill="#f43f5e"/><polygon points="0,22 7,0 -7,0" fill="#fef3c7"/>
  <circle r="5" fill="#fde047"/>
</g>
{estrella4(144, 38, 8, "#ffffff")}'''


@motivo("geografia")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Mapa plegado colorido con ruta y pin gigante -->
<path d="M46 48 L102 32 L160 48 L218 32 L274 48 V136 L218 152 L160 136 L102 152 L46 136 Z" fill="#fef3c7"/>
<path d="M102 32 L160 48 V136 L102 152 Z" fill="#fde68a"/>
<path d="M218 32 L274 48 V136 L218 152 Z" fill="#fde68a"/>
<!-- Ríos y montañas estilizadas en el mapa -->
<path d="M60 116 Q110 88 152 104 T254 88" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/>
<polygon points="72,88 94,58 116,88" fill="#4ade80"/>
<polygon points="104,92 122,68 140,92" fill="#22c55e"/>
<!-- Pin de ubicación coral brillante -->
<g transform="translate(206 76)">
  <path d="M0 -34 C-16 -34 -28 -22 -28 -6 C-28 16 0 42 0 42 C0 42 28 16 28 -6 C28 -22 16 -34 0 -34 Z" fill="#f43f5e" stroke="#ffffff" stroke-width="3.5"/>
  <circle cx="0" cy="-8" r="11" fill="#ffffff"/>
</g>
{estrella4(66, 36, 7, "#fde047")}'''


@motivo("ciencias-politicas")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Urna democrática luminosa + papeleta con visto bueno -->
<rect x="82" y="76" width="156" height="74" rx="14" fill="#ffffff"/>
<rect x="82" y="76" width="156" height="22" rx="10" fill="#38bdf8"/>
<rect x="124" y="84" width="72" height="8" rx="4" fill="#0f172a"/>
<!-- Papeleta entrando en ángulo dinámico -->
<g transform="translate(160 52) rotate(-10)">
  <rect x="-38" y="-28" width="76" height="52" rx="8" fill="#fde047" stroke="#ffffff" stroke-width="3"/>
  <path d="M-16 0 L-4 12 L20 -14" fill="none" stroke="#059669" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<!-- Estrellas cívicas -->
<polygon points="{poligono_estrella(118, 124, 9, 4)}" fill="#fbbf24"/>
<polygon points="{poligono_estrella(160, 124, 11, 5)}" fill="#fb7185"/>
<polygon points="{poligono_estrella(202, 124, 9, 4)}" fill="#38bdf8"/>'''


@motivo("ciencias-economicas")
def _(p):
    return f'''
{sombra(156, 156, 98, 10, p["sombra"])}
{moneda_pila(96, 138, 4, 34, 11)}
<!-- Gráfico de mercado ascendente vibrante -->
<rect x="156" y="108" width="22" height="36" rx="5" fill="#67e8f9"/>
<rect x="186" y="88" width="22" height="56" rx="5" fill="#a78bfa"/>
<rect x="216" y="64" width="22" height="80" rx="5" fill="#4ade80"/>
<path d="M150 96 L192 72 L248 36" fill="none" stroke="#fde047" stroke-width="6.5" stroke-linecap="round"/>
<path d="M228 34 L250 34 L246 56" fill="none" stroke="#fde047" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
{estrella4(96, 54, 9, "#fde047")}'''


@motivo("emprendimiento")
def _(p):
    return f'''
{sombra(160, 158, 76, 10, p["sombra"])}
<!-- Nubes de despegue en la base -->
<circle cx="114" cy="144" r="20" fill="#ffffff" opacity="0.85"/>
<circle cx="146" cy="148" r="24" fill="#ffffff" opacity="0.9"/>
<circle cx="182" cy="148" r="22" fill="#ffffff" opacity="0.9"/>
<circle cx="210" cy="144" r="18" fill="#ffffff" opacity="0.85"/>
<!-- Cohete emprendedor despegando hacia la meta -->
{cohete(160, 82, 0, 1.15, "#fb923c")}
<!-- Bombilla de idea y estrella de logro -->
<circle cx="72" cy="64" r="16" fill="#fde047"/>
<rect x="66" y="79" width="12" height="7" rx="3" fill="#ffffff"/>
{estrella4(246, 56, 10, "#fde047")}{estrella4(236, 98, 7, "#67e8f9")}'''


@motivo("catedra-afrocolombiana")
def _(p):
    rombos = "".join(
        f'<polygon points="{114 + i * 22},96 {125 + i * 22},84 {136 + i * 22},96 {125 + i * 22},108" fill="{c}"/>'
        for i, c in enumerate(["#fde047", "#4ade80", "#fb7185", "#fde047"])
    )
    return f'''
{sombra(160, 156, 86, 10, p["sombra"])}
<!-- Tambor tradicional alegre con patrones geométricos vibrantes -->
<polygon points="100,66 220,66 204,146 116,146" fill="#ea580c"/>
<polygon points="160,66 220,66 204,146 160,146" fill="#c2410c" opacity="0.45"/>
<!-- Cuerdas tensores -->
<g stroke="#fef3c7" stroke-width="3.5" opacity="0.8">
  <line x1="108" y1="68" x2="122" y2="144"/><line x1="142" y1="68" x2="148" y2="144"/>
  <line x1="178" y1="68" x2="172" y2="144"/><line x1="212" y1="68" x2="198" y2="144"/>
</g>
{rombos}
<!-- Parche superior del tambor -->
<ellipse cx="160" cy="66" rx="60" ry="18" fill="#fef3c7" stroke="#fbbf24" stroke-width="4"/>
<!-- Ondas de ritmo saliendo -->
<g fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round">
  <path d="M68 78 A24 24 0 0 1 68 110"/><path d="M252 78 A24 24 0 0 0 252 110"/>
</g>
{estrella4(248, 44, 8, "#fde047")}{estrella4(72, 46, 7, "#4ade80")}'''


@motivo("historia-colombia")
def _(p):
    return f'''
<!-- Montañas andinas estilizadas -->
<polygon points="24,154 96,68 168,154" fill="#15803d"/>
<polygon points="114,154 196,58 282,154" fill="#22c55e"/>
<!-- Cinta tricolor vibrante ondeando en el cielo -->
<path d="M28 54 Q108 26 178 52 T292 44" fill="none" stroke="#fde047" stroke-width="14" stroke-linecap="round"/>
<path d="M28 67 Q108 39 178 65 T292 57" fill="none" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
<path d="M28 76 Q108 48 178 74 T292 66" fill="none" stroke="#e11d48" stroke-width="9" stroke-linecap="round"/>
<!-- Sol dorado + torre/arco patrimonial -->
<circle cx="248" cy="108" r="22" fill="#fde047"/>
<rect x="132" y="102" width="56" height="50" rx="6" fill="#fef3c7"/>
<path d="M148 152 V128 A12 12 0 0 1 172 128 V152 Z" fill="#9a3412"/>
<polygon points="124,104 160,82 196,104" fill="#ea580c"/>'''


@motivo("prehistoria-arqueologia")
def _(p):
    return f'''
{sombra(160, 156, 98, 10, p["sombra"])}
<!-- Fósil de amonita en espiral brillante -->
<g transform="translate(116 94)">
  <circle r="48" fill="#fef3c7" stroke="#fbbf24" stroke-width="5"/>
  <path d="M0 0 C8 -8 18 -2 16 10 C12 24 -8 28 -20 16 C-34 0 -28 -28 -4 -34 C22 -40 42 -16 36 14" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round"/>
</g>
<!-- Huella de dinosaurio / herramienta de excavación -->
<g transform="translate(226 96)">
  <circle r="34" fill="#14b8a6" stroke="#ffffff" stroke-width="3.5"/>
  <!-- Pincel arqueológico -->
  <g transform="rotate(32)">
    <rect x="-5" y="-22" width="10" height="34" rx="4" fill="#fde047"/>
    <polygon points="-9,12 9,12 12,26 -12,26" fill="#fef3c7"/>
  </g>
</g>
{estrella4(212, 42, 8, "#fde047")}{estrella4(62, 42, 7, "#ffffff")}'''


@motivo("culturas-indigenas")
def _(p):
    rayos = "".join(
        f'<polygon points="160,30 166,46 154,46" fill="#fde047" transform="rotate({a} 160 88)"/>'
        for a in range(0, 360, 30)
    )
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Sol precolombino dorado radiante -->
{rayos}
<circle cx="160" cy="88" r="36" fill="#fbbf24"/>
<circle cx="160" cy="88" r="24" fill="#ea580c"/>
<circle cx="160" cy="88" r="12" fill="#fde047"/>
<!-- Guarda tejida ancestral abajo (grecas geométricas coloridas) -->
<rect x="44" y="132" width="232" height="22" rx="8" fill="#ffffff"/>
<path d="M56 143 L68 135 L80 143 L92 135 L104 143 L116 135 L128 143 L140 135 L152 143 L164 135 L176 143 L188 135 L200 143 L212 135 L224 143 L236 135 L248 143 L260 135" fill="none" stroke="#0d9488" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'''


@motivo("derechos-humanos")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Planeta de igualdad rodeado por un corazón/arcoíris de unión -->
<path d="M74 128 A86 86 0 0 1 246 128" fill="none" stroke="#fde047" stroke-width="10" stroke-linecap="round"/>
<path d="M90 128 A70 70 0 0 1 230 128" fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/>
<path d="M106 128 A54 54 0 0 1 214 128" fill="none" stroke="#fb7185" stroke-width="10" stroke-linecap="round"/>
<!-- Mano abierta / estrella de dignidad al centro -->
<circle cx="160" cy="112" r="34" fill="#ffffff"/>
<polygon points="{poligono_estrella(160, 112, 20, 9)}" fill="#f59e0b"/>
{estrella4(66, 52, 8, "#fde047")}{estrella4(254, 52, 8, "#ffffff")}'''


@motivo("finanzas-juveniles")
def _(p):
    return f'''
<rect x="52" y="114" width="28" height="36" rx="7" fill="#6ee7b7"/>
<rect x="90" y="92" width="28" height="58" rx="7" fill="#a7f3d0"/>
<rect x="128" y="68" width="28" height="82" rx="7" fill="#ffffff"/>
<path d="M54 96 L96 74 L134 50 L186 38" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M170 30 L190 36 L180 54" fill="none" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(216 116)">
  <ellipse cx="0" cy="24" rx="34" ry="11" fill="#d97706"/>
  <ellipse cx="0" cy="18" rx="34" ry="11" fill="#fbbf24"/>
  <ellipse cx="0" cy="10" rx="34" ry="11" fill="#d97706"/>
  <ellipse cx="0" cy="4" rx="34" ry="11" fill="#fde047"/>
  <ellipse cx="0" cy="4" rx="22" ry="6" fill="#fef08a" opacity="0.7"/>
  <path d="M0 2 V-34" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  <path d="M0 -18 C-22 -22 -28 -40 -10 -46 C2 -42 4 -28 0 -18 Z" fill="#bef264"/>
  <path d="M0 -28 C22 -32 28 -50 10 -56 C-2 -52 -4 -38 0 -28 Z" fill="#4ade80"/>
</g>
{estrella4(266, 62, 9, "#fde047")}<circle cx="72" cy="44" r="5" fill="#ffffff" opacity="0.7"/>'''


@motivo("liderazgo-escolar")
def _(p):
    return f'''
{sombra(160, 156, 94, 10, p["sombra"])}
<!-- Podio/escalera de liderazgo + bandera en la cima + megáfono -->
<rect x="74" y="114" width="52" height="38" rx="8" fill="#38bdf8"/>
<rect x="134" y="88" width="52" height="64" rx="8" fill="#fde047"/>
<rect x="194" y="102" width="52" height="50" rx="8" fill="#4ade80"/>
<!-- Bandera victoriosa arriba -->
<line x1="160" y1="88" x2="160" y2="30" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
<path d="M160 32 H214 L198 48 L214 64 H160 Z" fill="#fb7185"/>
<polygon points="{poligono_estrella(182, 48, 8, 3.5)}" fill="#fde047"/>
{estrella4(92, 62, 8, "#fde047")}{estrella4(248, 66, 7, "#ffffff")}'''
