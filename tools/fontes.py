#!/usr/bin/env python3
"""Fontes lixeiras: recorta as tipografías aos caracteres e pesos que usa a web.

Parte das fontes orixinais de tools/fontes-orixinais/ (non se publican) e escribe en
fonts/ unha versión recortada de cada unha, co nome rematado nun resumo do contido
(p. ex. fraunces-normal-1a2b3c4d.woff2): como as fontes se gardan un ano na caché do
navegador, un nome novo garante que se descarga a versión nova. Actualiza as
referencias en css/styles.css, index.html e os modelos de tools/, e borra as
versións anteriores.

  - Caracteres: todos os que aparecen nos textos da web (html, js, json, txt) máis
    ASCII, as letras con til de galego, castelán e portugués e a puntuación habitual.
    Se un texto novo trae un carácter que non estea, ese carácter vese coa fonte de
    reserva ata que se volva executar este script.
  - Fraunces: só os pesos 300–600 (cursiva 300–400) e SOFT 0–60, que son os que usa
    o CSS; o trazado non cambia.

Executar despois de cambiar textos, antes de xerar-espazos.py / xerar-rutas.py / seo.py:
    pip install fonttools brotli   # unha vez
    python3 tools/fontes.py
"""
import glob
import hashlib
import html
import io
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

base = Path(__file__).resolve().parent.parent
orig = base / 'tools' / 'fontes-orixinais'
out_dir = base / 'fonts'

# nome curto → (orixinal, límites de eixos variables ou None)
FONTS = {
    'fraunces-normal': ('fraunces-latin-full-normal.woff2', {'wght': (300, 600, 600), 'SOFT': (0, 0, 60)}),
    'fraunces-italic': ('fraunces-latin-full-italic.woff2', {'wght': (300, 400, 400), 'SOFT': (0, 0, 60)}),
    'karla': ('karla-latin-wght-normal.woff2', None),
    'caveat': ('caveat-latin-500-normal.woff2', None),
}
FEATURES = ['ccmp', 'locl', 'mark', 'mkmk', 'kern', 'liga', 'calt', 'rvrn', 'tnum']
EXTRA = set(range(0x20, 0x7f)) | {ord(c) for c in
        'áéíóúàèìòùâêîôûãõäëïöüçñýÁÉÍÓÚÀÈÌÒÙÂÊÎÔÛÃÕÄËÏÖÜÇÑºª¡¿«»‹›“”‘’„–—…·•€°×−©®™\u00a0'}
REFS = [base / 'css' / 'styles.css', base / 'index.html', *sorted((base / 'tools').glob('*.template.html'))]

# --------------------------------------------- caracteres usados na web
chars = set()
for f in glob.glob(str(base / '**' / '*'), recursive=True):
    rel = Path(f).relative_to(base).as_posix()
    if not re.search(r'\.(html|js|json|txt)$', rel) or rel.startswith(('tools/', 'node_modules/', '.')):
        continue
    t = html.unescape(Path(f).read_text(encoding='utf-8', errors='ignore'))
    t = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), t)
    chars |= {ord(c) for c in t if ord(c) >= 0x20}
unicodes = chars | EXTRA

# --------------------------------------------- recortar
names = {}
for short, (src, limits) in FONTS.items():
    font = TTFont(orig / src)
    if limits:
        font = instancer.instantiateVariableFont(font, limits, updateFontNames=False)
        font.recalcTimestamp = False
        b = io.BytesIO()
        font.save(b)                              # volver ler: o subsetter non traballa ben sobre o resultado en memoria
        font = TTFont(io.BytesIO(b.getvalue()))
    o = subset.Options()
    o.layout_features = FEATURES
    o.name_IDs = ['*']
    o.notdef_outline = True
    s = subset.Subsetter(o)
    s.populate(unicodes=unicodes)
    s.subset(font)
    font.flavor = 'woff2'
    font.recalcTimestamp = False                  # sen data de hoxe dentro: mesmo resultado, mesmo nome
    b = io.BytesIO()
    font.save(b)
    data = b.getvalue()
    name = f'{short}-{hashlib.sha256(data).hexdigest()[:8]}.woff2'
    if not (out_dir / name).exists():
        (out_dir / name).write_bytes(data)
    for old in out_dir.glob(f'{short}-*.woff2'):
        if old.name != name:
            old.unlink()
    names[short] = name
    print(f'{name}: {(orig / src).stat().st_size // 1024} KB → {len(data) // 1024} KB, {len(font.getBestCmap())} caracteres')

# --------------------------------------------- actualizar referencias
for f in REFS:
    t = f.read_text(encoding='utf-8')
    n = t
    for short, (src, _) in FONTS.items():
        stem = src.rsplit('.', 1)[0]
        n = re.sub(rf'fonts/(?:{re.escape(short)}-[0-9a-f]{{8}}|{re.escape(stem)}|fraunces-latin-lite-{short.split("-")[-1]})\.woff2'
                   if short.startswith('fraunces') else
                   rf'fonts/(?:{re.escape(short)}-[0-9a-f]{{8}}|{re.escape(stem)})\.woff2',
                   f'fonts/{names[short]}', n)
    if n != t:
        f.write_text(n, encoding='utf-8')
        print('actualizado', f.relative_to(base))
for stale in ['fraunces-latin-lite-normal.woff2', 'fraunces-latin-lite-italic.woff2',
              'karla-latin-wght-normal.woff2', 'caveat-latin-500-normal.woff2']:
    if (out_dir / stale).exists():
        (out_dir / stale).unlink()
        print('borrado fonts/' + stale)
print(f'{len(unicodes)} caracteres posibles ({len(chars)} nos textos)')
