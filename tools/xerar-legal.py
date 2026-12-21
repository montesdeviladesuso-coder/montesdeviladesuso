#!/usr/bin/env python3
"""Xera legal.html, es/legal.html e en/legal.html: aviso legal, privacidade,
cookies e accesibilidade nunha soa páxina por idioma (ancoras #aviso-legal,
#privacidade, #cookies, #accesibilidade; o footer da portada enlaza a elas).
O texto está aquí. seo.py non toca estas páxinas (noindex, fóra do sitemap).
Uso: python3 tools/xerar-legal.py   (dende o cartafol montesdeviladesuso/)

Datos pendentes: o NIF da comunidade (NIF = None). Cando se saiba, pólo aquí
e volve xerar: aparece no aviso legal."""
import html
import pathlib
import re

base = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://montesdeviladesuso.gal'
NIF = None          # p. ex. 'V36000000' (non inventar: preguntar á comunidade)
DATA = {'gl': '21/12/2026', 'es': '21/12/2026', 'en': '21 December 2026'}
VER = re.search(r'styles\.css\?v=(\w+)', (base / 'index.html').read_text(encoding='utf-8')).group(1)

NAME = 'Comunidade de Montes Veciñais en Man Común de Viladesuso'
ADDR = 'Camiño da Igrexa 7, Os Loureiros · 36309 Viladesuso · Oia (Pontevedra)'
MAIL = '<a class="link" href="mailto:info@montesdeviladesuso.gal">info@montesdeviladesuso.gal</a>'
AEPD = '<a class="link" href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>'
GPRIV = '<a class="link" href="https://policies.google.com/privacy" target="_blank" rel="noopener">policies.google.com/privacy</a>'

