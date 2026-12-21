# montesdeviladesuso.gal — «O monte que respira»

Web institucional e veciñal da **Comunidade de Montes Veciñais en Man Común de Viladesuso** (San Miguel de Viladesuso, Oia, Baixo Miño, Pontevedra).
HTML + CSS + JS vanilla, sen dependencias nin build. Contidos tirados do cartafol `PÁXINA WEB` da comunidade.

```
montesdeviladesuso/
├─ index.html          ← estrutura e textos en galego (data-i18n)
├─ css/styles.css      ← tokens, compoñentes, seccións e movemento reducido
├─ js/config.js        ← CONFIG: interruptores de cada efecto
├─ js/data.js          ← datos estruturados (liña do tempo, cifras, mapa, galería, rutas) en GL/ES/EN
├─ js/i18n.js          ← dicionarios ES e EN (+ textos de JS en GL)
├─ js/main.js          ← todos os efectos e interaccións, comentado por seccións
├─ img/                ← ILUSTRACIÓNS SVG PROVISIONAIS (substituír por fotos)
├─ fonts/              ← Fraunces, Karla, Caveat recortadas (woff2, SIL OFL, autoaloxadas; xeradas por tools/fontes.py)
└─ docs/               ← PDFs descargables (estatutos, actas, plan… pendentes)
```

## Probar en local

```bash
cd montesdeviladesuso && python3 -m http.server 8000
```

Abrir <http://localhost:8000>. Para despregar basta con subir o cartafol a calquera hosting estático.

## Mapa de seccións ↔ cartafol de contidos

| Web | Cartafol orixinal |
|---|---|
| Hero | `0.-PORTADA` |
| A comunidade + liña do tempo | `1.-A NOSA HISTORIA` |
| O monte (imaxe a pantalla completa) + cifras | `2.-O NOSO MONTE` |
| Galería horizontal «O noso patrimonio» + mapa | `3.-O NOSO PATRIMONIO` (natural, cultural, social) |
| Que facemos | `4.-QUE FACEMOS` + historia |
| Coñécenos camiñando (rutas) | `5.-COÑÉCENOS` |
| A aldea | `6.-A ALDEA` |
| Contacto | `7.-CONTACTA` |

## Activar / desactivar efectos (`js/config.js`)

| Flag | Efecto |
|---|---|
| `intro` | Néboa + anel de crecemento (1 vez por sesión, `sessionStorage` `mv-intro`) |
| `introFallbackMs` | Tempo máximo antes de amosar o contido (3200 ms) |
| `windCanvas`, `windCount` | Follas e trazos de vento no hero (pausa fóra de vista) |
| `reveal`, `split`, `glowText` | Aparicións escalonadas, titulares por palabras, texto que se ilumina |
| `expandImage` | Imaxe «O monte» que pasa de tarxeta a pantalla completa (220vh) |
| `hGallery` | Galería horizontal fixada (en móbil sempre é carrusel con `scroll-snap`) |
| `marquee`, `parallax`, `drawLines`, `counters` | Banda de especies, parallax, sendeiros SVG, contadores |
| `magnetic`, `tilt` | Botóns magnéticos e tarxetas 3D |
| `fabBubbleMs` | Bocadillo do botón flotante (0 = nunca) |
| `activeNotices` | 0 oculta o punto palpitante de «Avisos» no menú |
| `defaultLang` | `gl` · `es` · `en` |

## `prefers-reduced-motion`

- O script en liña do `<head>` non activa a intro.
- `main.js` calcula `motion = false` e todos os flags de movemento quedan anulados (canvas, parallax, split, marquesiña, contadores, tilt, magnéticos).
- O bloque final de `styles.css` deixa todo **visible e estático**: sen animacións, galería como carrusel normal, imaxe «O monte» xa aberta, liñas debuxadas.
- Se o usuario cambia a preferencia, a páxina recárgase.

## Marcadores de datos pendentes

Todo o que vai entre `{{chaves}}` é un **marcador**: non se inventou ningunha cifra nin topónimo. Buscar con:

```bash
grep -rn "{{" index.html js/
```

