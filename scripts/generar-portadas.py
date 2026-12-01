#!/usr/bin/env python3
"""Genera la biblioteca de portadas del LMS: un SVG plano por tema.

Todas comparten lienzo (320x180, 16:9), estructura (fondo + trama tenue +
motivo) y lenguaje visual (formas geometricas planas, dos o tres tonos de
la familia mas un acento calido). Esa repeticion es lo que hace que 38
portadas distintas se vean de la misma familia.
"""
import os
import pathlib

SALIDA = pathlib.Path("portadas")

# --- familias de color -------------------------------------------------
# c1 fondo, c2 tono medio, c3 tono claro, ac acento
FAMILIAS = {
    "tecnologia": dict(c1="#1b2340", c2="#5b6ee0", c3="#9aa8ff", ac="#ffd37a", trama="rejilla"),
    "ciencias":   dict(c1="#113029", c2="#3f9d82", c3="#86dcc0", ac="#ffd37a", trama="puntos"),
    "matematicas":dict(c1="#271d3b", c2="#7b5bd6", c3="#b9a4ff", ac="#ffd37a", trama="rejilla"),
    "sociales":   dict(c1="#322618", c2="#b07a3c", c3="#e8bf8a", ac="#8fc4e3", trama="anillos"),
    "lenguaje":   dict(c1="#321e2a", c2="#9c4c74", c3="#e0a9c3", ac="#ffd37a", trama="rayas"),
    "arte":       dict(c1="#3a2317", c2="#d2763f", c3="#f6bd8e", ac="#9aa8ff", trama="anillos"),
    "cuerpo":     dict(c1="#12283a", c2="#3f84b8", c3="#93cbe8", ac="#ffd37a", trama="ondas"),
    "humanas":    dict(c1="#2b2720", c2="#a08a4a", c3="#e2cf96", ac="#9aa8ff", trama="rayos"),
}


def trama(nombre, p):
    o = 'opacity="0.16" stroke="%s" fill="none" stroke-width="1"' % p["c3"]
    if nombre == "rejilla":
        d = "".join("M0 %dh320" % y for y in range(30, 180, 30))
        d += "".join("M%d 0v180" % x for x in range(40, 320, 40))
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "puntos":
        c = "".join(
            '<circle cx="%d" cy="%d" r="1.6"/>' % (x, y)
            for y in range(16, 180, 26)
            for x in range(16, 320, 26)
        )
        return '<g opacity="0.14" fill="%s">%s</g>' % (p["c3"], c)
    if nombre == "anillos":
        return '<g %s>%s</g>' % (
            o,
            "".join('<circle cx="268" cy="30" r="%d"/>' % r for r in (26, 46, 66, 86)),
        )
    if nombre == "rayas":
        d = "".join("M%d 180L%d 0" % (x, x + 60) for x in range(-60, 340, 34))
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "ondas":
        d = "".join(
            "M0 %dq40 -14 80 0t80 0t80 0t80 0" % y for y in range(26, 180, 34)
        )
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "rayos":
        d = "".join("M160 90L%d -40" % x for x in range(-140, 480, 46))
        return '<g opacity="0.1" stroke="%s" fill="none" stroke-width="2"><path d="%s"/></g>' % (
            p["c3"],
            d,
        )
    return ""


# --- motivos -----------------------------------------------------------
# Cada uno recibe la paleta y devuelve el marcado del dibujo. El area util
# va aproximadamente entre x=40..280, y=30..150, para que nada roce el borde.
M = {}


def motivo(nombre):
    def envoltura(f):
        M[nombre] = f
        return f
    return envoltura


# ---- tecnologia e informatica
@motivo("programacion")
def _(p):
    return f'''
<g stroke="{p['c3']}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M112 58L74 90l38 32"/><path d="M208 58l38 32-38 32"/>
</g>
<path d="M172 48l-24 84" stroke="{p['ac']}" stroke-width="7" stroke-linecap="round"/>'''


@motivo("pensamiento-computacional")
def _(p):
    return f'''
<g stroke="{p['c2']}" stroke-width="3" fill="none"><path d="M160 54v16M160 112v16M118 90H92M202 90h26"/></g>
<rect x="116" y="24" width="88" height="30" rx="9" fill="{p['c3']}"/>
<path d="M160 70l44 20-44 20-44-20z" fill="{p['c2']}"/>
<rect x="116" y="128" width="88" height="30" rx="9" fill="{p['c3']}"/>
<circle cx="78" cy="90" r="12" fill="{p['ac']}"/>
<circle cx="242" cy="90" r="12" fill="{p['ac']}"/>
'''


@motivo("robotica")
def _(p):
    return f'''
<g stroke="{p['c2']}" stroke-width="3" fill="none"><path d="M44 54h44v30h40M48 134h40v-26h44M244 120v16"/></g>
<circle cx="88" cy="54" r="5" fill="{p['c3']}"/><circle cx="128" cy="84" r="5" fill="{p['c3']}"/>
<circle cx="132" cy="108" r="5" fill="{p['c3']}"/>
<rect x="176" y="56" width="92" height="64" rx="14" fill="{p['c2']}"/>
<circle cx="202" cy="86" r="9" fill="{p['c1']}"/><circle cx="242" cy="86" r="9" fill="{p['c1']}"/>
<rect x="206" y="104" width="32" height="6" rx="3" fill="{p['c1']}"/>
<path d="M222 56V40" stroke="{p['ac']}" stroke-width="4"/><circle cx="222" cy="36" r="7" fill="{p['ac']}"/>'''


