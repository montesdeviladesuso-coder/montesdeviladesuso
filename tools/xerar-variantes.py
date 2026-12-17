#!/usr/bin/env python3
"""Fotos lixeiras para móbiles e tarxetas.

Executar dende o cartafol montesdeviladesuso/ cada vez que se engada ou se
substitúa unha foto en img/ (antes de xerar-espazos.py):
    python3 tools/xerar-variantes.py

Para cada foto img/NOME.webp crea copias reducidas img/NOME-400.webp e
img/NOME-640.webp e img/NOME-800.webp (mesma proporción; se a foto é
estreita de máis para a de 800, p. ex. 900 px, faise img/NOME-720.webp). Os orixinais non se tocan. Unha copia
só se fai se a foto é bastante máis ancha (×1,15) e se aforra polo menos un
25 % do peso; se non, non paga a pena.
  · 400 px: miniaturas, tarxetas e galerías.
  · 640 px: fotos a todo o ancho en móbiles de densidade media.
  · 720/800 px: móbiles Android habituais (~650 px reais), móbiles de alta
    densidade e tarxetas en pantallas retina.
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
SIZES = (400, 640, 720, 800)
VARIANT = re.compile(r'-(m|\d{3,4}|43|c)$')            # copias e recortes xa existentes
manifest, made, kept = {}, 0, 0
SKIPF = img / '.variantes-descartadas.json'          # copias que non aforraban: non refacelas
skip = json.loads(SKIPF.read_text()) if SKIPF.exists() else {}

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
            if w < W * 1.15 or (W == 720 and w >= 800 * 1.15):
                out.unlink(missing_ok=True)       # 720 só cando non pode haber copia de 800
                continue
            key = f'{stem}-{W}'
            if skip.get(key) == f.stat().st_mtime:
                continue
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime:
                im.convert('RGB').resize((W, round(h * W / w)), Image.LANCZOS).save(out, 'WEBP', quality=80, method=6)
                made += 1
            if out.stat().st_size > 0.75 * f.stat().st_size:
                out.unlink()
                skip[key] = f.stat().st_mtime
                continue
            skip.pop(key, None)
            ws.append(W)
        if ws:
            manifest[stem] = [w] + ws
            kept += len(ws)

# --------------------------------------------- recortes 4:3 para as cabeceiras no móbil
# No móbil (≤860 px) a foto de cabeceira das subpáxinas vese nunha caixa 4:3 centrada
# (object-fit: cover). Se a foto é vertical, descargala enteira para recortala despois
# é tirar ancho de banda: créase NOME-43.webp (recorte 4:3 centrado, ancho orixinal)
# e NOME-43-480/720.webp. Só para as fotos que se usan como cabeceira (campos img:).
HERO_SRC = [base / 'js' / 'espazos.js', base / 'js' / 'data.js']
heroes = sorted({m for f in HERO_SRC for m in re.findall(r"\bimg: '([\w-]+)\.webp'", f.read_text(encoding='utf-8'))})
crops = {}
for stem in heroes:
    f = img / f'{stem}.webp'
    if not f.exists() or VARIANT.search(stem):
        continue
    with Image.open(f) as im:
        w, h = im.size
        ch = round(w * 3 / 4)
        if h < ch * 1.1:                          # xa é apaisada: non hai nada que aforrar
            continue
        top = (h - ch) // 2
        c = None
        ws = []
        for W in (480, 720, w):
            out = img / (f'{stem}-43.webp' if W == w else f'{stem}-43-{W}.webp')
            if W != w and w < W * 1.15:
                continue
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime:
                c = c or im.convert('RGB').crop((0, top, w, top + ch))
                (c if W == w else c.resize((W, round(ch * W / w)), Image.LANCZOS)).save(out, 'WEBP', quality=80, method=6)
                made += 1
            ws.append(W)
        crops[stem] = ws                          # o último é o ancho do recorte completo (NOME-43.webp)

# --------------------------------------------- recortes 16:10 para as tarxetas (.r-card)
# As tarxetas de espazos, social e cultura amosan a foto da cabeceira nunha caixa 16:10
# con object-position 50 % 40 % (.e-card img) ou o pos: da páxina. Se a foto é máis alta ca iso,
# créase NOME-c.webp (recorte 16:10 nesa mesma posición: o encadre non cambia) e
# NOME-c-480/720.webp; espazos.js úsaos coa función imgCard().
card_src = (base / 'js' / 'espazos.js').read_text(encoding='utf-8')
cards = {}
for stem, posy in re.findall(r"\{ id: '[\w-]+', img: '([\w-]+)\.webp'(?:, pos: '[\d.]+% ([\d.]+)%')?", card_src):
    f = img / f'{stem}.webp'
    if stem in cards or not f.exists():
        continue
    y = float(posy or 40) / 100                    # .e-card img { object-position: 50% 40% }
    with Image.open(f) as im:
        w, h = im.size
        ch = round(w * 10 / 16)
        if h < ch * 1.1:                          # xa é apaisada: non hai nada que aforrar
            continue
        top = round((h - ch) * y)
        c = None
        ws = []
        for W in (480, 720, w):
            if W != w and w < W * 1.15:
                continue
            out = img / (f'{stem}-c.webp' if W == w else f'{stem}-c-{W}.webp')
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime or (base / 'js' / 'espazos.js').stat().st_mtime > out.stat().st_mtime:
                c = c or im.convert('RGB').crop((0, top, w, top + ch))
                (c if W == w else c.resize((W, round(ch * W / w)), Image.LANCZOS)).save(out, 'WEBP', quality=80, method=6)
                made += 1
            ws.append(W)
        cards[stem] = ws + [ch]                   # anchos (o último ancho = NOME-c.webp) e, ao final, o alto do recorte completo

# --------------------------------------------- portada: recorte 10:9 para o móbil en vertical
# Na portada a foto (hero.webp, 3:2) vese no móbil nunha caixa 4 / 3,6 (object-fit: cover,
# object-position 52 %), así que se descartan uns 400 px de ancho. index.html usa
# hero-m-720.webp e hero-m.webp nun <picture> só para (max-width: 860px) en vertical.
f = img / 'hero.webp'
if f.exists():
    with Image.open(f) as im:
        w, h = im.size
        cw = min(w, round(h * 10 / 9))
        left = round((w - cw) * .52)
        c = None
        for W in (720, cw):
            out = img / ('hero-m.webp' if W == cw else f'hero-m-{W}.webp')
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime:
                c = c or im.convert('RGB').crop((left, 0, left + cw, h))
                (c if W == cw else c.resize((W, round(h * W / cw)), Image.LANCZOS)).save(out, 'WEBP', quality=70, method=6)
                made += 1
        print(f'portada: hero-m.webp {cw}×{h} e hero-m-720.webp (lembra o ancho {cw}w en index.html)')

# --------------------------------------------- proporción das cabeceiras apaisadas
# A caixa da cabeceira é 4/4,4 (escritorio) ou 4/3 (móbil) con object-fit: cover. Se a foto
# é máis apaisada ca a caixa, vese só unha parte do ancho e o sizes ten que pedir máis
# píxeles (imgHeroSizes) para que non quede borrosa.
ratios = {}
for stem in heroes:
    f = img / f'{stem}.webp'
    if f.exists():
        with Image.open(f) as im:
            r = im.size[0] / im.size[1]
        if r > 4 / 4.4 * 1.02:
            ratios[stem] = round(r, 3)

js = ('/* Xerado por tools/xerar-variantes.py: non editar a man. */\n'
      '/* NOME: [ancho do orixinal, anchos das copias NOME-400/640/720/800.webp] */\n'
      'window.IMGW = ' + json.dumps(manifest, separators=(',', ':')) + ';\n'
      '/* Atributos srcset/sizes para img/NOME.webp se ten copias; se non, nada. */\n'
      '/* NOME: anchos dos recortes 4:3 para a cabeceira no móbil (o último = NOME-43.webp) */\n'
      'window.IMGW43 = ' + json.dumps(crops, separators=(',', ':')) + ';\n'
      'window.imgSet = function (dir, file, sizes) {\n'
      "  var k = String(file).replace(/\\.webp$/, ''), m = window.IMGW[k];\n"
      "  if (!m || k === file) return '';\n"
      "  var s = m.slice(1).map(function (w) { return dir + k + '-' + w + '.webp ' + w + 'w'; });\n"
      "  s.push(dir + file + ' ' + m[0] + 'w');\n"
      "  return ' srcset=\"' + s.join(', ') + '\" sizes=\"' + sizes + '\"';\n"
      '};\n'
      '/* NOME: anchos dos recortes 16:10 das tarxetas (o último ancho = NOME-c.webp) e alto dese recorte */\n'
      'window.IMGWC = ' + json.dumps(cards, separators=(',', ':')) + ';\n'
      '/* Atributos src/srcset/sizes/width/height do recorte 16:10 para unha tarxeta, ou nada. */\n'
      'window.imgCard = function (dir, file, sizes) {\n'
      "  var k = String(file).replace(/\\.webp$/, ''), m = window.IMGWC && window.IMGWC[k];\n"
      "  if (!m) return '';\n"
      "  var ws = m.slice(0, -1), W = ws[ws.length - 1];\n"
      "  var s = ws.map(function (w, i) { return dir + k + (i === ws.length - 1 ? '-c' : '-c-' + w) + '.webp ' + w + 'w'; });\n"
      "  return ' src=\"' + dir + k + '-c.webp\" srcset=\"' + s.join(', ') + '\" sizes=\"' + sizes + '\" width=\"' + W + '\" height=\"' + m[m.length - 1] + '\"';\n"
      '};\n'
      '/* NOME: ancho/alto das fotos de cabeceira máis apaisadas ca a súa caixa */\n'
      'window.IMGR = ' + json.dumps(ratios, separators=(',', ':')) + ';\n'
      '/* sizes da cabeceira (.r-hero__img): 88vw no móbil (ver CARD_SIZES en espazos.js), 38vw/524px\n'
      '   no escritorio, multiplicado polo que recorta object-fit: cover se a foto é máis apaisada. */\n'
      'window.imgHeroSizes = function (file) {\n'
      "  var r = (window.IMGR || {})[String(file).replace(/\\.webp$/, '')] || 0;\n"
      '  var m = Math.max(1, r / (4 / 3)), d = Math.max(1, r / (4 / 4.4));\n'
      "  var f = function (k, v) { return k > 1.01 ? 'calc(' + v + ' * ' + k.toFixed(2) + ')' : v; };\n"
      "  return '(max-width: 860px) ' + f(m, '88vw') + ', (max-width: 1380px) ' + f(d, '38vw') + ', ' + Math.round(524 * d) + 'px';\n"
      '};\n'
      '/* <source> co recorte 4:3 para a cabeceira no móbil (≤860 px), ou nada. */\n'
      'window.imgSrc43 = function (dir, file) {\n'
      "  var k = String(file).replace(/\\.webp$/, ''), m = window.IMGW43 && window.IMGW43[k];\n"
      "  if (!m) return '';\n"
      "  var s = m.map(function (w, i) { return dir + k + (i === m.length - 1 ? '-43' : '-43-' + w) + '.webp ' + w + 'w'; });\n"
      "  return '<source media=\"(max-width: 860px)\" srcset=\"' + s.join(', ') + '\" sizes=\"90vw\">';\n"
      '};\n')
(base / 'js' / 'imgw.js').write_text(js, encoding='utf-8')
SKIPF.write_text(json.dumps(skip, indent=0, sort_keys=True), encoding='utf-8')
print(f'{len(manifest)} fotos con {kept} copias ({made} xeradas agora) · js/imgw.js')
