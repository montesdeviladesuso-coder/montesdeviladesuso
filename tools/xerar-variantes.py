#!/usr/bin/env python3
"""Fotos lixeiras para móbiles e tarxetas.

Executar dende o cartafol montesdeviladesuso/ cada vez que se engada ou se
substitúa unha foto en img/ (antes de xerar-espazos.py):
    python3 tools/xerar-variantes.py

Para cada foto img/NOME.webp crea copias reducidas img/NOME-400.webp e
img/NOME-800.webp (mesma proporción). Os orixinais non se tocan. Unha copia
só se fai se a foto é bastante máis ancha (×1,15) e se aforra polo menos un
25 % do peso; se non, non paga a pena.
  · 400 px: miniaturas, tarxetas e galerías.
  · 800 px: fotos a todo o ancho no móbil e tarxetas en pantallas retina.
As fotos NOME-xl.webp (as da caixa de ampliación) só se reducen se non hai
un NOME.webp: hai páxinas que as amosan directamente.
Escribe tamén js/imgw.js (anchos das copias e a función imgSet(), que os JS
usan para engadir srcset/sizes): o navegador escolle a copia máis pequena
que se vexa ben nesa pantalla. Só refai unha copia se falta ou se o orixinal
é máis novo. Precisa Pillow."""
import json, pathlib, re
from PIL import Image

base = pathlib.Path(__file__).resolve().parent.parent
img = base / 'img'
SIZES = (400, 800)
VARIANT = re.compile(r'-(m|\d{3,4})$')            # copias e recortes xa existentes
manifest, made, kept = {}, 0, 0

for old in img.glob('*-640.webp'):                # copias da primeira versión (640 px)
    old.unlink()

for f in sorted(img.glob('*.webp')):
    stem = f.stem
    if VARIANT.search(stem) or stem.startswith('logo-'):
        continue
    if stem.endswith('-xl') and (img / f'{stem[:-3]}.webp').exists():
        continue                                  # xa hai versión normal da foto
    with Image.open(f) as im:
        w, h = im.size
        ws = []
        for W in SIZES:
            out = img / f'{stem}-{W}.webp'
            if w < W * 1.15:
                out.unlink(missing_ok=True)
                continue
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime:
                im.convert('RGB').resize((W, round(h * W / w)), Image.LANCZOS).save(out, 'WEBP', quality=80, method=6)
                made += 1
            if out.stat().st_size > 0.75 * f.stat().st_size:
                out.unlink()
                continue
            ws.append(W)
        if ws:
            manifest[stem] = [w] + ws
            kept += len(ws)

js = ('/* Xerado por tools/xerar-variantes.py: non editar a man. */\n'
      '/* NOME: [ancho do orixinal, anchos das copias NOME-400.webp / NOME-800.webp] */\n'
      'window.IMGW = ' + json.dumps(manifest, separators=(',', ':')) + ';\n'
      '/* Atributos srcset/sizes para img/NOME.webp se ten copias; se non, nada. */\n'
      'window.imgSet = function (dir, file, sizes) {\n'
      "  var k = String(file).replace(/\\.webp$/, ''), m = window.IMGW[k];\n"
      "  if (!m || k === file) return '';\n"
      "  var s = m.slice(1).map(function (w) { return dir + k + '-' + w + '.webp ' + w + 'w'; });\n"
      "  s.push(dir + file + ' ' + m[0] + 'w');\n"
      "  return ' srcset=\"' + s.join(', ') + '\" sizes=\"' + sizes + '\"';\n"
      '};\n')
(base / 'js' / 'imgw.js').write_text(js, encoding='utf-8')
print(f'{len(manifest)} fotos con {kept} copias ({made} xeradas agora) · js/imgw.js')