@motivo("datos")
def _(p):
    return f'''
<rect x="44" y="96" width="30" height="52" rx="5" fill="{p['c2']}"/>
<rect x="84" y="72" width="30" height="76" rx="5" fill="{p['c3']}"/>
<rect x="124" y="108" width="30" height="40" rx="5" fill="{p['c2']}"/>
<rect x="164" y="54" width="30" height="94" rx="5" fill="{p['c3']}"/>
<path d="M50 84L99 58l40 32 40-50" fill="none" stroke="{p['ac']}" stroke-width="4"
      stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="179" cy="40" r="6" fill="{p['ac']}"/>
<g stroke="{p['c3']}" stroke-width="3" opacity="0.8"><path d="M226 44v104M226 148h54"/></g>'''


@motivo("inteligencia-artificial")
def _(p):
    return f'''
<g stroke="{p['c2']}" stroke-width="2.5" opacity="0.9">
  <path d="M96 56l64 34M96 90h64M96 124l64-34M160 90l64-34M160 90h64M160 90l64 34"/>
</g>
<circle cx="96" cy="56" r="10" fill="{p['c3']}"/><circle cx="96" cy="90" r="10" fill="{p['c3']}"/>
<circle cx="96" cy="124" r="10" fill="{p['c3']}"/>
<circle cx="160" cy="90" r="14" fill="{p['ac']}"/>
<circle cx="224" cy="56" r="10" fill="{p['c3']}"/><circle cx="224" cy="90" r="10" fill="{p['c3']}"/>
<circle cx="224" cy="124" r="10" fill="{p['c3']}"/>'''


@motivo("redes")
def _(p):
    return f'''
<g stroke="{p['c2']}" stroke-width="2.5"><path d="M160 60v30M160 90L96 124M160 90l64 34M64 124h192"/></g>
<rect x="134" y="34" width="52" height="30" rx="8" fill="{p['c3']}"/>
<g fill="{p['c2']}">
  <rect x="66" y="112" width="60" height="38" rx="8"/><rect x="130" y="112" width="60" height="38" rx="8"/>
  <rect x="194" y="112" width="60" height="38" rx="8"/>
</g>
<g fill="{p['ac']}"><circle cx="96" cy="131" r="5"/><circle cx="160" cy="131" r="5"/><circle cx="224" cy="131" r="5"/></g>'''


@motivo("ofimatica")
def _(p):
    return f'''
<rect x="78" y="32" width="116" height="124" rx="10" fill="{p['c3']}"/>
<g fill="{p['c1']}" opacity="0.65">
  <rect x="96" y="54" width="80" height="8" rx="4"/><rect x="96" y="74" width="62" height="8" rx="4"/>
  <rect x="96" y="94" width="80" height="8" rx="4"/><rect x="96" y="114" width="44" height="8" rx="4"/>
</g>
<rect x="170" y="78" width="78" height="56" rx="10" fill="{p['c2']}"/>
<g fill="{p['c1']}" opacity="0.6"><rect x="182" y="94" width="54" height="7" rx="3.5"/><rect x="182" y="110" width="34" height="7" rx="3.5"/></g>
<path d="M232 52l16 16-16 16z" fill="{p['ac']}"/>'''


@motivo("hardware")
def _(p):
    return f'''
<rect x="104" y="54" width="112" height="72" rx="12" fill="{p['c2']}"/>
<rect x="128" y="76" width="64" height="28" rx="6" fill="{p['c1']}"/>
<g stroke="{p['c3']}" stroke-width="3" stroke-linecap="round">
  <path d="M104 70H74M104 90H74M104 110H74M216 70h30M216 90h30M216 110h30"/>
  <path d="M130 54V30M160 54V30M190 54V30M130 126v24M160 126v24M190 126v24"/>
</g>
<circle cx="160" cy="90" r="7" fill="{p['ac']}"/>'''


@motivo("diseno-digital")
def _(p):
    return f'''
<rect x="56" y="48" width="86" height="86" rx="12" fill="{p['c2']}" opacity="0.75"/>
<rect x="92" y="66" width="86" height="86" rx="12" fill="{p['c3']}" opacity="0.7"/>
<rect x="128" y="32" width="86" height="86" rx="12" fill="{p['ac']}" opacity="0.55"/>
<circle cx="248" cy="62" r="18" fill="{p['c3']}"/>
<path d="M216 136c14-30 46-30 62 0" fill="none" stroke="{p['c3']}" stroke-width="5" stroke-linecap="round"/>'''


# ---- ciencias naturales
@motivo("ciencias-naturales")
def _(p):
    return f'''
<path d="M160 148c0-44 22-72 64-80-6 46-28 72-64 80z" fill="{p['c2']}"/>
<path d="M160 148c0-44-22-72-64-80 6 46 28 72 64 80z" fill="{p['c3']}"/>
<path d="M160 148V74" stroke="{p['c1']}" stroke-width="4" opacity="0.5"/>
<circle cx="96" cy="44" r="14" fill="{p['ac']}"/>
<path d="M232 36c10 10 10 22 0 32-10-10-10-22 0-32z" fill="{p['c3']}"/>'''


@motivo("biologia")
def _(p):
    return f'''
<g stroke="{p['c3']}" stroke-width="7" fill="none" stroke-linecap="round">
  <path d="M160 34q40 28 0 56t0 56"/>
  <path d="M160 34q-40 28 0 56t0 56"/>
</g>
<g stroke="{p['c2']}" stroke-width="4.5" stroke-linecap="round">
  <path d="M146 48h28M140 62h40M146 76h28M146 104h28M140 118h40M146 132h28"/>
</g>
<circle cx="258" cy="52" r="20" fill="{p['c2']}"/><circle cx="258" cy="52" r="8" fill="{p['ac']}"/>'''


