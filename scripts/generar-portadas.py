#!/usr/bin/env python3
"""Genera la biblioteca de portadas del LMS: un SVG por tema, 43 en total.

**US59 — el redibujo (01/12/2026).** Las primeras portadas eran siluetas
planas sobre un color plano: el docente dijo que eran feas y tenia razon.
Todo pesaba lo mismo, nada se apoyaba en nada y ninguna parecia un dibujo.

Lo que define el estilo de ahora, y hay que respetar al agregar un tema:

  · **Una sola luz, arriba a la izquierda.** Las caras de arriba llevan el
    tono claro (`s3`) y los cantos de abajo el oscuro (`s2`). Repetirlo en
    las 43 es lo que hace que un dibujo plano se lea con volumen.
  · **El objeto se apoya en algo.** `piso()` pone una sombra de contacto
    difusa que lo despega del fondo. Sin ella, flota.
  · **El fondo tiene profundidad pero no compite:** degradado, un halo
    detras del objeto y una trama al 7%.
  · **Nada de texto.** Letras y signos se dibujan como formas, asi que no
    dependen de las tipografias del navegador.
  · **Se mira antes de entregar.** Nueve motivos se redibujaron porque en
    la hoja de contacto no se leian: la helice parecia un lazo, el perfil
    del filosofo una mancha, la bailarina un muneco caido.

Medidas: lienzo 320x180 (16:9), zona segura x 28..292 e y 22..158, suelo en
y=146. Las 43 juntas pesan menos que una sola foto.
"""
import pathlib

# Las rutas salen de donde vive el script, no del directorio desde el que se
# llame: corriendolo desde la raiz del repo antes dejaba una carpeta
# `portadas/` y un `portadas.ts` sueltos que habia que mover a mano.
RAIZ = pathlib.Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "public" / "portadas"
CATALOGO_TS = RAIZ / "lib" / "portadas.ts"


ANCHO, ALTO = 320, 180
SUELO = 146

# --- paletas -----------------------------------------------------------
# bg1/bg2: degradado del fondo. halo: el resplandor detrás del objeto.
# s1 cara principal · s2 cara en sombra · s3 cara iluminada · ac acento.
FAMILIAS = {
    "tecnologia": dict(bg1="#141a33", bg2="#1e2a4e", halo="#4457c9",
                       s1="#5b6ee0", s2="#3a48a4", s3="#a3b3ff", ac="#ffcf6b"),
    "ciencias": dict(bg1="#0e2a24", bg2="#143f34", halo="#2f8f74",
                     s1="#3fae8b", s2="#277259", s3="#93e6c8", ac="#ffd27a"),
    "matematicas": dict(bg1="#1d1633", bg2="#2c2150", halo="#6b4fc4",
                        s1="#8768e6", s2="#5a3fa6", s3="#c7b6ff", ac="#6fdcc9"),
    "sociales": dict(bg1="#2a2014", bg2="#3d2e1c", halo="#a9743a",
                     s1="#c98b45", s2="#8f5f2c", s3="#f2cd99", ac="#76b9dd"),
    "humanas": dict(bg1="#242117", bg2="#353021", halo="#9b8440",
                    s1="#bda45a", s2="#877338", s3="#efe0a9", ac="#93aaff"),
    "lenguaje": dict(bg1="#2a1923", bg2="#3d2535", halo="#96446b",
                     s1="#b85a84", s2="#823c5b", s3="#f2b6d0", ac="#ffd27a"),
    "arte": dict(bg1="#2e1c13", bg2="#42291a", halo="#c2662f",
                 s1="#e07c3e", s2="#a35123", s3="#ffc694", ac="#8fd0ff"),
    "cuerpo": dict(bg1="#0f2336", bg2="#15384d", halo="#2f78ab",
                   s1="#3f93cc", s2="#28618c", s3="#9edaf4", ac="#ffd27a"),
}

TRAMAS = {
    "tecnologia": "rejilla",
    "ciencias": "puntos",
    "matematicas": "rejilla",
    "sociales": "anillos",
    "lenguaje": "rayas",
    "arte": "anillos",
    "cuerpo": "ondas",
    "humanas": "rayos",
}


def trama(nombre, p):
    """La trama del fondo, al 7%: se intuye, no se mira."""
    o = 'opacity="0.07" stroke="%s" fill="none" stroke-width="1"' % p["s3"]
    if nombre == "rejilla":
        d = "".join("M0 %dh320" % y for y in range(24, 180, 24))
        d += "".join("M%d 0v180" % x for x in range(24, 320, 24))
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "puntos":
        c = "".join(
            '<circle cx="%d" cy="%d" r="1.5"/>' % (x, y)
            for y in range(14, 180, 22)
            for x in range(14, 320, 22)
        )
        return '<g opacity="0.08" fill="%s">%s</g>' % (p["s3"], c)
    if nombre == "anillos":
        return '<g %s>%s</g>' % (
            o, "".join('<circle cx="282" cy="24" r="%d"/>' % r for r in (30, 54, 78, 102, 126))
        )
    if nombre == "rayas":
        d = "".join("M%d 180L%d 0" % (x, x + 70) for x in range(-80, 340, 26))
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "ondas":
        d = "".join("M0 %dq40 -12 80 0t80 0t80 0t80 0" % y for y in range(22, 180, 26))
        return '<g %s><path d="%s"/></g>' % (o, d)
    if nombre == "rayos":
        d = "".join("M160 200L%d -60" % x for x in range(-120, 460, 40))
        return '<g %s><path d="%s"/></g>' % (o, d)
    return ""


def defs(p):
    """Los degradados. Van en cada SVG porque cada archivo es independiente."""
    return f'''<defs>
<linearGradient id="f" x1="0" y1="0" x2="0.35" y2="1">
  <stop offset="0" stop-color="{p['bg2']}"/><stop offset="1" stop-color="{p['bg1']}"/>
</linearGradient>
<radialGradient id="h" cx="0.34" cy="0.3" r="0.72">
  <stop offset="0" stop-color="{p['halo']}" stop-opacity="0.5"/>
  <stop offset="1" stop-color="{p['halo']}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="p" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#000" stop-opacity="0.45"/>
  <stop offset="0.55" stop-color="#000" stop-opacity="0.22"/>
  <stop offset="1" stop-color="#000" stop-opacity="0"/>
</radialGradient>
<linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity="0.16"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
</linearGradient>
</defs>'''


def fondo(p, familia):
    """Degradado + halo detrás del objeto + trama. Siempre en este orden."""
    return (
        '<rect width="320" height="180" fill="url(#f)"/>'
        '<rect width="320" height="180" fill="url(#h)"/>'
        + trama(TRAMAS[familia], p)
    )


def piso(cx=160, rx=104, ry=15, cy=None):
    """La sombra de contacto. Sin ella el objeto flota."""
    cy = SUELO + 6 if cy is None else cy
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#p)"/>'


def brillo(x, y, w, h, r=0):
    """El reflejo de la luz sobre una cara que mira arriba."""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="url(#v)"/>'


def svg(cuerpo, p, familia):
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" '
        'width="320" height="180" role="img">'
        + defs(p) + fondo(p, familia) + cuerpo + "</svg>"
    )


# --- piezas reutilizables ----------------------------------------------
# Todas respetan la misma luz: arriba a la izquierda. Una caja lleva su
# canto inferior en s2 y un velo de luz en la mitad de arriba; una esfera
# lleva el brillo arriba a la izquierda. Repetir estas dos reglas en las 43
# es lo que hace que se vean de la misma mano.


def caja(p, x, y, w, h, r=12, cara=None, canto=5):
    cara = cara or p["s1"]
    return (
        f'<rect x="{x}" y="{y + canto}" width="{w}" height="{h}" rx="{r}" fill="{p["s2"]}"/>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{cara}"/>'
        + brillo(x, y, w, h * 0.5, r)
    )


def disco(p, cx, cy, r, cara=None):
    cara = cara or p["s1"]
    return (
        f'<circle cx="{cx}" cy="{cy + 4}" r="{r}" fill="{p["s2"]}"/>'
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{cara}"/>'
        f'<path d="M{cx - r} {cy}a{r} {r} 0 0 1 {2 * r} 0z" fill="#fff" opacity="0.13"/>'
    )


