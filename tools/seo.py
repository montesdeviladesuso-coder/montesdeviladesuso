#!/usr/bin/env python3
"""SEO e GEO (buscadores e motores de IA) de montesdeviladesuso.gal.

Executar DESPOIS de xerar-espazos.py e xerar-rutas.py (e tras editar index.html):
    python3 tools/seo.py          (dende o cartafol montesdeviladesuso/)

Fai cinco cousas:
  0. Xera as copias en castelán (es/) e inglés (en/) de cada páxina galega, con
     URL propia e hreflang. NON editar es/ nin en/ a man: sobrescríbense.
  1. Pre-renderiza en cada idioma o contido que pinta o JS (#e-main, #r-it, lista de
     lugares…) dentro do HTML, entre <!--pre--> e <!--/pre-->, para que os
     rastreadores que non executan JS (GPTBot, ClaudeBot, PerplexityBot…) o lean.
  2. Enche o bloque <!--seo-->…<!--/seo--> do <head>: canonical sen .html,
     Open Graph, Twitter, xeo-etiquetas e datos estruturados JSON-LD (schema.org).
  3. Xera img/og/*.jpg (1200×630) para compartir en redes.
  4. Xera sitemap.xml, robots.txt e llms.txt.
Precisa node + playwright (xa instalados no contedor de traballo)."""
import html, json, pathlib, posixpath, re, subprocess, sys, tempfile, time

base = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://montesdeviladesuso.gal'
NAME = 'Comunidade de Montes Veciñais en Man Común de Viladesuso'
SHORT = 'Montes de Viladesuso'
PORT = 8766
SOCIAL = [('YouTube', 'https://www.youtube.com/@COMUNIDADEMONTESVILADESUSO'),
          ('Instagram', 'https://www.instagram.com/omontenviladesuso/')]

SEC = {  # cartafol → (nome da sección, URL da sección)
    'espazos': ('Patrimonio natural', '/espazos'),
    'social': ('Patrimonio social', '/social'),
    'cultura': ('Patrimonio cultural', '/cultura'),
    'rutas': ('Rutas', '/#rutas'),
}
# Páxina → lugar do mapa (para as coordenadas) cando o lugar non ten ligazón h
PLACE_OF = {'cultura/castro-cano-dos-mouros': 'cano', 'cultura/mamoa-da-cruz-de-pau': 'mamoa',
            'cultura/pedra-do-acordo': 'acordo', 'espazos/sobreiras-do-faro': 'sobreiras'}
# Tipo schema.org de cada páxina de contido (por defecto WebPage)
TYPE = {'espazos/humidal-da-groba': 'TouristAttraction', 'espazos/sobreiras-do-faro': 'TouristAttraction',
        'cultura/castro-cano-dos-mouros': ['TouristAttraction', 'LandmarksOrHistoricalBuildings'],
        'cultura/mamoa-da-cruz-de-pau': ['TouristAttraction', 'LandmarksOrHistoricalBuildings'],
        'cultura/pedra-do-acordo': ['TouristAttraction', 'LandmarksOrHistoricalBuildings'],
        'cultura/outeiro-lobado': ['TouristAttraction', 'LandmarksOrHistoricalBuildings'],
        'cultura/toponimia-do-monte': 'Map',
        'social/centro-cultural-de-viladesuso': 'CivicStructure', 'social/area-de-lecer-o-cabezo': 'Park',
        'social/presa-de-regadio-dos-preans': 'TouristAttraction'}
IDS = {'espazo': ['e-hero', 'e-main'], 'ruta': ['r-hero', 'r-ficha', 'r-it', 'r-see', 'r-tips', 'r-other'],
       'index': ['work-grid', 'place-list', 'route-grid', 'g-track', 'chips']}


def esc(s):
    return html.escape(s or '', quote=True)


def clean_url(rel):  # Como Firebase (cleanUrls): cultura/index.html → /cultura ; cultura/x.html → /cultura/x
    rel = re.sub(r'/index\.html$', '', rel)
    rel = '' if rel == 'index.html' else rel
    return SITE + '/' + re.sub(r'\.html$', '', rel)