@motivo("quimica")
def _(p):
    return f'''
<path d="M134 34h40v36l34 62a14 14 0 0 1-12 22h-84a14 14 0 0 1-12-22l34-62z" fill="{p['c2']}"/>
<path d="M118 112h72l18 32a10 10 0 0 1-9 14h-90a10 10 0 0 1-9-14z" fill="{p['c3']}"/>
<g fill="{p['ac']}"><circle cx="142" cy="132" r="5"/><circle cx="166" cy="142" r="4"/><circle cx="186" cy="128" r="3"/></g>
<rect x="128" y="26" width="52" height="10" rx="5" fill="{p['c3']}"/>
<g stroke="{p['c3']}" stroke-width="2.5" fill="none"><circle cx="244" cy="58" r="9"/><circle cx="268" cy="86" r="9"/><path d="M250 66l12 14"/></g>'''


@motivo("fisica")
def _(p):
    return f'''
<g stroke="{p['c2']}" stroke-width="3" fill="none">
  <ellipse cx="160" cy="90" rx="78" ry="30"/>
  <ellipse cx="160" cy="90" rx="78" ry="30" transform="rotate(60 160 90)"/>
  <ellipse cx="160" cy="90" rx="78" ry="30" transform="rotate(-60 160 90)"/>
</g>
<circle cx="160" cy="90" r="14" fill="{p['ac']}"/>
<circle cx="238" cy="90" r="7" fill="{p['c3']}"/>
<circle cx="121" cy="22" r="7" fill="{p['c3']}"/>
<circle cx="121" cy="158" r="7" fill="{p['c3']}"/>'''


@motivo("astronomia")
def _(p):
    return f'''
<circle cx="150" cy="92" r="42" fill="{p['c2']}"/>
<path d="M150 50a42 42 0 0 1 0 84 42 42 0 0 0 0-84z" fill="{p['c3']}" opacity="0.5"/>
<ellipse cx="150" cy="92" rx="76" ry="22" fill="none" stroke="{p['c3']}" stroke-width="5"
         transform="rotate(-18 150 92)"/>
<g fill="{p['ac']}">
  <circle cx="252" cy="40" r="4"/><circle cx="276" cy="68" r="3"/><circle cx="56" cy="46" r="3"/>
  <circle cx="70" cy="140" r="4"/><circle cx="246" cy="146" r="3"/>
</g>'''


@motivo("medio-ambiente")
def _(p):
    return f'''
<circle cx="124" cy="84" r="34" fill="{p['c2']}"/>
<circle cx="196" cy="88" r="30" fill="{p['c2']}"/>
<circle cx="160" cy="62" r="40" fill="{p['c3']}"/>
<rect x="150" y="90" width="20" height="56" rx="7" fill="{p['c2']}"/>
<path d="M160 118l-20-14M160 104l20-14" stroke="{p['c2']}" stroke-width="7" stroke-linecap="round"/>
<rect x="104" y="146" width="112" height="9" rx="4.5" fill="{p['c3']}" opacity="0.7"/>
<circle cx="262" cy="42" r="16" fill="{p['ac']}"/>'''


# ---- matematicas
@motivo("matematicas")
def _(p):
    return f'''
<path d="M86 140l44-80 44 80z" fill="{p['c2']}"/>
<circle cx="214" cy="60" r="30" fill="{p['c3']}"/>
<rect x="190" y="104" width="56" height="36" rx="8" fill="{p['ac']}"/>
<g stroke="{p['c3']}" stroke-width="5" stroke-linecap="round"><path d="M56 48h30M71 33v30"/></g>
<g stroke="{p['c2']}" stroke-width="5" stroke-linecap="round"><path d="M250 150h26"/></g>'''


@motivo("geometria")
def _(p):
    return f'''
<path d="M70 146L160 34l90 112z" fill="none" stroke="{p['c3']}" stroke-width="6" stroke-linejoin="round"/>
<path d="M70 146h58v-24" fill="none" stroke="{p['ac']}" stroke-width="4"/>
<g stroke="{p['c2']}" stroke-width="5" stroke-linecap="round"><path d="M160 34v112"/></g>
<circle cx="160" cy="34" r="8" fill="{p['ac']}"/>
<circle cx="70" cy="146" r="6" fill="{p['c2']}"/><circle cx="250" cy="146" r="6" fill="{p['c2']}"/>'''


@motivo("estadistica")
def _(p):
    return f'''
<rect x="54" y="104" width="26" height="46" rx="5" fill="{p['c2']}"/>
<rect x="90" y="82" width="26" height="68" rx="5" fill="{p['c2']}"/>
<rect x="126" y="56" width="26" height="94" rx="5" fill="{p['c3']}"/>
<rect x="162" y="78" width="26" height="72" rx="5" fill="{p['c2']}"/>
<rect x="198" y="100" width="26" height="50" rx="5" fill="{p['c2']}"/>
<rect x="234" y="120" width="26" height="30" rx="5" fill="{p['c2']}"/>
<path d="M54 92q52 -56 104 -30t104 54" fill="none" stroke="{p['ac']}" stroke-width="4" stroke-linecap="round"/>'''


# ---- sociales y humanidades
@motivo("ciencias-sociales")
def _(p):
    return f'''
<circle cx="160" cy="90" r="58" fill="{p['c2']}"/>
<g stroke="{p['c1']}" stroke-width="3" fill="none" opacity="0.65">
  <path d="M102 90h116M160 32v116"/><ellipse cx="160" cy="90" rx="26" ry="58"/>
  <path d="M114 56q46 22 92 0M114 124q46 -22 92 0"/>
</g>
<path d="M126 58q18 10 10 26t12 22 4 24" fill="{p['c3']}" opacity="0.85"/>
<circle cx="236" cy="42" r="12" fill="{p['ac']}"/>'''


@motivo("historia")
def _(p):
    return f'''
<path d="M86 52h148l-14-16H100z" fill="{p['c3']}"/>
<g fill="{p['c2']}">
  <rect x="96" y="58" width="20" height="74" rx="4"/><rect x="134" y="58" width="20" height="74" rx="4"/>
  <rect x="172" y="58" width="20" height="74" rx="4"/><rect x="210" y="58" width="20" height="74" rx="4"/>
</g>
<rect x="82" y="134" width="156" height="14" rx="5" fill="{p['c3']}"/>
<circle cx="262" cy="46" r="16" fill="none" stroke="{p['ac']}" stroke-width="4"/>
<path d="M262 36v10l7 5" stroke="{p['ac']}" stroke-width="4" fill="none" stroke-linecap="round"/>'''