Principais: `{{data_asemblea}}`, `{{hora}}`, `{{lugar}}`, `{{orde_do_dia}}`, `{{data_xornada}}`, `{{titulo_aviso}}`, PDFs (`{{plan_ordenacion}}`, `{{acta}}`, `{{memoria}}`, `{{formulario_alta}}`, `{{ruta_r1…r4}}`), `{{lat, lon}}` das paraxes, `{{km}}`/`{{dificultade}}` das rutas, descricións de petróglifos, Silla do Rei Sol, Festival do Rei Sol, emprego e certificación. Os PDFs sen ficheiro están comentados (`<!-- PENDENTE … -->`) en index.html para non dar 404: ao telo, descomentar a liña e substituír o marcador.

**Páxina legal** (`/legal`, `/es/legal`, `/en/legal`): aviso legal, privacidade, cookies e accesibilidade. O texto está en `tools/xerar-legal.py` (executar despois de cambiar o `?v=`, antes de seo.py; seo.py sáltaa: noindex, fóra do sitemap).

### Datos a revisar pola comunidade

- **EPIN das Sobreiras do Faro:** o texto de patrimonio di **2011**, a lista da historia di **2007**. Na web figura 2011 marcado con ◌ (por confirmar).
- **Superficie:** «O monte en datos» di **503 ha** (cabida); «O noso monte» di «arredor de 505 ha». Úsase 503.
- **Sobreiral:** «aproximadamente 7 ha» (texto) e 8,7 ha (inventario 2020). Úsanse os dous no seu contexto.
- **Certificación PEFC:** na historia figura **2022** (alta do monte no certificado). O buscador PEFC (buscador-montes.pefc.es) dá **alta o 01/04/2022**, 503,91 ha, entidade Garural S.L.U.; certificado GFA-PEFC-FM/COC-500456 válido ata 28/01/2029 (informe en `https://drive.google.com/file/d/16z3JnoS7aNcRr3DxE-j7ZmTLp47pP9pQ/view?usp=sharing`). A comunidade só ten certificación PEFC (non FSC).
- O **mapa é un esquema non xeorreferenciado**: as posicións en `js/data.js` (`places[].x/y`) son orientativas. Cando haxa coordenadas, poñelas no campo `coords` e/ou substituír o SVG por un mapa real (Leaflet/MapLibre + teselas do IGN/PNOA). A lista accesible xa recolle toda a información.
- A **cartografía de zonas húmidas** (shapefile `InventarioZonasHumidas`) do cartafol non se usou directamente: o mapa de turbeiras pode xerarse dela.

## Risco de incendios diario (IRDI · Oia)

O nivel de risco que se ve no cartón «Risco de incendios» do inicio e en «Avisos» vén do **Índice de Risco Diario de Incendio (IRDI)** que publica a Xunta en <https://mediorural.xunta.gal/gl/temas/defensa-monte/irdi>, fila do **Concello de Oia**.

- `tools/irdi.py` (só biblioteca estándar de Python) le a táboa, colle a fila de Oia e escribe `data/irdi.json` (`nivel`, `indice`, `actualizado`…). Se a fonte falla ou cambia de formato, sae con erro **sen tocar** o JSON anterior.
- O servidor da Xunta non envía o certificado intermedio; por iso vai en `tools/certs/` (GlobalSign RSA OV SSL CA 2018, válido ata 2028) e engádese á verificación TLS (nunca se desactiva).
- `js/main.js` carga `data/irdi.json` e pinta a escala Baixo · Moderado · Alto · Moi alto · Extremo nos tres idiomas. Se o dato ten máis de 36 h avisa de que pode non estar ao día; se non carga, remite á fonte oficial.
- `.github/workflows/irdi.yml` execútase **cada día ás 09:23 e 12:47 UTC** (e a man en *Actions → IRDI diario → Run workflow*): actualiza o JSON, fai commit e publica en Firebase Hosting.

### Activar a publicación automática (unha soa vez)

