#!/usr/bin/env python3
"""Xera espazos/<slug>.html (Patrimonio natural · Espazos naturais de alto valor).
O contido está en js/espazos.js; aquí só se crean as páxinas.
Uso: python3 tools/xerar-espazos.py   (dende o cartafol montesdeviladesuso/)"""
import pathlib
base = pathlib.Path(__file__).resolve().parent.parent
tpl = (base / 'tools/espazo.template.html').read_text(encoding='utf-8')
PAGES = [
    ('index', 'Espazos naturais de alto valor', 'Humidais, bosques e hábitats de interese comunitario do monte veciñal de Viladesuso.'),
    ('humidal-da-groba', 'Humidal da Groba', 'Zona húmida «Vila de Suso» (IZHG 114041, 2,36 ha) do Inventario de zonas húmidas de Galicia, no monte de Viladesuso.'),
    ('sobreiras-do-faro', 'As Sobreiras do Faro', 'O bosque de carácter mediterráneo máis occidental de Europa: primeiro EPIN de Galicia (2011) e formación senlleira (2017).'),
    ('habitats-de-interese-comunitario', 'Hábitats naturais de interese comunitario', 'Hábitats da Directiva Hábitats no monte de Viladesuso: 9330, 9230, 8230, 4030, 4020* e 7110*.'),
    ('as-burras', 'As burras', 'Espazos naturais de alto valor do monte veciñal de Viladesuso.'),
]
(base / 'espazos').mkdir(exist_ok=True)
for pid, name, desc in PAGES:
    out = (tpl.replace('{ID}', pid).replace('{SLUG}', pid).replace('{NAME}', name)
              .replace('{DESC}', desc.replace('"', '&quot;')))
    (base / 'espazos' / f'{pid}.html').write_text(out, encoding='utf-8')
    print('espazos/' + pid + '.html')