T = {
 'gl': dict(
  title='Aviso legal, privacidade, cookies e accesibilidade', back='Inicio', skip='Saltar ao contido',
  desc='Aviso legal, política de privacidade, cookies e declaración de accesibilidade da web da Comunidade de Montes Veciñais en Man Común de Viladesuso.',
  upd='Última actualización', toc='Nesta páxina',
  h=['Aviso legal', 'Privacidade', 'Cookies', 'Accesibilidade'],
  legal=[
   f'<p>Esta web, <b>montesdeviladesuso.gal</b>, é da <b>{NAME}</b> (C.M.V.M.C. de Viladesuso).</p>',
   '<ul class="lg-dl">'
   f'<li><b>Titular:</b> {NAME}</li>'
   '{NIF}'
   f'<li><b>Enderezo:</b> {ADDR}</li>'
   f'<li><b>Correo electrónico:</b> {MAIL}</li>'
   '</ul>',
   '<p>A comunidade xestiona un monte veciñal en man común, declarado como tal polo Xurado Provincial de Montes o 28/01/1983. É unha propiedade privada colectiva da veciñanza comuneira da parroquia de San Miguel de Viladesuso.</p>',
   '<h3>Contidos e propiedade intelectual</h3>',
   '<p>Os textos, fotografías e materiais desta web son da comunidade, agás os que indican outra autoría ou fonte (por exemplo, o Instituto de Estudos Miñoráns ou a Xunta de Galicia), que pertencen aos seus titulares. Podes citar e compartir os contidos da comunidade indicando a fonte e enlazando a esta web; para outros usos, escríbenos. As tipografías Fraunces, Karla e Caveat úsanse baixo a licenza SIL Open Font License.</p>',
   '<h3>Responsabilidade</h3>',
   '<p>A información sobre rutas, avisos e risco de incendio é orientativa: no monte, segue sempre a sinalización e as indicacións das autoridades. Os enlaces a outras webs (Xunta, Google Maps, YouTube, Instagram…) lévante a sitios que non controlamos.</p>',
  ],
  nif='<li><b>NIF:</b> {}</li>',
  priv=[
   f'<p><b>Responsable do tratamento:</b> {NAME}, {ADDR}. Contacto: {MAIL}.</p>',
   '<h3>Que datos tratamos e para que</h3>',
   '<ul><li><b>Correos que nos envías</b> (nome, enderezo de correo e o que nos contes): para responderche.</li>'
   '<li><b>Solicitude de alta como comuneiro/a:</b> o formulario da web non envía nin garda nada; só prepara un correo no teu propio programa. Se o envías, tratamos os datos que inclúe (nome, D.N.I., barrio, número, certificado de empadroamento) para tramitar a solicitude e, se é aceptada, levar o rexistro de comuneiros e comuneiras que esixen os estatutos e a normativa de montes veciñais.</li>'
   '<li><b>Visitas á web:</b> non usamos analítica nin publicidade. O aloxamento (Firebase Hosting, de Google) rexistra datos técnicos das peticións, como o enderezo IP, para servir a web e mantela segura.</li></ul>',
   '<h3>Base legal</h3>',
   '<p>Atender a túa petición ou solicitude e as medidas previas que pides (art. 6.1.b RGPD), cumprir as obrigas legais da comunidade (art. 6.1.c) e o interese lexítimo en manter a web segura (art. 6.1.f).</p>',
   '<h3>Canto tempo</h3>',
   '<p>O necesario para responder ou tramitar a solicitude. Os datos de comuneiros e comuneiras consérvanse mentres se manteña esa condición e, despois, durante os prazos que marque a lei.</p>',
   '<h3>A quen se comunican</h3>',
   '<p>Non vendemos nin cedemos datos. Só os coñecen as persoas da comunidade que os precisan para a xestión e os provedores técnicos (correo e aloxamento web), que os tratan por conta nosa. Google pode tratar datos fóra do Espazo Económico Europeo coas garantías que prevé o RGPD.</p>',
   '<h3>Os teus dereitos</h3>',
   f'<p>Podes pedir acceso, rectificación, supresión, oposición, limitación e portabilidade escribindo a {MAIL}. Se cres que non atendemos ben a túa petición, podes reclamar ante a Axencia Española de Protección de Datos ({AEPD}).</p>',
  ],
  cook=[
   '<p><b>Esta web non instala cookies propias</b> nin usa ferramentas de analítica ou publicidade.</p>',
   '<p>Para lembrar o idioma e non repetir a animación de entrada nin o aviso de contacto se o pechas, garda no almacenamento do teu navegador uns valores técnicos que nunca saen do teu dispositivo: <code>mv-lang</code>, <code>mv-intro</code> e <code>mv-bubble</code>. Podes borralos dende a configuración do navegador.</p>',
   f'<p>Algunhas páxinas inclúen contido de terceiros: o mapa de Google Maps da sección de contacto e vídeos de YouTube no modo de privacidade mellorada (youtube-nocookie.com). Ao cargarse ou ao reproducilos, Google pode usar cookies ou tecnoloxías similares segundo a súa política: {GPRIV}.</p>',
  ],
  a11y=[
   '<p>A comunidade quere que esta web a poida usar todo o mundo, e toma como referencia as pautas WCAG 2.1 de nivel AA.</p>',
   '<h3>Que fixemos</h3>',
   '<ul><li>Estrutura con títulos, rexións e ligazón para saltar ao contido.</li>'
   '<li>Navegación con teclado e foco visible.</li>'
   '<li>Textos alternativos nas imaxes con información.</li>'
   '<li>Contraste de cor revisado e texto que se pode ampliar.</li>'
   '<li>Respecto da preferencia de movemento reducido do sistema.</li>'
   '<li>Contidos en galego, castelán e inglés.</li></ul>',
   '<h3>Limitacións coñecidas</h3>',
   '<ul><li>Algúns PDF son documentos dixitalizados e poden non ser accesibles para lectores de pantalla.</li>'
   '<li>Os mapas interactivos amosan información visual; os lugares e rutas tamén se describen en texto nas súas páxinas.</li>'
   '<li>O mapa de Google Maps e os vídeos de YouTube son de terceiros e non controlamos a súa accesibilidade.</li></ul>',
   f'<h3>Avísanos</h3><p>Se atopas unha barreira ou precisas un contido noutro formato, escríbenos a {MAIL} e intentaremos resolvelo. Esta declaración baséase nunha revisión propia da web.</p>',
  ]),
 'es': dict(
  title='Aviso legal, privacidad, cookies y accesibilidad', back='Inicio', skip='Saltar al contenido',
  desc='Aviso legal, política de privacidad, cookies y declaración de accesibilidad de la web de la Comunidad de Montes Vecinales en Mano Común de Viladesuso.',
  upd='Última actualización', toc='En esta página',
  h=['Aviso legal', 'Privacidad', 'Cookies', 'Accesibilidad'],
  legal=[
   f'<p>Esta web, <b>montesdeviladesuso.gal</b>, es de la <b>{NAME}</b> (C.M.V.M.C. de Viladesuso).</p>',
   '<ul class="lg-dl">'
   f'<li><b>Titular:</b> {NAME}</li>'
   '{NIF}'
   f'<li><b>Dirección:</b> {ADDR}</li>'
   f'<li><b>Correo electrónico:</b> {MAIL}</li>'
   '</ul>',
   '<p>La comunidad gestiona un monte vecinal en mano común, declarado como tal por el Jurado Provincial de Montes el 28/01/1983. Es una propiedad privada colectiva de los vecinos comuneros de la parroquia de San Miguel de Viladesuso.</p>',
   '<h3>Contenidos y propiedad intelectual</h3>',
   '<p>Los textos, fotografías y materiales de esta web son de la comunidad, salvo los que indican otra autoría o fuente (por ejemplo, el Instituto de Estudos Miñoráns o la Xunta de Galicia), que pertenecen a sus titulares. Puedes citar y compartir los contenidos de la comunidad indicando la fuente y enlazando a esta web; para otros usos, escríbenos. Las tipografías Fraunces, Karla y Caveat se usan bajo la licencia SIL Open Font License.</p>',
   '<h3>Responsabilidad</h3>',
   '<p>La información sobre rutas, avisos y riesgo de incendio es orientativa: en el monte, sigue siempre la señalización y las indicaciones de las autoridades. Los enlaces a otras webs (Xunta, Google Maps, YouTube, Instagram…) te llevan a sitios que no controlamos.</p>',
  ],
  nif='<li><b>NIF:</b> {}</li>',
  priv=[
   f'<p><b>Responsable del tratamiento:</b> {NAME}, {ADDR}. Contacto: {MAIL}.</p>',
   '<h3>Qué datos tratamos y para qué</h3>',
   '<ul><li><b>Correos que nos envías</b> (nombre, dirección de correo y lo que nos cuentes): para responderte.</li>'
   '<li><b>Solicitud de alta como comunero/a:</b> el formulario de la web no envía ni guarda nada; solo prepara un correo en tu propio programa. Si lo envías, tratamos los datos que incluye (nombre, D.N.I., barrio, número, certificado de empadronamiento) para tramitar la solicitud y, si se acepta, llevar el registro de comuneros y comuneras que exigen los estatutos y la normativa de montes vecinales.</li>'
   '<li><b>Visitas a la web:</b> no usamos analítica ni publicidad. El alojamiento (Firebase Hosting, de Google) registra datos técnicos de las peticiones, como la dirección IP, para servir la web y mantenerla segura.</li></ul>',
   '<h3>Base legal</h3>',
   '<p>Atender tu petición o solicitud y las medidas previas que pides (art. 6.1.b RGPD), cumplir las obligaciones legales de la comunidad (art. 6.1.c) y el interés legítimo en mantener la web segura (art. 6.1.f).</p>',
   '<h3>Cuánto tiempo</h3>',
   '<p>El necesario para responder o tramitar la solicitud. Los datos de comuneros y comuneras se conservan mientras se mantenga esa condición y, después, durante los plazos que marque la ley.</p>',
   '<h3>A quién se comunican</h3>',
   '<p>No vendemos ni cedemos datos. Solo los conocen las personas de la comunidad que los necesitan para la gestión y los proveedores técnicos (correo y alojamiento web), que los tratan por cuenta nuestra. Google puede tratar datos fuera del Espacio Económico Europeo con las garantías que prevé el RGPD.</p>',
   '<h3>Tus derechos</h3>',
   f'<p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a {MAIL}. Si crees que no hemos atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos ({AEPD}).</p>',
  ],
  cook=[
   '<p><b>Esta web no instala cookies propias</b> ni usa herramientas de analítica o publicidad.</p>',
   '<p>Para recordar el idioma y no repetir la animación de entrada ni el aviso de contacto si lo cierras, guarda en el almacenamiento de tu navegador unos valores técnicos que nunca salen de tu dispositivo: <code>mv-lang</code>, <code>mv-intro</code> y <code>mv-bubble</code>. Puedes borrarlos desde la configuración del navegador.</p>',
   f'<p>Algunas páginas incluyen contenido de terceros: el mapa de Google Maps de la sección de contacto y vídeos de YouTube en modo de privacidad mejorada (youtube-nocookie.com). Al cargarse o al reproducirlos, Google puede usar cookies o tecnologías similares según su política: {GPRIV}.</p>',
  ],
  a11y=[
   '<p>La comunidad quiere que esta web la pueda usar todo el mundo, y toma como referencia las pautas WCAG 2.1 de nivel AA.</p>',
   '<h3>Qué hemos hecho</h3>',
   '<ul><li>Estructura con títulos, regiones y enlace para saltar al contenido.</li>'
   '<li>Navegación con teclado y foco visible.</li>'
   '<li>Textos alternativos en las imágenes con información.</li>'
   '<li>Contraste de color revisado y texto que se puede ampliar.</li>'
   '<li>Respeto de la preferencia de movimiento reducido del sistema.</li>'
   '<li>Contenidos en gallego, castellano e inglés.</li></ul>',
   '<h3>Limitaciones conocidas</h3>',
   '<ul><li>Algunos PDF son documentos digitalizados y pueden no ser accesibles para lectores de pantalla.</li>'
   '<li>Los mapas interactivos muestran información visual; los lugares y rutas también se describen en texto en sus páginas.</li>'
   '<li>El mapa de Google Maps y los vídeos de YouTube son de terceros y no controlamos su accesibilidad.</li></ul>',
   f'<h3>Avísanos</h3><p>Si encuentras una barrera o necesitas un contenido en otro formato, escríbenos a {MAIL} e intentaremos resolverlo. Esta declaración se basa en una revisión propia de la web.</p>',
  ]),
 'en': dict(
  title='Legal notice, privacy, cookies and accessibility', back='Home', skip='Skip to content',
  desc='Legal notice, privacy policy, cookies and accessibility statement of the website of the Viladesuso commons community (Comunidade de Montes Veciñais en Man Común de Viladesuso).',
  upd='Last updated', toc='On this page',
  h=['Legal notice', 'Privacy', 'Cookies', 'Accessibility'],
  legal=[
   f'<p>This website, <b>montesdeviladesuso.gal</b>, belongs to the <b>{NAME}</b> (C.M.V.M.C. de Viladesuso), the Viladesuso commons community.</p>',
   '<ul class="lg-dl">'
   f'<li><b>Owner:</b> {NAME}</li>'
   '{NIF}'
   f'<li><b>Address:</b> {ADDR}, Spain</li>'
   f'<li><b>Email:</b> {MAIL}</li>'
   '</ul>',
   '<p>The community manages a common forest held by the neighbours (monte veciñal en man común), declared as such by the Provincial Forest Board on 28/01/1983. It is collective private property of the commoners of the parish of San Miguel de Viladesuso.</p>',
   '<h3>Content and intellectual property</h3>',
   '<p>The texts, photographs and materials on this website belong to the community, except those that state another author or source (for example the Instituto de Estudos Miñoráns or the Xunta de Galicia), which belong to their owners. You may quote and share the community’s content as long as you credit the source and link to this website; for other uses, write to us. The Fraunces, Karla and Caveat typefaces are used under the SIL Open Font License.</p>',
   '<h3>Liability</h3>',
   '<p>Information on routes, notices and fire risk is for guidance only: in the forest, always follow the signs and the instructions of the authorities. Links to other websites (Xunta, Google Maps, YouTube, Instagram…) take you to sites we do not control.</p>',
  ],
  nif='<li><b>Tax ID (NIF):</b> {}</li>',
  priv=[
   f'<p><b>Data controller:</b> {NAME}, {ADDR}, Spain. Contact: {MAIL}.</p>',
   '<h3>What data we process and why</h3>',
   '<ul><li><b>Emails you send us</b> (name, email address and whatever you tell us): to reply to you.</li>'
   '<li><b>Application to become a commoner:</b> the form on this website does not send or store anything; it only prepares an email in your own mail program. If you send it, we process the data it contains (name, ID card number, neighbourhood, house number, census certificate) to handle the application and, if accepted, to keep the register of commoners required by the community’s statutes and by the law on common forests.</li>'
   '<li><b>Visits to the website:</b> we use no analytics or advertising. The hosting provider (Firebase Hosting, by Google) logs technical request data, such as the IP address, to serve the website and keep it secure.</li></ul>',
   '<h3>Legal basis</h3>',
   '<p>Handling your request or application and the steps you ask for before it (Art. 6(1)(b) GDPR), the community’s legal obligations (Art. 6(1)(c)) and our legitimate interest in keeping the website secure (Art. 6(1)(f)).</p>',
   '<h3>How long</h3>',
   '<p>As long as needed to reply or handle the application. Commoners’ data are kept while that status lasts and afterwards for the periods required by law.</p>',
   '<h3>Who receives it</h3>',
   '<p>We do not sell or share data. Only the community members who need it for management purposes see it, plus our technical providers (email and web hosting), who process it on our behalf. Google may process data outside the European Economic Area with the safeguards provided for in the GDPR.</p>',
   '<h3>Your rights</h3>',
   f'<p>You can request access, rectification, erasure, objection, restriction and portability by writing to {MAIL}. If you believe we have not handled your request properly, you can complain to the Spanish Data Protection Agency ({AEPD}).</p>',
  ],
  cook=[
   '<p><b>This website sets no cookies of its own</b> and uses no analytics or advertising tools.</p>',
   '<p>To remember your language and not repeat the opening animation or the contact bubble once you close it, it stores a few technical values in your browser’s storage that never leave your device: <code>mv-lang</code>, <code>mv-intro</code> and <code>mv-bubble</code>. You can delete them in your browser settings.</p>',
   f'<p>Some pages include third-party content: the Google Maps map in the contact section and YouTube videos in privacy-enhanced mode (youtube-nocookie.com). When they load or you play them, Google may use cookies or similar technologies under its policy: {GPRIV}.</p>',
  ],
  a11y=[
   '<p>The community wants everyone to be able to use this website, and uses the WCAG 2.1 level AA guidelines as its reference.</p>',
   '<h3>What we have done</h3>',
   '<ul><li>Structure with headings, landmarks and a skip-to-content link.</li>'
   '<li>Keyboard navigation with visible focus.</li>'
   '<li>Alternative text on informative images.</li>'
   '<li>Checked colour contrast and text that can be enlarged.</li>'
   '<li>Respect for the system’s reduced-motion setting.</li>'
   '<li>Content in Galician, Spanish and English.</li></ul>',
   '<h3>Known limitations</h3>',
   '<ul><li>Some PDFs are scanned documents and may not be accessible to screen readers.</li>'
   '<li>The interactive maps show visual information; places and routes are also described in text on their pages.</li>'
   '<li>The Google Maps map and the YouTube videos are third-party content whose accessibility we do not control.</li></ul>',
   f'<h3>Tell us</h3><p>If you find a barrier or need content in another format, write to {MAIL} and we will try to fix it. This statement is based on our own review of the website.</p>',
  ]),
}
IDS = ['aviso-legal', 'privacidade', 'cookies', 'accesibilidade']
URL = {'gl': SITE + '/legal', 'es': SITE + '/es/legal', 'en': SITE + '/en/legal'}
FILE = {'gl': 'legal.html', 'es': 'es/legal.html', 'en': 'en/legal.html'}