@motivo("geografia")
def _(p):
    return f'''
<path d="M40 150l56-74 34 42 30-34 42 66z" fill="{p['c2']}"/>
<path d="M96 76l20 26H76z" fill="{p['c3']}"/>
<path d="M160 84l16 18h-32z" fill="{p['c3']}"/>
<circle cx="250" cy="52" r="26" fill="none" stroke="{p['c3']}" stroke-width="4"/>
<path d="M250 32l8 20 20 8-20 8-8 20-8-20-20-8 20-8z" fill="{p['ac']}"/>'''


@motivo("ciencias-politicas")
def _(p):
    return f'''
<path d="M160 30l86 30H74z" fill="{p['c3']}"/>
<g fill="{p['c2']}">
  <rect x="88" y="66" width="18" height="62" rx="4"/><rect x="124" y="66" width="18" height="62" rx="4"/>
  <rect x="178" y="66" width="18" height="62" rx="4"/><rect x="214" y="66" width="18" height="62" rx="4"/>
</g>
<rect x="74" y="132" width="172" height="14" rx="5" fill="{p['c3']}"/>
<rect x="146" y="74" width="28" height="36" rx="4" fill="{p['ac']}"/>
<path d="M152 92l6 7 12-14" stroke="{p['c1']}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'''


@motivo("ciencias-economicas")
def _(p):
    return f'''
<g fill="{p['c2']}">
  <ellipse cx="100" cy="66" rx="36" ry="13"/><rect x="64" y="66" width="72" height="54"/>
  <ellipse cx="100" cy="120" rx="36" ry="13"/>
</g>
<ellipse cx="100" cy="66" rx="36" ry="13" fill="{p['c3']}"/>
<path d="M164 136l34-44 28 22 36-66" fill="none" stroke="{p['ac']}" stroke-width="5"
      stroke-linecap="round" stroke-linejoin="round"/>
<path d="M240 48h26v26" fill="none" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="100" cy="92" r="11" fill="{p['ac']}"/>'''


@motivo("filosofia")
def _(p):
    return f'''
<path d="M160 36c30 0 52 24 52 54s-22 52-52 52-52-22-52-52 22-54 52-54z" fill="{p['c3']}"/>
<path d="M118 44l20 14-24 8z" fill="{p['c3']}"/><path d="M202 44l-20 14 24 8z" fill="{p['c3']}"/>
<circle cx="138" cy="80" r="19" fill="{p['c1']}"/><circle cx="182" cy="80" r="19" fill="{p['c1']}"/>
<circle cx="138" cy="80" r="8" fill="{p['ac']}"/><circle cx="182" cy="80" r="8" fill="{p['ac']}"/>
<path d="M160 92l10 14h-20z" fill="{p['ac']}"/>
<g stroke="{p['c2']}" stroke-width="4" stroke-linecap="round" opacity="0.9">
  <path d="M136 116q24 14 48 0M140 128q20 10 40 0"/>
</g>
<path d="M76 148h168" stroke="{p['c2']}" stroke-width="8" stroke-linecap="round"/>'''


@motivo("etica-valores")
def _(p):
    return f'''
<path d="M160 34v110" stroke="{p['c3']}" stroke-width="7" stroke-linecap="round"/>
<path d="M86 60h148" stroke="{p['c3']}" stroke-width="7" stroke-linecap="round"/>
<circle cx="160" cy="34" r="9" fill="{p['ac']}"/>
<g fill="{p['c2']}">
  <path d="M86 60l-24 44h48z"/><path d="M234 60l-24 44h48z"/>
</g>
<rect x="124" y="144" width="72" height="12" rx="6" fill="{p['c3']}"/>'''


@motivo("religion")
def _(p):
    return f'''
<path d="M110 150V86a50 50 0 0 1 100 0v64z" fill="{p['c3']}"/>
<path d="M122 150V86a38 38 0 0 1 76 0v64z" fill="{p['c2']}"/>
<g stroke="{p['c1']}" stroke-width="4" opacity="0.6"><path d="M160 50v100M122 104h76"/></g>
<circle cx="160" cy="80" r="13" fill="{p['ac']}"/>
<rect x="100" y="150" width="120" height="10" rx="5" fill="{p['c3']}"/>
<g opacity="0.55" stroke="{p['ac']}" stroke-width="3" stroke-linecap="round">
  <path d="M238 54l16-10M248 86h18M232 118l16 10M88 54L72 44M78 86H60M94 118l-16 10"/>
</g>'''


@motivo("catedra-de-paz")
def _(p):
    return f'''
<circle cx="160" cy="88" r="54" fill="none" stroke="{p['c3']}" stroke-width="12"/>
<g stroke="{p['c3']}" stroke-width="12" stroke-linecap="round">
  <path d="M160 34v108M160 88l-38 38M160 88l38 38"/>
</g>
<g fill="{p['c2']}">
  <ellipse cx="104" cy="146" rx="18" ry="8" transform="rotate(-18 104 146)"/>
  <ellipse cx="216" cy="146" rx="18" ry="8" transform="rotate(18 216 146)"/>
</g>
<path d="M118 142h84" stroke="{p['c2']}" stroke-width="5" stroke-linecap="round"/>
<circle cx="160" cy="34" r="9" fill="{p['ac']}"/>'''