def lastmod(f):
    r = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', f], cwd=base, capture_output=True, text=True)
    return r.stdout.strip() or time.strftime('%Y-%m-%d')


def og_image(src_rel, key):
    """Recorta a imaxe a 1200×630 JPG (Open Graph). src_rel relativo á raíz."""
    from PIL import Image
    src = base / src_rel
    xl = src.with_name(src.stem + '-xl' + src.suffix)
    if xl.exists():
        src = xl
    if not src.exists():
        return None
    key = src.stem.removesuffix('-xl')  # un JPG por imaxe de orixe (sen duplicados)
    dst = base / 'img/og' / f'{key}.jpg'
    dst.parent.mkdir(exist_ok=True)
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        im = Image.open(src).convert('RGB')
        W, H = 1200, 630
        s = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        l, t = (im.width - W) // 2, (im.height - H) // 2
        im.crop((l, t, l + W, t + H)).save(dst, 'JPEG', quality=82, optimize=True, progressive=True)
    return f'{SITE}/img/og/{key}.jpg'


def put(s, start, end, content):
    """Substitúe o que hai entre dous marcadores (deben existir)."""
    i, j = s.find(start), s.find(end)
    if i < 0 or j < 0:
        raise SystemExit(f'Falta o marcador {start}')
    return s[:i + len(start)] + content + s[j:]


def fill(s, cid, inner):
    """Mete inner (entre <!--pre-->) no elemento con id=cid, baleiro ou xa pre-renderizado."""
    rx = re.compile(r'(<(\w+)[^>]*\bid="' + re.escape(cid) + r'"[^>]*>)(?:\s*<!--pre-->.*?<!--/pre-->\s*|\s*<noscript>.*?</noscript>\s*|\s*)(</\2>)', re.S)
    m = rx.search(s)
    if not m:
        print('  (sen contedor baleiro #' + cid + ')', file=sys.stderr)
        return s
    return s[:m.start()] + m.group(1) + '<!--pre-->' + inner + '<!--/pre-->' + m.group(3) + s[m.end():]



# ---------------------------------------------------------------- idiomas
# O galego vive na raíz; castelán en /es/ e inglés en /en/, coa mesma estrutura.
LANGS = ('gl', 'es', 'en')
LOCALE = {'gl': 'gl_ES', 'es': 'es_ES', 'en': 'en_GB'}
HOME = {'gl': 'Inicio', 'es': 'Inicio', 'en': 'Home'}
SECN = {'espazos': {'gl': 'Patrimonio natural', 'es': 'Patrimonio natural', 'en': 'Natural heritage'},
        'social': {'gl': 'Patrimonio social', 'es': 'Patrimonio social', 'en': 'Social heritage'},
        'cultura': {'gl': 'Patrimonio cultural', 'es': 'Patrimonio cultural', 'en': 'Cultural heritage'},
        'rutas': {'gl': 'Rutas', 'es': 'Rutas', 'en': 'Trails'}}
INDEX_META = {  # <title> e descrición da portada en castelán e inglés (o galego está no propio index.html)
    'es': ('Comunidad de Montes Vecinales en Mano Común de Viladesuso · Oia',
           'Casa digital de la Comunidad de Montes Vecinales en Mano Común de Viladesuso (Oia, Baixo Miño): '
           'nuestro monte, nuestra historia, el patrimonio y cómo participar.'),
    'en': ('Viladesuso Community Commons Forest · Oia, Galicia',
           'Digital home of the Viladesuso community commons forest (Oia, Baixo Miño, Galicia): '
           'our forest, our history, its heritage and how to get involved.')}
FIXED = {  # textos fixos das plantillas de espazos e rutas
    'es': {'skip': 'Saltar al contenido', 'homeAria': 'Montes de Viladesuso, inicio', 'map': 'Mapa',
           'logoAlt': 'Logo de la C.M.V.M.C. de Viladesuso', 'nav': {'espazo': 'Patrimonio', 'ruta': 'Rutas'}},
    'en': {'skip': 'Skip to content', 'homeAria': 'Montes de Viladesuso, home', 'map': 'Map',
           'logoAlt': 'Logo of the C.M.V.M.C. de Viladesuso', 'nav': {'espazo': 'Heritage', 'ruta': 'Trails'}}}