def persona(p, cx, base, alto=44, cara=None):
    """Un busto geométrico, sin rostro: se lee a cualquier tamaño."""
    cara = cara or p["s1"]
    r = alto * 0.26
    hombros = alto * 0.5
    return (
        f'<path d="M{cx - hombros} {base}a{hombros} {hombros * 0.92} 0 0 1 {2 * hombros} 0z"'
        f' fill="{cara}"/>'
        f'<circle cx="{cx}" cy="{base - hombros * 0.92 - r * 0.9}" r="{r}" fill="{cara}"/>'
    )


def libro(p, cx=160, cy=96, w=108, h=66, lomo=None):
    """Un libro abierto visto de frente, con las dos hojas en ángulo."""
    lomo = lomo or p["s2"]
    izq = f'M{cx - 4} {cy - h / 2}l-{w} 10v{h}l{w} -10z'
    der = f'M{cx + 4} {cy - h / 2}l{w} 10v{h}l-{w} -10z'
    return (
        f'<path d="{izq}" fill="{p["s2"]}" transform="translate(0 6)"/>'
        f'<path d="{der}" fill="{p["s2"]}" transform="translate(0 6)"/>'
        f'<path d="{izq}" fill="{p["s1"]}"/><path d="{der}" fill="{p["s3"]}"/>'
        f'<rect x="{cx - 5}" y="{cy - h / 2}" width="10" height="{h}" rx="4" fill="{lomo}"/>'
    )


M = {}


def motivo(nombre):
    def envoltura(f):
        M[nombre] = f
        return f
    return envoltura


# =======================================================================
# TECNOLOGÍA E INFORMÁTICA
# =======================================================================
@motivo("programacion")
def _(p):
    return f'''{piso(160, 96, 14)}
{caja(p, 60, 34, 200, 104, 14)}
<path d="M60 48h200v12H60z" fill="{p['s3']}"/>
<path d="M60 48a14 14 0 0 1 14-14h172a14 14 0 0 1 14 14z" fill="{p['s3']}"/>
<g fill="{p['s2']}" opacity="0.6">
  <circle cx="76" cy="41" r="4.5"/><circle cx="90" cy="41" r="4.5"/><circle cx="104" cy="41" r="4.5"/>
</g>
<g stroke="{p['s3']}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M126 82l-18 17 18 17"/><path d="M194 82l18 17-18 17"/>
</g>
<path d="M170 76l-20 46" stroke="{p['ac']}" stroke-width="7" stroke-linecap="round"/>'''


@motivo("pensamiento-computacional")
def _(p):
    return f'''{piso(160, 104, 14)}
<g stroke="{p['s3']}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.8">
  <path d="M160 52v14M160 116v14M118 91H96M202 91h22"/>
</g>
{caja(p, 112, 22, 96, 30, 15, p['s3'])}
<path d="M160 72l46 19-46 19-46-19z" fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M160 72l46 19-46 19-46-19z" fill="{p['s1']}"/>
{caja(p, 112, 130, 96, 30, 15, p['s3'])}
{disco(p, 82, 91, 13, p['ac'])}
{disco(p, 238, 91, 13, p['ac'])}'''


@motivo("robotica")
def _(p):
    return f'''{piso(176, 78, 13)}
<g stroke="{p['s2']}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M46 142V96l32-28"/>
</g>
<g stroke="{p['s1']}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M46 140V94l32-28"/>
</g>
{disco(p, 46, 142, 11, p['s3'])}
{caja(p, 112, 50, 118, 84, 20)}
<circle cx="146" cy="86" r="12" fill="{p['bg1']}"/><circle cx="196" cy="86" r="12" fill="{p['bg1']}"/>
<circle cx="149" cy="83" r="5" fill="{p['s3']}"/><circle cx="199" cy="83" r="5" fill="{p['s3']}"/>
<rect x="152" y="110" width="38" height="8" rx="4" fill="{p['bg1']}" opacity="0.7"/>
<path d="M171 50V32" stroke="{p['s3']}" stroke-width="5" stroke-linecap="round"/>
{disco(p, 171, 26, 9, p['ac'])}
<rect x="96" y="76" width="16" height="34" rx="8" fill="{p['s2']}"/>
<rect x="230" y="76" width="16" height="34" rx="8" fill="{p['s2']}"/>'''


@motivo("datos")
def _(p):
    barras = "".join(
        caja(p, x, 146 - h, 34, h, 8, p["s3"] if i % 2 else p["s1"], 4)
        for i, (x, h) in enumerate([(44, 48), (90, 76), (136, 36), (182, 92)])
    )
    return f'''{piso(150, 104, 13)}
{barras}
<path d="M58 86l46-26 46 30 46-56" fill="none" stroke="{p['ac']}" stroke-width="5"
      stroke-linecap="round" stroke-linejoin="round"/>
{disco(p, 196, 34, 8, p['ac'])}
<g stroke="{p['s3']}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.55">
  <path d="M244 40v106M244 146h32"/>
</g>'''


@motivo("inteligencia-artificial")
def _(p):
    enlaces = "".join(
        f'<path d="M100 {a}L160 {b}"/><path d="M160 {b}L220 {c}"/>'
        for a in (52, 90, 128) for b in (66, 114) for c in (52, 90, 128)
    )
    nodos = "".join(disco(p, 100, y, 13, p["s3"]) for y in (52, 90, 128))
    nodos += "".join(disco(p, 160, y, 15, p["s1"]) for y in (66, 114))
    nodos += "".join(disco(p, 220, y, 13, p["s3"]) for y in (52, 90, 128))
    return f'''{piso(160, 96, 13)}
<g stroke="{p['s2']}" stroke-width="2.5" opacity="0.85" fill="none">{enlaces}</g>
{nodos}
{disco(p, 160, 114, 7, p['ac'])}'''


@motivo("redes")
def _(p):
    return f'''{piso(160, 98, 13)}
<g stroke="{p['s2']}" stroke-width="3.5" fill="none" stroke-linecap="round">
  <path d="M160 76V56M160 76l-62 30M160 76l62 30"/>
</g>
<g stroke="{p['ac']}" stroke-width="5" fill="none" stroke-linecap="round">
  <path d="M132 22l-8 18M188 22l8 18"/>
</g>
{caja(p, 116, 38, 88, 32, 10, p['s3'])}
<g fill="{p['s2']}" opacity="0.55">
  <circle cx="136" cy="54" r="4.5"/><circle cx="152" cy="54" r="4.5"/><circle cx="168" cy="54" r="4.5"/>
</g>
<rect x="180" y="50" width="12" height="8" rx="4" fill="{p['ac']}"/>
{caja(p, 44, 102, 70, 46, 10)}
<rect x="54" y="112" width="50" height="24" rx="5" fill="{p['bg1']}" opacity="0.5"/>
{caja(p, 126, 106, 68, 42, 10)}
<rect x="136" y="115" width="48" height="22" rx="5" fill="{p['bg1']}" opacity="0.5"/>
{caja(p, 208, 98, 46, 50, 10)}
<rect x="216" y="106" width="30" height="30" rx="4" fill="{p['bg1']}" opacity="0.5"/>'''



@motivo("ofimatica")
def _(p):
    return f'''{piso(160, 100, 13)}
{caja(p, 54, 28, 108, 118, 12, p['s3'])}
<g fill="{p['s2']}" opacity="0.55">
  <rect x="70" y="50" width="62" height="7" rx="3.5"/>
  <rect x="70" y="68" width="76" height="7" rx="3.5"/>
  <rect x="70" y="86" width="70" height="7" rx="3.5"/>
  <rect x="70" y="104" width="48" height="7" rx="3.5"/>
</g>
{caja(p, 150, 52, 118, 76, 12)}
<rect x="164" y="66" width="56" height="8" rx="4" fill="{p['bg1']}" opacity="0.5"/>
<path d="M164 114l22-24 18 16 20-26 22 34z" fill="{p['ac']}" opacity="0.9"/>
<rect x="188" y="133" width="42" height="9" rx="4.5" fill="{p['s2']}"/>'''