1. Google Cloud Console do proxecto `montesdeviladesuso-959a9` → *IAM e administración → Contas de servizo → Crear conta de servizo* (p. ex. `github-irdi`).
2. Darlle o rol **Administrador de Firebase Hosting** (*Firebase Hosting Admin*).
3. Na conta creada → *Claves → Engadir clave → JSON*. Descárgase un ficheiro.
4. GitHub → repositorio → *Settings → Secrets and variables → Actions → New repository secret*: nome `FIREBASE_SERVICE_ACCOUNT`, valor = contido completo do JSON. Despois borra o ficheiro do teu ordenador.
5. *Actions → IRDI diario → Run workflow* para probalo.

Sen o segredo, o workflow segue gardando o dato no repositorio pero non publica (deixa un aviso).

Proba local: `python3 -I tools/irdi.py && python3 -m http.server 8000`.

## Substituír as imaxes

- As fotos van en `img/` en formato **WebP** (calidade ~80). As ampliables levan ademais unha versión grande `NOME-xl.webp` para a caixa de ampliación.
- **Despois de engadir ou substituír unha foto**, executar `python3 tools/xerar-variantes.py`: crea as copias lixeiras `NOME-400.webp`, `NOME-640.webp` e `NOME-800.webp` (ou `NOME-720.webp` se a foto mide menos de 920 px) (só as que aforran polo menos un 25 %; as descartadas quedan anotadas en `img/.variantes-descartadas.json`, que non se sube) e actualiza `js/imgw.js`. Para as fotos de cabeceira verticais crea ademais recortes centrados 4:3 (`NOME-43-480.webp`, `NOME-43-720.webp`, `NOME-43.webp`), que os móbiles usan por medio de `<picture>` porque alí a cabeceira se mostra en 4:3; e para a portada, `hero-m-720.webp` e `hero-m.webp` (recorte 10:9 de `hero.webp`); e para as tarxetas de espazos, social e cultura, `NOME-c-480/720.webp` e `NOME-c.webp` (recorte 16:10 na mesma posición que amosa a tarxeta: 40 % en vertical ou o `pos:` da páxina; se se cambia ese `pos:`, borrar os `NOME-c*.webp` e volver executar); se o recorte corta algo importante, abondaría con editar ou substituír eses tres ficheiros. Os JS engaden `srcset`/`sizes` con `imgSet()` e o navegador descarga a copia máis pequena que se vexa ben (miniaturas e tarxetas, móbiles, portátiles); en pantallas de alta densidade segue baixando o orixinal. Se non se executa, a web funciona igual pero coa foto orixinal.
- Na galería da portada, cambiar o campo `img` de cada elemento en `js/data.js` (`gallery[]`).
- Orde completa de publicación: subir `?v=` → `fontes.py` (se cambiaron textos) → `xerar-variantes.py` → `xerar-espazos.py` → `xerar-rutas.py` → `xerar-legal.py` → `seo.py` → commit → deploy → `indexnow.py`.

## Idiomas (GL / ES / EN)

- O **galego** está escrito directamente no HTML. Cada texto traducible leva `data-i18n="clave"` (ou `data-i18n-alt` / `data-i18n-aria`).
- **ES** e **EN** están en `js/i18n.js` coas mesmas claves; os datos dinámicos levan `T(gl, es, en)` en `js/data.js`.
- **Cada idioma ten URL propia:** galego na raíz (`/cultura/…`), castelán en `/es/…` e inglés en `/en/…`. As copias `es/` e `en/` xéraas `tools/seo.py` a partir das páxinas galegas: **non se editan a man** (sobrescríbense en cada execución).
- Cada copia leva `<html lang="xx" data-lang-page="xx" data-ar="../">`: `data-lang-page` fixa o idioma da páxina e `data-ar` é o prefixo que os JS (`AR`) poñen ás rutas de `img/`, `data/`… O texto vai xa traducido no HTML (pre-renderizado), con `<title>`, descrición, canonical e `hreflang` (gl/es/en + `x-default`) propios.
- Os botóns de idioma levan `data-href` coa páxina equivalente no outro idioma; ao premelos gárdase a preferencia en `localStorage` (`mv-lang`) e navégase a esa URL (conservando o `#ancla`).
- **Engadir un idioma:** novo obxecto en `I18N`, botón `<button role="tab" data-lang="xx">` no menú (e no menú móbil), terceiro/cuarto argumento nos `T()`, e o código en `LANGS`/`LOCALE` de `tools/seo.py`.