LBL = {'dist': {'gl': 'Distancia', 'es': 'Distancia', 'en': 'Distance'},
       'des': {'gl': 'Desnivel', 'es': 'Desnivel', 'en': 'Elevation gain'},
       'dur': {'gl': 'Duración', 'es': 'Duración', 'en': 'Duration'},
       'dif': {'gl': 'Dificultade', 'es': 'Dificultad', 'en': 'Difficulty'},
       'hike': {'gl': 'Sendeirismo', 'es': 'Senderismo', 'en': 'Hiking'},
       'places': {'gl': 'Lugares do monte de Viladesuso', 'es': 'Lugares del monte de Viladesuso', 'en': 'Places in the Viladesuso forest'}}
ASSET = re.compile(r'^((?:\.\./)*)(img|css|js|fonts|docs|data)/')


def lang_file(glrel, lang):
    return glrel if lang == 'gl' else f'{lang}/{glrel}'


def html_tag(s, lang):
    extra = '' if lang == 'gl' else ' data-ar="../"'
    return re.sub(r'<html\b[^>]*>', f'<html lang="{lang}" data-lang-page="{lang}"{extra}>', s, count=1)


def variant(s, lang):
    """Copia dunha páxina galega para /es/ ou /en/: idioma e rutas dos recursos un nivel máis arriba."""
    def fix(m):
        vals = []
        for part in m.group(2).split(','):
            lead = part[:len(part) - len(part.lstrip())]
            p = part.strip()
            vals.append(lead + ('../' + p if ASSET.match(p) else p))
        return m.group(1) + ','.join(vals) + '"'
    s = re.sub(r'(\s(?:src|href|srcset|imagesrcset|poster)=")([^"]*)"', fix, s)
    return html_tag(s, lang)


def lang_hrefs(s, glrel, lang):
    """Os botóns GL/ES/EN levan data-href á mesma páxina no outro idioma (ruta relativa)."""
    here = posixpath.dirname(lang_file(glrel, lang)) or '.'
    def fix(m):
        tag = re.sub(r'\sdata-href="[^"]*"', '', m.group(0))
        l = m.group(2)
        if l == lang:
            return tag
        return tag[:-1] + f' data-href="{posixpath.relpath(lang_file(glrel, l), here)}">'
    return re.sub(r'<(button|a)\b[^>]*\bdata-lang="(gl|es|en)"[^>]*>', fix, s)


# ---------------------------------------------------------------- páxinas
gl_pages = []
for f in sorted(base.glob('*.html')) + sorted(base.glob('*/*.html')):
    rel = f.relative_to(base).as_posix()
    if rel.startswith(('tools/', 'es/', 'en/')) or rel in ('404.html', 'legal.html') or re.match(r'google[0-9a-f]+\.html$', rel):
        continue  # 404, legal (tools/xerar-legal.py), copias xeradas e ficheiro de verificación de Google Search Console (non son páxinas)
    s = f.read_text(encoding='utf-8')
    kind = 'index' if rel == 'index.html' else ('ruta' if 'data-route=' in s else 'espazo')
    gl_pages.append({'glrel': rel, 'kind': kind})
    (base / rel).write_text(html_tag(s, 'gl'), encoding='utf-8')
    for lang in ('es', 'en'):
        dst = base / lang_file(rel, lang)
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_text(variant(s, lang), encoding='utf-8')

jobs = []
for pg in gl_pages:
    for lang in LANGS:
        j = {'file': lang_file(pg['glrel'], lang), 'lang': lang, 'ids': IDS[pg['kind']], 'idText': pg['kind'] != 'index'}
        if lang != 'gl':
            fx = FIXED[lang]
            j['fixed'] = {'skip': fx['skip'], 'homeAria': fx['homeAria'], 'map': fx['map'], 'logoAlt': fx['logoAlt'],
                          'navAria': fx['nav'].get(pg['kind'], '')}
            if pg['kind'] == 'index':
                j['title'], j['desc'] = INDEX_META[lang]
        jobs.append(j)