@motivo("hardware")
def _(p):
    patas = "".join(
        f'<rect x="{x}" y="58" width="8" height="12" rx="3" fill="{p["s3"]}"/>'
        f'<rect x="{x}" y="118" width="8" height="12" rx="3" fill="{p["s3"]}"/>'
        for x in range(112, 205, 22)
    ) + "".join(
        f'<rect x="100" y="{y}" width="12" height="8" rx="3" fill="{p["s3"]}"/>'
        f'<rect x="208" y="{y}" width="12" height="8" rx="3" fill="{p["s3"]}"/>'
        for y in range(84, 109, 18)
    )
    return f'''{piso(160, 86, 13)}
{patas}
{caja(p, 110, 68, 100, 52, 10)}
<rect x="126" y="82" width="68" height="24" rx="6" fill="{p['bg1']}" opacity="0.45"/>
<rect x="132" y="88" width="30" height="5" rx="2.5" fill="{p['s3']}" opacity="0.8"/>
<rect x="132" y="97" width="46" height="5" rx="2.5" fill="{p['s3']}" opacity="0.5"/>
<g transform="rotate(-32 252 118)">
  <rect x="244" y="36" width="14" height="66" rx="5" fill="{p['s2']}"/>
  <rect x="246" y="100" width="10" height="34" rx="4" fill="{p['ac']}"/>
</g>'''


@motivo("diseno-digital")
def _(p):
    return f'''{piso(160, 98, 13)}
<rect x="76" y="54" width="150" height="96" rx="14" fill="{p['s2']}" transform="rotate(-8 160 100)"/>
<rect x="68" y="42" width="150" height="96" rx="14" fill="{p['s1']}" transform="rotate(-4 160 90)"/>
<rect x="62" y="30" width="150" height="96" rx="14" fill="{p['s3']}"/>
{brillo(62, 30, 150, 44, 14)}
<g fill="{p['s2']}" opacity="0.5">
  <circle cx="98" cy="64" r="13"/><rect x="124" y="51" width="26" height="26" rx="7"/>
  <path d="M174 51l15 26h-30z"/>
</g>
<rect x="84" y="96" width="106" height="9" rx="4.5" fill="{p['s2']}" opacity="0.45"/>
<path d="M248 44l18 18-54 54-24 6 6-24z" fill="{p['s2']}"/>
<path d="M244 38l18 18-54 54-24 6 6-24z" fill="{p['ac']}"/>
<path d="M190 92l-6 24 24-6z" fill="{p['bg1']}" opacity="0.5"/>'''


@motivo("informatica-general")
def _(p):
    return f'''{piso(160, 100, 13)}
{caja(p, 58, 26, 204, 102, 12)}
<rect x="72" y="40" width="176" height="74" rx="7" fill="{p['bg1']}" opacity="0.55"/>
<g fill="{p['s3']}" opacity="0.75">
  <rect x="86" y="54" width="54" height="7" rx="3.5"/>
  <rect x="86" y="70" width="86" height="7" rx="3.5"/>
  <rect x="86" y="86" width="40" height="7" rx="3.5"/>
</g>
<circle cx="214" cy="76" r="17" fill="{p['ac']}" opacity="0.9"/>
<path d="M209 68l14 8-14 8z" fill="{p['bg1']}"/>
<path d="M140 128h40l8 14h-56z" fill="{p['s2']}"/>
<rect x="96" y="142" width="128" height="10" rx="5" fill="{p['s3']}"/>'''


@motivo("general")
def _(p):
    return f'''{piso(160, 94, 13)}
{caja(p, 92, 92, 136, 54, 12)}
<rect x="92" y="60" width="136" height="54" rx="12" fill="{p['s2']}"/>
<rect x="92" y="54" width="136" height="54" rx="12" fill="{p['s3']}"/>
{brillo(92, 54, 136, 26, 12)}
<rect x="104" y="24" width="112" height="46" rx="12" fill="{p['s2']}"/>
<rect x="104" y="18" width="112" height="46" rx="12" fill="{p['s1']}"/>
{brillo(104, 18, 112, 22, 12)}
<path d="M250 44l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="{p['ac']}"/>
<path d="M62 96l3.5 10 10 3.5-10 3.5-3.5 10-3.5-10-10-3.5 10-3.5z" fill="{p['ac']}" opacity="0.7"/>'''


# =======================================================================
# CIENCIAS
# =======================================================================
@motivo("ciencias-naturales")
def _(p):
    return f'''{piso(160, 100, 13)}
<path d="M34 146q58-34 126-34t126 34z" fill="{p['s2']}" opacity="0.55"/>
<path d="M160 40c40 6 62 34 62 62 0 26-26 44-62 44s-62-18-62-44c0-28 22-56 62-62z" fill="{p['s2']}"/>
<path d="M160 34c40 6 62 34 62 62 0 26-26 44-62 44s-62-18-62-44c0-28 22-56 62-62z" fill="{p['s1']}"/>
<path d="M160 34c40 6 62 34 62 62 0 26-26 44-62 44z" fill="{p['s3']}" opacity="0.35"/>
<path d="M160 140V54" stroke="{p['bg1']}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
<g stroke="{p['bg1']}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.35">
  <path d="M160 78l-26-14M160 78l26-14M160 106l-30-16M160 106l30-16"/>
</g>
{disco(p, 248, 44, 16, p['ac'])}
<g fill="{p['s3']}" opacity="0.5"><circle cx="60" cy="56" r="5"/><circle cx="76" cy="38" r="3.5"/></g>'''


