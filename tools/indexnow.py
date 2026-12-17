#!/usr/bin/env python3
"""Avisa por IndexNow (Bing, Yandex, Seznam, Naver…) das páxinas cambiadas.

Executar DESPOIS de despregar (o ficheiro de clave ten que estar publicado):
    python3 tools/indexnow.py            só as URL do sitemap con lastmod de hoxe
    python3 tools/indexnow.py 2026-12-01 as que cambiaron dende esa data
    python3 tools/indexnow.py --all      todas as URL do sitemap

A clave é o ficheiro <clave>.txt da raíz (contido = a propia clave).
O lastmod do sitemap sae da data do último commit de cada páxina (tools/seo.py)."""
import json, pathlib, re, sys, time, urllib.error, urllib.request

base = pathlib.Path(__file__).resolve().parent.parent
HOST = 'montesdeviladesuso.gal'
keys = [p for p in base.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', p.stem) and p.read_text().strip() == p.stem]
if len(keys) != 1:
    raise SystemExit('Ten que haber un único ficheiro de clave <32 hex>.txt na raíz')
KEY = keys[0].stem

sm = (base / 'sitemap.xml').read_text(encoding='utf-8')
entries = re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', sm)
arg = sys.argv[1] if len(sys.argv) > 1 else time.strftime('%Y-%m-%d')
urls = [u for u, lm in entries if arg == '--all' or lm >= arg]
if not urls:
    print(f'IndexNow: ningunha URL con lastmod ≥ {arg}; nada que avisar')
    sys.exit(0)

body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': urls}).encode()
for intento in range(2):
    req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, method='POST',
                                 headers={'Content-Type': 'application/json; charset=utf-8'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            status = r.status
    except urllib.error.HTTPError as e:
        status = e.code
    # 200/202 = recibido; 403 = a clave aínda non se ve (despregue recente): reintento
    if status != 403 or intento:
        break
    time.sleep(30)
print(f'IndexNow: {len(urls)} URL · HTTP {status}')
for u in urls:
    print('  ' + u)
if status not in (200, 202):
    sys.exit(1)