# ---------------------------------------------------------------- pre-render
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=base,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(0.8)
    with tempfile.TemporaryDirectory() as td:
        jin, jout = pathlib.Path(td, 'in.json'), pathlib.Path(td, 'out.json')
        jin.write_text(json.dumps({'base': f'http://localhost:{PORT}/', 'pages': jobs}))
        subprocess.run(['node', str(base / 'tools/seo-prerender.js'), str(jin), str(jout)], check=True)
        R = json.loads(jout.read_text())
finally:
    srv.terminate()
if R['errors']:
    raise SystemExit('Erros de JS no pre-render:\n' + '\n'.join(R['errors']))

D = R['data']
place_by = {p['id']: p for p in D['places']}
place_by_h = {p['h'].replace('.html', ''): p for p in D['places'] if p['h']}
route_by = {r['slug']: r for r in D['routes']}
center = D['center']

ORG = {
    '@type': 'Organization', '@id': SITE + '/#org', 'name': NAME, 'alternateName': [SHORT, 'C.M.V.M.C. de Viladesuso'],
    'sameAs': [u for _, u in SOCIAL],
    'url': SITE + '/', 'logo': SITE + '/img/logo-512.png', 'email': 'info@montesdeviladesuso.gal',
    'address': {'@type': 'PostalAddress', 'streetAddress': 'Camiño da Igrexa 7, Os Loureiros', 'postalCode': '36309',
                'addressLocality': 'Viladesuso, Oia', 'addressRegion': 'Pontevedra', 'addressCountry': 'ES'},
    'areaServed': {'@id': SITE + '/#monte'},
}
MONTE = {
    '@type': 'Place', '@id': SITE + '/#monte', 'name': 'Monte Veciñal en Man Común de Viladesuso',
    'description': 'Monte veciñal en man común de 503 ha na Serra da Groba (Oia, Pontevedra), xestionado pola veciñanza comuneira da parroquia de San Miguel de Viladesuso.',
    'containedInPlace': {'@type': 'AdministrativeArea', 'name': 'Oia, Pontevedra, Galicia, España'},
}
if center:
    MONTE['geo'] = {'@type': 'GeoCoordinates', 'latitude': round(center[0], 6), 'longitude': round(center[1], 6)}
WEBSITE = {'@type': 'WebSite', '@id': SITE + '/#web', 'url': SITE + '/', 'name': SHORT,
           'inLanguage': ['gl', 'es', 'en'], 'publisher': {'@id': SITE + '/#org'}}


def geo_obj(g):
    return {'@type': 'GeoCoordinates', 'latitude': g[0], 'longitude': g[1]}


def head_block(title, desc, url, img, typ, geo, graph, lang, alts):
    g = geo or center
    m = [f'<link rel="canonical" href="{url}">']
    m += [f'<link rel="alternate" hreflang="{l}" href="{alts[l]}">' for l in LANGS]
    m += [f'<link rel="alternate" hreflang="x-default" href="{alts["gl"]}">',
          f'<meta property="og:type" content="{typ}">', f'<meta property="og:site_name" content="{SHORT}">',
          f'<meta property="og:title" content="{esc(title)}">', f'<meta property="og:description" content="{esc(desc)}">',
          f'<meta property="og:url" content="{url}">', f'<meta property="og:locale" content="{LOCALE[lang]}">']
    m += [f'<meta property="og:locale:alternate" content="{LOCALE[l]}">' for l in LANGS if l != lang]
    if img:
        m += [f'<meta property="og:image" content="{img}">', '<meta property="og:image:width" content="1200">',
              '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">']
    m += [f'<meta name="twitter:title" content="{esc(title)}">', f'<meta name="twitter:description" content="{esc(desc)}">',
          '<meta name="geo.region" content="ES-PO">', '<meta name="geo.placename" content="Viladesuso, Oia, Pontevedra">']
    if g:
        m += [f'<meta name="geo.position" content="{g[0]:.6f};{g[1]:.6f}">', f'<meta name="ICBM" content="{g[0]:.6f}, {g[1]:.6f}">']
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    m.append('<script type="application/ld+json">' + ld.replace('</', '<\\/') + '</script>')
    return '\n' + '\n'.join(m) + '\n'