@motivo("biologia")
def _(p):
    # La hélice se calcula con un seno y los peldaños se cuelgan de la misma
    # cuenta, así que siempre tocan las dos hebras. Dibujada a ojo quedaba
    # como un lazo cerrado: no se leía.
    return f'''{piso(160, 96, 13)}
<g fill="none" stroke="{p['s2']}" stroke-width="15" stroke-linecap="round"
   transform="translate(0 5)"><path d="M66.0 90.0L68.5 88.1L71.0 86.1L73.5 84.2L76.0 82.3L78.5 80.5L81.0 78.6L83.5 76.8L86.0 75.1L88.5 73.4L91.0 71.7L93.5 70.1L96.0 68.6L98.5 67.1L101.0 65.7L103.5 64.4L106.0 63.2L108.5 62.0L111.0 61.0L113.5 60.0L116.0 59.2L118.5 58.4L121.0 57.7L123.5 57.2L126.0 56.7L128.5 56.4L131.0 56.1L133.5 56.0L136.0 56.0L138.5 56.1L141.0 56.3L143.5 56.6L146.0 57.0L148.5 57.6L151.0 58.2L153.5 58.9L156.0 59.8L158.5 60.7L161.0 61.7L163.5 62.8L166.0 64.0L168.5 65.3L171.0 66.7L173.5 68.1L176.0 69.7L178.5 71.2L181.0 72.9L183.5 74.6L186.0 76.3L188.5 78.1L191.0 79.9L193.5 81.8L196.0 83.7L198.5 85.6L201.0 87.5L203.5 89.4L206.0 91.4L208.5 93.3L211.0 95.2L213.5 97.1L216.0 99.0L218.5 100.8L221.0 102.6L223.5 104.4L226.0 106.1L228.5 107.8L231.0 109.4L233.5 111.0L236.0 112.5L238.5 113.9L241.0 115.2L243.5 116.5L246.0 117.6"/><path d="M66.0 90.0L68.5 91.9L71.0 93.9L73.5 95.8L76.0 97.7L78.5 99.5L81.0 101.4L83.5 103.2L86.0 104.9L88.5 106.6L91.0 108.3L93.5 109.9L96.0 111.4L98.5 112.9L101.0 114.3L103.5 115.6L106.0 116.8L108.5 118.0L111.0 119.0L113.5 120.0L116.0 120.8L118.5 121.6L121.0 122.3L123.5 122.8L126.0 123.3L128.5 123.6L131.0 123.9L133.5 124.0L136.0 124.0L138.5 123.9L141.0 123.7L143.5 123.4L146.0 123.0L148.5 122.4L151.0 121.8L153.5 121.1L156.0 120.2L158.5 119.3L161.0 118.3L163.5 117.2L166.0 116.0L168.5 114.7L171.0 113.3L173.5 111.9L176.0 110.3L178.5 108.8L181.0 107.1L183.5 105.4L186.0 103.7L188.5 101.9L191.0 100.1L193.5 98.2L196.0 96.3L198.5 94.4L201.0 92.5L203.5 90.6L206.0 88.6L208.5 86.7L211.0 84.8L213.5 82.9L216.0 81.0L218.5 79.2L221.0 77.4L223.5 75.6L226.0 73.9L228.5 72.2L231.0 70.6L233.5 69.0L236.0 67.5L238.5 66.1L241.0 64.8L243.5 63.5L246.0 62.4"/></g>
<path d="M80 79.4V100.6" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/><path d="M93 70.4V109.6" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/><path d="M106 63.2V116.8" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/><path d="M119 58.3V121.7" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/><path d="M132 56.1V123.9" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/><path d="M145 56.9V123.1" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/><path d="M158 60.5V119.5" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/><path d="M171 66.7V113.3" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/><path d="M184 74.9V105.1" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/><path d="M223 75.9V104.1" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/><path d="M236 67.5V112.5" stroke="{p['s3']}" stroke-width="6" stroke-linecap="round"/>
<g fill="none" stroke="{p['s1']}" stroke-width="11" stroke-linecap="round">
  <path d="M66.0 90.0L68.5 88.1L71.0 86.1L73.5 84.2L76.0 82.3L78.5 80.5L81.0 78.6L83.5 76.8L86.0 75.1L88.5 73.4L91.0 71.7L93.5 70.1L96.0 68.6L98.5 67.1L101.0 65.7L103.5 64.4L106.0 63.2L108.5 62.0L111.0 61.0L113.5 60.0L116.0 59.2L118.5 58.4L121.0 57.7L123.5 57.2L126.0 56.7L128.5 56.4L131.0 56.1L133.5 56.0L136.0 56.0L138.5 56.1L141.0 56.3L143.5 56.6L146.0 57.0L148.5 57.6L151.0 58.2L153.5 58.9L156.0 59.8L158.5 60.7L161.0 61.7L163.5 62.8L166.0 64.0L168.5 65.3L171.0 66.7L173.5 68.1L176.0 69.7L178.5 71.2L181.0 72.9L183.5 74.6L186.0 76.3L188.5 78.1L191.0 79.9L193.5 81.8L196.0 83.7L198.5 85.6L201.0 87.5L203.5 89.4L206.0 91.4L208.5 93.3L211.0 95.2L213.5 97.1L216.0 99.0L218.5 100.8L221.0 102.6L223.5 104.4L226.0 106.1L228.5 107.8L231.0 109.4L233.5 111.0L236.0 112.5L238.5 113.9L241.0 115.2L243.5 116.5L246.0 117.6"/><path d="M66.0 90.0L68.5 91.9L71.0 93.9L73.5 95.8L76.0 97.7L78.5 99.5L81.0 101.4L83.5 103.2L86.0 104.9L88.5 106.6L91.0 108.3L93.5 109.9L96.0 111.4L98.5 112.9L101.0 114.3L103.5 115.6L106.0 116.8L108.5 118.0L111.0 119.0L113.5 120.0L116.0 120.8L118.5 121.6L121.0 122.3L123.5 122.8L126.0 123.3L128.5 123.6L131.0 123.9L133.5 124.0L136.0 124.0L138.5 123.9L141.0 123.7L143.5 123.4L146.0 123.0L148.5 122.4L151.0 121.8L153.5 121.1L156.0 120.2L158.5 119.3L161.0 118.3L163.5 117.2L166.0 116.0L168.5 114.7L171.0 113.3L173.5 111.9L176.0 110.3L178.5 108.8L181.0 107.1L183.5 105.4L186.0 103.7L188.5 101.9L191.0 100.1L193.5 98.2L196.0 96.3L198.5 94.4L201.0 92.5L203.5 90.6L206.0 88.6L208.5 86.7L211.0 84.8L213.5 82.9L216.0 81.0L218.5 79.2L221.0 77.4L223.5 75.6L226.0 73.9L228.5 72.2L231.0 70.6L233.5 69.0L236.0 67.5L238.5 66.1L241.0 64.8L243.5 63.5L246.0 62.4"/>
</g>
<g fill="none" stroke="{p['s3']}" stroke-width="4" stroke-linecap="round" opacity="0.5">
  <path d="M66.0 90.0L68.5 88.1L71.0 86.1L73.5 84.2L76.0 82.3L78.5 80.5L81.0 78.6L83.5 76.8L86.0 75.1L88.5 73.4L91.0 71.7L93.5 70.1L96.0 68.6L98.5 67.1L101.0 65.7L103.5 64.4L106.0 63.2L108.5 62.0L111.0 61.0L113.5 60.0L116.0 59.2L118.5 58.4L121.0 57.7L123.5 57.2L126.0 56.7L128.5 56.4L131.0 56.1L133.5 56.0L136.0 56.0L138.5 56.1L141.0 56.3L143.5 56.6L146.0 57.0L148.5 57.6L151.0 58.2L153.5 58.9L156.0 59.8L158.5 60.7L161.0 61.7L163.5 62.8L166.0 64.0L168.5 65.3L171.0 66.7L173.5 68.1L176.0 69.7L178.5 71.2L181.0 72.9L183.5 74.6L186.0 76.3L188.5 78.1L191.0 79.9L193.5 81.8L196.0 83.7L198.5 85.6L201.0 87.5L203.5 89.4L206.0 91.4L208.5 93.3L211.0 95.2L213.5 97.1L216.0 99.0L218.5 100.8L221.0 102.6L223.5 104.4L226.0 106.1L228.5 107.8L231.0 109.4L233.5 111.0L236.0 112.5L238.5 113.9L241.0 115.2L243.5 116.5L246.0 117.6"/>
</g>'''



@motivo("quimica")
def _(p):
    burbujas = "".join(
        f'<circle cx="{x}" cy="{y}" r="{r}" fill="{p["s3"]}" opacity="{o}"/>'
        for x, y, r, o in [(146, 112, 6, .8), (168, 122, 4.5, .6), (158, 100, 3.5, .5),
                           (178, 108, 5, .45)]
    )
    return f'''{piso(158, 92, 13)}
<path d="M138 30h44v34l40 70a14 14 0 0 1-12 21h-100a14 14 0 0 1-12-21l40-70z" fill="{p['s2']}"/>
<path d="M138 26h44v34l40 70a14 14 0 0 1-12 21h-100a14 14 0 0 1-12-21l40-70z" fill="{p['s1']}"
      opacity="0.55"/>
<path d="M118 104h84l20 30a14 14 0 0 1-12 21h-100a14 14 0 0 1-12-21z" fill="{p['ac']}"/>
{burbujas}
<rect x="132" y="20" width="56" height="12" rx="6" fill="{p['s3']}"/>
<g><rect x="240" y="56" width="30" height="92" rx="15" fill="{p['s2']}"/>
<rect x="238" y="52" width="30" height="92" rx="15" fill="{p['s1']}" opacity="0.6"/>
<path d="M238 106h30v23a15 15 0 0 1-30 0z" fill="{p['s3']}"/>
<rect x="234" y="44" width="38" height="11" rx="5.5" fill="{p['s3']}"/></g>
<g fill="{p['s3']}" opacity="0.45"><circle cx="66" cy="54" r="7"/><circle cx="84" cy="76" r="4.5"/></g>'''


@motivo("fisica")
def _(p):
    return f'''{piso(160, 92, 13)}
<g fill="none" stroke="{p['s2']}" stroke-width="7">
  <ellipse cx="160" cy="92" rx="88" ry="34"/>
  <ellipse cx="160" cy="92" rx="88" ry="34" transform="rotate(60 160 92)"/>
  <ellipse cx="160" cy="92" rx="88" ry="34" transform="rotate(-60 160 92)"/>
</g>
<g fill="none" stroke="{p['s1']}" stroke-width="4.5">
  <ellipse cx="160" cy="90" rx="88" ry="34"/>
  <ellipse cx="160" cy="90" rx="88" ry="34" transform="rotate(60 160 90)"/>
  <ellipse cx="160" cy="90" rx="88" ry="34" transform="rotate(-60 160 90)"/>
</g>
{disco(p, 160, 90, 20, p['s3'])}
{disco(p, 160, 90, 9, p['ac'])}
{disco(p, 242, 68, 8, p['ac'])}
{disco(p, 92, 120, 7, p['s3'])}'''