# ---- lenguaje
@motivo("castellano")
def _(p):
    return f'''
<path d="M160 52c-20-14-50-18-76-14v92c26-4 56 0 76 14z" fill="{p['c3']}"/>
<path d="M160 52c20-14 50-18 76-14v92c-26-4-56 0-76 14z" fill="{p['c2']}"/>
<path d="M160 52v92" stroke="{p['c1']}" stroke-width="4" opacity="0.5"/>
<path d="M252 34l16 16-62 62-22 6 6-22z" fill="{p['ac']}"/>'''


@motivo("literatura")
def _(p):
    return f'''
<rect x="70" y="118" width="180" height="22" rx="6" fill="{p['c2']}"/>
<rect x="84" y="92" width="152" height="22" rx="6" fill="{p['c3']}"/>
<rect x="98" y="66" width="124" height="22" rx="6" fill="{p['c2']}"/>
<rect x="128" y="34" width="64" height="28" rx="6" fill="{p['ac']}"/>
<rect x="70" y="144" width="180" height="10" rx="5" fill="{p['c3']}" opacity="0.6"/>'''


@motivo("ingles")
def _(p):
    return f'''
<path d="M62 44h116a10 10 0 0 1 10 10v48a10 10 0 0 1-10 10h-62l-30 24v-24H62a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10z" fill="{p['c3']}"/>
<path d="M180 78h78a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10h-8v20l-26-20h-44a10 10 0 0 1-10-10V88a10 10 0 0 1 10-10z" fill="{p['c2']}"/>
<text x="108" y="92" font-family="Georgia, serif" font-size="44" font-weight="700" fill="{p['c1']}" text-anchor="middle">A</text>
<text x="218" y="124" font-family="Georgia, serif" font-size="34" font-weight="700" fill="{p['c1']}" text-anchor="middle">B</text>'''


@motivo("comunicacion")
def _(p):
    return f'''
<path d="M72 74h36l58-38v110l-58-38H72a10 10 0 0 1-10-10V84a10 10 0 0 1 10-10z" fill="{p['c3']}"/>
<g stroke="{p['ac']}" stroke-width="5" fill="none" stroke-linecap="round">
  <path d="M196 62q22 28 0 56M220 44q38 46 0 92"/>
</g>
<circle cx="166" cy="146" r="8" fill="{p['c2']}"/>'''


# ---- arte
@motivo("artistica")
def _(p):
    return f'''
<path d="M160 36c48 0 86 30 86 62 0 20-18 26-32 26-12 0-20 6-20 16 0 12-14 22-34 22-48 0-86-32-86-64s38-62 86-62z"
      fill="{p['c3']}"/>
<g><circle cx="122" cy="74" r="11" fill="#e05b5b"/><circle cx="158" cy="58" r="11" fill="#5b8ee0"/>
<circle cx="196" cy="68" r="11" fill="#e0c25b"/><circle cx="212" cy="102" r="11" fill="#5be08e"/></g>
<path d="M258 42l12 12-44 44-18 6 6-18z" fill="{p['ac']}"/>'''


@motivo("musica")
def _(p):
    return f'''
<g fill="{p['c3']}">
  <circle cx="106" cy="126" r="20"/><rect x="122" y="42" width="7" height="86" rx="3.5"/>
  <circle cx="196" cy="110" r="20"/><rect x="212" y="26" width="7" height="86" rx="3.5"/>
</g>
<path d="M122 42q50 -14 97 -16v22q-47 2 -97 16z" fill="{p['c2']}"/>
<g stroke="{p['ac']}" stroke-width="4" stroke-linecap="round" opacity="0.9">
  <path d="M250 70v40M264 58v64M278 78v24"/>
</g>'''


@motivo("teatro")
def _(p):
    return f'''
<path d="M66 48h92v46c0 30-20 52-46 52s-46-22-46-52z" fill="{p['c3']}"/>
<g fill="{p['c1']}"><circle cx="92" cy="86" r="6"/><circle cx="132" cy="86" r="6"/></g>
<path d="M92 112q20 16 40 0" fill="none" stroke="{p['c1']}" stroke-width="5" stroke-linecap="round"/>
<path d="M168 48h92v46c0 30-20 52-46 52s-46-22-46-52z" fill="{p['c2']}"/>
<g fill="{p['c1']}"><circle cx="194" cy="86" r="6"/><circle cx="234" cy="86" r="6"/></g>
<path d="M194 118q20 -16 40 0" fill="none" stroke="{p['c1']}" stroke-width="5" stroke-linecap="round"/>
<rect x="60" y="34" width="206" height="10" rx="5" fill="{p['ac']}"/>'''


@motivo("danza")
def _(p):
    return f'''
<circle cx="150" cy="40" r="14" fill="{p['c3']}"/>
<path d="M150 56q10 20 4 38" stroke="{p['c3']}" stroke-width="11" stroke-linecap="round" fill="none"/>
<path d="M152 66q-26-16-40-34" stroke="{p['c3']}" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M156 72q26 2 44 18" stroke="{p['c3']}" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M154 94q-22 30-34 52h68q-12-28-16-52z" fill="{p['c2']}"/>
<path d="M138 146q-12 6-22 4M176 146q12 8 24 4" stroke="{p['c2']}" stroke-width="8"
      stroke-linecap="round" fill="none"/>
<g stroke="{p['ac']}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9">
  <path d="M212 44q40 46 12 100M244 56q30 40 4 78"/>
</g>'''


# ---- cuerpo y deporte
@motivo("educacion-fisica")
def _(p):
    return f'''
<circle cx="146" cy="38" r="16" fill="{p['c3']}"/>
<path d="M146 58l-10 44 28 20" fill="none" stroke="{p['c3']}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M136 102l-32 34M164 122l6 34" fill="none" stroke="{p['c2']}" stroke-width="11" stroke-linecap="round"/>
<path d="M142 72l-40 8M142 72l44 16" fill="none" stroke="{p['c2']}" stroke-width="9" stroke-linecap="round"/>
<circle cx="236" cy="112" r="28" fill="none" stroke="{p['ac']}" stroke-width="5"/>
<path d="M236 84v56M208 112h56" stroke="{p['ac']}" stroke-width="4"/>'''


