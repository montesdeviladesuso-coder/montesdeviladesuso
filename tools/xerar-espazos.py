#!/usr/bin/env python3
"""Xera espazos/<slug>.html (Patrimonio natural)
e social/<slug>.html (Patrimonio social).
O contido está en js/espazos.js; aquí só se crean as páxinas.
Uso: python3 tools/xerar-espazos.py   (dende o cartafol montesdeviladesuso/)"""
import pathlib
base = pathlib.Path(__file__).resolve().parent.parent
tpl = (base / 'tools/espazo.template.html').read_text(encoding='utf-8')
PAGES = [
    ('index', 'Patrimonio natural', 'Humidais, bosques e hábitats de interese comunitario do monte veciñal de Viladesuso.'),
    ('humidal-da-groba', 'Humidal da Groba', 'Turbeiras da serra da Groba no monte de Viladesuso (Oia): zona húmida «Vila de Suso» (IZHG 114041) e a súa restauración con diques e corta de piñeiros.'),
    ('sobreiras-do-faro', 'As Sobreiras do Faro', 'O bosque de carácter mediterráneo máis occidental de Europa: primeiro EPIN de Galicia (2011) e formación senlleira (2017).'),
    ('habitats-de-interese-comunitario', 'Hábitats naturais de interese comunitario', 'Hábitats da Directiva Hábitats no monte de Viladesuso: 9330, 9230, 8230, 4030, 4020* e 7110*.'),
    ('as-burras', 'As burras', 'Sistema tradicional de cabalos salvaxes da Serra da Groba: as greas de «burras» e o pastoreo libre no monte veciñal de Viladesuso.'),
]
SOCIAL = [
    ('index', 'Patrimonio social', 'Centro Cultural, área de lecer O Cabezo e presa de regadío dos Preáns: o patrimonio social construído pola Comunidade de Montes de Viladesuso.'),
    ('centro-cultural-de-viladesuso', 'Centro Cultural de Viladesuso', 'Equipamento polivalente da parroquia construído pola Comunidade de Montes dende arredor de 2000; acolle a Casa do Maior de Viladesuso.'),
    ('area-de-lecer-o-cabezo', 'Área de lecer O Cabezo', 'Antigo vertedoiro recuperado pola Comunidade de Montes como zona de lecer de arredor de 1.500 m².'),
    ('presa-de-regadio-dos-preans', 'Presa de regadío dos Preáns', 'A antiga «Presa de rego de auga», reformada pola Comunidade de Montes nos anos 90 para mellorar o regadío das terras agrícolas.'),
]
CULTURA = [
    ('index', 'Patrimonio cultural', 'Patrimonio cultural do monte veciñal de Viladesuso (Oia): castros, mámoas, petróglifos, o Outeiro Lobado, novos achados e inventario do patrimonio.'),
    ('castro-cano-dos-mouros', 'Castro do Cano dos Mouros', 'Castro do Cano dos Mouros en Viladesuso (Oia): poboado da Idade do Ferro con polo menos 16 cabanas, escavado en 2023, e a lenda do Rei Sol.'),
    ('mamoa-da-cruz-de-pau', 'Mámoa da Cruz de Pau', 'Mámoa da Cruz de Pau en Viladesuso (Oia): túmulo funerario neolítico e a súa protección na xestión forestal.'),
    ('pedra-do-acordo', 'Pedra do Acordo', 'Pedra do Acordo: lugar de reunión no lindeiro de Baiona e Oia, onde se xuntan Viladesuso, Burgueira e Belesar.'),
    ('outeiro-lobado', 'Outeiro Lobado', 'Outeiro Lobado (Oia): abrigos e muíño rupestre; sondaxes arqueolóxicas de 2021 que confirman un xacemento da Prehistoria Recente.'),
    ('novos-achados', 'Novos achados', 'Novos petróglifos, unha mámoa e un muíño de man documentados en 2023 polo Instituto de Estudos Miñoráns no monte de Viladesuso.'),
    ('incendios-e-riadas-2006', '2006: incendios e riadas', 'O incendio de agosto de 2006 queimou o 98 % do monte veciñal de Viladesuso (Oia) e 2.320 ha da Serra da Groba; en outubro, as riadas danaron vivendas, camiños, pontes e muíños.'),
    ('festival-do-rei-sol', 'Festival do Rei Sol', 'Festival do Rei Sol en Viladesuso (Oia): historia e edicións dende 2016 dunha festa veciñal para poñer en valor o Castro do Cano dos Mouros.'),
    ('toponimia-do-monte', 'Toponimia do monte', 'Mapa cos topónimos do Monte Veciñal en Man Común de Viladesuso (Oia): fontes, regueiras, outeiros, campos, camiños e patrimonio cultural.'),
]
# A toponimia usa os datos xerados en js/tracks.js (tools/xerar-tracks.py)
import re
VER = re.search(r'espazos\.js\?v=([\w]+)', tpl).group(1)
EXTRA = {'cultura': f'<script src="../js/tracks.js?v={VER}"></script>\n'}
for folder, sec, lst in (('espazos', 'natural', PAGES), ('social', 'social', SOCIAL), ('cultura', 'cultura', CULTURA)):
    (base / folder).mkdir(exist_ok=True)
    for pid, name, desc in lst:
        out = (tpl.replace('{ID}', pid).replace('{SLUG}', pid).replace('{DIR}', folder).replace('{SEC}', sec)
                  .replace('{EXTRA}', EXTRA.get(folder, '')).replace('{NAME}', name).replace('{DESC}', desc.replace('"', '&quot;')))
        (base / folder / f'{pid}.html').write_text(out, encoding='utf-8')
        print(folder + '/' + pid + '.html')
