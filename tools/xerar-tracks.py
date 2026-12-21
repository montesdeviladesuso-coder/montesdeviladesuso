#!/usr/bin/env python3
"""Xera js/tracks.js e rutas/gpx/<slug>.gpx a partir dos KMZ da Comunidade.
Fontes: data/roteiros/<slug>.kmz (trazados) e data/toponimia-do-monte.kmz (topónimos).
Uso: python3 tools/xerar-tracks.py   (dende o cartafol montesdeviladesuso/)

Para cada ruta defínense en ROUTES as paradas: nomes de puntos do propio KMZ
ou de topónimos da capa de toponimia que están sobre o trazado. Non se engade
ningún lugar que non estea nos KMZ."""
import json, math, pathlib, re, zipfile
from xml.sax.saxutils import escape

base = pathlib.Path(__file__).resolve().parent.parent

# slug: km oficiais (LISTA DE RECURSOS), saída, itinerario propio (it) e paradas
# parada = (nome no KMZ, nome a mostrar ou None, id de place en data.js ou None)
ROUTES = {
    'sobreiras-do-faro': {'km': '4,5', 'start': 'Centro Cultural de Viladesuso', 'it': False, 'stops': [
        ('Os Sobreiros do Faro', None, None), ('Ponte da Aciviñeira', None, None), ('O Río de Broi', None, None), ('O Xogo dos Bolos', None, None)]},
    'sobreiras-do-faro-ii': {'km': '5,5', 'start': 'Cano dos Mouros', 'it': False, 'stops': [
        ('Cano dos Mouros', None, None), ('Os Sobreiros do Faro', None, None), ('Ponte da Aciviñeira', None, None), ('O Río de Broi', None, None)]},
    'ruta-na-groba': {'km': '3,8', 'start': 'C. Cazadores', 'it': True, 'stops': [
        ('Caseta das Veigas', None, 'casetas'), ('Refuxio Prehistórico', None, None), ('Turbeira', None, 'turbeiras'),
        ('Pedra do Acordo', None, 'acordo'), ('Mámoa da Cruz de Pau', None, 'mamoa')]},
    'roteiro-na-aldea-e-o-faro': {'km': '6,5', 'start': 'Centro Cultural de Viladesuso', 'it': True, 'stops': [
        ('Os Sobreiros do Faro', None, 'sobreiras'), ('Castro Cano dos Mouros', None, 'cano'), ('Silla do Rei Sol', None, 'reisol'),
        ('Castro da Curucha', None, None), ('Sobreira de Belarmina', None, None), ('Muiño de Budiño', 'Muíño de Budiño', None), ('Fonte de Colón', None, None)]},
    'roteiro-no-pousino': {'km': '7', 'start': None, 'it': True, 'stops': [
        ('Outeiro do Carballo', None, None), ('O Corno', None, None), ('Mámoa Lourido', None, None), ('Caseta do Pousiño', None, 'pousino'),
        ('Petrog. do Arieiro', 'Petróglifo do Arieiro', 'petro'), ('Petrog. Arieiro II', 'Petróglifo do Arieiro II', None), ('Outeiro dos Pintos', None, None)]},
    'roteiro-no-faro-e-o-pousino': {'km': '12', 'start': 'Centro Cultural de Viladesuso', 'it': True, 'stops': [
        ('O Outeiro do Carballo', None, None), ('As Laxes do Corno', None, None), ('Fonte do Capiado', None, None), ('Chan do Arieiro', None, 'petro'),
        ('O Alto do Pousiño', None, None), ('Os Sobreiros do Faro', None, 'sobreiras'), ('Ponte da Aciviñeira', None, None),
        ('Cano dos Mouros', None, 'cano'), ('A Silla do Rei', None, 'reisol'), ('As Cortes das Ovellas', None, None), ('O Budiño', None, None)]},
}

# Correccións ortográficas mínimas nas notas da capa (sen cambiar topónimos)
DESC = {'Elemento de Interese Culltural': 'Elemento de Interese Cultural', 'Xacemento Arquelóxico': 'Xacemento arqueolóxico',
        'Construccións': 'Construcións', 'Árbores Senlleiras': 'Árbores senlleiras', 'Muiño': 'Muíño'}
CULT = {'Castro', 'Petróglifos', 'Xacemento arqueolóxico', 'Xacementos arqueolóxicos', 'Elemento de Interese Cultural',
        'Lugar de Interese Cultural', 'Árbores senlleiras'}
HEAD = [('auga', r'^(Fonte|Regueir\w*|R[ií]o)\b'), ('relevo', r'^(Outeiro|Outeiros|Alto|Altiño|Cerro|Pedra|Laxes|Seixo|Seixal|Costa|Cabeciña|Corno|Boca|Calzote|Calán)\b'),
        ('campo', r'^(Campo|Campos|Chan|Leiras|Cachadas|Pinal|Pinales|Viveiro|Viña|Cerrada|Cavadas|Ortigales|Barriños|Xestal)\b'),
        ('const', r'^(Camiño|pista|Presa|Ponte|Cortes|Xogo|Porteliña|Casela)\b')]


def kml(path):
    with zipfile.ZipFile(path) as z:
        return z.read(next(n for n in z.namelist() if n.endswith('.kml'))).decode('utf-8')