@motivo("astronomia")
def _(p):
    estrellas = "".join(
        f'<circle cx="{x}" cy="{y}" r="{r}" fill="{p["s3"]}" opacity="{o}"/>'
        for x, y, r, o in [(54, 40, 3.5, .9), (82, 66, 2.2, .6), (266, 126, 3, .7),
                           (44, 112, 2.4, .5), (240, 36, 2.6, .55)]
    )
    return f'''{piso(150, 84, 12)}
{estrellas}
<ellipse cx="150" cy="96" rx="104" ry="26" fill="none" stroke="{p['s2']}" stroke-width="11"
         transform="rotate(-16 150 96)"/>
{disco(p, 150, 88, 48, p['s1'])}
<path d="M150 40a48 48 0 0 1 0 96z" fill="{p['s2']}" opacity="0.4"/>
<g fill="{p['s2']}" opacity="0.45">
  <circle cx="132" cy="74" r="10"/><circle cx="168" cy="104" r="7"/><circle cx="140" cy="112" r="5"/>
</g>
<path d="M46 96a104 26 0 0 0 208 0" fill="none" stroke="{p['ac']}" stroke-width="6"
      transform="rotate(-16 150 96)" opacity="0.95"/>
{disco(p, 254, 54, 11, p['ac'])}'''


@motivo("medio-ambiente")
def _(p):
    flecha = ('M0 0l22 -13v8h26a9 9 0 0 1 8 13l-8 14-14-8 4-7H22v8z')
    return f'''{piso(160, 90, 13)}
{disco(p, 160, 90, 56, p['s1'])}
<path d="M120 50a56 56 0 0 1 80 80z" fill="{p['s3']}" opacity="0.28"/>
<g fill="{p['s2']}" opacity="0.5">
  <path d="M118 74q22-14 40 2t44-4l-6 24q-30 12-48-2t-34 4z"/>
  <path d="M136 118q24-10 44 4l-8 16q-22 6-38-6z"/>
</g>
<g fill="{p['ac']}">
  <g transform="translate(142 44) rotate(0)"><path d="{flecha}"/></g>
  <g transform="translate(206 110) rotate(120)"><path d="{flecha}"/></g>
  <g transform="translate(114 126) rotate(240)"><path d="{flecha}"/></g>
</g>'''


@motivo("investigacion")
def _(p):
    return f'''{piso(150, 98, 13)}
{caja(p, 48, 30, 144, 116, 12, p['s3'])}
<g fill="{p['s2']}" opacity="0.5">
  <rect x="66" y="50" width="76" height="7" rx="3.5"/>
  <rect x="66" y="68" width="100" height="7" rx="3.5"/>
  <rect x="66" y="104" width="56" height="7" rx="3.5"/>
  <rect x="66" y="122" width="84" height="7" rx="3.5"/>
</g>
<path d="M66 92l14 14 26-30" fill="none" stroke="{p['ac']}" stroke-width="6"
      stroke-linecap="round" stroke-linejoin="round"/>
<path d="M214 112l44 36" stroke="{p['s2']}" stroke-width="16" stroke-linecap="round"/>
<path d="M212 110l44 36" stroke="{p['s1']}" stroke-width="12" stroke-linecap="round"/>
<circle cx="194" cy="84" r="46" fill="{p['bg1']}" opacity="0.45"/>
<circle cx="194" cy="84" r="46" fill="none" stroke="{p['s2']}" stroke-width="13"/>
<circle cx="194" cy="82" r="46" fill="none" stroke="{p['s1']}" stroke-width="9"/>
<path d="M164 70a46 46 0 0 1 24-20" fill="none" stroke="{p['s3']}" stroke-width="6"
      stroke-linecap="round" opacity="0.8"/>'''


# =======================================================================
# MATEMÁTICAS
# =======================================================================
@motivo("matematicas")
def _(p):
    g = p["s3"]
    signos = f'''
<g fill="{g}">
  <rect x="66" y="52" width="18" height="6" rx="3"/><rect x="72" y="46" width="6" height="18" rx="3"/>
  <rect x="130" y="52" width="18" height="6" rx="3"/>
  <rect x="130" y="119" width="18" height="6" rx="3"/>
  <circle cx="139" cy="110" r="3.6"/><circle cx="139" cy="134" r="3.6"/>
</g>
<g fill="{g}" transform="rotate(45 75 122)">
  <rect x="66" y="119" width="18" height="6" rx="3"/><rect x="72" y="113" width="6" height="18" rx="3"/>
</g>'''
    return f'''{piso(150, 100, 13)}
{caja(p, 48, 30, 54, 54)}{caja(p, 112, 30, 54, 54)}
{caja(p, 48, 96, 54, 54)}{caja(p, 112, 96, 54, 54)}
{signos}
<path d="M198 46h58l-28 90" fill="none" stroke="{p['ac']}" stroke-width="13"
      stroke-linecap="round" stroke-linejoin="round"/>'''


@motivo("geometria")
def _(p):
    return f'''{piso(160, 100, 13)}
<path d="M66 146l76-104 76 104z" fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M66 146l76-104 76 104z" fill="{p['s1']}"/>
<path d="M142 42l76 104h-76z" fill="{p['s3']}" opacity="0.3"/>
<path d="M66 146h24v-24" fill="none" stroke="{p['bg1']}" stroke-width="5" opacity="0.55"/>
<path d="M118 100a46 46 0 0 1 48 0" fill="none" stroke="{p['ac']}" stroke-width="5"
      stroke-linecap="round" stroke-dasharray="2 9"/>
<g stroke="{p['ac']}" stroke-width="7" stroke-linecap="round" fill="none">
  <path d="M244 36l-22 86M244 36l22 86"/>
</g>
{disco(p, 244, 32, 10, p['ac'])}'''


@motivo("estadistica")
def _(p):
    return f'''{piso(150, 100, 13)}
<circle cx="110" cy="92" r="60" fill="{p['s2']}" transform="translate(0 6)"/>
<circle cx="110" cy="92" r="60" fill="{p['s1']}"/>
<path d="M110 92V32a60 60 0 0 1 52 30z" fill="{p['s3']}"/>
<path d="M110 92l52-30a60 60 0 0 1-16 78z" fill="{p['ac']}"/>
<circle cx="110" cy="92" r="24" fill="{p['bg1']}" opacity="0.85"/>
<g>
  <rect x="200" y="78" width="66" height="66" rx="14" fill="{p['s2']}" transform="rotate(-10 233 111)"/>
  <rect x="200" y="72" width="66" height="66" rx="14" fill="{p['s3']}" transform="rotate(-10 233 105)"/>
  <g fill="{p['bg1']}" transform="rotate(-10 233 105)">
    <circle cx="216" cy="88" r="5.5"/><circle cx="250" cy="88" r="5.5"/>
    <circle cx="233" cy="105" r="5.5"/>
    <circle cx="216" cy="122" r="5.5"/><circle cx="250" cy="122" r="5.5"/>
  </g>
</g>'''


# =======================================================================
# SOCIALES Y HUMANIDADES
# =======================================================================
@motivo("ciencias-sociales")
def _(p):
    return f'''{piso(160, 104, 13)}
<path d="M86 96q74-52 148 0" fill="none" stroke="{p['ac']}" stroke-width="4"
      stroke-linecap="round" stroke-dasharray="2 11" opacity="0.8"/>
{persona(p, 86, 146, 56, p['s2'])}
{persona(p, 234, 146, 56, p['s2'])}
{persona(p, 122, 142, 64, p['s1'])}
{persona(p, 198, 142, 64, p['s1'])}
{persona(p, 160, 146, 78, p['s3'])}'''



@motivo("historia")
def _(p):
    estrias = "".join(
        f'<rect x="{x}" y="58" width="5" height="70" rx="2.5" fill="{p["bg1"]}" opacity="0.3"/>'
        for x in (122, 136, 150, 164, 178)
    )
    return f'''{piso(154, 94, 13)}
<path d="M98 50l56-22 56 22z" fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M98 50l56-22 56 22z" fill="{p['s3']}"/>
<rect x="108" y="50" width="92" height="10" rx="4" fill="{p['s1']}"/>
<rect x="114" y="58" width="80" height="72" rx="4" fill="{p['s1']}"/>
{estrias}
<rect x="100" y="130" width="108" height="12" rx="5" fill="{p['s2']}"/>
<rect x="92" y="140" width="124" height="12" rx="5" fill="{p['s1']}"/>
<g transform="translate(248 50)">
  <path d="M-20 -8h40l-20 30z" fill="{p['ac']}"/>
  <path d="M-20 68h40l-20-30z" fill="{p['ac']}"/>
  <path d="M-4 20h8v20h-8z" fill="{p['ac']}" opacity="0.8"/>
  <g fill="{p['s3']}">
    <rect x="-24" y="-16" width="48" height="9" rx="4.5"/>
    <rect x="-24" y="68" width="48" height="9" rx="4.5"/>
  </g>
</g>'''