@motivo("deportes")
def _(p):
    return f'''
<circle cx="130" cy="92" r="52" fill="{p['c3']}"/>
<g fill="{p['c1']}" opacity="0.75">
  <path d="M130 56l20 15-8 24h-24l-8-24z"/>
  <path d="M96 118l10-6 8 24-14 6z"/><path d="M164 118l-10-6-8 24 14 6z"/>
</g>
<path d="M206 62h56a10 10 0 0 1 10 10v12a34 34 0 0 1-34 34h-8a34 34 0 0 1-34-34V72a10 10 0 0 1 10-10z" fill="{p['c2']}"/>
<path d="M232 118v24h-18v10h44v-10h-18v-24z" fill="{p['ac']}"/>'''


# ---- generales
@motivo("general")
def _(p):
    return f'''
<path d="M160 56c-22-16-54-20-82-16v86c28-4 60 0 82 14z" fill="{p['c3']}"/>
<path d="M160 56c22-16 54-20 82-16v86c-28-4-60 0-82 14z" fill="{p['c2']}"/>
<path d="M160 56v84" stroke="{p['c1']}" stroke-width="4" opacity="0.5"/>
<path d="M160 20l7 16 16 7-16 7-7 16-7-16-16-7 16-7z" fill="{p['ac']}"/>'''


@motivo("proyecto")
def _(p):
    return f'''
<path d="M160 34c26 0 46 20 46 44 0 16-10 26-16 36h-60c-6-10-16-20-16-36 0-24 20-44 46-44z" fill="{p['c3']}"/>
<rect x="134" y="120" width="52" height="10" rx="5" fill="{p['c2']}"/>
<rect x="140" y="136" width="40" height="10" rx="5" fill="{p['c2']}"/>
<g stroke="{p['ac']}" stroke-width="4" stroke-linecap="round">
  <path d="M160 18V6M96 44l-10-8M224 44l10-8M86 96H72M248 96h14"/>
</g>'''


@motivo("investigacion")
def _(p):
    return f'''
<circle cx="140" cy="80" r="46" fill="none" stroke="{p['c3']}" stroke-width="10"/>
<circle cx="140" cy="80" r="30" fill="{p['c2']}" opacity="0.45"/>
<path d="M176 116l44 44" stroke="{p['c3']}" stroke-width="14" stroke-linecap="round"/>
<g stroke="{p['ac']}" stroke-width="4" stroke-linecap="round"><path d="M124 80h32M140 64v32"/></g>'''


@motivo("emprendimiento")
def _(p):
    return f'''
<path d="M160 26c24 22 36 48 36 76l-18 22h-36l-18-22c0-28 12-54 36-76z" fill="{p['c3']}"/>
<circle cx="160" cy="78" r="14" fill="{p['c1']}"/>
<path d="M124 102l-24 18 16 6 4 20 20-20z" fill="{p['c2']}"/>
<path d="M196 102l24 18-16 6-4 20-20-20z" fill="{p['c2']}"/>
<path d="M148 146q12 18 24 0" fill="none" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/>'''


@motivo("lectura")
def _(p):
    return f'''
<rect x="92" y="40" width="136" height="104" rx="10" fill="{p['c2']}"/>
<rect x="104" y="52" width="112" height="80" rx="6" fill="{p['c3']}"/>
<g fill="{p['c1']}" opacity="0.55">
  <rect x="118" y="68" width="84" height="7" rx="3.5"/><rect x="118" y="86" width="64" height="7" rx="3.5"/>
  <rect x="118" y="104" width="78" height="7" rx="3.5"/>
</g>
<path d="M232 36l-14 44 24-10z" fill="{p['ac']}"/>'''


@motivo("informatica-general")
def _(p):
    return f'''
<rect x="68" y="40" width="184" height="80" rx="10" fill="{p['c2']}"/>
<rect x="82" y="54" width="156" height="52" rx="6" fill="{p['c1']}"/>
<g stroke="{p['c3']}" stroke-width="4" fill="none" stroke-linecap="round">
  <path d="M110 70l-14 10 14 10M150 70l14 10-14 10"/>
</g>
<path d="M186 66l-12 28" stroke="{p['ac']}" stroke-width="4" stroke-linecap="round"/>
<rect x="110" y="128" width="100" height="10" rx="5" fill="{p['c3']}"/>
<rect x="86" y="142" width="148" height="10" rx="5" fill="{p['c2']}"/>'''