def page(lang):
    t = T[lang]
    up = '' if lang == 'gl' else '../'
    nif = t['nif'].format(html.escape(NIF)) if NIF else ''
    secs = [t['legal'], t['priv'], t['cook'], t['a11y']]
    langs = ''.join(
        (f'<a data-lang="{l}" aria-current="true">{l.upper()}</a>' if l == lang else
         f'<a data-lang="{l}" href="{("" if lang == "gl" else "../") + ("" if l == "gl" else l + "/")}legal.html" hreflang="{l}" lang="{l}">{l.upper()}</a>')
        for l in ('gl', 'es', 'en'))
    alts = ''.join(f'<link rel="alternate" hreflang="{l}" href="{URL[l]}">\n' for l in ('gl', 'es', 'en'))
    toc = ''.join(f'<li><a class="link" href="#{i}">{h}</a></li>' for i, h in zip(IDS, t['h']))
    body = ''.join(f'<section class="lg-sec" id="{i}" aria-labelledby="{i}-t"><h2 class="h3" id="{i}-t">{h}</h2>'
                   + ''.join(secs[n]).replace('{NIF}', nif) + '</section>\n'
                   for n, (i, h) in enumerate(zip(IDS, t['h'])))
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t['title']} · Montes de Viladesuso</title>
<meta name="description" content="{html.escape(t['desc'])}">
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#F5F9F6">
<link rel="canonical" href="{URL[lang]}">
{alts}<link rel="icon" href="{up}img/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="{up}img/apple-touch-icon.png">
<link rel="stylesheet" href="{up}css/styles.css?v={VER}">
</head>
<!-- Páxina xerada por tools/xerar-legal.py: edita o texto alí, non aquí -->
<body class="ruta-page legal-page">
<a class="skip" href="#contido">{t['skip']}</a>
<header class="nav" id="nav">
  <a class="nav__brand" href="index.html" aria-label="Montes de Viladesuso">
    <img class="nav__logo" src="{up}img/logo-160.webp" width="65" height="65" alt="">
    <span>Montes de <b>Viladesuso</b></span>
  </a>
  <nav class="r-navlinks" aria-label="{t['back']}"><a class="link" href="index.html">← {t['back']}</a></nav>
  <div class="lang r-lang" aria-label="Idioma / Language">{langs}</div>
</header>
<main id="contido" class="wrap wrap--narrow lg">
  <h1 class="h2">{t['title']}</h1>
  <p class="lg-upd">{t['upd']}: {DATA[lang]}</p>
  <nav class="lg-toc" aria-label="{t['toc']}"><ul>{toc}</ul></nav>
{body}</main>
<footer class="footer">
  <div class="wrap">
    <p class="footer__brand">{NAME}</p>
    <p>{ADDR} · {MAIL}</p>
  </div>
</footer>
</body>
</html>
'''


for lang in ('gl', 'es', 'en'):
    (base / FILE[lang]).write_text(page(lang), encoding='utf-8')
    print(FILE[lang])