@motivo("geografia")
def _(p):
    return f'''{piso(160, 100, 13)}
<path d="M44 50l56-18 60 18 60-18 56 18v86l-56 16-60-16-60 16-56-16z" fill="{p['s2']}"/>
<path d="M44 46l56-18 60 18 60-18 56 18v86l-56 16-60-16-60 16-56-16z" fill="{p['s1']}"/>
<path d="M44 46l56-18v102l-56 16z" fill="{p['s3']}" opacity="0.25"/>
<path d="M160 46l60-18v102l-60 16z" fill="{p['s3']}" opacity="0.25"/>
<g stroke="{p['bg1']}" stroke-width="2.5" opacity="0.45" fill="none">
  <path d="M100 28v102M160 46v102M220 28v102"/>
</g>
<path d="M62 92q26-18 46 0t48-4" fill="none" stroke="{p['s3']}" stroke-width="4"
      stroke-linecap="round" stroke-dasharray="9 8" opacity="0.95"/>
<path d="M200 56c-14 0-25 11-25 25 0 18 25 42 25 42s25-24 25-42c0-14-11-25-25-25z"
      fill="{p['s2']}" transform="translate(0 4)"/>
<path d="M200 54c-14 0-25 11-25 25 0 18 25 42 25 42s25-24 25-42c0-14-11-25-25-25z" fill="{p['ac']}"/>
<circle cx="200" cy="79" r="10" fill="{p['bg1']}"/>'''


@motivo("ciencias-politicas")
def _(p):
    return f'''{piso(160, 96, 13)}
<rect x="88" y="78" width="144" height="70" rx="12" fill="{p['s2']}"/>
<rect x="88" y="72" width="144" height="70" rx="12" fill="{p['s1']}"/>
{brillo(88, 72, 144, 34, 12)}
<rect x="130" y="86" width="60" height="10" rx="5" fill="{p['bg1']}" opacity="0.6"/>
<g transform="rotate(-12 160 46)">
  <rect x="122" y="18" width="76" height="52" rx="6" fill="{p['s2']}"/>
  <rect x="122" y="14" width="76" height="52" rx="6" fill="{p['s3']}"/>
  <path d="M138 40l12 12 26-28" fill="none" stroke="{p['ac']}" stroke-width="7"
        stroke-linecap="round" stroke-linejoin="round"/>
</g>
<g stroke="{p['s3']}" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.5">
  <path d="M110 122h36M174 122h36"/>
</g>'''


@motivo("ciencias-economicas")
def _(p):
    monedas = "".join(
        f'<ellipse cx="88" cy="{y + 6}" rx="44" ry="15" fill="{p["s2"]}"/>'
        f'<ellipse cx="88" cy="{y}" rx="44" ry="15" fill="{p["s1"]}"/>'
        f'<ellipse cx="88" cy="{y - 3}" rx="30" ry="9" fill="{p["s3"]}" opacity="0.35"/>'
        for y in (138, 112, 86)
    )
    return f'''{piso(150, 100, 13)}
{monedas}
<path d="M152 130l36-34 30 24 42-66" fill="none" stroke="{p['ac']}" stroke-width="7"
      stroke-linecap="round" stroke-linejoin="round"/>
<path d="M234 48h30v30" fill="none" stroke="{p['ac']}" stroke-width="7"
      stroke-linecap="round" stroke-linejoin="round"/>
<g fill="{p['s3']}" opacity="0.35">
  <rect x="150" y="136" width="116" height="8" rx="4"/>
</g>'''


@motivo("emprendimiento")
def _(p):
    return f'''{piso(160, 80, 13)}
<path d="M160 22c26 20 40 50 40 78l-14 18h-52l-14-18c0-28 14-58 40-78z" fill="{p['s2']}"
      transform="translate(0 5)"/>
<path d="M160 22c26 20 40 50 40 78l-14 18h-52l-14-18c0-28 14-58 40-78z" fill="{p['s1']}"/>
<path d="M160 22c26 20 40 50 40 78l-14 18h-26z" fill="{p['s3']}" opacity="0.3"/>
<circle cx="160" cy="78" r="18" fill="{p['bg1']}" opacity="0.6"/>
<circle cx="160" cy="78" r="11" fill="{p['s3']}"/>
<path d="M120 94l-26 26 26 6z" fill="{p['s2']}"/>
<path d="M200 94l26 26-26 6z" fill="{p['s2']}"/>
<path d="M146 136h28l-14 30z" fill="{p['ac']}"/>
<path d="M134 142l-8 18M186 142l8 18" stroke="{p['ac']}" stroke-width="5"
      stroke-linecap="round" opacity="0.6"/>'''


# =======================================================================
# ÉTICA, FILOSOFÍA Y RELIGIÓN
# =======================================================================
@motivo("filosofia")
def _(p):
    # Un perfil dibujado a ojo quedaba como una mancha. Un busto con su nube
    # de pensamiento se lee de una, y a cualquier tamaño.
    espiral = ("M214 54a13 13 0 1 0-13 13 20 20 0 1 1 20-20")
    return f'''{piso(132, 86, 13)}
{persona(p, 128, 148, 96, p['s1'])}
<path d="M80 148a48 44 0 0 1 96 0z" fill="{p['s3']}" opacity="0.18"/>
<circle cx="208" cy="56" r="48" fill="{p['s2']}" transform="translate(0 5)"/>
<circle cx="208" cy="56" r="48" fill="{p['s3']}"/>
<circle cx="166" cy="104" r="12" fill="{p['s3']}"/>
<circle cx="150" cy="122" r="7" fill="{p['s3']}"/>
<path d="{espiral}" fill="none" stroke="{p['ac']}" stroke-width="6" stroke-linecap="round"/>
'''



@motivo("etica-valores")
def _(p):
    return f'''{piso(160, 74, 13)}
<path d="M146 142h28l-5-98h-18z" fill="{p['s2']}"/>
<rect x="122" y="136" width="76" height="13" rx="6" fill="{p['s2']}"/>
<rect x="122" y="132" width="76" height="13" rx="6" fill="{p['s1']}"/>
{brillo(122, 132, 76, 7, 6)}
<rect x="152" y="40" width="16" height="96" rx="7" fill="{p['s1']}"/>
<rect x="60" y="52" width="200" height="13" rx="6" fill="{p['s2']}"/>
<rect x="60" y="48" width="200" height="13" rx="6" fill="{p['s1']}"/>
{brillo(60, 48, 200, 7, 6)}
<g stroke="{p['s2']}" stroke-width="3" fill="none"><path d="M86 61v18M234 61v18"/></g>
<path d="M56 79h60l-18 28H74z" fill="{p['s2']}" transform="translate(0 4)"/>
<path d="M56 79h60l-18 28H74z" fill="{p['s3']}"/>
<path d="M204 79h60l-18 28h-24z" fill="{p['s2']}" transform="translate(0 4)"/>
<path d="M204 79h60l-18 28h-24z" fill="{p['s3']}"/>
{disco(p, 160, 36, 13, p['ac'])}'''


@motivo("religion")
def _(p):
    rayos = "".join(
        f'<path d="M160 56l{dx} {dy}" stroke="{p["ac"]}" stroke-width="4" stroke-linecap="round"'
        f' opacity="0.55"/>' for dx, dy in [(-46, -26), (-26, -40), (0, -46), (26, -40), (46, -26)]
    )
    return f'''{piso(160, 98, 13)}
{rayos}
{disco(p, 160, 58, 17, p['ac'])}
{libro(p, 160, 108, 104, 56)}
<g stroke="{p['bg1']}" stroke-width="4" opacity="0.3" stroke-linecap="round">
  <path d="M84 96h64M84 110h58M172 96h64M172 110h58"/>
</g>'''