def crumbs(items):
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]}


def meta(s, name):
    m = re.search(r'<meta name="' + name + r'" content="([^"]*)"', s)
    return html.unescape(m.group(1)) if m else ''


def nobraces(s):
    return re.sub(r'\s*\{\{.*?\}\}', '', s or '').strip()


sitemap, llms_pages = [], {k: [] for k in ['', 'espazos', 'social', 'cultura', 'rutas']}
for pg in gl_pages:
    glrel = pg['glrel']
    alts = {l: clean_url(lang_file(glrel, l)) for l in LANGS}
    folder, slug = (glrel.split('/') + [''])[:2] if '/' in glrel else ('', glrel)
    key = glrel.replace('.html', '').replace('/', '-')
    for lang in LANGS:
        rel = lang_file(glrel, lang)
        f = base / rel
        got = R['pages'][rel]
        if lang == 'gl':
            s = f.read_text(encoding='utf-8')
            for cid, inner in got['containers'].items():
                s = fill(s, cid, inner)
        else:
            s = got['html']
        s = lang_hrefs(s, glrel, lang)
        title = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1))
        desc = meta(s, 'description')
        url = alts[lang]
        page_id = url + '#page'
        home = alts['gl'] if lang == 'gl' else clean_url(f'{lang}/index.html')
        L = lambda d: d[lang] if isinstance(d, dict) else d  # noqa: E731

        if pg['kind'] == 'index':
            img = og_image('img/hero.webp', 'portada')
            attractions = [{'@type': 'TouristAttraction', 'name': L(p['n']), 'description': nobraces(L(p['d'])),
                            'geo': geo_obj(p['g']), **({'url': clean_url(lang_file(p['h'], lang))} if p['h'] else {})}
                           for p in D['places'] if p['g']]
            graph = [ORG, WEBSITE, MONTE,
                     {'@type': 'WebPage', '@id': page_id, 'url': url, 'name': title, 'description': desc, 'inLanguage': lang,
                      'isPartOf': {'@id': SITE + '/#web'}, 'about': [{'@id': SITE + '/#org'}, {'@id': SITE + '/#monte'}]},
                     {'@type': 'ItemList', 'name': LBL['places'][lang], 'itemListElement': [
                         {'@type': 'ListItem', 'position': i + 1, 'item': a} for i, a in enumerate(attractions)]}]
            s = put(s, '<!--seo-->', '<!--/seo-->', head_block(title, desc, url, img, 'website', None, graph, lang, alts))
            sitemap.append((url, lastmod(rel), '1.0', alts))
        elif pg['kind'] == 'ruta':
            r = route_by.get(slug.replace('.html', ''))
            img = og_image('img/' + r['img'], key) if r and r['img'] else og_image('img/hero.webp', 'portada')
            props = [(LBL['dist'][lang], (r['km'] + ' km') if r['km'] else ''), (LBL['des'][lang], r['des'] + ' m' if r['des'] else ''),
                     (LBL['dur'][lang], L(r['dur'])), (LBL['dif'][lang], L(r['dif']))]
            trip = {'@type': 'TouristTrip', '@id': url + '#ruta', 'name': L(r['n']), 'description': L(r['i']), 'url': url,
                    'touristType': LBL['hike'][lang], 'provider': {'@id': SITE + '/#org'}, 'inLanguage': lang,
                    'additionalProperty': [{'@type': 'PropertyValue', 'name': n, 'value': v}
                                           for n, v in props if v and '{{' not in v],
                    'itinerary': {'@type': 'ItemList', 'itemListElement': [
                        {'@type': 'ListItem', 'position': i + 1, 'item': {'@type': 'Place', 'name': L(n)}} for i, n in enumerate(r['stops'])]}}
            if img:
                trip['image'] = img
            graph = [{'@type': 'WebPage', '@id': page_id, 'url': url, 'name': title, 'description': desc, 'inLanguage': lang,
                      'isPartOf': {'@id': SITE + '/#web'}, 'mainEntity': {'@id': url + '#ruta'}, 'publisher': {'@id': SITE + '/#org'}},
                     trip, crumbs([(HOME[lang], home), (SECN['rutas'][lang], home + '#rutas' if lang != 'gl' else SITE + '/#rutas'), (L(r['n']), url)])]
            s = put(s, '<!--seo-->', '<!--/seo-->', head_block(title, desc, url, img, 'article', None, graph, lang, alts))
            sitemap.append((url, lastmod(rel), '0.8', alts))
            if lang == 'gl':
                g = {k: L(r[k]) for k in ('n', 's', 'i', 'dur', 'dif')}
                llms_pages['rutas'].append((g['n'], url, f"{g['s']}. {r['km']} km · desnivel {r['des']} m · {g['dur']} · dificultade {g['dif']}. "
                                                         f"Paradas: {', '.join(L(x) for x in r['stops'])}. {g['i']}"))
        else:
            sname, surl = SECN[folder][lang], clean_url(lang_file(f'{folder}/index.html', lang))
            name = got['h1'] or title.split(' · ')[0]
            pkey = f"{folder}/{slug.replace('.html', '')}"
            pl = place_by_h.get(pkey) or place_by.get(PLACE_OF.get(pkey, ''))
            geo = pl['g'] if pl and pl['g'] else None
            img_src = got['img']
            img = og_image(re.sub(r'^(\.\./)+', '', img_src), key) if img_src else og_image('img/hero.webp', 'portada')
            if slug == 'index.html':
                graph = [{'@type': 'CollectionPage', '@id': page_id, 'url': url, 'name': title, 'description': desc, 'inLanguage': lang,
                          'isPartOf': {'@id': SITE + '/#web'}, 'publisher': {'@id': SITE + '/#org'}, 'about': {'@id': SITE + '/#monte'}},
                         crumbs([(HOME[lang], home), (sname, surl)])]
                pri = '0.8'
            else:
                typ = TYPE.get(pkey, 'WebPage')
                ent = {'@type': typ, '@id': url + '#tema', 'name': name, 'description': desc, 'url': url,
                       'containedInPlace': {'@id': SITE + '/#monte'}}
                if typ == 'WebPage' or typ == 'Map':
                    ent.pop('containedInPlace')
                    ent['about'] = {'@id': SITE + '/#monte'}
                if geo:
                    ent['geo'] = geo_obj(geo)
                if img:
                    ent['image'] = img
                graph = [{'@type': 'WebPage', '@id': page_id, 'url': url, 'name': title, 'description': desc, 'inLanguage': lang,
                          'isPartOf': {'@id': SITE + '/#web'}, 'publisher': {'@id': SITE + '/#org'}, 'mainEntity': {'@id': url + '#tema'}},
                         ent, crumbs([(HOME[lang], home), (sname, surl), (name, url)])]
                if typ == 'WebPage':
                    graph = [graph[0] | {'about': {'@id': SITE + '/#monte'}}, graph[2]]
                    graph[0].pop('mainEntity')
                pri = '0.7'
            s = put(s, '<!--seo-->', '<!--/seo-->', head_block(title, desc, url, img, 'article', geo, graph, lang, alts))
            sitemap.append((url, lastmod(rel), pri, alts))
            if lang == 'gl':
                llms_pages[folder].append((name if slug != 'index.html' else sname, url, desc))
        f.write_text(s, encoding='utf-8')
    print(glrel, '→', alts['gl'], '+ es + en')

