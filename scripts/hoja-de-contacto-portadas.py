#!/usr/bin/env python3
"""Arma una hoja de contacto con todas las portadas juntas, para mirarlas.

**Actualizada en US65 (23/12/2026) para 116 portadas agrupadas por área.**
Mantiene la regla del proyecto: **se mira antes de entregar**.

    python scripts/hoja-de-contacto-portadas.py

Deja `hoja-de-contacto-portadas.html` en la raíz (está en `.gitignore`).
"""
from __future__ import annotations

import html
import pathlib
import sys

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

RAIZ = SCRIPT_DIR.parent
PORTADAS = RAIZ / "public" / "portadas"
SALIDA = RAIZ / "hoja-de-contacto-portadas.html"

PLANTILLA = """<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<title>Biblioteca de portadas — {total}</title><style>
body{{background:#11131c;color:#eef1f9;font-family:system-ui,sans-serif;margin:0;padding:24px}}
h1{{font-size:20px;margin:0 0 6px}}
.sub{{font-size:13px;color:#9aa3bd;margin:0 0 24px}}
h2{{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:#a5b4fc;margin:28px 0 12px;border-bottom:1px solid #24293d;padding-bottom:6px}}
.rejilla{{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}}
figure{{margin:0;background:#1a1e2e;border:1px solid #272d44;border-radius:14px;overflow:hidden}}
figure div{{line-height:0}}
svg{{width:100%;height:auto;display:block}}
figcaption{{font-size:12px;color:#dbe1f4;padding:8px 10px;display:flex;justify-content:space-between;gap:6px}}
figcaption span{{color:#8e98b5;font-size:11px;font-family:ui-monospace,monospace}}
</style></head><body><h1>Biblioteca de portadas Pop Educativo — {total}</h1>
<p class="sub">Revisar composición, contraste y zonas seguras de esquina (superior derecha e inferior izquierda).</p>
{secciones}
</body></html>
"""


def main() -> None:
    import importlib.util

    spec = importlib.util.spec_from_file_location("generar_portadas", SCRIPT_DIR / "generar-portadas.py")
    mod = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(mod)

    por_area: dict[str, list[tuple[str, str]]] = {}
    for ident, nombre, area, *_ in mod.CATALOGO:
        por_area.setdefault(area, []).append((ident, nombre))

    secciones = []
    total = 0
    for area, items in por_area.items():
        tarjetas = []
        for ident, nombre in items:
            archivo = PORTADAS / f"{ident}.svg"
            if not archivo.exists():
                continue
            svg = archivo.read_text(encoding="utf-8")
            tarjetas.append(
                f"<figure><div>{svg}</div>"
                f"<figcaption>{html.escape(nombre)}<span>{html.escape(ident)}</span></figcaption></figure>"
            )
            total += 1
        secciones.append(
            f"<h2>{html.escape(area)} ({len(tarjetas)})</h2>"
            f'<div class="rejilla">{"".join(tarjetas)}</div>'
        )

    SALIDA.write_text(
        PLANTILLA.format(total=total, secciones="\n".join(secciones)),
        encoding="utf-8",
    )
    print(f"{total} portadas agrupadas en {len(por_area)} areas -> {SALIDA}")


if __name__ == "__main__":
    main()