@motivo("catedra-de-paz")
def _(p):
    def rama(x, señal):
        """Un ramito de olivo: hojas sueltas, alternadas a lado y lado del
        tallo. Juntas sobre el tallo se veían como una pluma."""
        hojas = []
        for i in range(3):
            hx = x + señal * (20 + i * 20)
            hy = 120 - i * 10
            for lado in (-1, 1):
                hojas.append(
                    f'<ellipse cx="{hx}" cy="{hy + lado * 8}" rx="10" ry="5"'
                    f' transform="rotate({señal * (-24) + lado * 26} {hx} {hy + lado * 8})"'
                    f' fill="{p["s3"]}"/>'
                )
        curva = f'M{x} 128q{señal * 32} -4 {señal * 62} -24'
        return (f'<path d="{curva}" fill="none" stroke="{p["s2"]}" stroke-width="5"'
                f' stroke-linecap="round"/>' + "".join(hojas))
    return f'''{piso(160, 90, 13)}
<circle cx="160" cy="80" r="52" fill="{p['s2']}" transform="translate(0 5)"/>
<circle cx="160" cy="80" r="52" fill="none" stroke="{p['s1']}" stroke-width="14"/>
<g stroke="{p['s1']}" stroke-width="14" stroke-linecap="round">
  <path d="M160 28v104M160 80l-37 37M160 80l37 37"/>
</g>
<g stroke="{p['s3']}" stroke-width="4" stroke-linecap="round" opacity="0.45">
  <path d="M160 34v40"/>
</g>
{rama(74, -1)}
{rama(246, 1)}'''



@motivo("proyecto")
def _(p):
    notas = "".join(
        f'<rect x="{x}" y="{y + 4}" width="46" height="40" rx="6" fill="{p["s2"]}"/>'
        f'<rect x="{x}" y="{y}" width="46" height="40" rx="6" fill="{c}"/>'
        for x, y, c in [(78, 56, p["s3"]), (138, 48, p["ac"]), (198, 62, p["s3"]),
                        (108, 104, p["ac"]), (168, 100, p["s3"])]
    )
    return f'''{piso(160, 104, 13)}
{caja(p, 54, 28, 212, 124, 12)}
<rect x="66" y="40" width="188" height="100" rx="7" fill="{p['bg1']}" opacity="0.4"/>
{notas}'''


# =======================================================================
# LENGUAJE
# =======================================================================
@motivo("castellano")
def _(p):
    return f'''{piso(160, 94, 13)}
<path d="M48 36h224a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16H146l-40 30 6-30H48a16 16 0 0 1-16-16V52a16 16 0 0 1 16-16z"
      fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M48 36h224a16 16 0 0 1 16 16v64a16 16 0 0 1-16 16H146l-40 30 6-30H48a16 16 0 0 1-16-16V52a16 16 0 0 1 16-16z"
      fill="{p['s1']}"/>
{brillo(32, 36, 256, 44, 16)}
<g fill="none" stroke="{p['s3']}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
  <path d="M116 112l44-56 44 56"/><path d="M134 92h52"/>
</g>
<path d="M146 38l28-14" stroke="{p['ac']}" stroke-width="10" stroke-linecap="round"/>'''



@motivo("literatura")
def _(p):
    return f'''{piso(160, 100, 13)}
{libro(p, 150, 104, 104, 62)}
<g stroke="{p['bg1']}" stroke-width="4" opacity="0.28" stroke-linecap="round">
  <path d="M72 92h62M72 106h56M72 120h60"/>
</g>
<path d="M258 24c-14 34-44 62-82 76l-10-12c26-26 56-50 92-64z" fill="{p['s2']}"/>
<path d="M256 20c-14 34-44 62-82 76l-10-12c26-26 56-50 92-64z" fill="{p['ac']}"/>
<path d="M166 84l-10 16 18-4z" fill="{p['s3']}"/>'''


@motivo("lectura")
def _(p):
    tomos = "".join(
        f'<rect x="{x}" y="{y + 5}" width="{w}" height="22" rx="6" fill="{p["s2"]}"/>'
        f'<rect x="{x}" y="{y}" width="{w}" height="22" rx="6" fill="{c}"/>'
        f'<rect x="{x + 10}" y="{y + 6}" width="{w - 20}" height="4" rx="2" fill="{p["bg1"]}"'
        f' opacity="0.3"/>'
        for x, y, w, c in [(72, 120, 150, p["s1"]), (82, 92, 130, p["s3"]),
                           (66, 64, 142, p["s1"])]
    )
    return f'''{piso(150, 100, 13)}
{tomos}
<path d="M232 30h26v76l-13-12-13 12z" fill="{p['s2']}" transform="translate(0 4)"/>
<path d="M232 26h26v76l-13-12-13 12z" fill="{p['ac']}"/>'''


@motivo("ingles")
def _(p):
    meridianos = "".join(
        f'<ellipse cx="96" cy="94" rx="{rx}" ry="48" fill="none" stroke="{p["bg1"]}"'
        f' stroke-width="3.5" opacity="0.3"/>' for rx in (17, 33)
    )
    return f'''{piso(146, 100, 13)}
{disco(p, 96, 94, 48, p['s1'])}
{meridianos}
<g stroke="{p['bg1']}" stroke-width="3.5" opacity="0.3" fill="none">
  <path d="M50 78h92M48 94h96M50 110h92"/>
</g>
<path d="M176 26h86a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-46l-22 18 4-18h-22a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z"
      fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M176 26h86a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-46l-22 18 4-18h-22a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14z"
      fill="{p['s3']}"/>
<g fill="none" stroke="{p['bg1']}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"
   opacity="0.7">
  <path d="M202 78l18-36 18 36"/><path d="M210 64h20"/>
</g>
<path d="M196 116h56a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12h-40l-16 12 3-12h-3a12 12 0 0 1-12-12v-12a12 12 0 0 1 12-12z"
      fill="{p['ac']}"/>
<g fill="{p['bg1']}" opacity="0.55">
  <circle cx="212" cy="134" r="4.5"/><circle cx="228" cy="134" r="4.5"/><circle cx="244" cy="134" r="4.5"/>
</g>'''



@motivo("comunicacion")
def _(p):
    ondas = "".join(
        f'<path d="M{212 + i * 18} {76 - i * 12}a{16 + i * 12} {16 + i * 12} 0 0 1 0 {32 + i * 24}"'
        f' opacity="{0.85 - i * 0.25:.2f}"/>' for i in range(3)
    )
    return f'''{piso(150, 90, 13)}
<rect x="124" y="26" width="52" height="86" rx="26" fill="{p['s2']}" transform="translate(0 5)"/>
<rect x="124" y="26" width="52" height="86" rx="26" fill="{p['s1']}"/>
<rect x="124" y="26" width="26" height="86" rx="13" fill="{p['s3']}" opacity="0.3"/>
<g fill="{p['bg1']}" opacity="0.3">
  <rect x="134" y="44" width="32" height="4" rx="2"/><rect x="134" y="58" width="32" height="4" rx="2"/>
  <rect x="134" y="72" width="32" height="4" rx="2"/>
</g>
<path d="M104 92a46 46 0 0 0 92 0" fill="none" stroke="{p['s3']}" stroke-width="8"
      stroke-linecap="round"/>
<path d="M150 138v-20" stroke="{p['s3']}" stroke-width="8" stroke-linecap="round"/>
<rect x="118" y="138" width="64" height="11" rx="5.5" fill="{p['s2']}"/>
<g fill="none" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round">{ondas}</g>'''


# =======================================================================
# ARTE Y CUERPO
# =======================================================================
@motivo("artistica")
def _(p):
    pozos = "".join(
        f'<circle cx="{x}" cy="{y}" r="11" fill="{c}"/>'
        for x, y, c in [(96, 68, p["ac"]), (130, 52, p["s3"]), (166, 56, p["ac"]),
                        (190, 84, p["s3"])]
    )
    return f'''{piso(150, 98, 13)}
<path d="M138 32c56 0 102 30 102 64 0 20-18 26-34 26h-20c-14 0-22 8-22 18 0 12-12 16-26 16-50 0-90-30-90-62s40-62 90-62z"
      fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M138 32c56 0 102 30 102 64 0 20-18 26-34 26h-20c-14 0-22 8-22 18 0 12-12 16-26 16-50 0-90-30-90-62s40-62 90-62z"
      fill="{p['s1']}"/>
{pozos}
<circle cx="120" cy="106" r="20" fill="{p['bg1']}" opacity="0.5"/>
<g transform="rotate(26 252 60)">
  <rect x="244" y="18" width="15" height="74" rx="6" fill="{p['s2']}"/>
  <rect x="242" y="86" width="19" height="26" rx="5" fill="{p['s3']}"/>
  <path d="M242 110h19l-9 22z" fill="{p['ac']}"/>
</g>'''