# ---------------------------------------------------------------- sitemap, robots
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for u, lm, pr, alts in sorted(sitemap, key=lambda x: (-float(x[2]), x[0])):
    links = ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{alts[l]}"/>' for l in LANGS)
    links += f'<xhtml:link rel="alternate" hreflang="x-default" href="{alts["gl"]}"/>'
    sm.append(f'  <url><loc>{u}</loc><lastmod>{lm}</lastmod><priority>{pr}</priority>{links}</url>')
sm.append('</urlset>')
(base / 'sitemap.xml').write_text('\n'.join(sm) + '\n', encoding='utf-8')
(base / 'robots.txt').write_text(
    '# montesdeviladesuso.gal: contido público para buscadores e asistentes de IA\n'
    'User-agent: *\nAllow: /\nDisallow: /404.html\n\n'
    f'Sitemap: {SITE}/sitemap.xml\n', encoding='utf-8')

# ---------------------------------------------------------------- llms.txt
Lx = [f'# {NAME}', '',
      '> Web oficial da comunidade de montes veciñais en man común de Viladesuso (Oia, Pontevedra, Galicia). '
      'A veciñanza comuneira da parroquia de San Miguel de Viladesuso xestiona e coida 503 ha de monte na Serra da Groba, '
      'mirando ao Atlántico: patrimonio natural (Sobreiras do Faro, humidais, hábitats de interese comunitario), '
      'patrimonio cultural (castro do Cano dos Mouros, mámoas, petróglifos), patrimonio social e rutas de sendeirismo.', '',
      f'Idiomas: galego (principal, na raíz), castelán ({SITE}/es) e inglés ({SITE}/en), coas mesmas páxinas. '
      'Un monte veciñal en man común é unha propiedade privada colectiva da veciñanza: non é do Concello nin do Estado.', '',
      '## Datos clave', '',
      '- Superficie: 503 ha de monte veciñal en man común na Serra da Groba (Oia).',
      '- Comuneiros: 74 casas comuneiras hoxe (39 na primeira xunta, 1984).',
      '- Rede: 41,8 km de pistas e sendeiros.',
      '- Enderezo: Camiño da Igrexa 7, Os Loureiros · 36309 Viladesuso · Oia (Pontevedra).',
      '- Contacto: info@montesdeviladesuso.gal', '',
      '## Redes sociais', '', *[f'- [{n}]({u}): perfil oficial da comunidade.' for n, u in SOCIAL], '',
      '## Portada', '', f'- [{SHORT}]({SITE}/): a comunidade, o monte en datos, que facemos, mapa, patrimonio, rutas, como facerse comuneiro/a, avisos e contacto.',
      f'- [Versión en castelán]({SITE}/es): {INDEX_META["es"][1]}',
      f'- [English version]({SITE}/en): {INDEX_META["en"][1]}', '']