## Seguridade e caché (`firebase.json`)

- **Cabeceiras de seguridade** en todas as respostas: `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `Cross-Origin-Opener-Policy`. HTTPS e HSTS póñeos Firebase.
- A **CSP** só permite recursos da propia web e iframes de `www.youtube-nocookie.com` (vídeos) e `www.google.com` (mapas). Se se engade outro servizo incrustado (outro mapa, un formulario externo, analítica…), hai que engadir o seu dominio en `frame-src` / `script-src` / `connect-src`, ou o navegador bloquearao.
- **Caché:** HTML e `data/` revalídanse sempre (os cambios vense ao momento); CSS e JS gárdanse un ano, por iso **cada cambio en CSS/JS precisa subir o `?v=`** (paso 1 da orde de publicación). `tools/seo.py` para cun erro se atopa un CSS/JS sen `?v=`. As imaxes gárdanse 1 día; se se substitúe unha foto mantendo o nome, pode tardar ata un día en verse en navegadores que xa a tiñan. As fontes gárdanse un ano: se se cambia unha, débese cambiar tamén o nome do ficheiro.

## Accesibilidade

Foco visible propio, «saltar ao contido», pastillas como `tablist` con frechas ←→/Inicio/Fin, mapa con puntos enfocables (Intro/Espazo) e lista alternativa completa, `aria-live` en toasts e contador da galería, `aria-label` no selo, botón flotante e controis. Cores de texto e CTA axustadas a contraste AA (`--accent-ink`, `--link-ink`).

## Créditos

Textos: CMVMC de Viladesuso. Tipografías: Fraunces (Undercase Type), Karla (Jonny Pinhorn), Caveat (Impallari Type) — SIL Open Font License, vía Fontsource.

**Fontes lixeiras.** As fontes de `fonts/` son versións recortadas das orixinais, que se gardan en `tools/fontes-orixinais/` (non se publican). `python3 tools/fontes.py` (precisa `pip install fonttools brotli`) refaias: deixa só os caracteres que aparecen nos textos da web máis ASCII, as letras con til de galego, castelán e portugués e a puntuación habitual, e en Fraunces só os pesos 300–600 (cursiva 300–400) e SOFT 0–60, que son os que usa o CSS. O trazado é idéntico. Cada ficheiro leva no nome un resumo do contido (p. ex. `karla-1c12d699.woff2`) porque se gardan un ano na caché, e o script actualiza as referencias en `css/styles.css`, `index.html` e os modelos. **Se un texto novo trae un carácter raro** (p. ex. ß, ø) vese coa fonte de reserva ata que se executa `fontes.py`; se o CSS pide un peso fóra dos rangos de Fraunces, vese co máis próximo.

## Patrimonio natural

Landings en `espazos/` (índice + Humidal da Groba, Sobreiras do Faro, Hábitats de interese comunitario, As burras).

- O contido (gl/es/en) está en `js/espazos.js`; as páxinas xéranse con `python3 tools/xerar-espazos.py` a partir de `tools/espazo.template.html`.
- O mapa do humidal sae do Inventario de zonas húmidas de Galicia (shapefile da Xunta): elemento «Vila de Suso», IZHG 114041.01, 2,36 ha. O polígono está en `data/humidal-vila-de-suso.geojson` (WGS84) e debuxado en SVG (ETRS89 / UTM 29N).
- Pendentes: `{{texto_humidal_da_groba}}` (sen texto no documento de apartados).

## Patrimonio social

Landings en `social/` (Centro Cultural de Viladesuso, Área de lecer O Cabezo, Presa de regadío dos Preáns). O contido está en `js/espazos.js` (bloque `SOCIAL`, activado con `data-seccion="social"`). As páxinas xéranse co mesmo `python3 tools/xerar-espazos.py`.

## Festival do Rei Sol

Landing en `cultura/festival-do-rei-sol.html` (bloque `CULT` de `js/espazos.js`, `data-seccion="cultura"`): ficha, historia, liña de edicións (2016–2024), listas e ligazóns. Xérase co mesmo `python3 tools/xerar-espazos.py`. Enlazada dende a tarxeta «Festival do Rei Sol» de Que facemos e dende o pé.

## Rutas con trazado real e toponimia

Os KMZ da Comunidade («Coñécenos camiñando») gárdanse en `data/roteiros/<slug>.kmz` e `data/toponimia-do-monte.kmz`. `python3 tools/xerar-tracks.py` xera `js/tracks.js` (trazados, paradas e topónimos) e `rutas/gpx/<slug>.gpx`. As paradas de cada ruta defínense en `ROUTES` dentro do script, só con puntos dos KMZ. Despois, `python3 tools/xerar-rutas.py` crea as páxinas das rutas novas (definidas en `routes` de `js/data.js`).

- Rutas con trazado: Sobreiras do Faro (4,5 km), Sobreiras do Faro II (5,5 km), Ruta na Groba (3,8 km), Roteiro na Aldea e O Faro (6,5 km), Roteiro no Pousiño (7 km), Roteiro no Faro e O Pousiño (12 km).
- `cultura/toponimia-do-monte.html`: mapa filtrable e lista dos 152 topónimos (bloque `topo` en `js/espazos.js`).

## Patrimonio cultural (`cultura/`)

- `cultura/index.html`: portada da sección (tarxetas + inventario do monte e da aldea, en `HUB_C.groups` de `js/espazos.js`).
- Páxinas: Castro do Cano dos Mouros, Mámoa da Cruz do Pau, Pedra do Acordo, Outeiro Lobado (memoria das sondaxes de 2021), Novos achados (fichas do Instituto de Estudos Miñoráns, 2023), Toponimia e Festival do Rei Sol.
- Novos achados: datos en `FINDS` e fotos en `FIMG` (`img/pc-<id>-N.webp`, miniatura 800 px e `-xl` 1800 px; o 4.º valor 1 marca captura de modelo 3D). O mapa reutiliza `js/tracks.js`.
- Fóra por agora: a Caseta de Cazadores (pendente de debate) e os elementos marcados con «?» no inventario veciñal.

## SEO e GEO (buscadores e motores de IA)

Despois de calquera cambio de contido (e sempre tras `xerar-espazos.py` / `xerar-rutas.py`), executar:

```
python3 tools/seo.py
```

Fai, sen inventar datos (todo sae do propio sitio):
- **Pre-render en galego** do contido que pinta o JS (`#e-main`, `#r-it`, lista de lugares, rutas…) dentro do HTML, entre `<!--pre-->` e `<!--/pre-->`. O JS substitúeo ao cargar; serve para os rastreadores que non executan JS (GPTBot, ClaudeBot, PerplexityBot, vistas previas…).
- **Bloque `<!--seo-->` do `<head>`**: canonical sen `.html` (Firebase `cleanUrls`), Open Graph e Twitter con imaxe 1200×630 (`img/og/`), etiquetas xeográficas (`geo.*`, `ICBM`) e **JSON-LD** schema.org: `Organization`, `WebSite`, `Place` (o monte), `TouristAttraction` con coordenadas, `TouristTrip` (rutas con distancia, desnivel, duración, dificultade e paradas) e `BreadcrumbList`.
- **`sitemap.xml`**, **`robots.txt`** (permite todos os rastreadores) e **`llms.txt`** (resumo do sitio para asistentes de IA).

Non editar a man o que vai entre `<!--seo-->…<!--/seo-->` nin `<!--pre-->…<!--/pre-->`: sobrescríbese.

### IndexNow

Despois de cada despregue, avisar a Bing e demais buscadores das páxinas cambiadas:

```
python3 tools/indexnow.py          # URL do sitemap con lastmod de hoxe
python3 tools/indexnow.py --all    # todas
```

A clave é o ficheiro `<clave>.txt` da raíz (non borralo nin cambialo).

**Recunchos da parroquia (fotos dos chips):** os chips con foto cambian a foto da aldea. Para engadir un lugar: gardar o orixinal en `tools/fotos-aldea/`, engadilo a `FOTOS` en `tools/xerar-aldea.py` e a `aldeaImg` en `js/data.js` (co texto alternativo en GL/ES/EN), e executar `python3 tools/xerar-aldea.py && python3 tools/xerar-variantes.py` antes do resto da orde de publicación.