# --- catalogo ----------------------------------------------------------
# (id, nombre visible, area, familia, palabras clave para la preseleccion)
CATALOGO = [
    ("programacion", "Programación", "Tecnología e Informática", "tecnologia",
     ["programacion", "programar", "codigo", "python", "javascript", "algoritmo", "software", "scratch"]),
    ("pensamiento-computacional", "Pensamiento computacional", "Tecnología e Informática", "tecnologia",
     ["pensamiento computacional", "logica", "diagrama", "flujo", "problemas"]),
    ("robotica", "Robótica y electrónica", "Tecnología e Informática", "tecnologia",
     ["robotica", "robot", "electronica", "circuito", "arduino", "sensor", "protoboard"]),
    ("datos", "Datos y hojas de cálculo", "Tecnología e Informática", "tecnologia",
     ["datos", "hojas de calculo", "hoja de calculo", "excel", "base de datos", "tabla", "grafico"]),
    ("inteligencia-artificial", "Inteligencia artificial", "Tecnología e Informática", "tecnologia",
     ["inteligencia artificial", "ia", "machine learning", "chatbot", "modelo"]),
    ("redes", "Redes e internet", "Tecnología e Informática", "tecnologia",
     ["redes", "internet", "red", "servidor", "wifi", "conectividad"]),
    ("ofimatica", "Ofimática", "Tecnología e Informática", "tecnologia",
     ["ofimatica", "word", "documento", "presentacion", "powerpoint", "office"]),
    ("hardware", "Hardware y mantenimiento", "Tecnología e Informática", "tecnologia",
     ["hardware", "mantenimiento", "computador", "partes", "ensamble"]),
    ("diseno-digital", "Diseño y creación digital", "Tecnología e Informática", "tecnologia",
     ["diseno", "creacion digital", "imagen", "video", "edicion", "multimedia", "foto"]),
    ("informatica-general", "Informática general", "Tecnología e Informática", "tecnologia",
     ["informatica", "tecnologia", "computacion", "tic"]),

    ("ciencias-naturales", "Ciencias naturales", "Ciencias", "ciencias",
     ["ciencias naturales", "naturales", "ecosistema", "ser vivo"]),
    ("biologia", "Biología", "Ciencias", "ciencias",
     ["biologia", "celula", "genetica", "adn", "cuerpo humano", "anatomia"]),
    ("quimica", "Química", "Ciencias", "ciencias",
     ["quimica", "elemento", "reaccion", "laboratorio", "tabla periodica"]),
    ("fisica", "Física", "Ciencias", "ciencias",
     ["fisica", "movimiento", "energia", "fuerza", "atomo", "optica"]),
    ("astronomia", "Astronomía", "Ciencias", "ciencias",
     ["astronomia", "universo", "planeta", "espacio", "sistema solar"]),
    ("medio-ambiente", "Medio ambiente", "Ciencias", "ciencias",
     ["medio ambiente", "ambiental", "reciclaje", "sostenible", "clima", "ecologia"]),
    ("investigacion", "Investigación", "Ciencias", "ciencias",
     ["investigacion", "metodo cientifico", "proyecto de investigacion", "indagacion"]),

    ("matematicas", "Matemáticas", "Matemáticas", "matematicas",
     ["matematica", "matematicas", "aritmetica", "algebra", "numero", "calculo"]),
    ("geometria", "Geometría", "Matemáticas", "matematicas",
     ["geometria", "trigonometria", "angulo", "figura", "triangulo"]),
    ("estadistica", "Estadística y probabilidad", "Matemáticas", "matematicas",
     ["estadistica", "probabilidad", "muestra", "promedio", "grafica"]),

    ("ciencias-sociales", "Ciencias sociales", "Sociales y Humanidades", "sociales",
     ["ciencias sociales", "sociales", "sociedad", "cultura", "poblacion"]),
    ("historia", "Historia", "Sociales y Humanidades", "sociales",
     ["historia", "historica", "epoca", "colonia", "independencia", "siglo"]),
    ("geografia", "Geografía", "Sociales y Humanidades", "sociales",
     ["geografia", "mapa", "relieve", "territorio", "region", "continente"]),
    ("ciencias-politicas", "Ciencias políticas", "Sociales y Humanidades", "sociales",
     ["politica", "politicas", "constitucion", "democracia", "estado", "civica"]),
    ("ciencias-economicas", "Ciencias económicas", "Sociales y Humanidades", "sociales",
     ["economia", "economicas", "finanzas", "mercado", "dinero", "contabilidad"]),
    ("emprendimiento", "Emprendimiento", "Sociales y Humanidades", "sociales",
     ["emprendimiento", "emprender", "negocio", "empresa", "proyecto productivo"]),

    ("filosofia", "Filosofía", "Ética, Filosofía y Religión", "humanas",
     ["filosofia", "pensamiento", "logica filosofica", "etica filosofica"]),
    ("etica-valores", "Ética y valores", "Ética, Filosofía y Religión", "humanas",
     ["etica", "valores", "convivencia", "moral", "ciudadania"]),
    ("religion", "Religión", "Ética, Filosofía y Religión", "humanas",
     ["religion", "religiosa", "espiritual", "fe", "biblia"]),
    ("catedra-de-paz", "Cátedra de la paz", "Ética, Filosofía y Religión", "humanas",
     ["catedra de la paz", "paz", "convivencia escolar", "derechos humanos", "conflicto"]),

    ("castellano", "Castellano", "Lenguaje", "lenguaje",
     ["castellano", "espanol", "lengua", "gramatica", "ortografia", "escritura"]),
    ("literatura", "Literatura", "Lenguaje", "lenguaje",
     ["literatura", "novela", "poesia", "cuento", "autor"]),
    ("lectura", "Plan lector", "Lenguaje", "lenguaje",
     ["lectura", "plan lector", "comprension lectora", "leer", "libro"]),
    ("ingles", "Inglés", "Lenguaje", "lenguaje",
     ["ingles", "english", "idioma", "bilingue", "frances"]),
    ("comunicacion", "Comunicación y medios", "Lenguaje", "lenguaje",
     ["comunicacion", "medios", "periodico", "radio", "oratoria", "debate"]),

    ("artistica", "Educación artística", "Arte y Cuerpo", "arte",
     ["artistica", "arte", "dibujo", "pintura", "plastica", "manualidad"]),
    ("musica", "Música", "Arte y Cuerpo", "arte",
     ["musica", "instrumento", "canto", "ritmo", "banda"]),
    ("teatro", "Teatro", "Arte y Cuerpo", "arte",
     ["teatro", "dramatico", "actuacion", "obra"]),
    ("danza", "Danza", "Arte y Cuerpo", "arte",
     ["danza", "baile", "coreografia", "folclor"]),
    ("educacion-fisica", "Educación física", "Arte y Cuerpo", "cuerpo",
     ["educacion fisica", "fisica y deporte", "ejercicio", "cuerpo", "salud"]),
    ("deportes", "Deportes", "Arte y Cuerpo", "cuerpo",
     ["deporte", "deportes", "futbol", "baloncesto", "atletismo", "torneo"]),

    ("proyecto", "Proyecto de aula", "General", "humanas",
     ["proyecto", "taller", "integrador"]),
    ("general", "General", "General", "tecnologia",
     []),
]