for folder, head in (('espazos', 'Patrimonio natural'), ('cultura', 'Patrimonio cultural'), ('social', 'Patrimonio social'), ('rutas', 'Rutas de sendeirismo')):
    Lx += [f'## {head}', '']
    for n, u, d in sorted(llms_pages[folder], key=lambda x: (x[1].count('/') > 3, x[0])):
        Lx.append(f'- [{n}]({u}): {d}')
    Lx.append('')
Lx += ['## Lugares con coordenadas', '']
for p in D['places']:
    if p['g']:
        d = nobraces(p['d']['gl'])
        Lx.append(f"- {p['n']['gl']} ({p['g'][0]:.6f}, {p['g'][1]:.6f}){': ' + d if d else ''}")
Lx.append('')
(base / 'llms.txt').write_text('\n'.join(Lx), encoding='utf-8')

# ------------------------------------------------- CSS/JS sen ?v= (caché dun ano)
# firebase.json serve css/js con max-age dun ano (immutable): toda referencia local
# debe levar ?v=… ou os visitantes quedarían cunha copia vella.
sinv = sorted({f'{h.relative_to(base)}: {m}' for h in base.rglob('*.html') if 'tools' not in h.parts
               for m in re.findall(r'(?:src|href)="((?!https?:)[^"?]*\.(?:css|js))"', h.read_text(encoding='utf-8'))})
if sinv:
    sys.exit('ERRO: referencias a CSS/JS sen ?v= (engádeo e volve executar):\n  ' + '\n  '.join(sinv))
print('sitemap.xml, robots.txt, llms.txt:', len(sitemap), 'URL')
