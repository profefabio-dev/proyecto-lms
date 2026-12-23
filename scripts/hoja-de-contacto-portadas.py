#!/usr/bin/env python3
"""Arma una hoja de contacto con las 60 portadas juntas, para mirarlas.

**Por que existe (23/12/2026).** El docente dijo que las portadas eran
"muy lamentables". Mirandolas de a una no se sabia a que se referia; puestas
las 60 en una rejilla aparecio en diez segundos: once motivos no se leen
—la doble helice de `biologia` parece un pez— y trece comparten una familia
oliva-marron que sobre el fondo oscuro de la plataforma se ve sucia.

Es la misma regla que ya estaba escrita en `generar-portadas.py`: **se mira
antes de entregar**. Este script solo la vuelve un comando.

    python3 scripts/hoja-de-contacto-portadas.py

Deja `hoja-de-contacto-portadas.html` en la raiz (esta en `.gitignore`).
Abrirlo en el navegador.

**El detalle que hay que respetar al tocarlo:** las 60 SVG usan los mismos
`id` internos (`f`, `h`, `p`...) para sus degradados. Pegadas en un solo
documento se pisan entre ellas y todas terminan con el fondo de la ultima.
Por eso cada id se renombra con el nombre del archivo delante.
"""
import html
import pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PORTADAS = RAIZ / "public" / "portadas"
SALIDA = RAIZ / "hoja-de-contacto-portadas.html"

IDS = ["f", "h", "p", "g", "d", "m", "n", "q", "r", "t"]

PLANTILLA = """<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<title>Biblioteca de portadas</title><style>
body{{background:#0e1016;color:#e7e9f2;font-family:system-ui,sans-serif;margin:0;padding:22px}}
h1{{font-size:18px;margin:0 0 16px}}
.rejilla{{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}}
figure{{margin:0}}
figure div{{border-radius:10px;overflow:hidden;line-height:0}}
svg{{width:100%;height:auto;display:block}}
figcaption{{font-size:11px;color:#9aa0b4;margin-top:5px;text-align:center}}
</style></head><body><h1>Biblioteca de portadas — {total}</h1>
<div class="rejilla">
{tarjetas}
</div></body></html>
"""


def main() -> None:
    archivos = sorted(PORTADAS.glob("*.svg"))
    tarjetas = []

    for archivo in archivos:
        svg = archivo.read_text(encoding="utf-8")
        clave = archivo.stem.replace("-", "_")
        for ident in IDS:
            svg = svg.replace(f'id="{ident}"', f'id="{clave}_{ident}"')
            svg = svg.replace(f"url(#{ident})", f"url(#{clave}_{ident})")
        tarjetas.append(
            f"<figure><div>{svg}</div>"
            f"<figcaption>{html.escape(archivo.stem)}</figcaption></figure>"
        )

    SALIDA.write_text(
        PLANTILLA.format(total=len(archivos), tarjetas="\n".join(tarjetas)),
        encoding="utf-8",
    )
    print(f"{len(archivos)} portadas en {SALIDA}")


if __name__ == "__main__":
    main()