def placemarks(x):
    out = []
    for pm in re.findall(r'<Placemark.*?</Placemark>', x, re.S):
        n = re.search(r'<name>(.*?)</name>', pm, re.S).group(1).strip()
        n = re.sub(r'Cruz d[oe] Pa[uo]', 'Cruz de Pau', n)   # topónimo correcto (a comunidade): «Cruz de Pau»
        n = re.sub(r'\b([Rr])io\b', r'\1ío', n)              # «río» con til
        d = re.search(r'<description>(.*?)</description>', pm, re.S)
        cs = [tuple(map(float, t.split(',')[:2])) for t in re.search(r'<coordinates>(.*?)</coordinates>', pm, re.S).group(1).split()]
        out.append({'n': n, 'd': d.group(1).strip() if d else '', 'line': '<LineString' in pm, 'c': [(round(la, 6), round(lo, 6)) for lo, la in cs]})
    return out


def hav(a, b):
    p1, p2 = math.radians(a[0]), math.radians(b[0])
    h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(b[1] - a[1]) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def cat(n, d):
    if d in CULT or n in ('Cano dos Mouros', 'A Curucha do Cano dos Mouros'):
        return 'cult'
    if d == 'Manantial':
        return 'auga'
    head = re.sub(r'^(O|A|Os|As)\s+', '', n)
    for k, rx in HEAD:
        if re.match(rx, head, re.I):
            return k
    return 'outros'


topo = []
for p in placemarks(kml(base / 'data/toponimia-do-monte.kmz')):
    d = DESC.get(p['d'], p['d'])
    topo.append([p['n'], d, p['c'][0][0], p['c'][0][1], cat(p['n'], d)])
topo.sort(key=lambda t: re.sub(r'^(O|A|Os|As)\s+', '', t[0]).lower())
tmap = {t[0]: t for t in topo}

# Linde do monte veciñal (LINDE 2023): perímetro e parcelas interiores excluídas.
# O KMZ gárdase en tools/data/ para que non se publique.
linde = None
_lk = base / 'tools/data/linde-2023.kmz'
if _lk.exists():
    _s = kml(_lk)
    _per, _enc = None, []
    for _m in re.finditer(r'<Placemark>(.*?)</Placemark>', _s, re.S):
        _b = _m.group(1)
        _n = re.search(r'<name>([^<]*)</name>', _b).group(1).strip()
        _c = re.search(r'<coordinates>\s*(.*?)\s*</coordinates>', _b, re.S).group(1)
        _pts = [[round(float(x.split(',')[1]), 6), round(float(x.split(',')[0]), 6)] for x in _c.split()]
        if _n.lower().startswith('linea perimetro'):
            _per = _pts
        else:
            _enc.append({'n': _n, 'p': _pts})
    linde = {'per': _per, 'enc': _enc}

routes = {}
(base / 'rutas/gpx').mkdir(exist_ok=True)
for slug, cfg in ROUTES.items():
    pms = placemarks(kml(base / f'data/roteiros/{slug}.kmz'))
    line = next(p['c'] for p in pms if p['line'])
    pois = {p['n']: p['c'][0] for p in pms if not p['line']}
    cum = [0.0]
    for a, b in zip(line, line[1:]):
        cum.append(cum[-1] + hav(a, b))
    stops = []
    for name, show, pl in cfg['stops']:
        ll = pois.get(name) or (tmap[name][2], tmap[name][3])
        i = min(range(len(line)), key=lambda k: hav(ll, line[k]))
        t = tmap.get(name)
        stops.append({'n': show or name, 'km': round(cum[i] / 1000, 1), 'll': list(ll), 'pl': pl, 'ty': t[1] if t else ''})
    stops.sort(key=lambda s: s['km'])
    routes[slug] = {'km': cfg['km'], 'len': round(cum[-1] / 1000, 2), 'start': cfg['start'], 'it': cfg['it'],
                    'line': [list(c) for c in line], 'stops': stops}
    gpx = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<gpx version="1.1" creator="montesdeviladesuso.gal" xmlns="http://www.topografix.com/GPX/1/1">']
    gpx += [f'  <wpt lat="{s["ll"][0]}" lon="{s["ll"][1]}"><name>{escape(s["n"])}</name></wpt>' for s in stops]
    gpx += [f'  <trk><name>{escape(slug)}</name><trkseg>'] + [f'    <trkpt lat="{la}" lon="{lo}"/>' for la, lo in line] + ['  </trkseg></trk>', '</gpx>', '']
    (base / f'rutas/gpx/{slug}.gpx').write_text('\n'.join(gpx), encoding='utf-8')
    print(f'rutas/gpx/{slug}.gpx  {len(line)} puntos, {cum[-1] / 1000:.2f} km, {len(stops)} paradas')

js = ('/* Xerado por tools/xerar-tracks.py a partir de data/*.kmz: non editar a man. */\n'
      'window.MV_TRACKS = ' + json.dumps({'routes': routes, 'topo': topo, 'linde': linde}, ensure_ascii=False, separators=(',', ':')) + ';\n')
(base / 'js/tracks.js').write_text(js, encoding='utf-8')
print('js/tracks.js', len(js) // 1024, 'KB,', len(topo), 'topónimos')
