#!/usr/bin/env python3
"""IRDI · Índice de risco diario de incendio forestal do Concello de Oia.

Le a táboa oficial da Consellería do Medio Rural (Xunta de Galicia) e
escribe data/irdi.json, que a web amosa na sección de avisos.
Fonte: https://mediorural.xunta.gal/gl/temas/defensa-monte/irdi

Uso: python3 tools/irdi.py [--concello Oia] [--out data/irdi.json]
Só usa a biblioteca estándar. Se algo falla, sae con erro e NON
sobrescribe o JSON anterior (a web amosa a data do último dato bo).

Nota TLS: o servidor da Xunta non envía o certificado intermedio
(GlobalSign RSA OV SSL CA 2018). Engádese o intermedio público en
tools/certs/ á verificación normal; a verificación nunca se desactiva.
"""
import argparse, datetime as dt, html, json, os, re, ssl, sys, urllib.parse, urllib.request

FONTE = 'https://mediorural.xunta.gal/gl/temas/defensa-monte/irdi'
AQUI = os.path.dirname(os.path.abspath(__file__))
INTERMEDIO = os.path.join(AQUI, 'certs', 'globalsign-rsa-ov-ssl-ca-2018.pem')
NIVEIS = {  # nome oficial → (clave, rango do índice)
    'baixo': ('baixo', '<12'), 'moderado': ('moderado', '12–24'), 'alto': ('alto', '24–38'),
    'moi alto': ('moi-alto', '38–50'), 'extremo': ('extremo', '≥50'),
}
MESES = ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro']


def descargar(url):
    ctx = ssl.create_default_context()
    ctx.load_verify_locations(cafile=INTERMEDIO)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Accept': 'text/html', 'Accept-Language': 'gl'})
    with urllib.request.urlopen(req, context=ctx, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def texto(s):
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s))).strip()


def ler(concello):
    pax = descargar(FONTE + '?' + urllib.parse.urlencode({'zona': concello}))
    nivel = None
    for fila in re.findall(r'<tr.*?</tr>', pax, re.S):
        celas = [texto(c) for c in re.findall(r'<td.*?</td>', fila, re.S)]
        if len(celas) >= 2 and celas[0].casefold() == concello.casefold():
            nivel = celas[-1]
            break
    if not nivel:
        raise SystemExit(f'Non se atopou {concello!r} na táboa do IRDI')
    clave = NIVEIS.get(nivel.casefold())
    if not clave:
        raise SystemExit(f'Nivel descoñecido: {nivel!r}')
    plano = texto(re.sub(r'<script.*?</script>|<style.*?</style>', '', pax, flags=re.S))
    m = re.search(r'Actualizado o \w+, (\d{1,2}) de (\w+) de (\d{4}) ás (\d{1,2}):(\d{2})', plano)
    actualizado = None
    if m and m.group(2).casefold() in MESES:
        d = dt.datetime(int(m.group(3)), MESES.index(m.group(2).casefold()) + 1, int(m.group(1)), int(m.group(4)), int(m.group(5)))
        actualizado = d.strftime('%Y-%m-%dT%H:%M')  # hora oficial de Galicia
    return {
        'concello': concello,
        'nivel': clave[0],
        'nivel_oficial': nivel,
        'indice': clave[1],
        'actualizado': actualizado,
        'actualizado_texto': m.group(0) if m else None,
        'obtido': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'fonte': FONTE,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--concello', default='Oia')
    ap.add_argument('--out', default=os.path.join(AQUI, '..', 'data', 'irdi.json'))
    a = ap.parse_args()
    datos = ler(a.concello)
    tmp = a.out + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False, indent=2)
        f.write('\n')
    os.replace(tmp, a.out)
    print(json.dumps(datos, ensure_ascii=False))


if __name__ == '__main__':
    main()
