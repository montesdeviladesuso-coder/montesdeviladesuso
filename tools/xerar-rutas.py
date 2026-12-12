#!/usr/bin/env python3
"""Xera rutas/<slug>.html a partir de js/data.js (un ficheiro por ruta).
Uso: python3 tools/xerar-rutas.py   (dende o cartafol montesdeviladesuso/)"""
import re, pathlib
base = pathlib.Path(__file__).resolve().parent.parent
data = (base / 'js/data.js').read_text(encoding='utf-8')
block = data[data.index('var routes = ['):]
block = block[:block.index('\n  ];')]
routes = re.findall(r"id: '(r\d+)', slug: '([^']+)'.*?n: T\('([^']+)'.*?s: T\('([^']+)'.*?i: T\('([^']+)'", block, re.S)
tpl = (base / 'tools/ruta.template.html').read_text(encoding='utf-8')
for rid, slug, name, sub, intro in routes:
    out = (tpl.replace('{ID}', rid).replace('{SLUG}', slug).replace('{NAME}', name)
              .replace('{SUB}', sub).replace('{DESC}', intro.replace('"', '&quot;')))
    (base / 'rutas' / f'{slug}.html').write_text(out, encoding='utf-8')
    print('rutas/' + slug + '.html')