def svg(ident, familia):
    p = FAMILIAS[familia]
    cuerpo = M[ident](p)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" '
        'width="320" height="180" role="img">'
        f'<rect width="320" height="180" fill="{p["c1"]}"/>'
        f'{trama(p["trama"], p)}'
        f'{cuerpo}'
        "</svg>"
    )


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    faltan = [i for i, *_ in CATALOGO if i not in M]
    if faltan:
        raise SystemExit("Sin motivo: " + ", ".join(faltan))
    for ident, nombre, area, familia, _claves in CATALOGO:
        (SALIDA / f"{ident}.svg").write_text(svg(ident, familia), encoding="utf-8")
    print(f"{len(CATALOGO)} portadas en {SALIDA}/")
    tam = sum(f.stat().st_size for f in SALIDA.glob("*.svg"))
    print(f"peso total: {tam/1024:.1f} KB")


if __name__ == "__main__":
    main()


def emitir_catalogo_ts(destino="portadas.ts"):
    """Escribe `lib/portadas.ts` desde el mismo catálogo que dibuja los SVG,
    para que no haya dos listas que se desincronicen."""
    filas = []
    for ident, nombre, area, _familia, claves in CATALOGO:
        cl = ", ".join('"%s"' % c for c in claves)
        filas.append(
            '  { id: "%s", nombre: "%s", area: "%s", claves: [%s] },' % (ident, nombre, area, cl)
        )
    areas = []
    for _i, _n, area, _f, _c in CATALOGO:
        if area not in areas:
            areas.append(area)
    cabecera = '''/**
 * La biblioteca de portadas de curso (01/12/2026).
 *
 * **Generado por `scripts/generar-portadas.py`. No editar a mano:** ese
 * script dibuja los SVG de `public/portadas/` y escribe este archivo desde
 * la misma lista, para que no existan dos catálogos que se desincronicen.
 * Para agregar un tema se agrega su motivo y su fila allá, y se vuelve a
 * correr.
 *
 * **Por qué SVG propios y no fotos ni imágenes generadas.** El docente pidió
 * una biblioteca grande que cubriera todas las áreas del colegio, no solo
 * tecnología. Dibujadas comparten lienzo, paleta y lenguaje, así que 43
 * portadas distintas se ven de la misma familia — que es justo lo que hace
 * que una plataforma parezca un producto y no una carpeta compartida. Pesan
 * 52 KB **las 43 juntas**, se sirven por el CDN sin pasar por Storage, y no
 * dependen de ninguna clave ni de ningún servicio externo.
 *
 * El docente que no quede a gusto sigue teniendo la subida de su propia
 * imagen, que ya existía desde US07.
 */

export type Portada = {
  id: string;
  nombre: string;
  /** El área del colegio, para agrupar la galería. */
  area: string;
  /** Palabras del título que hacen que esta portada se preseleccione. */
  claves: readonly string[];
};

/** La carpeta pública donde viven los archivos. */
export const RUTA_PORTADAS = "/portadas";

/** La que se usa cuando ninguna palabra del título coincide con nada. */
export const PORTADA_POR_OMISION = "general";

export const PORTADAS: readonly Portada[] = [
'''
    cuerpo = "\n".join(filas)
    cola = '''
];

export const AREAS_DE_PORTADA: readonly string[] = [
%s
];

export function rutaDePortada(id: string): string {
  return `${RUTA_PORTADAS}/${id}.svg`;
}

export function portadaPorId(id: string): Portada | undefined {
  return PORTADAS.find((p) => p.id === id);
}

/**
 * Si un valor guardado en `Courses.imagen` es una portada de la biblioteca.
 * Lo que sube el docente va a Storage y tiene una URL completa; lo de la
 * biblioteca es una ruta relativa dentro del sitio. Nunca se confunden.
 */
export function esPortadaDeBiblioteca(valor: string | null | undefined): boolean {
  if (typeof valor !== "string") return false;
  const id = valor.startsWith(`${RUTA_PORTADAS}/`) ? valor.slice(RUTA_PORTADAS.length + 1, -4) : valor;
  return PORTADAS.some((p) => p.id === id);
}

/**
 * Quita acentos y pasa a minúsculas para comparar.
 *
 * La **ñ** se convierte en **n**, igual que al comparar términos del
 * glosario (`terminoParaComparar` en `lib/glosario.ts`): las palabras clave
 * están escritas sin acentos, así que "Diseño" tiene que coincidir con
 * "diseno". La regla de la plataforma es que **buscar y comparar pliegan la
 * ñ; guardar y ordenar la respetan** — por eso la letra del índice del
 * glosario sí distingue la Ñ.
 */
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "");
}

/**
 * La portada que se propone para un título. Gana la palabra clave **más
 * larga** que aparezca: así "hoja de calculo" le gana a "calculo", y
 * "ciencias sociales" le gana a "ciencias". Si no coincide ninguna, se
 * devuelve la general — nunca `null`, porque un curso sin portada es
 * exactamente lo que esta historia vino a quitar.
 */
export function sugerirPortada(titulo: string, descripcion = ""): string {
  const texto = normalizar(`${titulo} ${descripcion}`);
  let mejor = PORTADA_POR_OMISION;
  let largo = 0;

  for (const portada of PORTADAS) {
    for (const clave of portada.claves) {
      if (clave.length > largo && texto.includes(clave)) {
        mejor = portada.id;
        largo = clave.length;
      }
    }
  }

  return mejor;
}
''' % ("\n".join('  "%s",' % a for a in areas))
    pathlib.Path(destino).write_text(cabecera + cuerpo + cola, encoding="utf-8")
    print("catalogo TS en", destino)


emitir_catalogo_ts()