@motivo("musica")
def _(p):
    ondas = "".join(
        f'<path d="M{218 + i * 18} {84 - i * 12}a{16 + i * 12} {16 + i * 12} 0 0 1 0 {32 + i * 24}"'
        f' opacity="{0.85 - i * 0.25:.2f}"/>' for i in range(3)
    )
    return f'''{piso(148, 86, 13)}
<ellipse cx="96" cy="130" rx="30" ry="22" transform="rotate(-18 96 130)" fill="{p['s2']}"/>
<ellipse cx="94" cy="126" rx="30" ry="22" transform="rotate(-18 94 126)" fill="{p['s1']}"/>
<ellipse cx="88" cy="119" rx="15" ry="10" transform="rotate(-18 88 119)" fill="{p['s3']}" opacity="0.4"/>
<path d="M118 120V44l68-17v76" fill="none" stroke="{p['s1']}" stroke-width="13" stroke-linecap="round"/>
<path d="M118 116V40l68-17" fill="none" stroke="{p['s3']}" stroke-width="4.5" stroke-linecap="round"
      opacity="0.55"/>
<ellipse cx="188" cy="107" rx="27" ry="20" transform="rotate(-18 188 107)" fill="{p['s2']}"/>
<ellipse cx="186" cy="103" rx="27" ry="20" transform="rotate(-18 186 103)" fill="{p['s1']}"/>
<path d="M118 58l68-17v16l-68 17z" fill="{p['s3']}" opacity="0.75"/>
<g fill="none" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round">{ondas}</g>'''


@motivo("teatro")
def _(p):
    def mascara(cx, cy, cara, triste):
        boca = (f'M{cx - 18} {cy + 26}q18 -16 36 0' if triste
                else f'M{cx - 18} {cy + 20}q18 18 36 0')
        return (
            f'<path d="M{cx - 40} {cy - 34}h80v28c0 34-18 58-40 58s-40-24-40-58z"'
            f' fill="{p["s2"]}" transform="translate(0 5)"/>'
            f'<path d="M{cx - 40} {cy - 34}h80v28c0 34-18 58-40 58s-40-24-40-58z" fill="{cara}"/>'
            f'<g fill="{p["bg1"]}" opacity="0.65">'
            f'<ellipse cx="{cx - 15}" cy="{cy - 4}" rx="8" ry="6"/>'
            f'<ellipse cx="{cx + 15}" cy="{cy - 4}" rx="8" ry="6"/></g>'
            f'<path d="{boca}" fill="none" stroke="{p["bg1"]}" stroke-width="5"'
            f' stroke-linecap="round" opacity="0.65"/>'
        )
    return f'''{piso(160, 100, 13)}
<path d="M24 16h272v18q-28 10-48 0t-48 0-48 0-48 0-48 0-32 0z" fill="{p['s2']}" opacity="0.6"/>
{mascara(108, 86, p['s1'], False)}
{mascara(212, 92, p['s3'], True)}
<path d="M160 34v-14" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round"/>'''


@motivo("danza")
def _(p):
    # Una figura en movimiento: la cabeza va pegada al torso y cada
    # extremidad arranca de una articulación real, no suelta en el aire.
    cuerpo = ("M158 56l-10 48" , "M150 70l-34-16", "M152 62l40-22",
              "M148 104l-26 42", "M148 104l44 16")
    trazos = "".join(f'<path d="{d}"/>' for d in cuerpo)
    return f'''{piso(156, 92, 13)}
<g fill="none" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round" opacity="0.45">
  <path d="M68 124a92 92 0 0 1 28-80"/><path d="M252 118a88 88 0 0 0-26-74"/>
</g>
<g fill="none" stroke="{p['s2']}" stroke-width="18" stroke-linecap="round"
   stroke-linejoin="round" transform="translate(0 5)">{trazos}</g>
<g fill="none" stroke="{p['s1']}" stroke-width="14" stroke-linecap="round"
   stroke-linejoin="round">{trazos}</g>
<path d="M192 120l20 26" fill="none" stroke="{p['s1']}" stroke-width="14" stroke-linecap="round"/>
{disco(p, 166, 40, 16, p['s3'])}
<path d="M110 132q34 20 76 12" fill="none" stroke="{p['ac']}" stroke-width="5"
      stroke-linecap="round" opacity="0.7"/>
'''



@motivo("educacion-fisica")
def _(p):
    return f'''{piso(160, 94, 13)}
<g fill="none" stroke="{p['ac']}" stroke-width="5" stroke-linecap="round" opacity="0.5">
  <path d="M44 62h40M34 86h50M48 110h34"/>
</g>
<path d="M150 46l-22 36 26 22-16 42" fill="none" stroke="{p['s2']}" stroke-width="17"
      stroke-linecap="round" stroke-linejoin="round"/>
<path d="M150 44l-22 36 26 22-16 42" fill="none" stroke="{p['s1']}" stroke-width="13"
      stroke-linecap="round" stroke-linejoin="round"/>
<path d="M128 80l-26 14M154 102l40-6" fill="none" stroke="{p['s1']}" stroke-width="12"
      stroke-linecap="round"/>
<path d="M138 144l38-12" stroke="{p['s1']}" stroke-width="12" stroke-linecap="round"/>
{disco(p, 162, 34, 15, p['s3'])}
{disco(p, 240, 110, 22, p['ac'])}
<g stroke="{p['bg1']}" stroke-width="3.5" fill="none" opacity="0.4">
  <path d="M240 88v44M218 110h44"/>
</g>'''


@motivo("deportes")
def _(p):
    return f'''{piso(160, 100, 13)}
<path d="M112 34h96v34c0 28-20 46-48 46s-48-18-48-46z" fill="{p['s2']}" transform="translate(0 5)"/>
<path d="M112 34h96v34c0 28-20 46-48 46s-48-18-48-46z" fill="{p['s1']}"/>
<path d="M160 34h48v34c0 28-20 46-48 46z" fill="{p['s3']}" opacity="0.3"/>
<g fill="none" stroke="{p['s1']}" stroke-width="9" stroke-linecap="round">
  <path d="M112 44H88a22 22 0 0 0 30 30"/><path d="M208 44h24a22 22 0 0 1-30 30"/>
</g>
<rect x="146" y="112" width="28" height="18" rx="4" fill="{p['s2']}"/>
<rect x="120" y="128" width="80" height="13" rx="5" fill="{p['s2']}"/>
<rect x="108" y="138" width="104" height="13" rx="5" fill="{p['s1']}"/>
<path d="M160 54l12 9-4.5 14h-15L148 63z" fill="{p['ac']}"/>
{disco(p, 252, 118, 24, p['s3'])}
<g fill="{p['bg1']}" opacity="0.45">
  <path d="M252 104l10 7-4 12h-12l-4-12z"/>
</g>'''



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


def svg_de(ident, familia):
    p = FAMILIAS[familia]
    return svg(M[ident](p), p, familia)


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    faltan = [i for i, *_ in CATALOGO if i not in M]
    if faltan:
        raise SystemExit("Sin motivo: " + ", ".join(faltan))
    for ident, _nombre, _area, familia, _claves in CATALOGO:
        (SALIDA / f"{ident}.svg").write_text(svg_de(ident, familia), encoding="utf-8")
    print(f"{len(CATALOGO)} portadas en {SALIDA}/")
    tam = sum(f.stat().st_size for f in SALIDA.glob("*.svg"))
    print(f"peso total: {tam/1024:.1f} KB")


if __name__ == "__main__":
    main()


def emitir_catalogo_ts(destino=None):
    """Escribe `lib/portadas.ts` desde el mismo catálogo que dibuja los SVG,
    para que no haya dos listas que se desincronicen."""
    destino = destino or CATALOGO_TS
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
