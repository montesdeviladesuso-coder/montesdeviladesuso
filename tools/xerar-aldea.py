#!/usr/bin/env python3
"""Fotos dos lugares de «Recunchos da parroquia» (sección aldea da portada).
Ao premer un chip con foto, a foto da aldea cámbiase por esta.

Crea img/ald-<clave>.webp: recorte 4:3,4 (a proporción do marco) de ata
1200 px de ancho. Despois, xerar-variantes.py fai as copias 400/640/800.
A lista de chips con foto e os seus textos alternativos están en js/data.js
(aldeaImg); a clave de aquí ten que coincidir.

Para engadir un lugar: garda o orixinal en tools/fotos-aldea/ (ou usa unha
foto de img/), engádeo a FOTOS con onde centrar o recorte (fx, fy entre 0 e 1)
e a data.js, e executa:
    python3 tools/xerar-aldea.py && python3 tools/xerar-variantes.py"""
import pathlib
from PIL import Image, ImageOps

base = pathlib.Path(__file__).resolve().parent.parent
R = 4 / 3.4
FOTOS = {   # clave: (orixinal, fx, fy)
    'igrexa': ('tools/fotos-aldea/igrexa.jpg', 0.36, 0.5),
    'fonte-do-xardin': ('tools/fotos-aldea/fonte-do-xardin.jpg', 0.5, 0.42),
    'escaleiras-de-serraseca': ('tools/fotos-aldea/escaleiras-de-serraseca.jpg', 0.5, 0.36),
    'sartaxes': ('tools/fotos-aldea/sartaxes.jpg', 0.56, 0.5),
    'costa': ('tools/fotos-aldea/costa.jpg', 0.3, 0.5),   # panorámica: recórtase a parte da aldea e a costa
    'a-foz': ('tools/fotos-aldea/a-foz.jpg', 0.5, 0.5),
    'cabezo': ('img/g-cabezo-03-xl.webp', 0.5, 0.5),
    'burras': ('img/e-burras-01-xl.webp', 0.5, 0.5),
    'sobreiras': ('img/es-bosque-xl.webp', 0.5, 0.5),
    'castro': ('tools/fotos-aldea/cano-dos-mouros.jpg', 0.5, 0.5),
    'fonte-de-colon': ('tools/fotos-aldea/fonte-de-colon.jpg', 0.46, 0.5),
    'porto-senin': ('tools/fotos-aldea/porto-senin.jpg', 0.45, 0.5),
    'danzantes': ('tools/fotos-aldea/danzantes.jpg', 0.5, 0.4),
    'eirado': ('tools/fotos-aldea/eirado.jpg', 0.5, 0.56),
    'pousino': ('tools/fotos-aldea/pousino.jpg', 0.45, 0.5),
    'porto-dos-barcos': ('tools/fotos-aldea/porto-dos-barcos.jpg', 0.5, 0.62),
}
for k, (src, fx, fy) in FOTOS.items():
    out = base / 'img' / f'ald-{k}.webp'
    s = base / src
    if out.exists() and out.stat().st_mtime >= s.stat().st_mtime and out.stat().st_mtime >= pathlib.Path(__file__).stat().st_mtime:
        continue
    with Image.open(s) as im:
        im = ImageOps.exif_transpose(im).convert('RGB')
        w, h = im.size
        cw, ch = (round(h * R), h) if w / h > R else (w, round(w / R))
        x0 = min(max(round(fx * w - cw / 2), 0), w - cw)
        y0 = min(max(round(fy * h - ch / 2), 0), h - ch)
        c = im.crop((x0, y0, x0 + cw, y0 + ch))
        if cw > 1200:
            c = c.resize((1200, round(1200 / R)), Image.LANCZOS)
        c.save(out, 'WEBP', quality=78, method=6)
        print(out.name, c.size, out.stat().st_size // 1024, 'KB')
