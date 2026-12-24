/* =================================================================
   PATRIMONIO NATURAL (espazos/)
   Landings en espazos/<slug>.html. O contido está aquí (gl/es/en);
   as páxinas xéranse con tools/xerar-espazos.py.
   Índice: 0. Estado · 1. Textos UI · 2. Contido · 3. Render
           4. Mapa do humidal · 5. Movemento · 6. Idioma
   ================================================================= */
(function () {
  'use strict';

  /* ---------- 0. Estado ---------- */
  var C = window.CONFIG || {};
  var root = document.documentElement;
  var motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = document.documentElement.getAttribute('data-lang-page') || store.get('mv-lang') || C.defaultLang || 'gl';
  /* Cada idioma ten a súa URL (/, /es/, /en/): os botóns de idioma levan data-href á páxina equivalente.
     AR = prefixo ata a raíz dos recursos (img/, data/, docs/) dende as páxinas /es/ e /en/ */
  var AR = document.documentElement.getAttribute('data-ar') || '';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang][data-href]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); store.set('mv-lang', b.dataset.lang); location.href = b.dataset.href + location.hash;
  }, true);
  var L = function (v) { return v == null ? '' : (typeof v === 'string' ? v : (v[lang] || v.gl)); };
  var T = function (gl, es, en) { return { gl: gl, es: es, en: en }; };
  /* «Vila de Suso» é só o nome do inventario de humidais (o topónimo oficial é Viladesuso): sempre entre comiñas e en cursiva */
  var vds = function (h) { return h.replace(/[«“"]?Vila de Suso[»”"]?/g, function (m) { return '<em>' + (m.charAt(0) === '“' ? '“Vila de Suso”' : '«Vila de Suso»') + '</em>'; }); };
  var pid = document.body.dataset.espazo;
  if (!motion) root.classList.add('no-motion');

  /* ---------- 1. Textos de interface ---------- */
  var UI = {
    gl: { poster: 'Cartel', fT: 'Fichas dos achados', fMap: 'Onde están', fMapN: 'Toca un número para ir á súa ficha. As liñas son as rutas do monte e os puntos grises, a toponimia.', fPh: 'fotografía', f3d: 'modelo 3D', fSrc: 'Fichas e fotografías: Instituto de Estudos Miñoráns (Xilberte Manso), xaneiro e febreiro de 2023. Algunhas imaxes son capturas de modelos 3D.', topoT: 'Mapa da toponimia', topoAll: 'Todos', topoN: 'Topónimos', topoList: 'Todos os nomes', topoNote: 'Toca un punto ou un nome para velo no mapa. As liñas son as rutas do monte.', topoLinde: 'A área verde é o monte veciñal: perímetro de 2023 da Comunidade de Montes; os ocos interiores son parcelas que quedan fóra do monte.', lindeT: 'Límite do monte veciñal (2023)', othersC: 'Máis patrimonio cultural', c_cult: 'Patrimonio cultural', c_auga: 'Fontes, regueiras e ríos', c_relevo: 'Outeiros, altos e penedos', c_campo: 'Campos, chans e pinais', c_const: 'Camiños e construcións', c_outros: 'Outros lugares', edT: 'Edicións', galT: 'Galería', vidT: 'Vídeo', linksT: 'Para saber máis', close: 'Pechar', enlarge: 'Ampliar foto', crumbS1: 'Patrimonio', crumbS2: 'Patrimonio social', othersS: 'Máis patrimonio social', photo: 'Foto pendente', crumb1: 'Patrimonio', crumb2: 'Patrimonio natural', home: 'Inicio', back: 'Patrimonio', open: 'Coñecer', others: 'Máis patrimonio natural', soon: 'En preparación', facts: 'Datos clave', more: 'Ficha xeral do hábitat', moreNote: 'Descrición xeral do tipo de hábitat a escala peninsular (non específica de Viladesuso).', prio: 'Hábitat prioritario', def: 'Que é', eco: 'Onde e como vive', flora: 'Flora', fauna: 'Fauna', mapT: 'Cartografía oficial', mapNote: 'Polígono do Inventario de zonas húmidas de Galicia (Xunta de Galicia). Proxección ETRS89 / UTM fuso 29N. Cuadrícula de 50 m.', geo: 'Descargar polígono (GeoJSON)', visor: 'Visor de conservación da natureza (Xunta)', dog: 'Resolución de inclusión (DOG, 13/03/2023, PDF)', gmaps: 'Ver en Google Maps', pending: 'Texto pendente de redacción pola comunidade.', habList: 'Hábitats presentes no monte' },
    es: { poster: 'Cartel', fT: 'Fichas de los hallazgos', fMap: 'Dónde están', fMapN: 'Toca un número para ir a su ficha. Las líneas son las rutas del monte y los puntos grises, la toponimia.', fPh: 'fotografía', f3d: 'modelo 3D', fSrc: 'Fichas y fotografías: Instituto de Estudos Miñoráns (Xilberte Manso), enero y febrero de 2023. Algunas imágenes son capturas de modelos 3D.', topoT: 'Mapa de la toponimia', topoAll: 'Todos', topoN: 'Topónimos', topoList: 'Todos los nombres', topoNote: 'Toca un punto o un nombre para verlo en el mapa. Las líneas son las rutas del monte.', topoLinde: 'El área verde es el monte vecinal: perímetro de 2023 de la Comunidad de Montes; los huecos interiores son parcelas que quedan fuera del monte.', lindeT: 'Límite del monte vecinal (2023)', othersC: 'Más patrimonio cultural', c_cult: 'Patrimonio cultural', c_auga: 'Fuentes, regatos y ríos', c_relevo: 'Oteros, altos y peñas', c_campo: 'Campos, llanos y pinares', c_const: 'Caminos y construcciones', c_outros: 'Otros lugares', edT: 'Ediciones', galT: 'Galería', vidT: 'Vídeo', linksT: 'Para saber más', close: 'Cerrar', enlarge: 'Ampliar foto', crumbS1: 'Patrimonio', crumbS2: 'Patrimonio social', othersS: 'Más patrimonio social', photo: 'Foto pendiente', crumb1: 'Patrimonio', crumb2: 'Patrimonio natural', home: 'Inicio', back: 'Patrimonio', open: 'Conocer', others: 'Más patrimonio natural', soon: 'En preparación', facts: 'Datos clave', more: 'Ficha general del hábitat', moreNote: 'Descripción general del tipo de hábitat a escala peninsular (no específica de Viladesuso).', prio: 'Hábitat prioritario', def: 'Qué es', eco: 'Dónde y cómo vive', flora: 'Flora', fauna: 'Fauna', mapT: 'Cartografía oficial', mapNote: 'Polígono del Inventario de zonas húmedas de Galicia (Xunta de Galicia). Proyección ETRS89 / UTM huso 29N. Cuadrícula de 50 m.', geo: 'Descargar polígono (GeoJSON)', visor: 'Visor de conservación de la naturaleza (Xunta)', dog: 'Resolución de inclusión (DOG, 13/03/2023, PDF, en gallego)', gmaps: 'Ver en Google Maps', pending: 'Texto pendiente de redacción por la comunidad.', habList: 'Hábitats presentes en el monte' },
    en: { poster: 'Poster', fT: 'The finds', fMap: 'Where they are', fMapN: 'Tap a number to jump to its record. Lines show the forest trails and grey dots the place names.', fPh: 'photo', f3d: '3D model', fSrc: 'Records and photos: Instituto de Estudos Miñoráns (Xilberte Manso), January and February 2023. Some images are captures of 3D models.', topoT: 'Place-name map', topoAll: 'All', topoN: 'Place names', topoList: 'All the names', topoNote: 'Tap a dot or a name to see it on the map. Lines show the forest trails.', topoLinde: 'The green area is the community forest: its 2023 boundary as mapped by the community; the gaps inside are plots that lie outside the forest.', lindeT: 'Community forest boundary (2023)', othersC: 'More cultural heritage', c_cult: 'Cultural heritage', c_auga: 'Springs, streams and rivers', c_relevo: 'Hills, heights and rocks', c_campo: 'Fields, flats and pine stands', c_const: 'Paths and structures', c_outros: 'Other places', edT: 'Editions', galT: 'Gallery', vidT: 'Video', linksT: 'Find out more', close: 'Close', enlarge: 'Enlarge photo', crumbS1: 'Heritage', crumbS2: 'Social heritage', othersS: 'More social heritage', photo: 'Photo coming soon', crumb1: 'Heritage', crumb2: 'Natural heritage', home: 'Home', back: 'Heritage', open: 'Discover', others: 'More natural heritage', soon: 'Coming soon', facts: 'Key facts', more: 'General habitat profile', moreNote: 'General description of the habitat type across the Iberian Peninsula (not specific to Viladesuso).', prio: 'Priority habitat', def: 'What it is', eco: 'Where and how it lives', flora: 'Flora', fauna: 'Fauna', mapT: 'Official mapping', mapNote: 'Polygon from the Galician Wetlands Inventory (Xunta de Galicia). ETRS89 / UTM zone 29N. 50 m grid.', geo: 'Download polygon (GeoJSON)', visor: 'Nature conservation viewer (Xunta)', dog: 'Inclusion resolution (DOG, 13/03/2023, PDF, in Galician)', gmaps: 'View on Google Maps', pending: 'Text pending from the community.', habList: 'Habitats found in the forest' }
  };
  var u = function (k) { return (UI[lang] || UI.gl)[k]; };

  /* ---------- 2. Contido ---------- */
  var PAGES = [
    { id: 'humidal-da-groba', img: 'g-turbeiras.webp', soon: false,
      n: T('Humidal da Groba', 'Humedal de A Groba', 'A Groba wetland'),
      s: T('As turbeiras da parte alta do monte', 'Las turberas de la parte alta del monte', 'The peat bogs of the upper forest'),
      card: T('Turbeiras e uceiras húmidas da serra, recollidas no Inventario de zonas húmidas de Galicia e en restauración.', 'Turberas y brezales húmedos de la sierra, recogidos en el Inventario de zonas húmedas de Galicia y en restauración.', 'Hillside peat bogs and wet heaths, listed in the Galician Wetlands Inventory and being restored.'),
      i: T('Na parte alta do monte veciñal, en plena serra da Groba, as turbeiras de Viladesuso, como a do Campo do Feno, forman un humidal de alto valor ecolóxico. O humidal figura no Inventario de zonas húmidas de Galicia co nome de «Vila de Suso».',
           'En la parte alta del monte vecinal, en plena sierra de A Groba, las turberas de Viladesuso, como la del Campo do Feno, forman un humedal de alto valor ecológico. El humedal figura en el Inventario de zonas húmedas de Galicia con el nombre de «Vila de Suso».',
           'High up in the community forest, in the heart of the Serra da Groba, the Viladesuso peat bogs, such as Campo do Feno, form a wetland of high ecological value. The wetland is listed in the Galician Wetlands Inventory as “Vila de Suso”.'),
      facts: [
        [T('Hábitats UE', 'Hábitats UE', 'EU habitats'), '7110* · 4020*'],
        [T('Nome no inventario', 'Nombre en el inventario', 'Inventory name'), T('«Vila de Suso»', '«Vila de Suso»', '“Vila de Suso”')],
        [T('Código IZHG', 'Código IZHG', 'IZHG code'), '114041 · 114041.01'],
        [T('Superficie', 'Superficie', 'Area'), '2,36 ha'],
        [T('Coordenadas UTM 29N', 'Coordenadas UTM 29N', 'UTM 29N coords'), '513.274 · 4.655.552'],
        [T('Inclusión', 'Inclusión', 'Listed'), T('DOG 13/03/2023', 'DOG 13/03/2023', 'DOG 13/03/2023')]
      ],
      body: [
        { h: T('Un hábitat prioritario', 'Un hábitat prioritario', 'A priority habitat'),
          p: [T('Son turbeiras altas activas (hábitat 7110*) e uceiras húmidas (4020*), dous hábitats prioritarios para a Unión Europea. Aquí están no límite sur da súa área de distribución en Europa, o que as fai singulares e moi vulnerables.',
                'Son turberas altas activas (hábitat 7110*) y brezales húmedos (4020*), dos hábitats prioritarios para la Unión Europea. Aquí están en el límite sur de su área de distribución en Europa, lo que las hace singulares y muy vulnerables.',
                'They are active raised bogs (habitat 7110*) and wet heaths (4020*), both priority habitats for the European Union. Here they are at the southern edge of their European range, which makes them unusual and highly vulnerable.'),
              T('Nelas medran os musgos que forman a turba (Sphagnum spp.) e a vexetación da uceira atlántica. Son refuxio de aves ligadas ao mato e zona de pasto do gando en extensivo, como os garranos.',
                'En ellas crecen los musgos que forman la turba (Sphagnum spp.) y la vegetación del brezal atlántico. Son refugio de aves ligadas al matorral y zona de pasto del ganado en extensivo, como los garranos.',
                'Peat-forming mosses (Sphagnum spp.) and Atlantic heath vegetation grow here. They shelter scrubland birds and are grazed by free-ranging livestock such as the local garrano ponies.')] },
        { h: T('Protexida dende 2023', 'Protegida desde 2023', 'Protected since 2023'),
          p: [T('A turbeira do Campo do Feno, de máis de 2 hectáreas, entrou en 2023 no Inventario de zonas húmidas de Galicia. Forma un continuo ecolóxico coas turbeiras próximas de Torroña.',
                'La turbera del Campo do Feno, de más de 2 hectáreas, entró en 2023 en el Inventario de zonas húmedas de Galicia. Forma un continuo ecológico con las turberas próximas de Torroña.',
                'The Campo do Feno bog, covering more than 2 hectares, was added to the Galician Wetlands Inventory in 2023. It forms an ecological continuum with the nearby Torroña bogs.'),
              T('As canles de drenaxe e as cárcavas que abre a erosión aceleran a perda de auga e de solo. Baixa o nivel freático e a turba queda ao descuberto: a materia orgánica oxídase e libera CO₂ e metano. Por iso é tan importante coidalas.',
                'Los canales de drenaje y las cárcavas que abre la erosión aceleran la pérdida de agua y de suelo. Baja el nivel freático y la turba queda al descubierto: la materia orgánica se oxida y libera CO₂ y metano. Por eso es tan importante cuidarlas.',
                'Drainage channels and erosion gullies speed up the loss of water and soil. The water table drops and the peat is exposed, so the organic matter oxidises and releases CO₂ and methane. That is why looking after them matters so much.')] },
        { f: [['e-turb-diques', 960, 638, T('Un dos diques de madeira na cárcava da turbeira do Campo da Pedra', 'Uno de los diques de madera en la cárcava de la turbera del Campo da Pedra', 'One of the wooden check dams in the Campo da Pedra bog gully')], ['e-turb-aereo-1', 917, 623, T('A cárcava vista dende o aire, cos diques xa instalados', 'La cárcava vista desde el aire, con los diques ya instalados', 'The gully from the air, with the dams in place')]],
          h: T('A restauración do Campo da Pedra (2025)', 'La restauración del Campo da Pedra (2025)', 'Restoring Campo da Pedra (2025)'),
          p: [T('En 2025 fíxose unha actuación integral nunha das turbeiras elevadas do Campo da Pedra. Cortáronse e retiráronse 1,8 ha de piñeiro (Pinus pinaster e P. radiata) da turbeira e das súas orlas, porque as árbores alteran o solo turboso e dan sombra á vexetación.',
                'En 2025 se hizo una actuación integral en una de las turberas elevadas del Campo da Pedra. Se cortaron y retiraron 1,8 ha de pino (Pinus pinaster y P. radiata) de la turbera y sus orlas, porque los árboles alteran el suelo turboso y dan sombra a la vegetación.',
                'In 2025 a full restoration was carried out on one of the raised bogs at Campo da Pedra. 1.8 ha of pine (Pinus pinaster and P. radiata) were felled and removed from the bog and its margins, because trees alter the peat soil and shade out the bog plants.'),
              T('Na cárcava, de 10,5 metros de longo e ata 1,75 de ancho, instaláronse tres diques feitos cos troncos da corta. Frean a auga e a erosión, elevan o nivel freático e volven humedecer a turbeira para que rexenere o Sphagnum.',
                'En la cárcava, de 10,5 metros de largo y hasta 1,75 de ancho, se instalaron tres diques hechos con los troncos de la corta. Frenan el agua y la erosión, elevan el nivel freático y vuelven a humedecer la turbera para que se regenere el Sphagnum.',
                'In the gully, 10.5 metres long and up to 1.75 wide, three dams were built from the felled trunks. They slow the water and the erosion, raise the water table and rewet the bog so the Sphagnum can grow back.'),
              T('Ademais, un peche de 0,13 ha deixa fóra o gando para que se recupere a vexetación do hábitat e, con ela, o solo, a retención de auga e a captura de carbono.',
                'Además, un cierre de 0,13 ha deja fuera al ganado para que se recupere la vegetación del hábitat y, con ella, el suelo, la retención de agua y la captura de carbono.',
                'A 0.13 ha fence also keeps livestock out so the habitat’s vegetation can recover, and with it the soil, water retention and carbon storage.')] },
        { f: [['e-turb-traballos-1', 960, 807, T('Cravando os postes dun dique', 'Clavando los postes de un dique', 'Driving in the posts for a dam')], ['e-turb-aereo-2', 924, 631, T('Outro tramo da cárcava, dende o dron', 'Otro tramo de la cárcava, desde el dron', 'Another stretch of the gully, seen from the drone')]],
          h: T('Ata 15 hectáreas de turbeira', 'Hasta 15 hectáreas de turbera', 'Up to 15 hectares of bog'),
          p: [T('A Comunidade de Montes traballa nestes humidais con proxectos como RURALtXA! e Montes Vivos. Retíranse os piñeiros e pés soltos que invaden a turbeira e secan o solo, e rózase o mato por manchas para favorecer a uceira húmida sen eliminar os refuxios das aves.',
                'La Comunidad de Montes trabaja en estos humedales con proyectos como RURALtXA! y Montes Vivos. Se retiran los pinos y pies sueltos que invaden la turbera y secan el suelo, y se desbroza el matorral por manchas para favorecer el brezal húmedo sin eliminar los refugios de las aves.',
                'The community works on these wetlands with projects such as RURALtXA! and Montes Vivos. Pines and stray trees that invade the bog and dry out the soil are removed, and scrub is cleared in patches to favour wet heath while keeping shelter for birds.'),
              T('O plan de xestión do monte quere estender a restauración das turbeiras e das súas uceiras ao Campo do Xunco, o Campo da Pedra, a Chan da Aciviñeira e A Cruz de Pau, ata acadar unhas 15 hectáreas.',
                'El plan de gestión del monte quiere extender la restauración de las turberas y sus brezales al Campo do Xunco, el Campo da Pedra, la Chan da Aciviñeira y A Cruz de Pau, hasta alcanzar unas 15 hectáreas.',
                'The forest management plan aims to extend the restoration of the bogs and their heaths to Campo do Xunco, Campo da Pedra, Chan da Aciviñeira and A Cruz de Pau, reaching around 15 hectares.'),
              T('Fontes e fotos: RURALtXA!, «Actuación para a restauración dunha turbeira elevada en Viladesuso» (24/11/2025), co apoio da CMVMC de Viladesuso. RURALtXA! conta co apoio da Fundación Biodiversidade (MITECO) no marco do PRTR, financiado pola Unión Europea – NextGenerationEU.',
                'Fuentes y fotos: RURALtXA!, «Actuación para a restauración dunha turbeira elevada en Viladesuso» (24/11/2025), con el apoyo de la CMVMC de Viladesuso. RURALtXA! cuenta con el apoyo de la Fundación Biodiversidad (MITECO) en el marco del PRTR, financiado por la Unión Europea – NextGenerationEU.',
                'Sources and photos: RURALtXA!, “Actuación para a restauración dunha turbeira elevada en Viladesuso” (24/11/2025), with the support of the Viladesuso community. RURALtXA! is supported by the Fundación Biodiversidad (MITECO) under Spain’s Recovery Plan (PRTR), funded by the European Union – NextGenerationEU.')] }
      ],
      links: [[T('A restauración da turbeira (RURALtXA!)', 'La restauración de la turbera (RURALtXA!)', 'The bog restoration (RURALtXA!)'), T('https://ruraltxa.com/gl/restauracion-turbeira-elevada-viladesuso/', 'https://ruraltxa.com/restauracion-turbera-elevada-viladesuso/', 'https://ruraltxa.com/restauracion-turbera-elevada-viladesuso/')], [T('Traballos de conservación no monte (RURALtXA!)', 'Trabajos de conservación en el monte (RURALtXA!)', 'Conservation work in the forest (RURALtXA!)'), 'https://ruraltxa.com/trabajos-conservacion-monte-viladesuso/'], [T('Atlas de Viladesuso (Montes Vivos, PDF)', 'Atlas de Viladesuso (Montes Vivos, PDF)', 'Viladesuso atlas (Montes Vivos, PDF)'), 'https://montesvivos.org/wp-content/uploads/atlas_viladesuso.pdf']],
      map: true },
    { id: 'sobreiras-do-faro', img: 'e-sobreiras.webp', soon: false,
      n: T('As Sobreiras do Faro', 'Las Sobreiras do Faro', 'The Sobreiras do Faro cork oaks'),
      s: T('O bosque mediterráneo máis occidental de Europa', 'El bosque mediterráneo más occidental de Europa', 'Europe’s westernmost Mediterranean woodland'),
      card: T('Primeiro Espazo Privado de Interese Natural de Galicia e formación senlleira.', 'Primer Espacio Privado de Interés Natural de Galicia y formación singular.', 'Galicia’s first Private Area of Natural Interest and a listed outstanding woodland.'),
      i: T('As Sobreiras do Faro conforman unha das formacións naturais máis salientables e mellor conservadas do municipio de Oia: o bosque de carácter mediterráneo máis occidental de Europa, nunha zona onde dominan as formacións típicas de clima oceánico.',
           'Las Sobreiras do Faro forman una de las formaciones naturales más destacadas y mejor conservadas del municipio de Oia: el bosque de carácter mediterráneo más occidental de Europa, en una zona donde dominan las formaciones típicas de clima oceánico.',
           'The Sobreiras do Faro are one of the most remarkable and best-preserved natural formations in the municipality of Oia: Europe’s westernmost woodland of Mediterranean character, in an area dominated by typically oceanic vegetation.'),
      facts: [
        [T('Superficie', 'Superficie', 'Area'), T('≈ 7 ha', '≈ 7 ha', '≈ 7 ha')],
        [T('Especie', 'Especie', 'Species'), 'Quercus suber'],
        [T('Hábitat UE', 'Hábitat UE', 'EU habitat'), '9330'],
        ['EPIN', T('2011 · o primeiro de Galicia', '2011 · el primero de Galicia', '2011 · Galicia’s first')],
        [T('Senlleira', 'Singular', 'Outstanding'), T('2017 · formación senlleira', '2017 · formación singular', '2017 · outstanding formation')],
        [T('Situación', 'Situación', 'Location'), T('Faro e Pousiño, canón do Broi', 'Faro y Pousiño, cañón del Broi', 'Faro and Pousiño, Broi gorge')]
      ],
      body: [
        { h: T('Unha singularidade bioxeográfica', 'Una singularidad biogeográfica', 'A biogeographical rarity'),
          p: [T('Os sobreirais, nome que reciben os bosques conformados por sobreiras, son moi escasos nas rexións de clima oceánico de Galicia, o que lle confire a este bosque unha notable singularidade bioxeográfica.',
                'Los alcornocales, nombre que reciben los bosques formados por alcornoques (sobreiras), son muy escasos en las regiones de clima oceánico de Galicia, lo que confiere a este bosque una notable singularidad biogeográfica.',
                'Cork-oak woods are very rare in the oceanic-climate regions of Galicia, which gives this woodland a remarkable biogeographical singularity.')] },
        { h: T('Protección e recoñecementos', 'Protección y reconocimientos', 'Protection and recognition'),
          p: [T('Situado nos montes da Comunidade de Montes Veciñais en Man Común de Viladesuso, foi declarado Espazo Privado de Interese Natural (EPIN) no ano 2011 pola Consellería de Medio Rural, converténdose no primeiro de Galicia.',
                'Situado en los montes de la Comunidad de Montes Vecinales en Mano Común de Viladesuso, fue declarado Espacio Privado de Interés Natural (EPIN) en 2011 por la Consellería de Medio Rural, convirtiéndose en el primero de Galicia.',
                'Located in the forest of the Viladesuso Community-Owned Commons, it was declared a Private Area of Natural Interest (EPIN) in 2011 by the Galician Department of Rural Affairs, the first in Galicia.'),
              T('Con posterioridade, no ano 2017, incluíuse no Catálogo galego de árbores senlleiras na categoría de formación senlleira.',
                'Posteriormente, en 2017, se incluyó en el Catálogo gallego de árboles singulares en la categoría de formación singular.',
                'Later, in 2017, it was added to the Galician Catalogue of Outstanding Trees as an outstanding formation.')] },
        { h: T('Onde está', 'Dónde está', 'Where it is'),
          p: [T('O sobreiral ten unha superficie aproximada de 7 hectáreas e forma parte da oferta turística natural do Concello de Oia, incluído na Ruta Máxica de Oia. Atópase na serra da Groba, nos montes denominados Faro e Pousiño, no canón do río Broi.',
                'El alcornocal tiene una superficie aproximada de 7 hectáreas y forma parte de la oferta turística natural del Concello de Oia, incluido en la Ruta Máxica de Oia. Se encuentra en la sierra de A Groba, en los montes denominados Faro y Pousiño, en el cañón del río Broi.',
                'The cork-oak wood covers about 7 hectares and is part of the natural attractions of the municipality of Oia, included in the Ruta Máxica de Oia. It lies in the Serra da Groba, on the hills known as Faro and Pousiño, in the gorge of the river Broi.'),
              T('A presenza de sobreiras na contorna está impresa na toponimia: o barrio máis próximo a elas recibe o nome de «O Sobral».',
                'La presencia de alcornoques en el entorno está impresa en la toponimia: el barrio más próximo recibe el nombre de «O Sobral».',
                'The cork oaks are written into local place names: the nearest hamlet is called “O Sobral”.')] },
        { h: T('Un monte con memoria', 'Un monte con memoria', 'A forest with a memory'),
          p: [T('Historicamente o monte foi aproveitado en común polos veciños da aldea para a obtención de esquilmo, leña e pasto. Onde hoxe están as Sobreiras do Faro foi outrora zona de pastoreo e de aproveitamento do estrume para estrar as cortes e obter o esterco necesario para fertilizar as leiras. A cortiza das sobreiras tamén era un produto demandado.',
                'Históricamente el monte fue aprovechado en común por los vecinos de la aldea para obtener esquilmo, leña y pasto. Donde hoy están las Sobreiras do Faro hubo antaño zona de pastoreo y de aprovechamiento del estrume (hojarasca y matorral) para cubrir el suelo de las cuadras y obtener el estiércol con el que fertilizar las fincas. El corcho de los alcornoques también era un producto demandado.',
                'Historically the villagers used the forest in common for litter, firewood and grazing. Where the Sobreiras do Faro stand today was once pasture, and the place where scrub was cut to bed the byres and make the manure that fertilised the fields. Cork from the trees was also in demand.'),
              T('Algúns dos veciños máis anciáns da aldea recordan uns poucos pés illados, pois xogaban ao agocho nas sobreiras máis vellas mentres o gando pacía.',
                'Algunos de los vecinos más ancianos de la aldea recuerdan unos pocos pies aislados: jugaban al escondite entre los alcornoques más viejos mientras el ganado pastaba.',
                'Some of the oldest villagers remember just a few scattered trees: they played hide-and-seek among the oldest cork oaks while the cattle grazed.'),
              T('A existencia destes exemplares, o abandono dos usos tradicionais, a escasa intervención humana e o paso do tempo deron orixe a unha formación natural cun marcado e excepcional carácter mediterráneo.',
                'La existencia de estos ejemplares, el abandono de los usos tradicionales, la escasa intervención humana y el paso del tiempo dieron origen a una formación natural de marcado y excepcional carácter mediterráneo.',
                'Those surviving trees, the end of traditional uses, little human intervention and the passage of time gave rise to a natural formation of marked and exceptional Mediterranean character.')] }
      ],
      gal: [
        ['es-bosque', 800, 530, T('O interior do sobreiral', 'El interior del alcornocal', 'Inside the cork-oak wood')],
        ['es-tronco', 600, 800, T('Tronco dunha sobreira cuberto de musgo', 'Tronco de un alcornoque cubierto de musgo', 'Moss-covered cork-oak trunk')],
        ['es-solpor', 600, 800, T('Unha sobreira na ladeira do monte', 'Un alcornoque en la ladera del monte', 'A cork oak on the hillside')],
        ['es-xilbarbeira', 800, 600, T('Xilbarbeira (Ruscus aculeatus) no sotobosque', 'Rusco (Ruscus aculeatus) en el sotobosque', 'Butcher’s broom (Ruscus aculeatus) in the understorey')],
        ['es-torbisco', 600, 800, T('Torbisco (Daphne gnidium)', 'Torvisco (Daphne gnidium)', 'Flax-leaved daphne (Daphne gnidium)')],
        ['es-sinais', 800, 600, T('Sinais da ruta: Sobreiras do Faro e O Sobral', 'Señales de la ruta: Sobreiras do Faro y O Sobral', 'Trail signs: Sobreiras do Faro and O Sobral')]
      ],
      video: { id: 'OKi-RBmsoZY', t: T('As Sobreiras do Faro', 'Las Sobreiras do Faro', 'The Sobreiras do Faro') },
      links: [[T('Ruta Máxica de Oia (Concello de Oia)', 'Ruta Mágica de Oia (Concello de Oia)', 'Ruta Máxica de Oia (Oia Council)'), T('https://guia.concellodeoia.es/gl/ruta-maxica-de-oia/resource/r/sobreiras-do-faro', 'https://guia.concellodeoia.es/es/ruta-magica-de-oia/resource/r/sobreiras-do-faro', 'https://guia.concellodeoia.es/en/oia-s-magic-route/resource/r/sobreiras-do-faro')]]
    },
    { id: 'habitats-de-interese-comunitario', img: 'g-uceiras.webp', soon: false,
      n: T('Hábitats naturais de interese comunitario', 'Hábitats naturales de interés comunitario', 'Natural habitats of Community interest'),
      s: T('Directiva Hábitats da Unión Europea', 'Directiva Hábitats de la Unión Europea', 'EU Habitats Directive'),
      card: T('Seis hábitats da Directiva Hábitats, dous deles prioritarios.', 'Seis hábitats de la Directiva Hábitats, dos de ellos prioritarios.', 'Six Habitats Directive habitats, two of them priority types.'),
      i: T('Os montes de Viladesuso contan cunha importante riqueza ambiental e paisaxística, na que destacan diversos hábitats naturais incluídos na Directiva Hábitats da Unión Europea, pola súa relevancia ecolóxica e polo interese que presentan para a conservación da biodiversidade.',
           'Los montes de Viladesuso cuentan con una importante riqueza ambiental y paisajística, en la que destacan diversos hábitats naturales incluidos en la Directiva Hábitats de la Unión Europea, por su relevancia ecológica y por su interés para la conservación de la biodiversidad.',
           'The Viladesuso hills hold a rich environmental and scenic heritage, notably several natural habitats listed in the EU Habitats Directive for their ecological importance and their value for biodiversity conservation.'),
      outro: T('En conxunto, estes hábitats constitúen un patrimonio natural de gran valor para a Comunidade de Montes de Viladesuso. A súa conservación resulta fundamental para protexer a biodiversidade local, manter o equilibrio ecolóxico, preservar os recursos naturais e garantir a continuidade destes ecosistemas para as xeracións futuras.',
               'En conjunto, estos hábitats constituyen un patrimonio natural de gran valor para la Comunidad de Montes de Viladesuso. Su conservación es fundamental para proteger la biodiversidad local, mantener el equilibrio ecológico, preservar los recursos naturales y garantizar la continuidad de estos ecosistemas para las generaciones futuras.',
               'Together, these habitats are a natural heritage of great value for the Viladesuso community. Conserving them is essential to protect local biodiversity, keep the ecological balance, preserve natural resources and ensure these ecosystems endure for future generations.'),
      hab: [
        { c: '9330', pr: false, n: T('Bosques de sobreiras', 'Alcornocales de Quercus suber', 'Quercus suber forests'),
          l: T('Formacións forestais dominadas polo Quercus suber, características de solos ácidos e climas de influencia oceánica, que contribúen á diversidade dos ecosistemas forestais e ofrecen refuxio e alimento a numerosas especies.',
               'Formaciones forestales dominadas por Quercus suber, características de suelos ácidos y climas de influencia oceánica, que contribuyen a la diversidad de los ecosistemas forestales y ofrecen refugio y alimento a numerosas especies.',
               'Woodland dominated by Quercus suber, typical of acid soils and oceanic-influenced climates, adding to the diversity of forest ecosystems and offering shelter and food to many species.'),
          def: T('Bosques mediterráneos de climas relativamente oceánicos e substratos ácidos dominados pola sobreira (Quercus suber).', 'Bosques mediterráneos de climas relativamente oceánicos y sustratos ácidos dominados por el alcornoque (Quercus suber).', 'Mediterranean forests of relatively oceanic climates and acid substrates, dominated by cork oak (Quercus suber).'),
          eco: T('Aparecen no cuadrante suroccidental, en Cataluña, en Levante e no noroeste peninsular, con manifestacións menores na cornixa cantábrica, no Sistema Ibérico e en Ceuta. Viven ata os 1000 m en climas suaves con precipitacións superiores a 600–800 mm e en solos silíceos. A sobreira chega a formar bosques densos, ricos e complexos, sobre todo nas áreas máis cálidas e húmidas, e tamén bosques mixtos con aciñeiras, carballos ou cerquiños.',
                 'Aparecen en el cuadrante suroccidental, en Cataluña, en Levante y en el noroeste peninsular, con manifestaciones menores en la cornisa cantábrica, en el Sistema Ibérico y en Ceuta. Viven hasta los 1000 m en climas suaves con precipitaciones superiores a 600–800 mm y en suelos silíceos. El alcornoque llega a formar bosques densos, ricos y complejos, sobre todo en las áreas más cálidas y húmedas, y también bosques mixtos con encinas, quejigos lusitanos o melojos.',
                 'Found in the south-west, Catalonia, the Levant and the north-west of the Peninsula, with smaller stands along the Cantabrian coast, the Iberian System and Ceuta. They grow up to 1000 m in mild climates with over 600–800 mm of rain, on siliceous soils. Cork oak can form dense, rich and complex forests, especially in the warmest, wettest areas, and mixed woods with holm, Lusitanian or Pyrenean oaks.'),
          flora: T('No estrato inferior: Arbutus unedo, Viburnum tinus, Phillyrea angustifolia, Laurus nobilis, Myrtus communis; trepadoras (Lonicera, Smilax), fentos (Asplenium onopteris, Pteridium aquilinum) e herbas nemorais. No mato de substitución, breixos (Erica scoparia, E. australis, E. umbellata, Calluna vulgaris), xaras e, nas zonas máis oceánicas, toxos (Ulex).',
                   'En el estrato inferior: Arbutus unedo, Viburnum tinus, Phillyrea angustifolia, Laurus nobilis, Myrtus communis; trepadoras (Lonicera, Smilax), helechos (Asplenium onopteris, Pteridium aquilinum) y hierbas nemorales. En el matorral de sustitución, brezos (Erica scoparia, E. australis, E. umbellata, Calluna vulgaris), cistáceas y, en las localidades más oceánicas, tojos (Ulex).',
                   'Understorey: Arbutus unedo, Viburnum tinus, Phillyrea angustifolia, Laurus nobilis, Myrtus communis; climbers (Lonicera, Smilax), ferns (Asplenium onopteris, Pteridium aquilinum) and woodland herbs. Replacement scrub has heaths (Erica scoparia, E. australis, E. umbellata, Calluna vulgaris), rockroses and, in the most oceanic sites, gorse (Ulex).'),
          fauna: T('A fauna do bosque mediterráneo é moi variada, con especies forestais como o gato bravo, o xabarín, o corzo, o rabilongo ou a pomba torcaz.', 'La fauna del bosque mediterráneo es muy variada, con especies forestales como el gato montés, el jabalí, el ciervo, el rabilargo o la paloma torcaz.', 'Mediterranean forest wildlife is very varied, with forest species such as wildcat, wild boar, deer, azure-winged magpie and woodpigeon.') },
        { c: '9230', pr: false, n: T('Carballeiras galaico-portuguesas', 'Robledales galaico-portugueses', 'Galician-Portuguese oak woods'),
          l: T('Bosques galaico-portugueses de carballos e rebolos, propios dos solos silíceos e representativos da vexetación autóctona galega. Teñen un importante valor ecolóxico pola súa composición vexetal e pola súa función na conservación dos solos e no mantemento da fauna asociada aos ecosistemas forestais.',
               'Bosques galaico-portugueses de robles y melojos, propios de suelos silíceos y representativos de la vegetación autóctona gallega. Tienen un importante valor ecológico por su composición vegetal y por su función en la conservación de los suelos y en el mantenimiento de la fauna asociada a los ecosistemas forestales.',
               'Galician-Portuguese woods of pedunculate and Pyrenean oak, typical of siliceous soils and representative of native Galician vegetation. They are ecologically valuable for their plant make-up and their role in protecting soils and sustaining forest wildlife.'),
          def: T('Bosques galaico-portugueses con Quercus robur e Quercus pyrenaica.', 'Bosques galaico-portugueses con Quercus robur y Quercus pyrenaica.', 'Galician-Portuguese forests with Quercus robur and Quercus pyrenaica.'),
          eco: T('Crecen sobre todo nos sistemas montañosos do cuadrante noroccidental da Península Ibérica, con menor representación noutras zonas silíceas do leste e do sur. Son bosques de substratos ácidos, substituídos a maior altitude por piñeirais, faiais ou matogueiras de montaña e, a menor altitude ou con menos choiva, por aciñeirais ou sobreirais.',
                 'Crecen sobre todo en los sistemas montañosos del cuadrante noroccidental de la Península Ibérica, con menor representación en otras zonas silíceas del este y del sur. Son bosques de sustratos ácidos, sustituidos a mayor altitud por pinares, hayedos o matorrales de montaña y, a menor altitud o con menos precipitación, por encinares o alcornocales.',
                 'They grow mainly in the mountains of the north-western Iberian Peninsula, with fewer stands in other siliceous areas of the east and south. They are forests of acid substrates, replaced higher up by pine, beech or mountain scrub and, lower down or with less rain, by holm-oak or cork-oak woods.'),
          flora: null, fauna: null },
        { c: '8230', pr: false, n: T('Rochedos silíceos con vexetación pioneira', 'Roquedos silíceos con vegetación pionera', 'Siliceous rock with pioneer vegetation'),
          l: T('Desenvólvense sobre afloramentos rochosos e pequenas superficies de solo pouco desenvolvido. Neles medran especies adaptadas a condicións de escasa dispoñibilidade de auga, como determinadas plantas crasas, musgos e liques, algunhas delas de especial interese bioxeográfico.',
               'Se desarrollan sobre afloramientos rocosos y pequeñas superficies de suelo poco desarrollado. En ellos crecen especies adaptadas a la escasez de agua, como determinadas plantas crasas, musgos y líquenes, algunas de especial interés biogeográfico.',
               'They develop on rock outcrops and small patches of thin soil, where species adapted to little water grow: certain succulents, mosses and lichens, some of special biogeographical interest.'),
          def: T('Repisas, chans e rochedos silíceos horizontais con solos incipientes, colonizados por vexetación dominada por plantas crasas perennes ou anuais (Sedo-Scleranthion, Sedo albi-Veronicion dillenii).', 'Repisas, rellanos y roquedos silíceos horizontales con suelos incipientes, colonizados por vegetación dominada por plantas crasas perennes o anuales (Sedo-Scleranthion, Sedo albi-Veronicion dillenii).', 'Siliceous ledges and flat rock with incipient soils, colonised by vegetation dominated by perennial or annual succulents (Sedo-Scleranthion, Sedo albi-Veronicion dillenii).'),
          eco: T('Distribúense por todos os sistemas montañosos silíceos da Península. Os solos, derivados da meteorización da rocha nai, reteñen pouca auga, e son colonizados por plantas resistentes á seca, crasas (acumulan auga nas follas) ou de pequeno porte (anuais e efémeras).', 'Se distribuyen por todos los sistemas montañosos silíceos de la Península. Los suelos, derivados de la meteorización de la roca madre, retienen poca agua, y son colonizados por plantas resistentes a la sequía, crasas (acumulan agua en sus hojas) o de pequeño porte (anuales y efímeras).', 'Found in all the siliceous mountain ranges of the Peninsula. Soils weathered from the bedrock hold little water and are colonised by drought-resistant plants, succulents (storing water in their leaves) or small annuals and ephemerals.'),
          flora: T('Especies dos xéneros Sempervivum e Sedum (S. anglicum, S. arenarium, S. brevifolium…), Silene rupestris, Scleranthus, gramíneas como Agrostis truncatula ou Aira praecox. No clima oceánico do noroeste levan endemismos de distribución moi restrinxida, como Sedum pruinatum, Thymus caespititius ou Centaurea corcubionensis. Son constantes os liques (Rhizocarpon, Ramalina) e os musgos (Polytrichum, Ceratodon).', 'Especies de los géneros Sempervivum y Sedum (S. anglicum, S. arenarium, S. brevifolium…), Silene rupestris, Scleranthus, gramíneas como Agrostis truncatula o Aira praecox. En el clima oceánico del noroeste llevan endemismos de distribución muy restringida, como Sedum pruinatum, Thymus caespititius o Centaurea corcubionensis. Son constantes los líquenes (Rhizocarpon, Ramalina) y los musgos (Polytrichum, Ceratodon).', 'Sempervivum and Sedum species (S. anglicum, S. arenarium, S. brevifolium…), Silene rupestris, Scleranthus, grasses such as Agrostis truncatula or Aira praecox. In the oceanic north-west they hold very localised endemics such as Sedum pruinatum, Thymus caespititius or Centaurea corcubionensis. Lichens (Rhizocarpon, Ramalina) and mosses (Polytrichum, Ceratodon) are constant.'),
          fauna: T('Non teñen fauna específica, máis alá da propia dos medios rochosos en xeral.', 'Carecen de fauna específica, más allá de la propia de los medios rupestres en general.', 'No specific fauna beyond that of rocky habitats in general.') },
        { c: '4030', pr: false, n: T('Breixeiras secas europeas', 'Brezales secos europeos', 'European dry heaths'),
          l: T('Formacións de matogueira caracterizadas pola presenza de breixos, toxos e outras especies arbustivas propias de solos ácidos.', 'Formaciones de matorral caracterizadas por la presencia de brezos, tojos y otras especies arbustivas propias de suelos ácidos.', 'Scrub formations of heather, gorse and other shrubs typical of acid soils.'),
          def: T('Breixeiras, xaral-breixeiras e breixeiras-toxais ibéricos de solos ácidos máis ou menos secos, dominados por especies de Erica, Calluna, Ulex, Cistus ou Stauracanthus.', 'Brezales, jaral-brezales y brezales-tojales ibéricos de suelos ácidos más o menos secos, dominados por especies de Erica, Calluna, Ulex, Cistus o Stauracanthus.', 'Iberian heaths, rockrose-heaths and heath-gorse of more or less dry acid soils, dominated by Erica, Calluna, Ulex, Cistus or Stauracanthus.'),
          eco: T('Crecen sobre todo en zonas de influencia atlántica do norte e oeste peninsular, dende o nivel do mar ata uns 1900 m, en solos sen carbonatos, a miúdo substituíndo faiais, carballeiras, piñeirais, sobreirais e aciñeirais.', 'Crecen sobre todo en zonas de influencia atlántica del norte y oeste peninsular, desde el nivel del mar hasta unos 1900 m, en suelos sin carbonatos, a menudo sustituyendo a hayedos, robledales, pinares, alcornocales y encinares.', 'Mainly in Atlantic-influenced areas of the north and west of the Peninsula, from sea level to about 1900 m, on carbonate-free soils, often replacing beech, oak, pine, cork-oak and holm-oak woods.'),
          flora: T('Formacións arbustivas, a miúdo densas, de talla media a baixa. As do noroeste levan Erica ciliaris e E. cinerea e toxos como Ulex europaeus, U. gallii ou U. minor, con elementos cántabro-atlánticos como Daboecia cantabrica ou Pterospartum tridentatum.', 'Formaciones arbustivas, a menudo densas, de talla media a baja. Las del noroeste llevan Erica ciliaris y E. cinerea y tojos como Ulex europaeus, U. gallii o U. minor, con elementos cántabro-atlánticos como Daboecia cantabrica o Pterospartum tridentatum.', 'Often dense, medium to low shrub formations. In the north-west they include Erica ciliaris and E. cinerea and gorses such as Ulex europaeus, U. gallii or U. minor, with Cantabrian-Atlantic elements like Daboecia cantabrica or Pterospartum tridentatum.'),
          fauna: T('Especies de mato e de medios abertos.', 'Especies de matorral y medios abiertos.', 'Scrub and open-country species.') },
        { c: '4020', pr: true, n: T('Breixeiras húmidas atlánticas', 'Brezales húmedos atlánticos', 'Atlantic wet heaths'),
          l: T('Hábitat prioritario asociado a solos húmidos ou con tendencia á formación de turba, no que destacan especies como Erica ciliaris e Erica tetralix.', 'Hábitat prioritario asociado a suelos húmedos o con tendencia a la formación de turba, en el que destacan especies como Erica ciliaris y Erica tetralix.', 'A priority habitat on wet or peat-forming soils, with species such as Erica ciliaris and Erica tetralix.'),
          def: T('Breixeiras húmidas atlánticas de zonas temperadas de Erica ciliaris e Erica tetralix: formacións hixrófilas dominadas por breixos sobre solos húmidos ou con tendencia turbosa.', 'Brezales húmedos atlánticos de zonas templadas de Erica ciliaris y Erica tetralix: formaciones higrófilas dominadas por brezos sobre suelos húmedos o con tendencia turbosa.', 'Temperate Atlantic wet heaths with Erica ciliaris and Erica tetralix: moisture-loving heath formations on wet or peaty soils.'),
          eco: T('Propias de substratos ácidos húmidos ou encharcados, máis frecuentes no cuadrante noroccidental e na cornixa cantábrica. Solos mal drenados, de climas frescos e húmidos, dende o nivel do mar ata os 2000 m. Forman mosaicos en ladeiras de pouca pendente ou depresións onde se acumula a auga, e en solos máis encharcados contactan coas turbeiras ácidas.', 'Propios de sustratos ácidos húmedos o encharcados, más frecuentes en el cuadrante noroccidental y la cornisa cantábrica. Suelos mal drenados, de climas frescos y húmedos, desde el nivel del mar hasta los 2000 m. Forman mosaicos en piedemontes de poca pendiente o depresiones donde se acumula el agua, y en suelos más encharcados contactan con las turberas ácidas.', 'On wet or waterlogged acid ground, most common in the north-west and along the Cantabrian coast. Poorly drained soils in cool, wet climates, from sea level to 2000 m. They form mosaics on gentle slopes or hollows where water gathers and, on wetter ground, meet acid bogs.'),
          flora: T('Dominadas case sempre pola queiruga de turbeira (Erica tetralix), a miúdo con E. ciliaris, Calluna vulgaris, xestas propias destes medios (Genista anglica, G. berberidea, G. micrantha) e outras plantas hidrófilas como Molinia caerulea ou Potentilla erecta.', 'Dominados casi siempre por el brezo de turbera (Erica tetralix), a menudo con E. ciliaris, Calluna vulgaris, genistas propias de estos medios (Genista anglica, G. berberidea, G. micrantha) y otras plantas hidrófilas como Molinia caerulea o Potentilla erecta.', 'Almost always dominated by cross-leaved heath (Erica tetralix), often with E. ciliaris, Calluna vulgaris, wetland Genista species (G. anglica, G. berberidea, G. micrantha) and other moisture-loving plants such as Molinia caerulea or Potentilla erecta.'),
          fauna: T('Unha especie típica é a lagarta vivípara (Zootoca vivipara).', 'Una especie típica es la lagartija de turbera (Zootoca vivipara).', 'A typical species is the viviparous lizard (Zootoca vivipara).') },
        { c: '7110', pr: true, n: T('Turbeiras altas activas', 'Turberas altas activas', 'Active raised bogs'),
          l: T('Hábitat prioritario pola súa singularidade e importancia ecolóxica. Estes ecosistemas húmidos caracterízanse pola acumulación progresiva de materia orgánica e pola presenza de brións do xénero Sphagnum, que desempeñan un papel fundamental na retención da auga e no funcionamento destes medios.', 'Hábitat prioritario por su singularidad e importancia ecológica. Estos ecosistemas húmedos se caracterizan por la acumulación progresiva de materia orgánica y la presencia de musgos del género Sphagnum, fundamentales en la retención del agua y en el funcionamiento de estos medios.', 'A priority habitat for its rarity and ecological importance. These wetlands build up organic matter over time and are shaped by Sphagnum mosses, key to holding water and to how they work.'),
          def: T('Humidais alimentados esencialmente pola choiva, nos que o nivel da auga está máis elevado que o nivel freático circundante. A acumulación de biomasa morta produce un abombamento do terreo.', 'Humedales alimentados esencialmente por la lluvia, en los que el nivel del agua está más elevado que el nivel freático circundante. La acumulación de biomasa muerta produce un abombamiento del terreno.', 'Wetlands fed essentially by rain, where the water level sits above the surrounding water table. Accumulated dead biomass makes the ground dome upwards.'),
          eco: T('Preséntanse sobre todo no territorio cántabro-atlántico e pirenaico. O esfagno crece polo ápice mentres a súa base morre; as partes mortas descompóñense con dificultade en condicións encharcadas e pobres en osíxeno e acumúlanse en forma de turba. Así a turbeira medra en altura e pode chegar a depender só da choiva.', 'Se presentan sobre todo en el territorio cántabro-atlántico y pirenaico. El esfagno crece por el ápice mientras su base muere; las partes muertas se descomponen con dificultad en condiciones anegadas y pobres en oxígeno y se acumulan en forma de turba. Así la turbera crece en altura y puede llegar a depender solo de la lluvia.', 'Mainly in the Cantabrian-Atlantic and Pyrenean regions. Sphagnum grows at the tip while its base dies; the dead parts barely decompose in waterlogged, oxygen-poor conditions and build up as peat, so the bog rises and can come to depend on rain alone.'),
          flora: T('Domina o xénero Sphagnum (S. capillifolium, S. subnitens, S. compactum…), con outros brións. Entre as plantas con flor hai insectívoras como Drosera, ciperáceas como Eriophorum angustifolium ou Carex e ericáceas como Erica tetralix.', 'Domina el género Sphagnum (S. capillifolium, S. subnitens, S. compactum…), con otros briófitos. Entre las plantas con flor hay insectívoras como Drosera, ciperáceas como Eriophorum angustifolium o Carex y ericáceas como Erica tetralix.', 'Sphagnum dominates (S. capillifolium, S. subnitens, S. compactum…) with other mosses. Flowering plants include insect-eating Drosera, sedges such as Eriophorum angustifolium or Carex, and heaths such as Erica tetralix.'),
          fauna: T('Organismos acuáticos que viven na turba (anfibios, insectos…), a miúdo especies de montaña e de distribución restrinxida.', 'Organismos acuáticos que viven en la turba (anfibios, insectos…), a menudo especies de montaña y de distribución restringida.', 'Aquatic organisms living in the peat (amphibians, insects…), often mountain species with restricted ranges.') }
      ] },
    { id: 'as-burras', img: 'e-burras.webp', pos: '50% 82%', soon: false,
      n: T('As burras', 'As burras', 'As burras'),
      s: T('Sistema tradicional de cabalos salvaxes', 'Sistema tradicional de caballos salvajes', 'Traditional wild-horse grazing system'),
      card: T('As greas de cabalos salvaxes da Groba, o morfotipo máis enxebre do poni galego.', 'Las manadas de caballos salvajes de A Groba, el morfotipo más genuino del poni gallego.', 'The wild-horse herds of A Groba, the most authentic type of Galician pony.'),
      i: T('A Serra da Groba ten como unha das súas características máis distintivas a presenza de greas de cabalos salvaxes. O morfotipo desta serra considérase o máis enxebre do poni galego.',
           'La Sierra de A Groba tiene como una de sus características más distintivas la presencia de manadas de caballos salvajes. El morfotipo de esta sierra se considera el más genuino del poni gallego.',
           'One of the most distinctive features of the Serra da Groba is its herds of wild horses. The type found in these hills is considered the most authentic form of the Galician pony.'),
      facts: [
        [T('Equino na serra', 'Equino en la sierra', 'Horses in the hills'), T('2.000–2.100 cabezas', '2.000–2.100 cabezas', '2,000–2,100 head')],
        [T('Bovino na serra', 'Bovino en la sierra', 'Cattle in the hills'), T('650–750 cabezas', '650–750 cabezas', '650–750 head')],
        [T('Caprino na serra', 'Caprino en la sierra', 'Goats in the hills'), T('200–250 cabezas', '200–250 cabezas', '200–250 head')],
        [T('En Viladesuso', 'En Viladesuso', 'In Viladesuso'), T('≈ 1/3 do total', '≈ 1/3 del total', '≈ 1/3 of the total')],
        [T('Peche para vacún', 'Cierre para vacuno', 'Fenced for cattle'), '7 ha'],
        [T('Proxecto', 'Proyecto', 'Project'), 'RUTALtXA!']
      ],
      body: [
        { h: T('Cabalos salvaxes da Groba', 'Caballos salvajes de A Groba', 'The wild horses of A Groba'),
          p: [T('Encóntranse testemuños gráficos destes cabalos, ou «burras» como son chamadas na zona, nos petróglifos da comarca, celebrándose desde antigo as tradicionais romarías «rapa das bestas», onde os cabalos baixan aos curros. Nas últimas décadas vénse producindo un abandono destas actividades tradicionais, mais continúa sendo importante o pastoreo extensivo (equino e bovino).',
                'Hay testimonios gráficos de estos caballos, o «burras» como se les llama en la zona, en los petroglifos de la comarca, y desde antiguo se celebran las tradicionales romerías de la «rapa das bestas», en las que los caballos bajan a los curros. En las últimas décadas se ha producido un abandono de estas actividades tradicionales, pero el pastoreo extensivo (equino y bovino) sigue siendo importante.',
                'These horses, known locally as “burras”, appear in the area’s rock carvings, and the traditional “rapa das bestas” festivals, when the horses are brought down to the corrals (curros), have been held since ancient times. These traditional activities have been declining in recent decades, but extensive grazing (horses and cattle) remains important.')] },
        { h: T('Pastoreo libre no monte veciñal', 'Pastoreo libre en el monte vecinal', 'Free grazing on the community forest'),
          p: [T('Na Serra da Groba pastorean unhas 2.000–2.100 cabezas de equino, unhas 650–750 cabezas de bovino e 200–250 cabezas de caprino. Do total, aproximadamente unha terceira parte pastorea no territorio veciñal de Viladesuso.',
                'En la Sierra de A Groba pastan unas 2.000–2.100 cabezas de equino, unas 650–750 de bovino y 200–250 de caprino. Del total, aproximadamente una tercera parte pasta en el territorio vecinal de Viladesuso.',
                'Some 2,000–2,100 horses, 650–750 cattle and 200–250 goats graze the Serra da Groba. Roughly a third of them graze on Viladesuso’s community land.'),
              T('Se ben a comunidade ten pechada unha superficie de 7 ha para un aproveitamento de vacún por un particular, e outra parcela é utilizada por unha asociación que traballa na recuperación e posta en valor de cabalos pura raza galega, no resto do monte veciñal permítese o pastoreo libre e considérase que a presenza dos animais é o mellor sistema para a prevención de incendios, tanto polo control da vexetación como pola presenza dos gandeiros.',
                'Aunque la comunidad tiene cerrada una superficie de 7 ha para el aprovechamiento de vacuno por parte de un particular, y otra parcela la utiliza una asociación que trabaja en la recuperación y puesta en valor de caballos de pura raza gallega, en el resto del monte vecinal se permite el pastoreo libre y se considera que la presencia de los animales es el mejor sistema de prevención de incendios, tanto por el control de la vegetación como por la presencia de los ganaderos.',
                'The community has fenced off 7 ha for cattle kept by a private farmer, and another plot is used by an association working to recover and promote purebred Galician horses. Across the rest of the community forest grazing is free, and the animals are considered the best way to prevent wildfires, both because they keep the vegetation down and because the herders are out on the hills.')] },
        { h: T('Proxecto RUTALtXA!', 'Proyecto RUTALtXA!', 'The RUTALtXA! project'),
          p: [T('A comunidade participa no proxecto RUTALtXA!, que pretende impulsar as actividades tradicionais vinculadas á conservación de hábitats, e que elaborou un plan de manexo conxunto para a Serra da Groba que mapeou os hábitats de turbeiras e queirogais no territorio da comunidade para propoñer actuacións orientadas a recuperar ou manter o estado de conservación favorábel destes hábitats.',
                'La comunidad participa en el proyecto RUTALtXA!, que busca impulsar las actividades tradicionales vinculadas a la conservación de hábitats. El proyecto elaboró un plan de manejo conjunto para la Sierra de A Groba que cartografió los hábitats de turberas y brezales en el territorio de la comunidad para proponer actuaciones orientadas a recuperar o mantener su estado de conservación favorable.',
                'The community takes part in the RUTALtXA! project, which promotes traditional activities linked to habitat conservation. The project drew up a joint management plan for the Serra da Groba, mapping the bog and heath habitats on the community’s land in order to propose measures to restore or maintain their favourable conservation status.')] }
      ],
      gal: [['e-burras-01', 1600, 1060, T('Burras pastando á luz da tardiña', 'Burras pastando con la luz de la tarde', 'Burras grazing in the late-afternoon light')]] }
  ];
  var HUB = { n: T('Patrimonio natural', 'Patrimonio natural', 'Natural heritage'),
    s: T('Patrimonio natural do monte veciñal', 'Patrimonio natural del monte vecinal', 'Natural heritage of the community forest'),
    i: T('Humidais, bosques e hábitats de interese comunitario do monte veciñal de Viladesuso: o que coidamos e por que é valioso.', 'Humedales, bosques y hábitats de interés comunitario del monte vecinal de Viladesuso: lo que cuidamos y por qué es valioso.', 'Wetlands, woodlands and habitats of Community interest in the Viladesuso community forest: what we look after, and why it matters.'),
    img: 'monte-1200.webp' };

  /* ---------- 2b. Patrimonio social (social/<slug>.html) ---------- */
  var SOCIAL = [
    { id: 'centro-cultural-de-viladesuso', img: 's-centro-cultural.webp', ph: 'photo',
      n: T('Centro Cultural de Viladesuso', 'Centro Cultural de Viladesuso', 'Viladesuso Cultural Centre'),
      s: T('Casa común da parroquia', 'Casa común de la parroquia', 'The parish’s shared home'),
      card: T('Asembleas, cultura, festas, formación e a Casa do Maior.', 'Asambleas, cultura, fiestas, formación y la Casa do Maior.', 'Assemblies, culture, celebrations, courses and the Casa do Maior.'),
      i: T('O Centro Cultural de Viladesuso é unha das principais infraestruturas de carácter social e comunitario da parroquia.',
           'El Centro Cultural de Viladesuso es una de las principales infraestructuras de carácter social y comunitario de la parroquia.',
           'The Viladesuso Cultural Centre is one of the parish’s main social and community facilities.'),
      facts: [
        [T('Construción', 'Construcción', 'Built'), T('dende arredor de 2000', 'desde alrededor de 2000', 'from around 2000')],
        [T('Iniciativa', 'Iniciativa', 'Initiative'), T('Comunidade de Montes', 'Comunidad de Montes', 'Community forest')],
        [T('Tipo', 'Tipo', 'Type'), T('Equipamento polivalente', 'Equipamiento polivalente', 'Multi-purpose facility')],
        [T('Acolle', 'Acoge', 'Houses'), 'Casa do Maior de Viladesuso'],
        [T('Coordenadas', 'Coordenadas', 'Coordinates'), '42.0353742, -8.8735933']
      ],
      links: [[T('Como chegar (Google Maps)', 'Cómo llegar (Google Maps)', 'Directions (Google Maps)'), 'https://www.google.com/maps/search/?api=1&query=42.0353742%2C-8.8735933']],
      body: [
        { h: T('Un espazo de referencia', 'Un espacio de referencia', 'A place for everyone'),
          p: [T('A súa construción comezou arredor do ano 2000, por iniciativa da Comunidade de Montes, coa finalidade de crear un espazo de referencia ao servizo da veciñanza e das diferentes entidades e colectivos parroquiais.',
                'Su construcción comenzó alrededor del año 2000, por iniciativa de la Comunidad de Montes, con la finalidad de crear un espacio de referencia al servicio del vecindario y de las diferentes entidades y colectivos parroquiales.',
                'Building began around 2000, on the initiative of the community forest, to create a reference space serving local residents and the parish’s various groups and associations.')] },
        { h: T('Moitos usos baixo un mesmo teito', 'Muchos usos bajo un mismo techo', 'Many uses under one roof'),
          p: [T('Dende a súa posta en funcionamento, o edificio foi adquirindo diferentes usos, converténdose nun equipamento polivalente destinado ao desenvolvemento da vida social, cultural e asociativa da parroquia. Entre as súas funcións destaca a celebración das asembleas e reunións das distintas entidades parroquiais, así como a organización de actos culturais, celebracións festivas e outras actividades de interese colectivo.',
                'Desde su puesta en funcionamiento, el edificio fue adquiriendo diferentes usos, convirtiéndose en un equipamiento polivalente destinado al desarrollo de la vida social, cultural y asociativa de la parroquia. Entre sus funciones destaca la celebración de las asambleas y reuniones de las distintas entidades parroquiales, así como la organización de actos culturales, celebraciones festivas y otras actividades de interés colectivo.',
                'Since it opened, the building has taken on many uses, becoming a multi-purpose facility for the parish’s social, cultural and community life. It hosts the assemblies and meetings of the parish’s organisations, as well as cultural events, celebrations and other activities of shared interest.'),
              T('Ademais, as instalacións acollen actividades físico-deportivas e de promoción da saúde, como as clases de pilates, así como diferentes accións formativas e cursos de diversa índole, contribuíndo á aprendizaxe, á participación e ao envellecemento activo da poboación.',
                'Además, las instalaciones acogen actividades físico-deportivas y de promoción de la salud, como las clases de pilates, así como diferentes acciones formativas y cursos de diversa índole, contribuyendo al aprendizaje, la participación y el envejecimiento activo de la población.',
                'Its rooms also host exercise and health activities such as pilates classes, and all kinds of training and courses, supporting learning, participation and active ageing.')] },
        { h: T('A Casa do Maior', 'La Casa do Maior', 'The Casa do Maior'),
          p: [T('Na actualidade, o Centro Cultural alberga tamén a Casa do Maior de Viladesuso, incorporando así unha nova función de carácter asistencial e social, orientada á atención e ao acompañamento das persoas maiores da parroquia.',
                'En la actualidad, el Centro Cultural alberga también la Casa do Maior de Viladesuso, incorporando así una nueva función de carácter asistencial y social, orientada a la atención y el acompañamiento de las personas mayores de la parroquia.',
                'Today the Cultural Centre is also home to the Casa do Maior de Viladesuso, adding a new care and social role focused on looking after and accompanying the parish’s older residents.')] },
        { h: T('Convivencia e participación', 'Convivencia y participación', 'Community and participation'),
          p: [T('Ao longo dos anos, o Centro Cultural consolidouse como un espazo fundamental para a convivencia, a participación cidadá e a dinamización social de Viladesuso. A súa versatilidade e diversidade de usos poñen de manifesto a importancia de contar con infraestruturas comunitarias que dean resposta ás necesidades da poboación e contribúan á mellora da súa calidade de vida.',
                'A lo largo de los años, el Centro Cultural se ha consolidado como un espacio fundamental para la convivencia, la participación ciudadana y la dinamización social de Viladesuso. Su versatilidad y diversidad de usos ponen de manifiesto la importancia de contar con infraestructuras comunitarias que respondan a las necesidades de la población y contribuyan a mejorar su calidad de vida.',
                'Over the years the Cultural Centre has become essential to community life, civic participation and social activity in Viladesuso. Its versatility shows how much shared facilities matter in meeting people’s needs and improving their quality of life.')] }
      ] },
    { id: 'area-de-lecer-o-cabezo', img: 's-cabezo.webp',
      n: T('Área de lecer O Cabezo', 'Área recreativa O Cabezo', 'O Cabezo leisure area'),
      s: T('Dun vertedoiro a un lugar de encontro', 'De un vertedero a un lugar de encuentro', 'From rubbish tip to meeting place'),
      card: T('Un antigo vertedoiro convertido en zona de lecer e festa da veciñanza.', 'Un antiguo vertedero convertido en zona de recreo y fiesta del vecindario.', 'A former tip turned into a place for leisure and local celebrations.'),
      i: T('A área de lecer O Cabezo é o resultado dunha iniciativa impulsada pola Comunidade de Montes, que decidiu recuperar e poñer en valor un dos antigos vertedoiros existentes na parroquia.',
           'El área recreativa O Cabezo es el resultado de una iniciativa impulsada por la Comunidad de Montes, que decidió recuperar y poner en valor uno de los antiguos vertederos existentes en la parroquia.',
           'O Cabezo leisure area is the result of an initiative by the community forest, which decided to reclaim and give new value to one of the parish’s old rubbish tips.'),
      facts: [
        [T('Superficie', 'Superficie', 'Area'), T('≈ 1.500 m²', '≈ 1.500 m²', '≈ 1,500 m²')],
        [T('Orixe', 'Origen', 'Origin'), T('Antigo vertedoiro recuperado', 'Antiguo vertedero recuperado', 'Reclaimed former tip')],
        [T('Equipamento', 'Equipamiento', 'Facilities'), T('Mesas de pedra, bancos, fonte e churrasqueiro', 'Mesas de piedra, bancos, fuente y parrilla', 'Stone tables, benches, fountain and barbecue')],
        [T('Festas', 'Fiestas', 'Celebrations'), T('San Xoán e eventos das asociacións', 'San Juan y eventos de las asociaciones', 'Saint John’s Eve and local association events')],
        [T('Coordenadas', 'Coordenadas', 'Coordinates'), '42.0423596, -8.882472']
      ],
      gal: [['g-cabezo-03', 1200, 578, T('A área de lecer O Cabezo, co Atlántico ao fondo', 'El área recreativa O Cabezo, con el Atlántico al fondo', 'O Cabezo leisure area, with the Atlantic beyond')],
        ['g-cabezo-01', 800, 361, T('Fogueira de San Xoán na Área de lecer O Cabezo', 'Hoguera de San Juan en el área recreativa O Cabezo', 'Saint John’s Eve bonfire at O Cabezo leisure area')],
        ['g-cabezo-02', 540, 1198, T('Música e festa veciñal baixo a árbore do Cabezo', 'Música y fiesta vecinal bajo el árbol de O Cabezo', 'Music and a neighbourhood party under the O Cabezo tree')]],
      links: [[T('Como chegar (Google Maps)', 'Cómo llegar (Google Maps)', 'Directions (Google Maps)'), 'https://www.google.com/maps/search/?api=1&query=42.0423596%2C-8.882472']],
      body: [
        { h: T('Unha segunda vida', 'Una segunda vida', 'A second life'),
          p: [T('A Comunidade transformou un espazo degradado e sen uso nunha zona de lecer e convivencia veciñal. Esta actuación permitiu darlle unha segunda vida a un terreo baldío, converténdoo nun espazo público destinado ao desfrute da veciñanza e á celebración de actividades sociais e culturais.',
                'La Comunidad transformó un espacio degradado y sin uso en una zona de recreo y convivencia vecinal. Esta actuación permitió dar una segunda vida a un terreno baldío, convirtiéndolo en un espacio público destinado al disfrute del vecindario y a la celebración de actividades sociales y culturales.',
                'The community turned a degraded, unused site into a place for leisure and neighbourly life. The project gave waste ground a second life as a public space for residents to enjoy and for social and cultural activities.')] },
        { h: T('Para estar ao aire libre', 'Para estar al aire libre', 'Made for the outdoors'),
          p: [T('O espazo conta cunha superficie aproximada de 1.500 m² e está acondicionado con diferentes elementos que facilitan o seu aproveitamento, entre os que destacan mesas de pedra, bancos, fonte con auga potable e un churrasqueiro. Estas instalacións permiten o seu uso como zona de descanso, xuntanza e celebración de encontros ao aire libre.',
                'El espacio cuenta con una superficie aproximada de 1.500 m² y está acondicionado con diferentes elementos que facilitan su aprovechamiento, entre los que destacan mesas de piedra, bancos, fuente con agua potable y una parrilla. Estas instalaciones permiten su uso como zona de descanso, reunión y celebración de encuentros al aire libre.',
                'The area covers about 1,500 m² and is fitted out with stone tables, benches, a drinking-water fountain and a barbecue, making it a place to rest, meet and hold outdoor gatherings.')] },
        { h: T('Lugar de festa', 'Lugar de fiesta', 'A place to celebrate'),
          p: [T('O Cabezo é un lugar de referencia para a vida social da parroquia. Durante un tempo acolleu a celebración da Festa do Comuneiro, converténdose nun punto de encontro da veciñanza e nun símbolo da actividade comunitaria promovida pola Comunidade de Montes. Na actualidade continúa mantendo esta función como espazo de convivencia, acollendo celebracións como a festa de San Xoán e diferentes eventos organizados polas asociacións da parroquia.',
                'O Cabezo es un lugar de referencia para la vida social de la parroquia. Durante un tiempo acogió la celebración de la Festa do Comuneiro, convirtiéndose en un punto de encuentro del vecindario y en un símbolo de la actividad comunitaria promovida por la Comunidad de Montes. En la actualidad sigue manteniendo esta función como espacio de convivencia, acogiendo celebraciones como la fiesta de San Juan y diferentes eventos organizados por las asociaciones de la parroquia.',
                'O Cabezo is a landmark of parish social life. For a time it hosted the Festa do Comuneiro (Commoners’ Day), becoming a meeting point for residents and a symbol of the community forest’s work. It still plays that role today, hosting Saint John’s Eve celebrations and events organised by local associations.')] }
      ] },
    { id: 'presa-de-regadio-dos-preans', img: 's-preans.webp',
      n: T('Presa de regadío dos Preáns', 'Presa de riego de Os Preáns', 'Os Preáns irrigation dam'),
      s: T('Auga para as terras de cultivo', 'Agua para las tierras de cultivo', 'Water for the farmland'),
      card: T('A vella «Presa de rego de auga», reformada pola Comunidade nos anos 90 para o regadío.', 'La antigua «Presa de rego de auga», reformada por la Comunidad en los años 90 para el riego.', 'The old “Presa de rego de auga”, renovated by the community in the 1990s for irrigation.'),
      i: T('A presa dos Preáns xa existía: era coñecida como a «Presa de rego de auga». Durante a década dos anos 90, a Comunidade de Montes promoveu a súa reforma, que aumentou a capacidade da presa e mellorou as conexións e o caudal dos regos.',
           'La presa de Os Preáns ya existía: se la conocía como la «Presa de rego de auga» (presa de riego). Durante la década de los años 90, la Comunidad de Montes promovió su reforma, que aumentó la capacidad de la presa y mejoró las conexiones y el caudal de los regueros.',
           'The Os Preáns dam was already there, known as the “Presa de rego de auga” (irrigation water dam). In the 1990s the community forest promoted its renovation, which increased the dam’s capacity and improved the connections and flow of the irrigation channels.'),
      facts: [
        [T('Nome antigo', 'Nombre antiguo', 'Former name'), 'Presa de rego de auga'],
        [T('Reforma', 'Reforma', 'Renovated'), T('Década de 1990', 'Década de 1990', '1990s')],
        [T('Iniciativa', 'Iniciativa', 'Initiative'), T('Comunidade de Montes', 'Comunidad de Montes', 'Community forest')],
        [T('Uso', 'Uso', 'Use'), T('Regadío das terras agrícolas', 'Riego de las tierras agrícolas', 'Irrigating farmland')]
      ],
      body: [
        { h: T('Almacenar e repartir a auga', 'Almacenar y repartir el agua', 'Storing and supplying water'),
          p: [T('A reforma tivo como obxectivo mellorar o sistema de almacenamento e abastecemento de auga destinado ao regadío das terras agrícolas da parroquia: aumentouse a capacidade da presa e melloráronse as conexións e o caudal dos regos.',
                'La reforma tuvo como objetivo mejorar el sistema de almacenamiento y abastecimiento de agua destinado al riego de las tierras agrícolas de la parroquia: se aumentó la capacidad de la presa y se mejoraron las conexiones y el caudal de los regueros.',
                'The renovation set out to improve the parish’s system for storing and supplying water to irrigate its farmland: the dam’s capacity was increased and the connections and flow of the irrigation channels were improved.')] },
        { h: T('Ao servizo do campo', 'Al servicio del campo', 'Serving the fields'),
          p: [T('A súa reforma respondeu á necesidade de dispoñer dun recurso hídrico que permitise mellorar as condicións para o desenvolvemento das actividades agrícolas, facilitando o acceso á auga para o regadío e contribuíndo ao aproveitamento dos terreos de cultivo da parroquia.',
                'Su reforma respondió a la necesidad de disponer de un recurso hídrico que permitiese mejorar las condiciones para el desarrollo de las actividades agrícolas, facilitando el acceso al agua para el riego y contribuyendo al aprovechamiento de los terrenos de cultivo de la parroquia.',
                'The renovation met the need for a water supply that would improve conditions for farming, making irrigation water available and helping the parish make the most of its cropland.')] }
      ] }
  ];
  var HUB_S = { n: T('Patrimonio social', 'Patrimonio social', 'Social heritage'),
    s: T('Construído pola veciñanza comuneira', 'Construido por el vecindario comunero', 'Built by the commoners'),
    i: T('A Comunidade de Montes de Viladesuso foi creando e desenvolvendo ao longo do tempo un patrimonio social propio, froito do esforzo colectivo, do traballo e do compromiso da veciñanza comuneira: infraestruturas e espazos de uso común construídos e acondicionados pola propia Comunidade para dar resposta ás necesidades sociais, culturais e comunitarias da parroquia.',
         'La Comunidad de Montes de Viladesuso ha ido creando y desarrollando a lo largo del tiempo un patrimonio social propio, fruto del esfuerzo colectivo, del trabajo y del compromiso del vecindario comunero: infraestructuras y espacios de uso común construidos y acondicionados por la propia Comunidad para responder a las necesidades sociales, culturales y comunitarias de la parroquia.',
         'Over time, the Viladesuso community forest has built up its own social heritage through the collective effort, work and commitment of its commoners: shared facilities and spaces built and fitted out by the community itself to meet the parish’s social, cultural and community needs.'),
    img: 'aldea.webp' };
  /* ---------- 2c. Patrimonio cultural (cultura/<slug>.html) ---------- */
  var CULT = [
    { id: 'pedra-do-acordo', img: 'r-acordo.webp',
      n: T('Pedra do Acordo', 'Pedra do Acordo', 'Pedra do Acordo'),
      s: T('Onde a xente se reunía para decidir', 'Donde la gente se reunía para decidir', 'Where people gathered to decide'),
      card: T('No lindeiro de Baiona e Oia, onde se xuntan Viladesuso, Burgueira e Belesar.', 'En el límite de Baiona y Oia, donde se juntan Viladesuso, Burgueira y Belesar.', 'On the Baiona–Oia boundary, where Viladesuso, Burgueira and Belesar meet.'),
      i: T('Un lugar no que, en tempos non moi recuados, a xente reuníase para decidir sobre os temas que lles atinxían e aprobar ou rexeitar propostas e accións.',
           'Un lugar en el que, en tiempos no muy lejanos, la gente se reunía para decidir sobre los asuntos que les concernían y aprobar o rechazar propuestas y acciones.',
           'A place where, not so long ago, people met to decide on the matters that concerned them and to approve or reject proposals and actions.'),
      facts: [
        [T('Lindeiro', 'Límite', 'Boundary'), T('Concellos de Baiona e Oia', 'Concellos de Baiona y Oia', 'Baiona and Oia municipalities')],
        [T('Parroquias', 'Parroquias', 'Parishes'), 'Viladesuso, Burgueira, Belesar'],
        [T('Preto', 'Cerca', 'Nearby'), 'Mougás'],
        [T('Ao leste', 'Al este', 'To the east'), T('Monte Foral da Groba', 'Monte Foral da Groba', 'Foral da Groba forest')]
      ],
      body: [
        { h: T('Un lugar de encontro', 'Un lugar de encuentro', 'A meeting place'),
          p: [T('A Pedra do Acordo é un lugar situado no lindeiro dos concellos de Baiona e Oia, no que se xuntan as parroquias de Viladesuso, Burgueira e Belesar, coa de Mougás moi preto.',
                'La Pedra do Acordo es un lugar situado en el límite de los concellos de Baiona y Oia, en el que se juntan las parroquias de Viladesuso, Burgueira y Belesar, con la de Mougás muy cerca.',
                'The Pedra do Acordo lies on the boundary between the Baiona and Oia municipalities, where the parishes of Viladesuso, Burgueira and Belesar meet, with Mougás close by.')] },
        { h: T('Arredor da pedra', 'Alrededor de la piedra', 'Around the stone'),
          p: [T('Ten a uns metros ao leste o monte Foral da Groba e A Cruz de Pau polo sur; polo noroeste, A Chan da Acibiñeira, e polo poñente, Os Campos da Pedra.',
                'Tiene a unos metros al este el monte Foral da Groba y A Cruz de Pau por el sur; por el noroeste, A Chan da Acibiñeira, y por el poniente, Os Campos da Pedra.',
                'A few metres to the east lies the Foral da Groba forest, with A Cruz de Pau to the south; to the north-west, A Chan da Acibiñeira, and to the west, Os Campos da Pedra.')] }
      ],
      links: [[T('Ruta na Groba', 'Ruta en A Groba', 'A Groba trail'), '../rutas/ruta-na-groba.html'], [T('Toponimia do monte', 'Toponimia del monte', 'Forest place names'), 'toponimia-do-monte.html']] },
    { id: 'mamoa-da-cruz-de-pau', img: 'r-mamoa.webp',
      n: T('Mámoa da Cruz de Pau', 'Mámoa da Cruz de Pau', 'Cruz de Pau burial mound'),
      s: T('Túmulo funerario neolítico', 'Túmulo funerario neolítico', 'A Neolithic burial mound'),
      card: T('Túmulo neolítico de 13,90 × 15,60 m, con cinco ortostatos visibles e unha pedra con coviñas.', 'Túmulo neolítico de 13,90 × 15,60 m, con cinco ortostatos visibles y una piedra con cazoletas.', 'Neolithic mound 13.90 × 15.60 m, with five visible orthostats and a cup-marked stone.'),
      i: T('Segundo a documentación do servizo de patrimonio cultural de Pontevedra, trátase dun túmulo funerario que se atopa no alto dun pequeno outeiro, case no inicio da caída.',
           'Según la documentación del servicio de patrimonio cultural de Pontevedra, se trata de un túmulo funerario que se encuentra en lo alto de un pequeño otero, casi al inicio de la pendiente.',
           'According to the records of the Pontevedra cultural heritage service, it is a burial mound on top of a small knoll, right where the slope begins.'),
      facts: [
        [T('Cronoloxía', 'Cronología', 'Period'), T('Neolítico', 'Neolítico', 'Neolithic')],
        [T('Eixes', 'Ejes', 'Axes'), T('N-S 13,90 m · E-O 15,60 m', 'N-S 13,90 m · E-O 15,60 m', 'N–S 13.90 m · E–W 15.60 m')],
        [T('Altura', 'Altura', 'Height'), T('≈ 0,90 m', '≈ 0,90 m', '≈ 0.90 m')],
        [T('Ortostatos visibles', 'Ortostatos visibles', 'Visible orthostats'), '5'],
        [T('Protección', 'Protección', 'Protection'), T('Franxa de 40 m', 'Franja de 40 m', '40 m buffer')]
      ],
      body: [
        { h: T('Como é', 'Cómo es', 'What it looks like'),
          p: [T('Mide 13,90 m no eixe norte-sur e 15,60 m no leste-oeste, cunha altura aproximada de 0,90 m. No centro aprécianse unha depresión de 1,70 m no eixe N-S e 2,90 m no E-O, cunha profundidade de 0,20 m. Semella algo estendida pola parte leste.',
                'Mide 13,90 m en el eje norte-sur y 15,60 m en el este-oeste, con una altura aproximada de 0,90 m. En el centro se aprecia una depresión de 1,70 m en el eje N-S y 2,90 m en el E-O, con una profundidad de 0,20 m. Parece algo extendida por la parte este.',
                'It measures 13.90 m north–south and 15.60 m east–west, and is about 0.90 m high. In the centre there is a hollow 1.70 m N–S by 2.90 m E–W and 0.20 m deep. It seems somewhat spread out on its eastern side.'),
              T('Son visibles cinco ortostatos e, nas proximidades, tres grandes pedras desprazadas que poderían pertencer ao túmulo. Pola gran cantidade de pedras de pequeno e mediano tamaño pódese deducir a presenza de coiraza.',
                'Son visibles cinco ortostatos y, en las proximidades, tres grandes piedras desplazadas que podrían pertenecer al túmulo. Por la gran cantidad de piedras de pequeño y mediano tamaño se puede deducir la presencia de coraza.',
                'Five orthostats are visible, and three large displaced stones nearby may belong to the mound. The many small and medium stones suggest a stone cairn covering.'),
              T('A 5 m en dirección oeste, sobre unha pedra exenta, son visibles cinco coviñas. Catalógase como túmulo funerario indeterminado, de adscrición neolítica (folla 261 do 1:50.000; cuadrícula 261-31 do 1:10.000).',
                'A 5 m en dirección oeste, sobre una piedra exenta, son visibles cinco cazoletas. Se cataloga como túmulo funerario indeterminado, de adscripción neolítica (hoja 261 del 1:50.000; cuadrícula 261-31 del 1:10.000).',
                'Five metres to the west, five cup marks can be seen on a free-standing stone. It is catalogued as an undetermined burial mound of Neolithic date (sheet 261 at 1:50,000; grid square 261-31 at 1:10,000).')] },
        { h: T('Protexela desde a xestión forestal', 'Protegerla desde la gestión forestal', 'Protecting it through forest management'),
          p: [T('Dada a súa situación e a vexetación que a rodea, establécese unha franxa perimetral de protección de 40 m dende o xacemento (cantóns e mouteiras 004 e 005, con obxectivo protector). Nestes rodais eliminouse a masa arborada de Pinus pinaster no ano 2020, evitando en anos posteriores o rebrote, para manter a zona libre de vexetación.',
                'Dada su situación y la vegetación que la rodea, se establece una franja perimetral de protección de 40 m desde el yacimiento (cantones y mouteiras 004 y 005, con objetivo protector). En estos rodales se eliminó la masa arbolada de Pinus pinaster en el año 2020, evitando en años posteriores el rebrote, para mantener la zona libre de vegetación.',
                'Given its location and the surrounding vegetation, a 40 m protective buffer was set around the site (stands 004 and 005, managed for protection). The maritime pines (Pinus pinaster) in these stands were removed in 2020, and regrowth is prevented to keep the area clear.')] }
      ],
      links: [[T('Ruta na Groba', 'Ruta en A Groba', 'A Groba trail'), '../rutas/ruta-na-groba.html']] },
    { id: 'castro-cano-dos-mouros', img: 'r-castro.webp',
      n: T('Castro do Cano dos Mouros', 'Castro do Cano dos Mouros', 'Cano dos Mouros hillfort'),
      s: T('Un poboado da Idade do Ferro sobre o val de Viladesuso', 'Un poblado de la Edad del Hierro sobre el valle de Viladesuso', 'An Iron Age village above the Viladesuso valley'),
      card: T('Poboado da Idade do Ferro con polo menos 16 cabanas, investigado por primeira vez en 2023. E a lenda do Rei Sol.', 'Poblado de la Edad del Hierro con al menos 16 cabañas, investigado por primera vez en 2023. Y la leyenda del Rey Sol.', 'An Iron Age village with at least 16 huts, first investigated in 2023. And the legend of the Sun King.'),
      i: T('O Castro do Cano dos Mouros, tamén coñecido como Coto dos Mouros, é un poboado fortificado da Idade do Ferro no monte veciñal de Viladesuso. Ata 2023 ninguén escavara nel. A campaña arqueolóxica dese ano permitiu ver por primeira vez como era por dentro e cando se habitou.',
           'El Castro do Cano dos Mouros, también conocido como Coto dos Mouros, es un poblado fortificado de la Edad del Hierro en el monte vecinal de Viladesuso. Hasta 2023 nadie había excavado en él. La campaña arqueológica de ese año permitió ver por primera vez cómo era por dentro y cuándo se habitó.',
           'The Cano dos Mouros hillfort, also known locally as Coto dos Mouros, is a fortified Iron Age village in the Viladesuso community forest. Until 2023 no one had ever excavated it. That year’s fieldwork gave the first look at what it was like inside and when people lived there.'),
      facts: [
        [T('Tipo', 'Tipo', 'Type'), T('Poboado fortificado', 'Poblado fortificado', 'Fortified village')],
        [T('Época', 'Época', 'Period'), T('Idade do Ferro', 'Edad del Hierro', 'Iron Age')],
        [T('Dimensións', 'Dimensiones', 'Size'), T('170 × 110 m con foxos', '170 × 110 m con fosos', '170 × 110 m incl. ditches')],
        [T('Cabanas', 'Cabañas', 'Huts'), T('Polo menos 16', 'Al menos 16', 'At least 16')],
        [T('Escavación', 'Excavación', 'Fieldwork'), '2023–2024'],
        [T('Inventario', 'Inventario', 'Record no.'), 'GA36036008']
      ],
      body: [
        { f: [['pc-castro-plano', 916, 830, T('Estruturas visibles: recinto principal (verde), murallas (vermello), terrazas (azul), foxos (gris) e posible acceso orixinal (liña de puntos)', 'Estructuras visibles: recinto principal (verde), murallas (rojo), terrazas (azul), fosos (gris) y posible acceso original (línea de puntos)', 'Visible features: main enclosure (green), walls (red), terraces (blue), ditches (grey) and possible original entrance (dotted line)')], ['pc-castro-muralla', 916, 611, T('Restos da muralla do recinto principal no seu tramo norte', 'Restos de la muralla del recinto principal en su tramo norte', 'Remains of the main enclosure wall on its north side')]],
          h: T('Dous recintos sobre a rocha', 'Dos recintos sobre la roca', 'Two enclosures on the rock'),
          p: [T('O castro aproveita dous afloramentos rochosos. Apoiado no máis alto está o recinto principal, con forma de ril, defendido ao oeste e ao norte por unha muralla de pedra seca que por dentro chega en algún punto aos 3 metros de altura. Ao leste basta a forte pendente da ladeira.',
                'El castro aprovecha dos afloramientos rocosos. Apoyado en el más alto está el recinto principal, con forma de riñón, defendido al oeste y al norte por una muralla de piedra seca que por dentro llega en algún punto a los 3 metros de altura. Al este basta la fuerte pendiente de la ladera.',
                'The hillfort makes use of two rock outcrops. Against the higher one sits the kidney-shaped main enclosure, defended to the west and north by a dry-stone wall that reaches 3 metres high on the inside at one point. To the east, the steep slope is defence enough.'),
              T('Aos seus pés, polo suroeste, esténdese unha segunda terraza de ata 35 por 80 metros. Un foxo rodea o conxunto ladeira arriba, e unha rampla polo lado norte, quizais a entrada orixinal, leva aos dous espazos. O espazo habitable non pasa moito dos 3.000 m².',
                'A sus pies, por el suroeste, se extiende una segunda terraza de hasta 35 por 80 metros. Un foso rodea el conjunto ladera arriba, y una rampa por el lado norte, quizá la entrada original, lleva a los dos espacios. El espacio habitable no pasa mucho de los 3.000 m².',
                'Below it to the south-west lies a second terrace up to 35 by 80 metres. A ditch rings the site on the uphill side, and a ramp on the north side, perhaps the original entrance, leads to both areas. The living space is no more than about 3,000 m².'),
              T('A estrada local do lado norte cortou o perímetro exterior das murallas e o extremo do foxo. Hoxe o recinto principal é pasto do gando en semiliberdade, que o mantén limpo.',
                'La carretera local del lado norte cortó el perímetro exterior de las murallas y el extremo del foso. Hoy el recinto principal es pasto del ganado en semilibertad, que lo mantiene limpio.',
                'The local road on the north side cut through the outer edge of the walls and the end of the ditch. Today the main enclosure is grazed by free-roaming livestock, which keep it clear.')] },
        { f: [['pc-castro-visibilidade', 909, 960, T('O que se ve dende o Cano dos Mouros (en vermello, o que queda fóra da vista)', 'Lo que se ve desde el Cano dos Mouros (en rojo, lo que queda fuera de la vista)', 'What can be seen from Cano dos Mouros (red areas are out of sight)')], ['pc-castro-val', 916, 611, T('O val de Viladesuso dende o castro', 'El valle de Viladesuso desde el castro', 'The Viladesuso valley from the hillfort')]],
          h: T('Unha atalaia sobre a costa', 'Una atalaya sobre la costa', 'A lookout over the coast'),
          p: [T('A costa de Oia foi na Antigüidade a principal vía de chegada a Galicia por mar dende o sur, e controlar os seus poucos portos era clave. Entre o Cano dos Mouros e os outros dous castros de altura da serra da Groba, Cabeciña e Chavella, vixíanse os 15 km de costa de Oia e os vales que soben cara ao interior.',
                'La costa de Oia fue en la Antigüedad la principal vía de llegada a Galicia por mar desde el sur, y controlar sus pocos puertos era clave. Entre el Cano dos Mouros y los otros dos castros de altura de la sierra de A Groba, Cabeciña y Chavella, se vigilaban los 15 km de costa de Oia y los valles que suben hacia el interior.',
                'In ancient times the Oia coast was the main sea route into Galicia from the south, and controlling its few harbours was vital. Together with the other two hilltop forts of the Serra da Groba, Cabeciña and Chavella, Cano dos Mouros kept watch over Oia’s 15 km of coastline and the valleys leading inland.'),
              T('O Cano dos Mouros pecha ese sistema: domina o val de Viladesuso e o curso medio e alto do río Mougás, e ten o porto de Senín a 1 km. Dende alí o horizonte do océano vese ata 66 km.',
                'El Cano dos Mouros cierra ese sistema: domina el valle de Viladesuso y el curso medio y alto del río Mougás, y tiene el puerto de Senín a 1 km. Desde allí el horizonte del océano se ve hasta 66 km.',
                'Cano dos Mouros completes that network: it overlooks the Viladesuso valley and the middle and upper Mougás river, with Porto Senín just 1 km away. From there the ocean horizon is visible up to 66 km out.')] },
        { f: [['pc-castro-ortofoto', 587, 960, T('Foto aérea de detalle tomada co dron', 'Foto aérea de detalle tomada con el dron', 'Detailed aerial photo taken by drone')], ['pc-castro-foxo-lidar', 914, 960, T('O LiDAR: as frechas sinalan o posible foxo que prolonga o do castro', 'El LiDAR: las flechas señalan el posible foso que prolonga el del castro', 'The LiDAR model: arrows mark the possible ditch extending the hillfort’s own')]],
          h: T('A campaña de 2023', 'La campaña de 2023', 'The 2023 fieldwork'),
          p: [T('A única intervención anterior fora unha limpeza de vexetación baixo control arqueolóxico en 2015. En setembro e outubro de 2023, e en febreiro de 2024, unha equipa dirixida por Carlos Otero Vilariño, con César Parcero Oubiña, traballou no castro grazas a un convenio entre a Deputación de Pontevedra e o CSIC.',
                'La única intervención anterior había sido una limpieza de vegetación bajo control arqueológico en 2015. En septiembre y octubre de 2023, y en febrero de 2024, un equipo dirigido por Carlos Otero Vilariño, con César Parcero Oubiña, trabajó en el castro gracias a un convenio entre la Diputación de Pontevedra y el CSIC.',
                'The only earlier work had been vegetation clearance under archaeological supervision in 2015. In September and October 2023, and February 2024, a team led by Carlos Otero Vilariño, with César Parcero Oubiña, worked on the site under an agreement between Pontevedra Provincial Council and the CSIC.'),
              T('Traballaron en tres pasos: un voo de dron con LiDAR e fotogrametría para cartografar o castro e o seu contorno, unha prospección xeofísica co gradiómetro no recinto principal e, por último, unha sondaxe de 4 × 2 metros no punto máis prometedor.',
                'Trabajaron en tres pasos: un vuelo de dron con LiDAR y fotogrametría para cartografiar el castro y su entorno, una prospección geofísica con gradiómetro en el recinto principal y, por último, un sondeo de 4 × 2 metros en el punto más prometedor.',
                'They worked in three steps: a drone survey with LiDAR and photogrammetry to map the hillfort and its surroundings, a gradiometer survey of the main enclosure and, finally, a 4 × 2 metre test pit at the most promising spot.'),
              T('O LiDAR revelou ademais un posible foxo descoñecido de ata 3 metros de ancho, que prolonga o xa coñecido uns 250 metros cara ao noroeste, ladeira arriba, polo lado máis vulnerable do castro.',
                'El LiDAR reveló además un posible foso desconocido de hasta 3 metros de ancho, que prolonga el ya conocido unos 250 metros hacia el noroeste, ladera arriba, por el lado más vulnerable del castro.',
                'The LiDAR also revealed a possible, previously unknown ditch up to 3 metres wide, extending the known one some 250 metres to the north-west, uphill, along the hillfort’s most vulnerable side.')] },
        { f: [['pc-castro-xeofisica', 750, 620, T('Interpretación da xeofísica: muros das cabanas (vermello), áreas de actividade (azul) e contaminación moderna (amarelo)', 'Interpretación de la geofísica: muros de las cabañas (rojo), áreas de actividad (azul) y contaminación moderna (amarillo)', 'Geophysics interpreted: hut walls (red), activity areas (blue) and modern interference (yellow)')], ['pc-castro-sondaxe-xeofisica', 960, 480, T('A sondaxe sobre a xeofísica: os muros aparecen onde se agardaban', 'El sondeo sobre la geofísica: los muros aparecen donde se esperaban', 'The test pit over the geophysics: the walls appear exactly where expected')]],
          h: T('Dezaseis cabanas baixo a herba', 'Dieciséis cabañas bajo la hierba', 'Sixteen huts beneath the grass'),
          p: [T('A xeofísica deu un resultado pouco común: o equipo cre que pode ser a máis detallada obtida ata agora nun castro do noroeste peninsular. Sen escavar, debuxou a planta de polo menos 16 cabanas circulares e ovais de entre 3,25 e 5 metros de diámetro, moi xuntas pero sen superpoñerse, e varias áreas de actividade dentro e arredor delas.',
                'La geofísica dio un resultado poco común: el equipo cree que puede ser la más detallada obtenida hasta ahora en un castro del noroeste peninsular. Sin excavar, dibujó la planta de al menos 16 cabañas circulares y ovaladas de entre 3,25 y 5 metros de diámetro, muy juntas pero sin superponerse, y varias áreas de actividad dentro y alrededor de ellas.',
                'The geophysical survey gave unusual results: the team thinks it may be the most detailed yet obtained at an Iron Age hillfort in north-west Iberia. Without digging, it revealed the outlines of at least 16 round and oval huts between 3.25 and 5 metres across, tightly packed but never overlapping, plus several activity areas inside and around them.'),
              T('A sondaxe confirmouno: apareceron os muros de dúas cabanas veciñas, de dobre fiada de bloques de granito asentados sobre alicerces, a menos de 15 centímetros unha da outra. O muro dunha delas fora reparado de xeito tosco.',
                'El sondeo lo confirmó: aparecieron los muros de dos cabañas vecinas, de doble hilada de bloques de granito asentados sobre cimientos, a menos de 15 centímetros una de otra. El muro de una de ellas había sido reparado de forma tosca.',
                'The test pit confirmed it, uncovering the walls of two neighbouring huts, built of double rows of granite blocks on footings, less than 15 centimetres apart. One of the walls had been crudely repaired.')] },
        { f: [['pc-castro-machadinha-insitu', 960, 639, T('A machadiña tal e como apareceu, deitada no chan contra o muro', 'El hacha tal y como apareció, tumbada en el suelo contra el muro', 'The stone axe as it was found, lying on the floor against the wall')], ['pc-castro-machadinha', 642, 477, T('Machadiña de granito CDM23/B001', 'Hacha de granito CDM23/B001', 'Granite axe CDM23/B001')]],
          h: T('Unha casa varrida e unha machadiña', 'Una casa barrida y un hacha', 'A swept house and a stone axe'),
          p: [T('No interior das dúas cabanas apenas apareceron 17 obxectos: pequenos fragmentos de cerámica sen decorar, de tradición local, e unha machadiña de granito con marcas de uso. Estaba deitada sobre o chan e apoiada na cara interna do muro, coma se alguén a deixase alí con coidado.',
                'En el interior de las dos cabañas apenas aparecieron 17 objetos: pequeños fragmentos de cerámica sin decorar, de tradición local, y un hacha de granito con marcas de uso. Estaba tumbada sobre el suelo y apoyada en la cara interna del muro, como si alguien la hubiera dejado allí con cuidado.',
                'Inside the two huts only 17 objects turned up: small plain sherds of local pottery and a small granite axe showing signs of use. It lay flat on the floor against the inside of the wall, as if someone had placed it there with care.'),
              T('Tan poucos restos fan pensar que o poboado se limpou a conciencia antes de abandonalo, por razóns prácticas ou rituais. A cultura material é modesta e doméstica, e a semellanza das cabanas suxire unha comunidade que valoraba a igualdade e a tradición.',
                'Tan pocos restos hacen pensar que el poblado se limpió a conciencia antes de abandonarlo, por razones prácticas o rituales. La cultura material es modesta y doméstica, y la semejanza de las cabañas sugiere una comunidad que valoraba la igualdad y la tradición.',
                'So few finds suggest the village was carefully cleared before it was abandoned, for practical or ritual reasons. The material culture is modest and domestic, and the similarity of the huts suggests a community that valued equality and tradition.')] },
        { f: [['pc-castro-sondaxe', 960, 640, T('A sondaxe escavada, cos muros das dúas cabanas', 'El sondeo excavado, con los muros de las dos cabañas', 'The excavated test pit, with the walls of both huts')], ['pc-castro-reparacion', 960, 466, T('Modelo 3D do muro da cabana do oeste, que foi reparado de xeito tosco', 'Modelo 3D del muro de la cabaña del oeste, que fue reparado de forma tosca', '3D model of the western hut wall, which had been crudely repaired')]],
          h: T('Cando se habitou', 'Cuándo se habitó', 'When it was lived in'),
          p: [T('Un carbón da cabana do leste datou o seu uso, cunha probabilidade do 76 %, entre finais do século VIII e mediados do VI a. C., na primeira Idade do Ferro (Ferro I). Todo indica unha única ocupación, non moi longa.',
                'Un carbón de la cabaña del este dató su uso, con una probabilidad del 76 %, entre finales del siglo VIII y mediados del VI a. C., en la primera Edad del Hierro (Hierro I). Todo indica una única ocupación, no muy larga.',
                'Charcoal from the eastern hut dated its use, with 76% probability, to between the late 8th and mid-6th centuries BC, in the Early Iron Age (Iron Age I). Everything points to a single, fairly short period of occupation.'),
              T('Outro carbón, da cabana do oeste, deu unha data do século I d. C. Ou ben é unha intrusión, como unha raíz queimada, ou ben esa cabana volveu usarse uns 500 anos despois. Iso explicaría a súa reparación tosca e a súa pegada magnética máis forte.',
                'Otro carbón, de la cabaña del oeste, dio una fecha del siglo I d. C. O bien es una intrusión, como una raíz quemada, o bien esa cabaña volvió a usarse unos 500 años después. Eso explicaría su reparación tosca y su huella magnética más fuerte.',
                'Another piece of charcoal, from the western hut, gave a 1st-century AD date. Either it is intrusive, such as a burnt root, or the hut was reused some 500 years later. That would explain its crude repair and its stronger magnetic signal.'),
              T('Queda descartado que fose unha fortificación tardía, posterior á época castrexa, e non hai rastro de uso medieval. Falta saber se a terraza do suroeste tamén estivo habitada: o seguinte paso é estender alí a limpeza e a xeofísica.',
                'Queda descartado que fuera una fortificación tardía, posterior a la época castreña, y no hay rastro de uso medieval. Falta saber si la terraza del suroeste también estuvo habitada: el siguiente paso es extender allí la limpieza y la geofísica.',
                'The idea that it was a later, post-Iron Age fortification has been ruled out, and there is no trace of medieval use. It remains to be seen whether the south-west terrace was also inhabited; the next step is to clear it and extend the geophysical survey there.'),
              T('Fonte: informe valorativo e memoria técnica das intervencións arqueolóxicas en Cano dos Mouros (Carlos Otero Vilariño, convenio Incipit-CSIC e Deputación de Pontevedra, 2024), de onde proceden tamén as imaxes.',
                'Fuente: informe valorativo y memoria técnica de las intervenciones arqueológicas en Cano dos Mouros (Carlos Otero Vilariño, convenio Incipit-CSIC y Diputación de Pontevedra, 2024), de donde proceden también las imágenes.',
                'Source: assessment report and technical report on the archaeological work at Cano dos Mouros (Carlos Otero Vilariño, Incipit-CSIC and Pontevedra Provincial Council agreement, 2024), which are also the source of the images. Both in Galician.')] },
        { h: T('A lenda do Rei Sol', 'La leyenda del Rey Sol', 'The legend of the Sun King'),
          p: [T('Un rei mouro —antigos seres mitolóxicos e grandes construtores de castros, dolmens e outras grandes formacións de pedra— tiña en Viladesuso o seu reino, o seu fogar e o seu tesouro. Tamén edificou unha gran cadeira de granito na que sentar a ver o solpor, e ía alí cada noite despedir a luz do día. Por iso a veciñanza chamoulle o Rei Sol.',
                'Un rey mouro —antiguos seres mitológicos y grandes constructores de castros, dólmenes y otras grandes formaciones de piedra— tenía en Viladesuso su reino, su hogar y su tesoro. También edificó una gran silla granítica en la que sentarse a ver la puesta de sol, e iba allí cada noche para despedir la luz del día. Por eso, los vecinos lo llamaron el Rey Sol.',
                'A mouro king — one of the ancient mythical beings who built hillforts, dolmens and other great stone works — had his kingdom, home and treasure in Viladesuso. He also built a great granite chair to sit and watch the sunset, and went there every evening to bid farewell to the daylight. That is why the villagers called him the Sun King.'),
              T('O seu balcón sobre o océano formaba parte do castro do Cano dos Mouros, onde escondeu un gran tesouro ao que se accedía por un túnel. Na parroquia non saben se se atopou, pero o seu escondite tapouse para que non caesen animais nel.',
                'Su balcón sobre el océano formaba parte del castro de Cano dos Mouros, donde escondió un gran tesoro al que se accedía desde un túnel. En la parroquia no saben si se encontró, pero su escondite se tapó para que no cayeran animales en él.',
                'His balcony over the ocean was part of the Cano dos Mouros hillfort, where he hid a great treasure reached through a tunnel. No one in the parish knows whether it was ever found, but the hiding place was sealed so that animals would not fall in.')] }
      ],
      gal: [['pc-castro-escavacion-1', 1200, 1200, T('Escavación arqueolóxica no Castro do Cano dos Mouros', 'Excavación arqueológica en el Castro do Cano dos Mouros', 'Archaeological dig at the Cano dos Mouros hillfort')], ['pc-castro-escavacion-2', 1200, 1200, T('Escavación arqueolóxica no Castro do Cano dos Mouros', 'Excavación arqueológica en el Castro do Cano dos Mouros', 'Archaeological dig at the Cano dos Mouros hillfort')], ['pc-castro-escavacion-3', 1200, 1200, T('Escavación arqueolóxica no Castro do Cano dos Mouros', 'Excavación arqueológica en el Castro do Cano dos Mouros', 'Archaeological dig at the Cano dos Mouros hillfort')]],
      links: [[T('Informe valorativo 2023 (PDF)', 'Informe valorativo 2023 (PDF, en gallego)', 'Assessment report 2023 (PDF, Galician)'), 'https://drive.google.com/file/d/1XuEx0IPL1sm5QQGjz0EVSpX428W6DJen/view'], [T('Memoria técnica 2023 (PDF)', 'Memoria técnica 2023 (PDF, en gallego)', 'Technical report 2023 (PDF, Galician)'), 'https://drive.google.com/file/d/12TNVA_6ffcNVTn-oxbyIZw2w_0z-ug2O/view'], [T('Festival do Rei Sol', 'Festival do Rei Sol', 'Rei Sol Festival'), 'festival-do-rei-sol.html'], [T('Roteiro na Aldea e O Faro', 'Ruta por la aldea y O Faro', 'Village and O Faro trail'), '../rutas/roteiro-na-aldea-e-o-faro.html']] },
    { id: 'outeiro-lobado', img: 'pc-hero-lobado.webp',
      n: T('Outeiro Lobado', 'Outeiro Lobado', 'Outeiro Lobado'),
      s: T('Abrigos e muíño rupestre da Prehistoria Recente', 'Abrigos y molino rupestre de la Prehistoria Reciente', 'Rock shelters and a Late Prehistoric quern'),
      card: T('Sondaxes arqueolóxicas de 2021 confirmaron aquí un xacemento da Prehistoria Recente.', 'Los sondeos arqueológicos de 2021 confirmaron aquí un yacimiento de la Prehistoria Reciente.', 'Test excavations in 2021 confirmed a Late Prehistoric site here.'),
      i: T('No Outeiro Lobado, afeccionados locais localizaron un muíño rupestre fracturado á entrada dun abrigo. En xuño de 2021 fixéronse alí sondaxes arqueolóxicas que confirmaron a existencia dun xacemento da Prehistoria Recente.',
           'En el Outeiro Lobado, aficionados locales localizaron un molino rupestre fracturado a la entrada de un abrigo. En junio de 2021 se hicieron allí sondeos arqueológicos que confirmaron la existencia de un yacimiento de la Prehistoria Reciente.',
           'At Outeiro Lobado, local enthusiasts found a broken rock-cut quern at the entrance to a rock shelter. Test excavations in June 2021 confirmed a Late Prehistoric site there.'),
      facts: [
        [T('Cronoloxía', 'Cronología', 'Period'), T('Prehistoria Recente', 'Prehistoria Reciente', 'Late Prehistory')],
        [T('Altitude', 'Altitud', 'Altitude'), '490–500 m'],
        [T('Intervención', 'Intervención', 'Fieldwork'), T('7–14 de xuño de 2021', '7–14 de junio de 2021', '7–14 June 2021')],
        [T('Promotor', 'Promotor', 'Led by'), T('Grupo EcoPast (USC)', 'Grupo EcoPast (USC)', 'EcoPast group (USC)')],
        [T('Propiedade', 'Propiedad', 'Owner'), T('Comunidade de Montes', 'Comunidad de Montes', 'Community forest')]
      ],
      body: [
        { h: T('O lugar', 'El lugar', 'The place'),
          p: [T('O Outeiro Lobado está entre os ríos de Mougás e de Viladesuso e actúa como lindeiro entre as dúas parroquias, nunha área de pouca pendente a entre 490 e 500 m de altitude. O xacemento está en terreo da Comunidade de Montes Veciñais de Viladesuso.',
                'El Outeiro Lobado está entre los ríos de Mougás y de Viladesuso y actúa como límite entre las dos parroquias, en un área de poca pendiente a entre 490 y 500 m de altitud. El yacimiento está en terreno de la Comunidad de Montes Vecinales de Viladesuso.',
                'Outeiro Lobado lies between the Mougás and Viladesuso rivers and marks the boundary between the two parishes, in gently sloping ground at 490–500 m. The site is on land owned by the Viladesuso community forest.'),
              T('O contorno ten un alto potencial arqueolóxico: a necrópole de mámoas dos Areeiros, cun total de catro túmulos documentados, os petróglifos das Veigas e do Feno ou o petróglifo da Chan de Lobado, con círculos concéntricos e coviñas centrais.',
                'El entorno tiene un alto potencial arqueológico: la necrópolis de mámoas de Os Areeiros, con cuatro túmulos documentados, los petroglifos de As Veigas y O Feno o el petroglifo de la Chan de Lobado, con círculos concéntricos y cazoletas centrales.',
                'The surroundings are rich in archaeology: the Os Areeiros mound cemetery, with four recorded barrows, the As Veigas and O Feno rock carvings, and the Chan de Lobado carving with concentric circles and central cup marks.')] },
        { h: T('O muíño rupestre', 'El molino rupestre', 'The rock-cut quern'),
          p: [T('O muíño está feito sobre unha pequena laxe granítica exenta, duns 45 × 40 cm. Aínda que está fracturado, conserva parte da pía de moenda e unha das características pías de morteiro. Estes equipos de moenda rupestres son propios do suroeste galego e do norte de Portugal, e o seu emprazamento á entrada dun abrigo é pouco frecuente.',
                'El molino está hecho sobre una pequeña laja granítica exenta, de unos 45 × 40 cm. Aunque está fracturado, conserva parte de la pila de molienda y una de las características pilas de mortero. Estos equipos de molienda rupestres son propios del suroeste gallego y del norte de Portugal, y su emplazamiento a la entrada de un abrigo es poco frecuente.',
                'The quern is carved on a small loose granite slab of about 45 × 40 cm. Although broken, it keeps part of its grinding hollow and one of the typical mortar hollows. Rock-cut querns like this are typical of south-west Galicia and northern Portugal, and finding one at the entrance to a shelter is unusual.')] },
        { h: T('A escavación', 'La excavación', 'The excavation'),
          p: [T('Limpáronse e escaváronse dous abrigos baixo os penedos. Apareceron unha moa de granito e fragmentos de muíño, cantos e lascas de cuarcita e cuarzo, un posible afiador e unha posible bigornia, cristal de rocha e fragmentos de cerámica. Ao remate tapáronse e sinalizáronse os abrigos, e fíxose un voo de dron para o levantamento fotogramétrico.',
                'Se limpiaron y excavaron dos abrigos bajo las peñas. Aparecieron una muela de granito y fragmentos de molino, cantos y lascas de cuarcita y cuarzo, un posible afilador y un posible yunque, cristal de roca y fragmentos de cerámica. Al final se taparon y señalizaron los abrigos, y se hizo un vuelo de dron para el levantamiento fotogramétrico.',
                'Two shelters under the boulders were cleared and excavated. Finds included a granite quern stone and quern fragments, quartzite and quartz pebbles and flakes, a possible whetstone and a possible anvil, rock crystal and pottery sherds. The shelters were then backfilled and marked, and a drone survey produced a photogrammetric model.'),
              T('Os materiais indican unha ocupación durante a Prehistoria Recente, posiblemente prolongada, con fases de ocupación, abandono e reocupación. A memoria conclúe que é necesario catalogar o Outeiro Lobado como xacemento arqueolóxico e protexer os abrigos e o seu contorno. Os materiais depositáronse no Museo de Pontevedra.',
                'Los materiales indican una ocupación durante la Prehistoria Reciente, posiblemente prolongada, con fases de ocupación, abandono y reocupación. La memoria concluye que es necesario catalogar el Outeiro Lobado como yacimiento arqueológico y proteger los abrigos y su entorno. Los materiales se depositaron en el Museo de Pontevedra.',
                'The finds point to Late Prehistoric occupation, possibly over a long time, with phases of use, abandonment and reuse. The report concludes that Outeiro Lobado should be catalogued as an archaeological site and the shelters and their surroundings protected. The finds were deposited at the Pontevedra Museum.')] },
        { h: T('Fonte', 'Fuente', 'Source'),
          p: [T('Memoria do proxecto de investigación «Sondaxes arqueolóxicas manuais no xacemento de Outeiro Lobado (Oia, Pontevedra)», 2021. Dirección: Xurxo Pereira Martínez; asesoramento: Eduardo Méndez Quintas e M. Pilar Prieto Martínez. Grupo de investigación EcoPast GI-1553, Universidade de Santiago de Compostela.',
                'Memoria del proyecto de investigación «Sondaxes arqueolóxicas manuais no xacemento de Outeiro Lobado (Oia, Pontevedra)», 2021. Dirección: Xurxo Pereira Martínez; asesoramiento: Eduardo Méndez Quintas y M. Pilar Prieto Martínez. Grupo de investigación EcoPast GI-1553, Universidade de Santiago de Compostela.',
                'Research project report “Sondaxes arqueolóxicas manuais no xacemento de Outeiro Lobado (Oia, Pontevedra)”, 2021. Director: Xurxo Pereira Martínez; advisers: Eduardo Méndez Quintas and M. Pilar Prieto Martínez. EcoPast research group GI-1553, University of Santiago de Compostela.')] }
      ],
      m3d: { id: '5547d6d44d694d298eb701cf3e0ec0f3', t: 'Abrigos de Outeiro Lobado', url: 'https://sketchfab.com/3d-models/abrigos-de-outeiro-lobado-5547d6d44d694d298eb701cf3e0ec0f3', by: 'Pereira-Martinez', byUrl: 'https://sketchfab.com/Pereira-Martinez' },
      gal: [
        ['pc-outeiro-lobado-1', 800, 534, T('Entrada do abrigo onde apareceu o muíño', 'Entrada del abrigo donde apareció el molino', 'Shelter entrance where the quern was found')],
        ['pc-outeiro-lobado-2', 800, 533, T('O muíño rupestre fracturado', 'El molino rupestre fracturado', 'The broken rock-cut quern')],
        ['pc-outeiro-lobado-3', 800, 533, T('Abrigo 01 durante a intervención', 'Abrigo 01 durante la intervención', 'Shelter 01 during fieldwork')],
        ['pc-outeiro-lobado-4', 800, 533, T('Escavación baixo os penedos', 'Excavación bajo las peñas', 'Digging under the boulders')],
        ['pc-outeiro-lobado-5', 800, 533, T('Vista dende o alto do outeiro', 'Vista desde lo alto del otero', 'View from the top of the knoll')],
        ['pc-outeiro-lobado-6', 741, 800, T('Materiais: moa, cantos de cuarcita, posible afiador, posible bigornia, cerámica e cristal de rocha', 'Materiales: muela, cantos de cuarcita, posible afilador, posible yunque, cerámica y cristal de roca', 'Finds: quern stone, quartzite pebbles, possible whetstone, possible anvil, pottery and rock crystal')],
        ['pc-outeiro-lobado-7', 800, 511, T('Ortofoto cos abrigos e a arte rupestre', 'Ortofoto con los abrigos y el arte rupestre', 'Orthophoto showing the shelters and rock art')]
      ],
      links: [[T('Ruta na Groba', 'Ruta en A Groba', 'A Groba trail'), '../rutas/ruta-na-groba.html'], [T('Novos achados', 'Nuevos hallazgos', 'New finds'), 'novos-achados.html']] },
    { id: 'novos-achados', img: 'pc-hero-achados.webp',
      n: T('Novos achados', 'Nuevos hallazgos', 'New finds'),
      s: T('Petróglifos, unha mámoa e un muíño de man', 'Petroglifos, una mámoa y un molino de mano', 'Rock carvings, a burial mound and a hand quern'),
      card: T('Once fichas do Instituto de Estudos Miñoráns (2023) con achados inéditos no monte.', 'Once fichas del Instituto de Estudos Miñoráns (2023) con hallazgos inéditos en el monte.', 'Eleven records by the Instituto de Estudos Miñoráns (2023) of new finds in the forest.'),
      i: T('Entre xaneiro e febreiro de 2023, o Instituto de Estudos Miñoráns documentou no monte veciñal novos petróglifos, unha mámoa inédita e un fragmento de muíño de man. Estas son as súas fichas, con fotografías e modelos 3D.',
           'Entre enero y febrero de 2023, el Instituto de Estudos Miñoráns documentó en el monte vecinal nuevos petroglifos, una mámoa inédita y un fragmento de molino de mano. Estas son sus fichas, con fotografías y modelos 3D.',
           'In January and February 2023, the Instituto de Estudos Miñoráns recorded new rock carvings, an unpublished burial mound and a fragment of a hand quern in the community forest. These are their records, with photos and 3D models.'),
      i2: T('Se visitas algunha zona con gravados rupestres lembra que se trata dun patrimonio fráxil: non os pises nin lles fagas calcos sen autorización. Tampouco os pintes nin os molles para fotografalos.',
            'Si visitas alguna zona con grabados rupestres recuerda que se trata de un patrimonio frágil: no los pises ni les hagas calcos sin autorización. Tampoco los pintes ni los mojes para fotografiarlos.',
            'If you visit an area with rock carvings, remember that this heritage is fragile: do not step on them or take tracings without permission. Do not paint them or wet them to photograph them either.'),
      finds: true,
      links: [[T('Toponimia do monte', 'Toponimia del monte', 'Forest place names'), 'toponimia-do-monte.html'], [T('Roteiro no Pousiño', 'Ruta de O Pousiño', 'O Pousiño trail'), '../rutas/roteiro-no-pousino.html']] },
    { id: 'toponimia-do-monte', img: 'r-acordo.webp', topo: true,
      n: T('Toponimia do monte', 'Toponimia del monte', 'Forest place names'),
      s: T('Os nomes do Monte Veciñal de Viladesuso', 'Los nombres del Monte Vecinal de Viladesuso', 'The names of the Viladesuso community forest'),
      card: T('Os nomes de lugar do monte, un a un, sobre o mapa.', 'Los nombres de lugar del monte, uno a uno, sobre el mapa.', 'The forest’s place names, one by one, on the map.'),
      i: T('Cada outeiro, regueira, fonte e campo do monte ten o seu nome. Este mapa recolle os topónimos da capa de toponimia do Monte Veciñal en Man Común de Viladesuso elaborada pola Comunidade de Montes.',
           'Cada otero, regato, fuente y campo del monte tiene su nombre. Este mapa recoge los topónimos de la capa de toponimia del Monte Vecinal en Mano Común de Viladesuso elaborada por la Comunidad de Montes.',
           'Every hill, stream, spring and field in the forest has its own name. This map gathers the place names from the toponymy layer of the Viladesuso community forest, compiled by the Comunidade de Montes.'),
      body: [
        { h: T('Memoria no nome', 'Memoria en el nombre', 'Memory in a name'),
          p: [T('Os nomes do monte falan de fontes e regueiras, de outeiros e penedos, de campos, pinais e camiños, e tamén de castros e petróglifos. Recollelos e situalos no mapa axuda a que non se perdan e a que se sigan usando.',
                'Los nombres del monte hablan de fuentes y regatos, de oteros y peñas, de campos, pinares y caminos, y también de castros y petroglifos. Recogerlos y situarlos en el mapa ayuda a que no se pierdan y a que se sigan usando.',
                'The forest’s names speak of springs and streams, hills and rocks, fields, pine stands and paths, and of hillforts and rock carvings too. Gathering them and placing them on the map helps keep them alive and in use.'),
              T('Os topónimos escríbense tal como figuran na capa da Comunidade. Algúns levan unha nota (manancial, castro, petróglifos, enclavado…). Os grupos do mapa só serven para filtrar e fanse a partir do propio nome.',
                'Los topónimos se escriben en gallego tal como figuran en la capa de la Comunidad. Algunos llevan una nota (manantial, castro, petroglifos, enclavado…). Los grupos del mapa solo sirven para filtrar y se hacen a partir del propio nombre.',
                'Place names are written in Galician exactly as they appear in the community’s layer. Some carry a note (spring, hillfort, rock carvings, enclave…). The map groups are only for filtering and are based on the name itself.')] }
      ],
      links: [[T('Rutas polo monte', 'Rutas por el monte', 'Trails in the forest'), '../index.html#rutas'], [T('Descargar a capa (KMZ, Google Earth)', 'Descargar la capa (KMZ, Google Earth)', 'Download the layer (KMZ, Google Earth)'), AR + '../data/toponimia-do-monte.kmz']] },
    { id: 'incendios-e-riadas-2006', ph: 'photo',
      back: { t: T('A comunidade', 'La comunidad', 'The community'), h: '../index.html#comunidade' },
      crumb: [[T('A comunidade', 'La comunidad', 'The community'), '../index.html#comunidade']],
      n: T('2006: incendios e riadas', '2006: incendios y riadas', '2006: wildfires and floods'),
      s: T('Un ano que deixou pegada', 'Un año que dejó huella', 'A year that left its mark'),
      card: T('O lume de agosto queimou o 98 % do monte veciñal e as riadas de outubro arrasaron regatos, camiños e vivendas.', 'El fuego de agosto quemó el 98 % del monte vecinal y las riadas de octubre arrasaron arroyos, caminos y viviendas.', 'The August fire burned 98% of the community forest, and the October floods swept through streams, paths and homes.'),
      i: T('O ano 2006 quedou gravado na memoria de Viladesuso como un dos máis difíciles da súa historia recente. No mes de agosto, a parroquia viuse afectada por unha vaga de incendios forestais que asolou boa parte de Galicia e que tivo na Serra da Groba un dos seus escenarios máis graves.',
           'El año 2006 quedó grabado en la memoria de Viladesuso como uno de los más difíciles de su historia reciente. En el mes de agosto, la parroquia se vio afectada por una ola de incendios forestales que asoló buena parte de Galicia y que tuvo en la Serra da Groba uno de sus escenarios más graves.',
           '2006 is etched in Viladesuso’s memory as one of the hardest years in its recent history. In August the parish was hit by a wave of wildfires that swept across much of Galicia, and the Serra da Groba was one of its worst-hit areas.'),
      facts: [
        [T('Duración da vaga de incendios', 'Duración de la ola de incendios', 'Length of the wildfire wave'), T('12 días', '12 días', '12 days')],
        [T('Queimadas en Galicia (4–15 de agosto)', 'Quemadas en Galicia (4–15 de agosto)', 'Burned in Galicia (4–15 August)'), T('77.772,89 ha', '77.772,89 ha', '77,772.89 ha')],
        [T('Falecementos na provincia de Pontevedra', 'Fallecimientos en la provincia de Pontevedra', 'Deaths in the province of Pontevedra'), '4'],
        [T('Incendio da Serra da Groba', 'Incendio de la Serra da Groba', 'Serra da Groba fire'), T('2.320 ha', '2.320 ha', '2,320 ha')],
        [T('Monte veciñal de Viladesuso calcinado', 'Monte vecinal de Viladesuso calcinado', 'Viladesuso community forest burned'), T('98 %', '98 %', '98%')],
        [T('Vivendas afectadas polas riadas en Oia', 'Viviendas afectadas por las riadas en Oia', 'Homes in Oia hit by the floods'), '20']
      ],
      body: [
        { h: T('O lume de agosto', 'El fuego de agosto', 'The August fire'),
          p: [T('A vaga de incendios asolou durante 12 días, principalmente, as provincias da vertente atlántica. Segundo o balance oficial, entre o 4 e o 15 de agosto queimáronse en Galicia 77.772,89 hectáreas, e na provincia de Pontevedra faleceron catro persoas.',
                'La ola de incendios asoló durante 12 días, principalmente, las provincias de la vertiente atlántica. Según el balance oficial, entre el 4 y el 15 de agosto se quemaron en Galicia 77.772,89 hectáreas, y en la provincia de Pontevedra fallecieron cuatro personas.',
                'For 12 days the wave of fires ravaged mainly the provinces on the Atlantic side. According to the official figures, 77,772.89 hectares burned in Galicia between 4 and 15 August, and four people died in the province of Pontevedra.'),
              T('O incendio, iniciado o 9 de agosto en Viladesuso, estendeuse durante cinco días polos montes da contorna e avanzou cara ás parroquias de Pedornes, Mougás, Oia, Burgueira e Belesar. Queimou 2.320 hectáreas da Serra da Groba e o 98 % da superficie do monte veciñal de Viladesuso. As lapas consumiron amplas zonas de monte e afectaron á vexetación, aos pastos, á fauna e a un territorio de gran valor natural e patrimonial.',
                'El incendio, iniciado el 9 de agosto en Viladesuso, se extendió durante cinco días por los montes del entorno y avanzó hacia las parroquias de Pedornes, Mougás, Oia, Burgueira y Belesar. Quemó 2.320 hectáreas de la Serra da Groba y el 98 % de la superficie del monte vecinal de Viladesuso. Las llamas consumieron amplias zonas de monte y afectaron a la vegetación, a los pastos, a la fauna y a un territorio de gran valor natural y patrimonial.',
                'The fire, which started in Viladesuso on 9 August, spread for five days through the surrounding hills towards the parishes of Pedornes, Mougás, Oia, Burgueira and Belesar. It burned 2,320 hectares of the Serra da Groba and 98% of the Viladesuso community forest. The flames swept through large areas of hillside, damaging the vegetation, pastures and wildlife of a landscape of great natural and heritage value.'),
              T('Durante aqueles días, os medios de extinción traballaron intensamente para conter o avance do lume, nunha emerxencia que superou os límites do municipio.',
                'Durante aquellos días, los medios de extinción trabajaron intensamente para contener el avance del fuego, en una emergencia que superó los límites del municipio.',
                'Throughout those days firefighting crews worked flat out to hold back the flames, in an emergency that went far beyond the municipality’s borders.')] },
        { h: T('As riadas de outubro', 'Las riadas de octubre', 'The October floods'), v: { id: 'K8IcBO14EQQ', t: T('Vídeo sobre as riadas de 2006', 'Vídeo sobre las riadas de 2006', 'Video on the 2006 floods') },
          p: [T('Pero as consecuencias daquel incendio non remataron cando se apagaron as lapas. Na mañá do 22 de outubro, apenas dous meses despois, chegaron fortes precipitacións que provocaron importantes riadas na zona. A perda da cuberta vexetal deixou o solo máis exposto á acción da auga e favoreceu o arrastre de terra, pedras e restos vexetais polas ladeiras e os regatos. Os leitos dos ríos desbordáronse e a auga baixou con forza cara ás zonas habitadas, provocando importantes danos.',
                'Pero las consecuencias de aquel incendio no terminaron cuando se apagaron las llamas. En la mañana del 22 de octubre, apenas dos meses después, llegaron fuertes precipitaciones que provocaron importantes riadas en la zona. La pérdida de la cubierta vegetal dejó el suelo más expuesto a la acción del agua y favoreció el arrastre de tierra, piedras y restos vegetales por las laderas y los arroyos. Los cauces de los ríos se desbordaron y el agua bajó con fuerza hacia las zonas habitadas, provocando importantes daños.',
                'But the consequences of the fire did not end when the flames went out. On the morning of 22 October, barely two months later, heavy rain brought serious flooding to the area. With the plant cover gone, the soil was far more exposed to the water, which washed earth, stones and plant debris down the slopes and streams. Riverbeds overflowed and the water rushed down towards inhabited areas, causing serious damage.'),
              T('Viladesuso foi unha das parroquias máis afectadas. As inundacións causaron danos en vivendas, camiños, negocios e infraestruturas, ademais de afectar ás canalizacións e aos depósitos de abastecemento. Só no concello de Oia, as riadas afectaron a 20 vivendas. Arredor de mil persoas quedaron sen auga potable en Oia e varias familias tiveron que abandonar temporalmente as súas casas debido aos danos sufridos. O barro e os materiais arrastrados pola corrente deixaron unha pegada especialmente dura nas zonas máis próximas aos regatos.',
                'Viladesuso fue una de las parroquias más afectadas. Las inundaciones causaron daños en viviendas, caminos, negocios e infraestructuras, además de afectar a las canalizaciones y a los depósitos de abastecimiento. Solo en el concello de Oia, las riadas afectaron a 20 viviendas. Alrededor de mil personas se quedaron sin agua potable en Oia y varias familias tuvieron que abandonar temporalmente sus casas debido a los daños sufridos. El barro y los materiales arrastrados por la corriente dejaron una huella especialmente dura en las zonas más próximas a los arroyos.',
                'Viladesuso was one of the worst-hit parishes. The floods damaged homes, paths, businesses and infrastructure, as well as water pipes and supply tanks. In the municipality of Oia alone, 20 homes were affected. Around a thousand people in Oia were left without drinking water, and several families had to leave their homes for a time because of the damage. The mud and debris carried by the current left a particularly harsh mark on the areas closest to the streams.')] },
        { h: T('Danos no monte e no patrimonio', 'Daños en el monte y en el patrimonio', 'Damage to the forest and its heritage'),
          p: [T('A catástrofe tamén afectou ao monte e ao seu patrimonio natural e cultural. Os arrastres de terra modificaron algúns terreos, danaron elementos patrimoniais e provocaron a desaparición de pontes, pontellas e muíños. Ademais, alteraron os ecosistemas dos cursos de auga e afectaron gravemente ás marxes do río de Broi e o resto de regueiras.',
                'La catástrofe también afectó al monte y a su patrimonio natural y cultural. Los arrastres de tierra modificaron algunos terrenos, dañaron elementos patrimoniales y provocaron la desaparición de puentes, pontellas y molinos. Además, alteraron los ecosistemas de los cursos de agua y afectaron gravemente a las márgenes del río de Broi y al resto de regueiras.',
                'The disaster also struck the forest and its natural and cultural heritage. Landslides reshaped some ground, damaged heritage features and swept away bridges, footbridges and mills. They also disrupted the ecosystems of the watercourses and badly damaged the banks of the Broi river and the other streams.'),
              T('Aquel outono puxo de manifesto que os efectos dun incendio forestal poden prolongarse moito máis alá do propio lume. A desaparición da vexetación, a erosión do solo e a forza das precipitacións converteron unha catástrofe forestal nun problema que tamén afectou directamente ás persoas, ás vivendas e aos servizos básicos da parroquia.',
                'Aquel otoño puso de manifiesto que los efectos de un incendio forestal pueden prolongarse mucho más allá del propio fuego. La desaparición de la vegetación, la erosión del suelo y la fuerza de las precipitaciones convirtieron una catástrofe forestal en un problema que también afectó directamente a las personas, a las viviendas y a los servicios básicos de la parroquia.',
                'That autumn showed that the effects of a wildfire can last long after the fire itself. The loss of vegetation, soil erosion and the force of the rain turned a forest disaster into a problem that also directly affected the parish’s people, homes and basic services.')] },
        { h: T('Vinte anos despois', 'Veinte años después', 'Twenty years on'),
          p: [T('Vinte anos despois, lembrar o acontecido en 2006 é tamén unha maneira de recoñecer o sufrimento dos veciños e veciñas que viviron aqueles días, así como o traballo de todas as persoas que participaron nas tarefas de extinción, asistencia e recuperación dos nosos montes e aldeas.',
                'Veinte años después, recordar lo sucedido en 2006 es también una manera de reconocer el sufrimiento de los vecinos y vecinas que vivieron aquellos días, así como el trabajo de todas las personas que participaron en las tareas de extinción, asistencia y recuperación de nuestros montes y aldeas.',
                'Twenty years on, remembering what happened in 2006 is also a way of acknowledging the suffering of the neighbours who lived through those days, and the work of everyone who took part in fighting the fires, helping those affected and restoring our hills and villages.'),
              T('O lume e as riadas deixaron unha fonda pegada en Viladesuso. Conservar a memoria daqueles acontecementos axúdanos a comprender a importancia de coidar o monte, protexer o territorio e estar preparados para evitar que unha traxedia semellante volva repetirse.',
                'El fuego y las riadas dejaron una profunda huella en Viladesuso. Conservar la memoria de aquellos acontecimientos nos ayuda a comprender la importancia de cuidar el monte, proteger el territorio y estar preparados para evitar que una tragedia semejante vuelva a repetirse.',
                'The fire and the floods left a deep mark on Viladesuso. Keeping the memory of those events alive helps us understand why we must look after the forest, protect the land and be prepared so that such a tragedy never happens again.')] }
      ]
    },
    { id: 'festival-do-rei-sol', img: 'f-festival.webp',
      back: { t: T('Que facemos', 'Qué hacemos', 'What we do'), h: '../index.html#facemos' },
      crumb: [[T('Que facemos', 'Qué hacemos', 'What we do'), '../index.html#facemos']],
      n: T('Festival do Rei Sol', 'Festival do Rei Sol', 'Rei Sol Festival'),
      s: T('Cultura e patrimonio no Castro do Cano dos Mouros', 'Cultura y patrimonio en el Castro do Cano dos Mouros', 'Culture and heritage at the Cano dos Mouros hillfort'),
      card: T('Dende 2016, a festa veciñal que pon en valor o Castro do Cano dos Mouros.', 'Desde 2016, la fiesta vecinal que pone en valor el Castro do Cano dos Mouros.', 'Since 2016, the community festival celebrating the Cano dos Mouros hillfort.'),
      i: T('O Festival do Rei Sol é moito máis ca unha festa. En Viladesuso naceu e medrou arredor dun obxectivo claro: poñer en valor o Castro do Cano dos Mouros, o seu contorno e o patrimonio cultural e inmaterial da zona, xuntando veciñanza, cultura, natureza e patrimonio nun mesmo espazo.',
           'El Festival do Rei Sol es mucho más que una fiesta. En Viladesuso nació y creció alrededor de un objetivo claro: poner en valor el Castro do Cano dos Mouros, su entorno y el patrimonio cultural e inmaterial de la zona, reuniendo vecindario, cultura, naturaleza y patrimonio en un mismo espacio.',
           'The Rei Sol Festival is much more than a party. In Viladesuso it was born and grew around a clear goal: to showcase the Cano dos Mouros hillfort, its surroundings and the area’s cultural and intangible heritage, bringing together neighbours, culture, nature and heritage in one place.'),
      facts: [
        [T('Desde', 'Desde', 'Since'), '2016'],
        [T('Lugar', 'Lugar', 'Venue'), 'Castro do Cano dos Mouros'],
        [T('Cando', 'Cuándo', 'When'), T('Setembro', 'Septiembre', 'September')],
        [T('Organiza', 'Organiza', 'Organiser'), 'AAVV San Miguel de Viladesuso – CMVMC Viladesuso'],
        [T('Colaboran', 'Colaboran', 'Partners'), T('Comunidade de Montes e Concello de Oia', 'Comunidad de Montes y Concello de Oia', 'Community forest and Oia Council')]
      ],
      body: [
        { h: T('Un festival que nace do castro', 'Un festival que nace del castro', 'A festival born from the hillfort'),
          p: [T('A documentación consultada sitúa en 2016 a primeira referencia clara: unha «festa ao Rei Sol para poñer en valor un castro». Xa daquela o festival nacía coa intención de dar visibilidade ao xacemento e implicar á veciñanza na súa conservación e difusión.',
                'La documentación consultada sitúa en 2016 la primera referencia clara: una «fiesta al Rei Sol para poner en valor un castro». Ya entonces el festival nacía con la intención de dar visibilidad al yacimiento e implicar al vecindario en su conservación y difusión.',
                'The records consulted place the first clear reference in 2016: a “celebration of the Rei Sol to showcase a hillfort”. From the outset the festival aimed to raise the site’s profile and involve local people in conserving and sharing it.'),
              T('O festival non se concibe como un simple evento de lecer, senón como unha ferramenta cultural e patrimonial: unha ocasión para explicar que é un castro, por que importa, que relación ten coa contorna e como se pode coidar entre todas e todos.',
                'El festival no se concibe como un simple evento de ocio, sino como una herramienta cultural y patrimonial: una ocasión para explicar qué es un castro, por qué importa, qué relación tiene con el entorno y cómo se puede cuidar entre todas y todos.',
                'It is not meant as just a leisure event but as a cultural and heritage tool: a chance to explain what a hillfort is, why it matters, how it relates to its surroundings and how we can all look after it.')] },
        { h: T('Organización e colaboración', 'Organización y colaboración', 'Organisation and partners'),
          p: [T('O Festival do Rei Sol é un proxecto colectivo. Organízano a AAVV San Miguel de Viladesuso e a Comunidade de Montes Veciñais en Man Común de Viladesuso (CMVMC Viladesuso), coa colaboración do Concello de Oia, ademais doutras entidades e persoas que se suman en cada edición.',
                'El Festival do Rei Sol es un proyecto colectivo. Lo organizan la AAVV San Miguel de Viladesuso y la Comunidad de Montes Vecinales en Mano Común de Viladesuso (CMVMC Viladesuso), con la colaboración del Concello de Oia, además de otras entidades y personas que se suman en cada edición.',
                'The Rei Sol Festival is a collective project. It is organised by the AAVV San Miguel de Viladesuso (residents’ association) and the Viladesuso community forest (CMVMC Viladesuso), with the support of Oia Council, plus other groups and people who join in each year.'),
              T('Desde a Comunidade de Montes consideramos fundamental apoiar este tipo de iniciativas porque poñen en valor o monte, o castro e o patrimonio comunitario, e porque reforzan o vínculo entre a veciñanza e o seu territorio.',
                'Desde la Comunidad de Montes consideramos fundamental apoyar este tipo de iniciativas porque ponen en valor el monte, el castro y el patrimonio comunitario, y porque refuerzan el vínculo entre el vecindario y su territorio.',
                'The community forest considers it essential to support initiatives like this, because they showcase the forest, the hillfort and our shared heritage, and strengthen the bond between local people and their land.')] }
      ],
      ed: [
        { y: '2016', wide: true, vid: { id: 'lMsxeEh_T6E', t: T('Festival do Rei Sol (vídeo)', 'Festival do Rei Sol (vídeo)', 'Rei Sol Festival (video)') }, cartel: ['f-cartel-2016', 360, 509], d: T('30 de setembro – 2 de outubro', '30 de septiembre – 2 de octubre', '30 September – 2 October'), t: T('A primeira festa ao Rei Sol', 'La primera fiesta al Rei Sol', 'The first Rei Sol celebration'),
          p: T('Primeira referencia documentada: unha festa para poñer en valor o castro, dar visibilidade ao xacemento e implicar á veciñanza.', 'Primera referencia documentada: una fiesta para poner en valor el castro, dar visibilidad al yacimiento e implicar al vecindario.', 'First documented reference: a celebration to showcase the hillfort, raise the site’s profile and involve local people.'),
          li: [T('Venres 30, 22:00 h, Centro Cultural de Santa María de Oia: «Contos do Mar de Irlanda», contada con música de Xurxo Souto', 'Viernes 30, 22:00 h, Centro Cultural de Santa María de Oia: «Contos do Mar de Irlanda», sesión contada con música de Xurxo Souto', 'Friday 30, 10 pm, Santa María de Oia cultural centre: “Contos do Mar de Irlanda”, stories with music by Xurxo Souto'),
            T('Sábado 1, 10:30 e 12:30 h, Centro Cultural de Pedornes: obradoiro infantil de monicreques, con Viravolta Teatro', 'Sábado 1, 10:30 y 12:30 h, Centro Cultural de Pedornes: taller infantil de títeres, con Viravolta Teatro', 'Saturday 1, 10:30 am and 12:30 pm, Pedornes cultural centre: children’s puppet workshop with Viravolta Teatro'),
            T('Sábado 1, 18:00 h, Centro Cultural de Viladesuso: charla «Os mouros na tradición oral galega», de Rafa Quintía', 'Sábado 1, 18:00 h, Centro Cultural de Viladesuso: charla «Os mouros na tradición oral galega», de Rafa Quintía', 'Saturday 1, 6 pm, Viladesuso cultural centre: talk “Os mouros na tradición oral galega” by Rafa Quintía'),
            T('Sábado 1, 21:00 h, Centro Cultural de Mougás: «Que comerá o Rei?», teatro de Cándido Pazó', 'Sábado 1, 21:00 h, Centro Cultural de Mougás: «Que comerá o Rei?», teatro de Cándido Pazó', 'Saturday 1, 9 pm, Mougás cultural centre: “Que comerá o Rei?”, a play by Cándido Pazó'),
            T('Domingo 2, festa no Castro do Cano dos Mouros: 18:00 h, visita guiada; postos de comida e bebida, cervexa artesá «Rei Sol» e música da Fiada de Viladesuso', 'Domingo 2, fiesta en el Castro do Cano dos Mouros: 18:00 h, visita guiada; puestos de comida y bebida, cerveza artesana «Rei Sol» y música de A Fiada de Viladesuso', 'Sunday 2, celebration at the Cano dos Mouros hillfort: 6 pm, guided tour; food and drink stalls, “Rei Sol” craft beer and music by A Fiada de Viladesuso'),
            T('19:00 h: espectáculo baseado en «Vento e chuvia», de Manuel Gago, adaptado por Sole Felloza, cos grupos de teatro de Mougás e O mellor de cada casa; contemplación do solpor', '19:00 h: espectáculo basado en «Vento e chuvia», de Manuel Gago, adaptado por Sole Felloza, con los grupos de teatro de Mougás y O mellor de cada casa; contemplación de la puesta de sol', '7 pm: a show based on “Vento e chuvia” by Manuel Gago, adapted by Sole Felloza, with the Mougás theatre group and O mellor de cada casa; watching the sunset'),
            T('21:00 h: narración oral con Sole Felloza', '21:00 h: narración oral con Sole Felloza', '9 pm: storytelling by Sole Felloza')],
          n: T('Organizou a Asociación Costa dos Castros co apoio do Concello de Oia, a Deputación de Pontevedra e coa participación da Comunidade de Montes e a AAVV San Miguel de Viladesuso.', 'Organizó la Asociación Costa dos Castros con el apoyo del Concello de Oia y la Diputación de Pontevedra, y con la participación de la Comunidad de Montes y la AAVV San Miguel de Viladesuso.', 'Organised by the Costa dos Castros Association with the support of Oia Council and Pontevedra Provincial Council, and with the community forest and the AAVV San Miguel de Viladesuso taking part.') },
        { y: '2017', wide: true, cartel: ['f-cartel-2017', 360, 664], d: T('15–17 de setembro', '15–17 de septiembre', '15–17 September'), t: T('Narración oral', 'Narración oral', 'Storytelling'),
          p: T('O festival xa tiña entidade propia e vinculaba o nome do Rei Sol co territorio, co castro e coa comunidade veciñal.', 'El festival ya tenía entidad propia y vinculaba el nombre del Rei Sol con el territorio, el castro y la comunidad vecinal.', 'The festival now had its own identity, linking the Rei Sol name to the land, the hillfort and the community.'),
          li: [T('Venres 15, Centro Cultural de Pedornes: 19:30 h, obradoiro infantil «Pequeno laboratorio arqueolóxico»; 20:30 h, teatro de Fulano, Mengano e Citano, «O que hai que ver» (Cultura no Camiño)', 'Viernes 15, Centro Cultural de Pedornes: 19:30 h, taller infantil «Pequeno laboratorio arqueolóxico»; 20:30 h, teatro de Fulano, Mengano e Citano, «O que hai que ver» (Cultura no Camiño)', 'Friday 15, Pedornes cultural centre: 7:30 pm, children’s workshop “Pequeno laboratorio arqueolóxico”; 8:30 pm, “O que hai que ver”, a play by Fulano, Mengano e Citano (Cultura no Camiño)'),
            T('Sábado 16: 10:00 h, andaina por Viladesuso; 17:00 h, Centro Cultural de Oia, obradoiro infantil de traxes castrexos', 'Sábado 16: 10:00 h, caminata por Viladesuso; 17:00 h, Centro Cultural de Oia, taller infantil de trajes castreños', 'Saturday 16: 10 am, walk around Viladesuso; 5 pm, Oia cultural centre, children’s workshop on Iron Age costumes'),
            T('Sábado 16, 18:00 h, Centro Cultural de Oia: charla-coloquio «Pactos de hospitalidade e colaboración na Galicia romana», con Sonia María García García', 'Sábado 16, 18:00 h, Centro Cultural de Oia: charla-coloquio «Pactos de hospitalidade e colaboración na Galicia romana», con Sonia María García García', 'Saturday 16, 6 pm, Oia cultural centre: talk “Pactos de hospitalidade e colaboración na Galicia romana” with Sonia María García García'),
            T('Domingo 17, no Castro do Cano dos Mouros: 18:00 h, visita guiada ao castro; 19:00 h, teatro co grupo O mellor de cada casa e solpor amenizado pola Fiada de Viladesuso', 'Domingo 17, en el Castro do Cano dos Mouros: 18:00 h, visita guiada al castro; 19:00 h, teatro con el grupo O mellor de cada casa y puesta de sol amenizada por A Fiada de Viladesuso', 'Sunday 17, at the Cano dos Mouros hillfort: 6 pm, guided tour; 7 pm, theatre by O mellor de cada casa and sunset with music by A Fiada de Viladesuso'),
            T('21:00 h: espectáculo «Os contos do Rei Sol», de Avelino González', '21:00 h: espectáculo «Os contos do Rei Sol», de Avelino González', '9 pm: “Os contos do Rei Sol”, a show by Avelino González')] },
        { y: '2018', wide: true, cartel: ['f-cartel-2018', 360, 509], d: T('14–16 de setembro', '14–16 de septiembre', '14–16 September'), t: T('O Cano dos Mouros, escenario principal', 'El Cano dos Mouros, escenario principal', 'Cano dos Mouros takes centre stage'),
          li: [T('Venres 14, Casa Cultural de Pedornes: 17:00 h, obradoiro infantil «Pequenos cabaqueiros»; 19:00 h, charla de Pepe «Buraco» sobre a telleira en Oia', 'Viernes 14, Casa Cultural de Pedornes: 17:00 h, taller infantil «Pequenos cabaqueiros»; 19:00 h, charla de Pepe «Buraco» sobre la tejera de Oia', 'Friday 14, Pedornes cultural centre: 5 pm, children’s workshop “Pequenos cabaqueiros”; 7 pm, talk by Pepe “Buraco” on the Oia tile works'),
            T('Venres 14, 20:30 h, Casa Cultural de Mougás: teatro de Fulano, Mengano e Citano (Cultura no Camiño)', 'Viernes 14, 20:30 h, Casa Cultural de Mougás: teatro de Fulano, Mengano e Citano (Cultura no Camiño)', 'Friday 14, 8:30 pm, Mougás cultural centre: theatre by Fulano, Mengano e Citano (Cultura no Camiño)'),
            T('Sábado 15 e domingo 16, 12:30 h: visita guiada especial «Historias e lendas do Arrabal», con saída da Oficina de Turismo de Oia', 'Sábado 15 y domingo 16, 12:30 h: visita guiada especial «Historias e lendas do Arrabal», con salida de la Oficina de Turismo de Oia', 'Saturday 15 and Sunday 16, 12:30 pm: special guided tour “Historias e lendas do Arrabal”, from the Oia tourist office'),
            T('Sábado 15, festa no Cano dos Mouros: 18:00 h, visita guiada ao castro; 18:30 h, teatro veciñal co grupo O mellor de cada casa', 'Sábado 15, fiesta en el Cano dos Mouros: 18:00 h, visita guiada al castro; 18:30 h, teatro vecinal con el grupo O mellor de cada casa', 'Saturday 15, celebration at Cano dos Mouros: 6 pm, guided tour of the hillfort; 6:30 pm, community theatre by O mellor de cada casa'),
            T('19:30 h: espectáculo familiar de narración oral de Raquel Queizás e solpor amenizado pola Fiada de Viladesuso', '19:30 h: espectáculo familiar de narración oral de Raquel Queizás y puesta de sol amenizada por A Fiada de Viladesuso', '7:30 pm: family storytelling show by Raquel Queizás and sunset with music by A Fiada de Viladesuso')],
          n: T('Organizaron Costa dos Castros e o Concello de Oia, coa colaboración da AAVV San Miguel de Viladesuso, da Comunidade de Montes e da Deputación de Pontevedra.', 'Organizaron Costa dos Castros y el Concello de Oia, con la colaboración de la AAVV San Miguel de Viladesuso, la Comunidad de Montes y la Diputación de Pontevedra.', 'Organised by Costa dos Castros and Oia Council, with the support of the AAVV San Miguel de Viladesuso, the community forest and Pontevedra Provincial Council.') },
        { y: '2021', wide: true, cartel: ['f-cartel-2021', 360, 509], d: T('Domingo 12 de setembro', 'Domingo 12 de septiembre', 'Sunday 12 September'), t: T('O regreso ao Cano dos Mouros', 'El regreso al Cano dos Mouros', 'Back at Cano dos Mouros'),
          p: T('Despois dun período de interrupción, a cita volveu ao propio castro.', 'Tras un periodo de interrupción, la cita volvió al propio castro.', 'After a break, the festival returned to the hillfort itself.'),
          li: [T('10:00–13:00 h: andaina guiada de 6 km dende o Eirado de Viladesuso, con parada e refrixerio amenizado pola Fiada', '10:00–13:00 h: caminata guiada de 6 km desde el Eirado de Viladesuso, con parada y refrigerio amenizado por A Fiada', '10 am–1 pm: 6 km guided walk from the Eirado de Viladesuso, with a stop and refreshments to music by A Fiada'),
            T('17:00 h: visita guiada ao castro do Cano dos Mouros e á Silla do Rei Sol', '17:00 h: visita guiada al castro del Cano dos Mouros y a la Silla do Rei Sol', '5 pm: guided tour of the Cano dos Mouros hillfort and the Silla do Rei Sol'),
            T('17:30–18:30 h: contacontos infantís «Codia e Miolo»', '17:30–18:30 h: cuentacuentos infantil «Codia e Miolo»', '5:30–6:30 pm: children’s storytelling, “Codia e Miolo”'),
            T('19:00 h: teatro de «O mellor de cada casa»', '19:00 h: teatro de «O mellor de cada casa»', '7 pm: theatre by “O mellor de cada casa”'),
            T('20:00 h: concerto e peche co grupo Tra-lo Mosteiro', '20:00 h: concierto y cierre con el grupo Tra-lo Mosteiro', '8 pm: closing concert by Tra-lo Mosteiro')] },
        { y: '2022', cartel: ['f-cartel-2022', 360, 508], wide: true, d: T('Sábado 3 de setembro', 'Sábado 3 de septiembre', 'Saturday 3 September'), t: T('Concerto ao solpor no castro', 'Concierto al atardecer en el castro', 'Sunset concert at the hillfort'),
          li: [T('10:30–13:00 h, no Refuxio de cazadores: andaina da toponimia e do patrimonio da Groba, amenizada por A Fiada', '10:30–13:00 h, en el Refuxio de cazadores: caminata de la toponimia y del patrimonio de A Groba, amenizada por A Fiada', '10:30 am–1 pm, from the hunters’ shelter: walk on the place names and heritage of A Groba, with music by A Fiada'),
            T('10:30–15:30 h: actividades e xogos infantís', '10:30–15:30 h: actividades y juegos infantiles', '10:30 am–3:30 pm: children’s activities and games'),
            T('14:00 h: xantar popular, churrascada', '14:00 h: comida popular, churrascada', '2 pm: community lunch, barbecue'),
            T('17:00–18:00 h, no Castro do Cano dos Mouros: visita guiada ao castro', '17:00–18:00 h, en el Castro do Cano dos Mouros: visita guiada al castro', '5–6 pm, at the Cano dos Mouros hillfort: guided tour'),
            T('18:00–19:00 h: Xan das Ondas (animador infantil)', '18:00–19:00 h: Xan das Ondas (animador infantil)', '6–7 pm: Xan das Ondas (children’s entertainer)'),
            T('19:00–20:00 h: teatro, «O mellor de cada casa»', '19:00–20:00 h: teatro, «O mellor de cada casa»', '7–8 pm: theatre, “O mellor de cada casa”'),
            T('20:00 h: concerto ao solpor de Zurrumalla', '20:00 h: concierto al atardecer de Zurrumalla', '8 pm: sunset concert by Zurrumalla')] },
        { y: '2023', cartel: ['f-cartel-2023', 360, 509], wide: true, d: T('3 de setembro', '3 de septiembre', '3 September'), t: T('Toponimia pola mañá, castro pola tarde', 'Toponimia por la mañana, castro por la tarde', 'Place names in the morning, the hillfort in the afternoon'),
          li: [T('10:00 h, Refuxio da Fonte do Toxo: roteiro da toponimia (unhas 3 horas)', '10:00 h, Refuxio da Fonte do Toxo: ruta de la toponimia (unas 3 horas)', '10 am, Fonte do Toxo shelter: place-names walk (about 3 hours)'),
            T('10:00–16:00 h: actividades infantís, «O Garrano da Groba» e «Xogos na natureza»', '10:00–16:00 h: actividades infantiles, «O Garrano da Groba» y «Xogos na natureza»', '10 am–4 pm: children’s activities, “O Garrano da Groba” and “Xogos na natureza”'),
            T('12:30 h: concerto de Algarabía', '12:30 h: concierto de Algarabía', '12:30 pm: Algarabía concert'),
            T('13:30 h: xantar popular', '13:30 h: comida popular', '1:30 pm: community lunch'),
            T('17:00 h, no Castro do Cano dos Mouros: visita teatralizada', '17:00 h, en el Castro do Cano dos Mouros: visita teatralizada', '5 pm, at the Cano dos Mouros hillfort: dramatised tour'),
            T('18:00 h: «Xan das Ondas» (Barafunda)', '18:00 h: «Xan das Ondas» (Barafunda)', '6 pm: “Xan das Ondas” (Barafunda)'),
            T('19:00 h: teatro, «O mellor de cada casa»', '19:00 h: teatro, «O mellor de cada casa»', '7 pm: theatre, “O mellor de cada casa”'),
            T('20:00 h: «Tra-lo Mosteiro»', '20:00 h: «Tra-lo Mosteiro»', '8 pm: “Tra-lo Mosteiro”')],
          n: T('O debuxo do cartel foi o gañador dun concurso infantil.', 'El dibujo del cartel fue el ganador de un concurso infantil.', 'The poster drawing won a children’s competition.') },
        { y: '2024', wide: true, cartel: ['f-cartel-2024', 360, 510], d: T('7 e 8 de setembro', '7 y 8 de septiembre', '7–8 September'), t: T('Fin de semana cultural', 'Fin de semana cultural', 'A cultural weekend'),
          li: [T('Sábado 7, 18:00 h, Área de lecer O Cabezo: xogos populares e probas tradicionais, co grupo folclórico Tra-lo Mosteiro de Oia; comida e bebida a prezos populares', 'Sábado 7, 18:00 h, área recreativa O Cabezo: juegos populares y pruebas tradicionales, con el grupo folclórico Tra-lo Mosteiro de Oia; comida y bebida a precios populares', 'Saturday 7, 6 pm, O Cabezo leisure area: traditional games and contests, with the Tra-lo Mosteiro folk group from Oia; food and drink at low prices'),
            T('Domingo 8, 9:30 h, dende o Eirado de Viladesuso: andaina de 6,5 km polos barrios do Sobral e Serraseca, as Sobreiras do Faro, o castro do Cano dos Mouros e a Silla do Rei', 'Domingo 8, 9:30 h, desde el Eirado de Viladesuso: caminata de 6,5 km por los barrios de O Sobral y Serraseca, los alcornoques de O Faro, el castro del Cano dos Mouros y la Silla do Rei', 'Sunday 8, 9:30 am, from the Eirado de Viladesuso: 6.5 km walk through the Sobral and Serraseca neighbourhoods, the Faro cork oaks, the Cano dos Mouros hillfort and the Silla do Rei'),
            T('Domingo 8, 18:00 h, Castro do Cano dos Mouros: visita guiada con Carlos Otero, director da escavación (CSIC)', 'Domingo 8, 18:00 h, Castro do Cano dos Mouros: visita guiada con Carlos Otero, director de la excavación (CSIC)', 'Sunday 8, 6 pm, Cano dos Mouros hillfort: guided tour with Carlos Otero, director of the excavation (CSIC)'),
            T('Teatro do Ar coa obra «Seca» e solpor cos Remexidos', 'Teatro do Ar con la obra «Seca» y puesta de sol con Os Remexidos', 'Teatro do Ar with the play “Seca”, and sunset with Os Remexidos')],
          n: T('Organizaron a AAVV San Miguel de Viladesuso e a Comunidade de Montes, coa colaboración do Concello de Oia.', 'Organizaron la AAVV San Miguel de Viladesuso y la Comunidad de Montes, con la colaboración del Concello de Oia.', 'Organised by the AAVV San Miguel de Viladesuso and the community forest, with the support of Oia Council.') },
        { y: '2025', cartel: ['f-cartel-2025', 360, 510], d: T('5–7 de setembro', '5–7 de septiembre', '5–7 September'), t: T('Tres días de programación e máis actividades', 'Tres días de programación y más actividades', 'Three days and more activities'), wide: true,
          p: T('O festival deu un paso máis e ampliou a súa programación a tres días. A cita foi organizada pola AAVV San Miguel de Viladesuso e pola Comunidade de Montes de Viladesuso, co obxectivo de reforzar a convivencia veciñal e poñer en valor o patrimonio e a memoria da parroquia.',
               'El festival dio un paso más y amplió su programación a tres días. La cita fue organizada por la AAVV San Miguel de Viladesuso y la Comunidad de Montes de Viladesuso, con el objetivo de reforzar la convivencia vecinal y poner en valor el patrimonio y la memoria de la parroquia.',
               'The festival took another step forward and grew to three days. It was organised by the AAVV San Miguel de Viladesuso (residents’ association) and the Viladesuso community forest, to strengthen community life and showcase the parish’s heritage and memory.'),
          li: [T('Venres 5: paseo e visita nocturna polo núcleo de Viladesuso, da man dun proxecto local de turismo, para repasar historias, espazos e memorias da parroquia.',
                 'Viernes 5: paseo y visita nocturna por el núcleo de Viladesuso, de la mano de un proyecto local de turismo, para repasar historias, espacios y memorias de la parroquia.',
                 'Friday 5: evening walk and night tour of Viladesuso village, led by a local tourism project, revisiting the parish’s stories, places and memories.'),
               T('Sábado 6: xornada en O Cabezo, xunto á PO-552, con xogos e competicións populares para todas as idades, obradoiros e actividades de temática prehistórica, música, comida e bebida. Pola noite, actuación do grupo local Os Remexidos.',
                 'Sábado 6: jornada en O Cabezo, junto a la PO-552, con juegos y competiciones populares para todas las edades, talleres y actividades de temática prehistórica, música, comida y bebida. Por la noche, actuación del grupo local Os Remexidos.',
                 'Saturday 6: a day at O Cabezo, by the PO-552 road, with traditional games and contests for all ages, prehistory-themed workshops and activities, music, food and drink. In the evening, a performance by local band Os Remexidos.'),
               T('Domingo 7, día grande do Rei Sol: pola mañá, presentación cultural con participación musical de Gema Rodríguez Gil. Pola tarde, no Cano dos Mouros, talleres e xogos de temática prehistórica, teatro da compañía N+1 coa obra «Circunloquio», queimada popular e concerto de Os Remexidos.',
                 'Domingo 7, día grande del Rei Sol: por la mañana, presentación cultural con participación musical de Gema Rodríguez Gil. Por la tarde, en el Cano dos Mouros, talleres y juegos de temática prehistórica, teatro de la compañía N+1 con la obra «Circunloquio», queimada popular y concierto de Os Remexidos.',
                 'Sunday 7, the main Rei Sol day: in the morning, a cultural presentation with music by Gema Rodríguez Gil. In the afternoon, at Cano dos Mouros, prehistory-themed workshops and games, theatre by the N+1 company with “Circunloquio”, a community queimada and a concert by Os Remexidos.')],
          n: T('Esta edición consolidou a tendencia a ampliar a programación, combinando patrimonio, literatura, teatro, música, xogos populares e actividades para público familiar.',
               'Esta edición consolidó la tendencia a ampliar la programación, combinando patrimonio, literatura, teatro, música, juegos populares y actividades para público familiar.',
               'This edition confirmed the trend towards a fuller programme, combining heritage, literature, theatre, music, traditional games and family activities.') },
        { y: '2026', cartel: ['f-cartel-2026', 360, 509], d: T('4, 5 e 6 de setembro', '4, 5 y 6 de septiembre', '4–6 September'), t: T('Un fin de semana de cultura, tradición e convivencia', 'Un fin de semana de cultura, tradición y convivencia', 'A weekend of culture, tradition and community'), wide: true,
          p: T('Organizado pola AAVV San Miguel de Viladesuso e pola Comunidade de Montes de Viladesuso: tres xornadas de actividades gratuítas e sen necesidade de inscrición previa. Durante a tarde do sábado e a mañá do domingo haberá bebida e empanadas a prezos populares.',
               'Organizado por la AAVV San Miguel de Viladesuso y la Comunidad de Montes de Viladesuso: tres jornadas de actividades gratuitas y sin necesidad de inscripción previa. Durante la tarde del sábado y la mañana del domingo habrá bebida y empanadas a precios populares.',
               'Organised by the AAVV San Miguel de Viladesuso (residents’ association) and the Viladesuso community forest: three days of free activities, with no booking needed. On Saturday afternoon and Sunday morning there will be drinks and empanadas at low prices.'),
          li: [T('Venres 4, 20:00 h: paseo e visita nocturna polo núcleo de Viladesuso, de dúas horas, coordinada por unha guía local, desde a igrexa parroquial ata o Eirado. Coincide cos 230 anos de historia da parroquia desde 1796.',
                 'Viernes 4, 20:00 h: paseo y visita nocturna por el núcleo de Viladesuso, de dos horas, coordinada por una guía local, desde la iglesia parroquial hasta el Eirado. Coincide con los 230 años de historia de la parroquia desde 1796.',
                 'Friday 4, 8 pm: a two-hour evening walk and night tour of Viladesuso village, led by a local guide, from the parish church to the Eirado. It marks 230 years of parish history since 1796.'),
               T('Sábado 5, 17:00 h: xogos e competicións populares na área de O Cabezo, xunto á PO-552, da man de Barafunda Animación, para familias e veciñanza.',
                 'Sábado 5, 17:00 h: juegos y competiciones populares en el área de O Cabezo, junto a la PO-552, de la mano de Barafunda Animación, para familias y vecindario.',
                 'Saturday 5, 5 pm: traditional games and contests at the O Cabezo area, by the PO-552 road, run by Barafunda Animación, for families and neighbours.'),
               T('Domingo 6, xornada grande do Rei Sol: 12:00 h, na Casa dos Montes de Viladesuso, presentación da novela «El artista maldito», do escritor local Anxelo Gonzalves Vicente. 18:00 h, no Cano dos Mouros, taller «As cores da Prehistoria». 19:00 h, teatro da compañía N+1 con «Circunloquio» (teatro xestual, danza e acrobacia). 21:00 h, contemplación comunitaria do atardecer e música de Os Remexidos.',
                 'Domingo 6, jornada grande del Rei Sol: 12:00 h, en la Casa dos Montes de Viladesuso, presentación de la novela «El artista maldito», del escritor local Anxelo Gonzalves Vicente. 18:00 h, en el Cano dos Mouros, taller «As cores da Prehistoria». 19:00 h, teatro de la compañía N+1 con «Circunloquio» (teatro gestual, danza y acrobacia). 21:00 h, contemplación comunitaria del atardecer y música de Os Remexidos.',
                 'Sunday 6, the main Rei Sol day: 12 noon, at the Casa dos Montes de Viladesuso, launch of the novel “El artista maldito” by local writer Anxelo Gonzalves Vicente. 6 pm, at Cano dos Mouros, the workshop “As cores da Prehistoria” (The colours of prehistory). 7 pm, theatre by the N+1 company with “Circunloquio” (physical theatre, dance and acrobatics). 9 pm, watching the sunset together, with music by Os Remexidos.')],
          n: T('A edición de 2026 mantén o espírito do festival e reforza a súa dimensión cultural, patrimonial e veciñal, cun programa que vai da visita nocturna ao teatro, da prehistoria á literatura e do atardecer á música.',
               'La edición de 2026 mantiene el espíritu del festival y refuerza su dimensión cultural, patrimonial y vecinal, con un programa que va de la visita nocturna al teatro, de la prehistoria a la literatura y del atardecer a la música.',
               'The 2026 edition keeps the festival’s spirit and strengthens its cultural, heritage and community side, with a programme ranging from a night tour to theatre, from prehistory to literature and from sunset to music.') }
      ],
      lists: [
        { h: T('O que se mantén', 'Lo que se mantiene', 'What stays the same'), items: [
          T('O Castro do Cano dos Mouros como escenario principal', 'El Castro do Cano dos Mouros como escenario principal', 'The Cano dos Mouros hillfort as the main venue'),
          T('A andaina guiada para coñecer o territorio', 'La caminata guiada para conocer el territorio', 'A guided walk to get to know the land'),
          T('O xantar popular como espazo de convivencia', 'La comida popular como espacio de convivencia', 'A community lunch to share'),
          T('Actividades infantís, música, danza e teatro', 'Actividades infantiles, música, danza y teatro', 'Children’s activities, music, dance and theatre'),
          T('O concerto folk ao atardecer', 'El concierto folk al atardecer', 'A folk concert at sunset'),
          T('A implicación da veciñanza e das entidades locais', 'La implicación del vecindario y de las entidades locales', 'Local people and organisations getting involved')] },
        { h: T('Por que importa', 'Por qué importa', 'Why it matters'), ol: true, items: [
          T('Dá visibilidade ao Castro do Cano dos Mouros e ao patrimonio arqueolóxico de Viladesuso.', 'Da visibilidad al Castro do Cano dos Mouros y al patrimonio arqueológico de Viladesuso.', 'It raises the profile of the Cano dos Mouros hillfort and Viladesuso’s archaeology.'),
          T('Fomenta o coñecemento da contorna con andainas e actividades ao aire libre.', 'Fomenta el conocimiento del entorno con caminatas y actividades al aire libre.', 'It helps people know the area through walks and outdoor activities.'),
          T('Recupera e transmite patrimonio inmaterial: música, danza, teatro e tradición oral.', 'Recupera y transmite patrimonio inmaterial: música, danza, teatro y tradición oral.', 'It revives and passes on intangible heritage: music, dance, theatre and oral tradition.'),
          T('Fortalece a comunidade veciñal con espazos de encontro e colaboración.', 'Fortalece la comunidad vecinal con espacios de encuentro y colaboración.', 'It strengthens the community with spaces to meet and work together.'),
          T('Demostra que o patrimonio pode ser vivido, non só contemplado.', 'Demuestra que el patrimonio puede ser vivido, no solo contemplado.', 'It shows that heritage can be lived, not just looked at.')] },
        { h: T('Como participar', 'Cómo participar', 'How to take part'), items: [
          T('Asistindo ás actividades e participando na programación', 'Asistiendo a las actividades y participando en la programación', 'Come along and join the activities'),
          T('Colaborando coa AAVV San Miguel de Viladesuso', 'Colaborando con la AAVV San Miguel de Viladesuso', 'Help the AAVV San Miguel de Viladesuso (residents’ association)'),
          T('Apoiando a Comunidade de Montes de Viladesuso', 'Apoyando a la Comunidad de Montes de Viladesuso', 'Support the Viladesuso community forest'),
          T('Difundindo o festival e o valor do castro', 'Difundiendo el festival y el valor del castro', 'Spread the word about the festival and the hillfort'),
          T('Coidando o patrimonio e a contorna durante e despois do evento', 'Cuidando el patrimonio y el entorno durante y después del evento', 'Look after the heritage and surroundings during and after the event')],
          note: T('As datas e os programas varían en cada edición: consulta a programación oficial antes de asistir.', 'Las fechas y los programas varían en cada edición: consulta la programación oficial antes de asistir.', 'Dates and programmes change every year: check the official programme before you go.') }
      ],
      outroImg: ['f-teatro-2017', 1600, 1060, T('Narración oral no Castro do Cano dos Mouros, Festival do Rei Sol 2017', 'Narración oral en el Castro do Cano dos Mouros, Festival do Rei Sol 2017', 'Storytelling at the Cano dos Mouros hillfort, Rei Sol Festival 2017')],
      outro: T('Por riba das datas e dos programas, o festival representa a capacidade da veciñanza de organizarse, de coidar o seu patrimonio e de converter o Castro do Cano dos Mouros nun lugar vivo. Desde a Comunidade de Montes seguiremos apoiando e difundindo esta cita, porque o Rei Sol tamén é noso.',
               'Más allá de las fechas y los programas, el festival representa la capacidad del vecindario para organizarse, cuidar su patrimonio y convertir el Castro do Cano dos Mouros en un lugar vivo. Desde la Comunidad de Montes seguiremos apoyando y difundiendo esta cita, porque el Rei Sol también es nuestro.',
               'Beyond dates and programmes, the festival shows how local people can organise themselves, care for their heritage and turn the Cano dos Mouros hillfort into a living place. The community forest will keep supporting and promoting it, because the Rei Sol belongs to us all.'),
      links: [
        [T('Roteiro na Aldea e O Faro: o camiño ata o castro', 'Ruta por la aldea y O Faro: el camino hasta el castro', 'Village and O Faro trail: the way to the hillfort'), '../rutas/roteiro-na-aldea-e-o-faro.html'],
        [T('A lenda do Rei Sol', 'La leyenda del Rei Sol', 'The Rei Sol legend'), '../index.html#patrimonio']
      ] }
  ];
  /* Novos achados: fichas do Instituto de Estudos Miñoráns (2023) */
  var FINDS = [
    { id: 'mamoa-do-nino-do-corvo', n: 'Mámoa do Niño do Corvo', ty: 'mamoa', ll: [42.033737, -8.860919],
      d: T('Mámoa inédita, con visibles marcas de espolio (evidente cono de violación) e coiraza. Mide 10 metros N/S por 11 metros L/O e ten eucaliptos e piñeiros enriba. Vense pedras da coiraza e algunhas lousas da base; unha delas desprazada uns metros cara ao noroeste.',
           'Mámoa inédita, con visibles marcas de expolio (evidente cono de violación) y coraza. Mide 10 metros N/S por 11 metros E/O y tiene eucaliptos y pinos encima. Se ven piedras de la coraza y algunas losas de la base; una de ellas desplazada unos metros hacia el noroeste.',
           'An unpublished burial mound with visible signs of looting (an obvious looters’ crater) and a stone cairn covering. It measures 10 metres N–S by 11 metres E–W, with eucalyptus and pine growing on top. Cairn stones and some base slabs are visible, one of them shifted a few metres to the north-west.') },
    { id: 'lourido-01', n: 'Lourido 01', ty: 'petro', ll: [42.029577, -8.863991],
      d: T('Petróglifo cun reticulado de 8 × 8 e dúas coviñas, nun lugar cunha forte caída cara ao mar, ao oeste. Accédese polo leste pola pista que vén de Carrubelo, ou polo norte pola que parte da antiga caseta de vixilancia forestal do Niño do Corvo. Está preto de Lourido 2 e 3 e a uns 500 m da Mámoa do Niño do Corvo.',
           'Petroglifo con un reticulado de 8 × 8 y dos cazoletas, en un lugar con una fuerte caída hacia el mar, al oeste. Se accede por el este por la pista que viene de Carrubelo, o por el norte por la que parte de la antigua caseta de vigilancia forestal del Niño do Corvo. Está cerca de Lourido 2 y 3 y a unos 500 m de la Mámoa do Niño do Corvo.',
           'A carving with an 8 × 8 grid and two cup marks, on a site that drops steeply to the sea to the west. It is reached from the east by the track from Carrubelo, or from the north by the one from the old Niño do Corvo forest watch hut. It lies near Lourido 2 and 3, about 500 m from the Niño do Corvo burial mound.') },
    { id: 'lourido-03', n: 'Lourido 03', ty: 'petro', ll: [42.030586, -8.862206], alt: 502,
      d: T('Pequena rocha con coviñas, dous círculos concéntricos e outros sucos de lectura pouco clara.',
           'Pequeña roca con cazoletas, dos círculos concéntricos y otros surcos de lectura poco clara.',
           'A small rock with cup marks, two concentric circles and other grooves that are hard to read.') },
    { id: 'o-capiado-01', n: 'O Capiado 01', ty: 'petro', ll: [42.034267, -8.857332],
      d: T('Laxe solta de 160 × 143 cm e uns 24 cm de grosor, nunha pequena chan da zona do Areeiro chamada O Capiado, ao leste dun vello muro de pedra. Case toda a superficie visible está gravada, con liñas paralelas en todas as direccións e quizais un cuadrúpede esquemático. Podería ser a tampa ou unha lousa dunha mámoa; está a uns 350 m da do Niño do Corvo. O terreo está removido pola maquinaria pesada e corre perigo nos traballos forestais: o IEM informou á Comunidade, balizou a zona e recomenda trasladala a un lugar seguro.',
           'Laja suelta de 160 × 143 cm y unos 24 cm de grosor, en un pequeño llano de la zona del Areeiro llamado O Capiado, al este de un viejo muro de piedra. Casi toda la superficie visible está grabada, con líneas paralelas en todas las direcciones y quizá un cuadrúpedo esquemático. Podría ser la tapa o una losa de una mámoa; está a unos 350 m de la del Niño do Corvo. El terreno está removido por la maquinaria pesada y corre peligro en los trabajos forestales: el IEM informó a la Comunidad, balizó la zona y recomienda trasladarla a un lugar seguro.',
           'A loose slab, 160 × 143 cm and about 24 cm thick, on a small flat in the Areeiro area known as O Capiado, east of an old stone wall. Almost the whole visible surface is carved with parallel lines running every way, and perhaps a schematic four-legged animal. It may be the capstone or a slab from a burial mound; it lies about 350 m from the Niño do Corvo mound. Heavy machinery has churned up the ground and forestry work puts it at risk: the IEM told the community, taped off the area and recommends moving it somewhere safe.') },
    { id: 'o-capiado-02', n: 'O Capiado 02', ty: 'petro', ll: [42.034988, -8.853349], alt: 476,
      d: T('Laxe a ras de chan, por riba do depósito da Fonte do Capiado, con varias coviñas, unha delas rodeada por un pequeno círculo. Está en parte enterrada, nun suco do arado forestal, entre lousas rotas e viradas; noutra lousa próxima hai outra coviña.',
           'Laja a ras de suelo, por encima del depósito de la Fonte do Capiado, con varias cazoletas, una de ellas rodeada por un pequeño círculo. Está en parte enterrada, en un surco del arado forestal, entre losas rotas y volteadas; en otra losa próxima hay otra cazoleta.',
           'A ground-level slab above the Fonte do Capiado water tank, with several cup marks, one of them ringed by a small circle. It is partly buried in a forestry plough furrow among broken and overturned slabs; another slab nearby bears one more cup mark.') },
    { id: 'o-arieiro-01', n: 'O Arieiro 01', ty: 'petro', ll: [42.038316, -8.851364],
      d: T('Grupo de rochas illadas nunha plantación de piñeiros, a uns 40 cm do chan e en sentido norte-sur, á beira da pista do Campo de Blas, que parte da caseta de cazadores da Fonte do Toxo. Ten grupos de coviñas e un par de círculos concéntricos cunha coviña central da que baixa unha liña sinuosa cara ao oeste.',
           'Grupo de rocas aisladas en una plantación de pinos, a unos 40 cm del suelo y en sentido norte-sur, junto a la pista del Campo de Blas, que parte de la caseta de cazadores de la Fonte do Toxo. Tiene grupos de cazoletas y un par de círculos concéntricos con una cazoleta central de la que baja una línea sinuosa hacia el oeste.',
           'A group of isolated rocks in a pine plantation, about 40 cm above the ground and running north–south, beside the Campo de Blas track that starts at the hunters’ hut at Fonte do Toxo. It has clusters of cup marks and a pair of concentric circles around a central cup mark, from which a winding line runs down to the west.') },
    { id: 'fonte-do-campo-de-blas', n: 'Fonte do Campo de Blas', ty: 'petro', ll: [42.040243, -8.851040],
      d: T('Pequena rocha a ras de chan, nun piñeiral da zona do Arieiro, con varias coviñas e dúas figuras antropomorfas esquemáticas: unha coviña da que baixa unha liña cortada por outras máis curtas, como brazos e pernas. A laxe está orientada de leste a oeste, lixeiramente inclinada cara ao oeste.',
           'Pequeña roca a ras de suelo, en un pinar de la zona del Arieiro, con varias cazoletas y dos figuras antropomorfas esquemáticas: una cazoleta de la que baja una línea cortada por otras más cortas, como brazos y piernas. La laja está orientada de este a oeste, ligeramente inclinada hacia el oeste.',
           'A small ground-level rock in a pine stand in the Arieiro area, with several cup marks and two schematic human figures: a cup mark with a line running down from it, crossed by shorter lines like arms and legs. The slab lies east–west, tilting slightly to the west.') },
    { id: 'ladeira-das-aradelas-02', n: 'Ladeira das Aradelas 02', ty: 'petro', ll: [42.043333, -8.843266],
      d: T('Afloramento rochoso a media ladeira nas Aradelas, que cae cara ao oeste, entre monte baixo. Ten unha coviña e unha figura oval, con pías e liñas indeterminadas. Accédese pola EP-2202 e pola pista forestal entre Burgueira e Viladesuso.',
           'Afloramiento rocoso a media ladera en As Aradelas, que cae hacia el oeste, entre monte bajo. Tiene una cazoleta y una figura oval, con pilas y líneas indeterminadas. Se accede por la EP-2202 y por la pista forestal entre Burgueira y Viladesuso.',
           'A rock outcrop halfway down the west-facing slope at As Aradelas, among scrub. It has a cup mark and an oval figure, with basins and unclear lines. Access is from the EP-2202 and the forest track between Burgueira and Viladesuso.') },
    { id: 'cerro-das-aradelas-01', n: 'Cerro das Aradelas 01', ty: 'petro', ll: [42.044332, -8.841456],
      d: T('Coviñas e un pequeno reticulado de 7 × 7 nun pequeno outeiro rochoso, á beira do cortalumes entre Viladesuso e Burgueira. Hai máis coviñas no alto e un número 7 na cara norte. O terreo está removido pola maquinaria.',
           'Cazoletas y un pequeño reticulado de 7 × 7 en un pequeño otero rocoso, junto al cortafuegos entre Viladesuso y Burgueira. Hay más cazoletas en lo alto y un número 7 en la cara norte. El terreno está removido por la maquinaria.',
           'Cup marks and a small 7 × 7 grid on a little rocky knoll beside the firebreak between Viladesuso and Burgueira. There are more cup marks on top and a number 7 on the north face. Machinery has churned up the ground.') },
    { id: 'outeiros-da-secreta', n: 'Outeiros da Secreta', ty: 'petro', ll: [42.048748, -8.840063],
      d: T('Pequeno outeiro rochoso a uns 100 m da estrada municipal; chégase pola EP-2202 dende Baiona, collendo a estrada que baixa a Mougás. Na cara sur, ao abeiro da rocha, hai varias coviñas e dous pequenos círculos con coviña central; 8 ou 9 coviñas forman un círculo cunha maior no centro, e á esquerda hai liñas paralelas indeterminadas.',
           'Pequeño otero rocoso a unos 100 m de la carretera municipal; se llega por la EP-2202 desde Baiona, tomando la carretera que baja a Mougás. En la cara sur, al abrigo de la roca, hay varias cazoletas y dos pequeños círculos con cazoleta central; 8 o 9 cazoletas forman un círculo con una mayor en el centro, y a la izquierda hay líneas paralelas indeterminadas.',
           'A small rocky knoll about 100 m from the municipal road, reached via the EP-2202 from Baiona by taking the road down to Mougás. On the south face, sheltered by the rock, there are several cup marks and two small circles with central cup marks; 8 or 9 cup marks form a ring around a larger one, with unclear parallel lines to the left.') },
    { id: 'regueiro-da-silveira', n: 'Regueiro da Silveira', ty: 'muino', ll: [42.047579, -8.841575],
      d: T('Fragmento de granito dun muíño de man que estaba metido nun muro que pechaba unha antiga leira, á beira da Regueira da Silveira e preto da caseta de cazadores da Fonte do Toxo.',
           'Fragmento de granito de un molino de mano que estaba metido en un muro que cerraba una antigua finca, junto a A Regueira da Silveira y cerca de la caseta de cazadores de la Fonte do Toxo.',
           'A granite fragment of a hand quern that had been built into the wall of an old field, beside A Regueira da Silveira and near the hunters’ hut at Fonte do Toxo.') }
  ];
  var FTY = { mamoa: T('Mámoa', 'Mámoa', 'Burial mound'), petro: T('Petróglifo', 'Petroglifo', 'Rock carving'), muino: T('Muíño de man', 'Molino de mano', 'Hand quern') };
  var FIMG = {"fonte-do-campo-de-blas":[["pc-fonte-do-campo-de-blas-1",800,601,0],["pc-fonte-do-campo-de-blas-2",647,800,1],["pc-fonte-do-campo-de-blas-3",800,601,0]],"ladeira-das-aradelas-02":[["pc-ladeira-das-aradelas-02-1",800,601,0],["pc-ladeira-das-aradelas-02-2",800,617,1]],"lourido-01":[["pc-lourido-01-1",800,601,0],["pc-lourido-01-2",601,800,0],["pc-lourido-01-3",383,268,1]],"lourido-03":[["pc-lourido-03-1",800,601,0],["pc-lourido-03-2",800,754,1]],"mamoa-do-nino-do-corvo":[["pc-mamoa-do-nino-do-corvo-1",800,601,0],["pc-mamoa-do-nino-do-corvo-2",800,601,0],["pc-mamoa-do-nino-do-corvo-3",800,601,0]],"o-arieiro-01":[["pc-o-arieiro-01-1",800,601,0],["pc-o-arieiro-01-2",800,595,1]],"o-capiado-01":[["pc-o-capiado-01-1",800,601,0],["pc-o-capiado-01-2",763,800,1],["pc-o-capiado-01-3",800,601,0]],"o-capiado-02":[["pc-o-capiado-02-1",800,601,0],["pc-o-capiado-02-2",800,498,1]],"outeiros-da-secreta":[["pc-outeiros-da-secreta-1",800,600,0],["pc-outeiros-da-secreta-2",800,600,0],["pc-outeiros-da-secreta-3",800,417,1]],"cerro-das-aradelas-01":[["pc-cerro-das-aradelas-01-1",601,800,0],["pc-cerro-das-aradelas-01-2",800,498,1]],"regueiro-da-silveira":[["pc-regueiro-da-silveira-1",800,601,0],["pc-regueiro-da-silveira-2",763,800,1]]};
  var HUB_C = { n: T('Patrimonio cultural', 'Patrimonio cultural', 'Cultural heritage'),
    s: T('Castros, mámoas, petróglifos e memoria', 'Castros, mámoas, petroglifos y memoria', 'Hillforts, burial mounds, rock carvings and memory'),
    i: T('O monte veciñal de Viladesuso garda milenios de historia: mámoas neolíticas, petróglifos, castros, abrigos prehistóricos e as casetas, muíños e camiños que deixou a vida da parroquia. Aquí recollemos o que sabemos de cada lugar e o inventario que a Comunidade vai completando.',
         'El monte vecinal de Viladesuso guarda milenios de historia: mámoas neolíticas, petroglifos, castros, abrigos prehistóricos y las casetas, molinos y caminos que dejó la vida de la parroquia. Aquí recogemos lo que sabemos de cada lugar y el inventario que la Comunidad va completando.',
         'The Viladesuso community forest holds thousands of years of history: Neolithic burial mounds, rock carvings, hillforts, prehistoric rock shelters, and the huts, mills and paths left by parish life. Here we gather what we know about each place, along with the inventory the community keeps adding to.'),
    img: 'r-petroglifos.webp',
    video: { id: 'S0975gUjggc', t: T('Vídeo sobre o patrimonio cultural do monte de Viladesuso', 'Vídeo sobre el patrimonio cultural del monte de Viladesuso', 'Video on the cultural heritage of the Viladesuso forest') },
    groups: [
      { h: T('Inventario do monte veciñal', 'Inventario del monte vecinal', 'Community forest inventory'),
        note: T('Inventario de patrimonio elaborado pola Comunidade de Montes. Os nomes escríbense como figuran nel.', 'Inventario de patrimonio elaborado por la Comunidad de Montes. Los nombres se escriben en gallego tal como figuran en él.', 'Heritage inventory compiled by the Comunidade de Montes. Names are given in Galician as they appear there.'),
        lists: [
          { h: T('Castros', 'Castros', 'Hillforts'), items: ['Curucha', 'Cividá', 'Cano dos Mouros'] },
          { h: T('Mámoas', 'Mámoas', 'Burial mounds'), items: ['Cruz de Pau', 'Lourido'] },
          { h: T('Petróglifos', 'Petroglifos', 'Rock carvings'), items: ['Cruz do Arieiro', 'Chan da Perdiz', 'Fonte da Lama', 'Campo da Maceira', 'Campo das Abrutias', 'Os Outeiros da Bosta', 'Outeiros da Perdiz', 'Piñeirón', 'A Secreta', 'Cerro das Aradelas', 'Ladeira das Aradelas', 'Fonte de Campo de Bras', 'O Arieiro', 'Regueiro do Arieiro', 'Fonte de Estirpeiro', 'O Capiado 01', 'O Capiado 02', 'Lourido 01', 'Lourido 03'] },
          { h: T('Outros xacementos (non catalogados)', 'Otros yacimientos (no catalogados)', 'Other sites (not catalogued)'), items: ['Refuxio do Outeiro da Chan do Lobado', 'Pedra do Acordo', 'Silla do Rei Sol'] },
          { h: T('Edificacións destacadas', 'Edificaciones destacadas', 'Notable buildings'), items: ['Refuxio da Fonte do Toxo', 'Caseta das Veigas', 'Caseta do Niño do Corvo', 'Caseta do Corroubelo', 'Caseta de Pardapicota', 'Curro de Torroña', 'Caseta da Serriña'] },
          { h: T('Patrimonio etnográfico', 'Patrimonio etnográfico', 'Ethnographic heritage'), items: [T('Muíños: Villela, Queimado, Sucamiño, Salero, Mavia…', 'Molinos: Villela, Queimado, Sucamiño, Salero, Mavia…', 'Mills: Villela, Queimado, Sucamiño, Salero, Mavia…'), 'As Cortes das Ovellas'] },
          { h: T('Lugares de interese', 'Lugares de interés', 'Places of interest'), items: ['Outeiro de Piñeirón', 'Outeiro do Carballo', 'Outeiro dos Pintos', 'Os Outeiros da Abilleira', 'As Laxes do Corno', 'A Buraca'] }
        ] },
      { video: { id: 'OsI9myxQK2s', t: T('Vídeo sobre o patrimonio da aldea de Viladesuso', 'Vídeo sobre el patrimonio de la aldea de Viladesuso', 'Video on the heritage of Viladesuso village') }, h: T('Patrimonio da aldea', 'Patrimonio de la aldea', 'Village heritage'), alt: true,
        note: T('Inventario veciñal en elaboración. Seguimos recollendo nomes e lugares.', 'Inventario vecinal en elaboración. Seguimos recogiendo nombres y lugares.', 'A community inventory in progress. We are still gathering names and places.'),
        lists: [
          { h: T('Barrios', 'Barrios', 'Neighbourhoods'), items: ['Serrallo', 'Os Loureiros', 'Os Pérez', 'A Barroca', 'O Mogollón', 'Os Preáns', 'Serraseca', 'Pagariños', 'O Sobral'] },
          { h: T('Lugares singulares', 'Lugares singulares', 'Notable places'), items: ['A Feira', 'A Serra', 'O Cabezo', 'Casa da Fiada', 'Ponte do río de Broi', 'As Cortes', 'Escola de Pagariños', 'O Eirado', 'Casa da Sociedade', 'Igrexa', 'Reitoral'] },
          { h: T('Camiños', 'Caminos', 'Paths'), items: ['A Xesteira', 'Estrada vella', 'Abilleira', 'Gandarelas', 'Espiñeiro', 'Capalonga', 'Bouzos', 'A Calzadiña', 'Camiño da Casela', 'Camiño do Sobral', 'Camiño da Igrexa'] },
          { h: T('Fontes', 'Fuentes', 'Springs'), items: ['Fonte do Retorto', 'Fonte do Cano (Colón)', 'Fonte do Eirado', 'Fonte dos Preáns', 'Fonte do Xardín', 'Fonte de Serraseca'] },
          { h: T('Muíños', 'Molinos', 'Mills'), items: ['dos Frades', 'do Queimado', 'dos Castiñeiros', 'do Budiño', 'da Carrabeda', 'do Piñeiro', 'de Salero', 'de Villela', 'do Corcubión', 'de Sucamiño', 'Casa de Villela'] },
          { h: T('Oficios', 'Oficios', 'Trades'), items: [T('Telleira do Cuncho', 'Tejar de O Cuncho', 'O Cuncho tile works'), T('Telleira de Roteas', 'Tejar de Roteas', 'Roteas tile works'), 'O Ferreiro', 'O Potro'] }
        ] }
    ] };

  /* Ligazóns co cartafol explícito: así funcionan tamén se o índice se serve como /social ou /espazos (sen barra final) */
  var SEC = document.body.dataset.seccion;
  var DIR = '../' + (SEC === 'social' ? 'social' : SEC === 'cultura' ? 'cultura' : 'espazos') + '/';
  if (SEC === 'cultura') { PAGES = CULT; HUB = HUB_C; ['gl', 'es', 'en'].forEach(function (k) { UI[k].others = UI[k].othersC; UI[k].crumb1 = UI[k].crumbS1; UI[k].crumb2 = UI[k].c_cult; }); }
  if (document.body.dataset.seccion === 'social') { PAGES = SOCIAL; HUB = HUB_S; UI.gl.crumb1 = UI.gl.crumbS1; UI.gl.crumb2 = UI.gl.crumbS2; UI.gl.others = UI.gl.othersS; UI.es.crumb1 = UI.es.crumbS1; UI.es.crumb2 = UI.es.crumbS2; UI.es.others = UI.es.othersS; UI.en.crumb1 = UI.en.crumbS1; UI.en.crumb2 = UI.en.crumbS2; UI.en.others = UI.en.othersS; }

  /* ---------- 3. Render ---------- */
  var page = null; PAGES.forEach(function (p) { if (p.id === pid) page = p; });
  var isHub = pid === 'index';
  if (!page && !isHub) return;

  /* srcset coa copia lixeira de 640 px (js/imgw.js, tools/xerar-variantes.py) */
  var SS = function (d, f, s) { return window.imgSet ? window.imgSet(d, f, s) : ''; };
  /* sizes da cabeceira, tendo en conta o recorte das fotos apaisadas (js/imgw.js) */
  var HERO_SIZES = function (f) { return window.imgHeroSizes ? window.imgHeroSizes(f) : '(max-width: 860px) 88vw, (max-width: 1380px) 38vw, 524px'; };
  var S43 = function (d, f) { return window.imgSrc43 ? window.imgSrc43(d, f) : ''; };
  function hero(p) {
    var img = p.img ? '<figure class="r-hero__img"><picture>' + S43(AR + '../img/', p.img) + '<img src="' + AR + '../img/' + p.img + '"' + SS(AR + '../img/', p.img, HERO_SIZES(p.img)) + ' alt="" width="900" height="990" fetchpriority="high"></picture></figure>'
      : '<figure class="r-hero__img e-ph"><span>' + esc(u(p.ph || 'soon')) + '</span></figure>';
    return '<div class="r-hero__copy">' +
      '<nav class="e-crumb" aria-label="Breadcrumb" data-rise>' + (p.crumb ?
        p.crumb.map(function (c) { return '<a class="link" href="' + c[1] + '">' + esc(L(c[0])) + '</a><span aria-hidden="true">›</span>'; }).join('') + '<span aria-current="page">' + esc(L(p.n)) + '</span>' :
        '<a class="link" href="../index.html#patrimonio">' + esc(u('crumb1')) + '</a><span aria-hidden="true">›</span>' +
        (isHub ? '<span aria-current="page">' + esc(u('crumb2')) + '</span>' : '<a class="link" href="' + DIR + 'index.html">' + esc(u('crumb2')) + '</a>')) + '</nav>' +
      '<h1 class="r-title" data-rise style="--i:1">' + esc(L(p.n)) + '</h1>' +
      '<p class="r-sub" data-rise style="--i:2">' + esc(L(p.s)) + '</p>' +
      '<p class="r-intro" data-rise style="--i:3">' + vds(esc(L(p.i))) + '</p>' +
      (p.i2 ? '<p class="r-intro" data-rise style="--i:4">' + esc(L(p.i2)) + '</p>' : '') + '</div>' + img;
  }
  function factsHtml(f) {
    return '<div class="wrap r-ficha e-ficha" style="--n:' + f.length + '">' + f.map(function (x, i) {
      return '<div class="r-fact" data-reveal style="--i:' + i + '"><span>' + esc(L(x[0])) + '</span><strong>' + vds(esc(L(x[1]))) + '</strong></div>';
    }).join('') + '</div>';
  }
  /* sizes do móbil: 88vw e non os 90vw reais a propósito. Nos Android habituais (412 px a 1,75×)
     a foto precisa 649 px e a copia de 640 quedaba un 1,4 % curta, así que o navegador baixaba
     o orixinal (até 70 KB máis por foto). Estirar un 1,4 % non se nota. */
  var CARD_SIZES = '(max-width: 700px) 88vw, 400px';
  function cards(list) {
    return '<div class="e-cards">' + list.map(function (p, i) {
      /* recorte 16:10 xa feito na posición da tarxeta (tools/xerar-variantes.py) ou, se non hai, a foto enteira */
      var crop = p.img && window.imgCard ? window.imgCard(AR + '../img/', p.img, CARD_SIZES) : '';
      var media = !p.img ? '<div class="e-ph e-ph--card"><span>' + esc(u(p.ph || 'soon')) + '</span></div>'
        : crop ? '<img' + crop + ' alt="" loading="lazy">'
        : '<img src="' + AR + '../img/' + p.img + '"' + SS(AR + '../img/', p.img, CARD_SIZES) + ' alt="" loading="lazy" width="900" height="990"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '>';
      return '<a class="r-card e-card' + (p.soon ? ' is-soon' : '') + '" href="' + DIR + p.id + '.html" data-reveal style="--i:' + i + '">' + media +
        '<div><h3>' + esc(L(p.n)) + '</h3><span class="sci">' + esc(L(p.s)) + '</span><p>' + esc(L(p.card)) + '</p>' +
        '<span class="meta">' + esc(p.soon ? u('soon') : u('open')) + ' <span class="arrow-i">→</span></span></div></a>';
    }).join('') + '</div>';
  }
  function habHtml(h, i) {
    var sheet = [['def', h.def], ['eco', h.eco], ['flora', h.flora], ['fauna', h.fauna]].filter(function (x) { return x[1]; });
    return '<article class="e-hab' + (h.pr ? ' is-prio' : '') + '" data-reveal style="--i:' + (i % 3) + '">' +
      '<header><span class="e-code">' + h.c + (h.pr ? '*' : '') + '</span>' + (h.pr ? '<span class="e-prio">' + esc(u('prio')) + '</span>' : '') + '</header>' +
      '<h3>' + esc(L(h.n)) + '</h3><p>' + esc(L(h.l)) + '</p>' +
      '<details><summary>' + esc(u('more')) + '</summary><p class="e-note">' + esc(u('moreNote')) + '</p><dl>' +
      sheet.map(function (x) { return '<dt>' + esc(u(x[0])) + '</dt><dd>' + esc(L(x[1])) + '</dd>'; }).join('') + '</dl></details></article>';
  }
  var MAP = {"d":"M263.9 72.3 L269.6 73.2 L278.1 72.8 L282.4 72.3 L289.6 74.0 L296.2 77.4 L301.5 81.5 L302.5 87.2 L300.6 91.7 L297.4 94.4 L295.2 99.3 L295.0 104.2 L295.0 110.1 L293.1 116.3 L289.1 121.2 L286.1 125.2 L283.7 131.8 L285.2 141.2 L287.8 149.7 L289.1 158.6 L288.4 165.4 L289.7 170.9 L288.8 181.3 L296.7 196.4 L323.7 234.8 L337.9 246.5 L350.4 252.2 L364.9 252.0 L380.6 247.4 L391.6 237.2 L399.3 229.7 L407.4 220.0 L412.8 216.8 L420.4 221.4 L423.8 230.6 L422.8 239.9 L420.4 249.1 L416.4 259.9 L413.6 267.1 L408.7 276.9 L404.7 283.3 L402.2 290.0 L399.8 296.6 L399.0 301.9 L396.0 309.0 L399.2 313.4 L409.8 316.0 L420.0 316.4 L435.5 313.8 L448.5 313.0 L461.2 314.3 L469.7 314.5 L473.0 309.9 L478.0 308.5 L484.9 309.5 L489.1 311.6 L493.4 313.6 L499.2 314.1 L504.5 315.4 L509.1 316.1 L514.7 315.4 L518.5 317.3 L521.2 320.8 L522.2 323.6 L522.8 327.4 L525.9 330.3 L530.8 332.4 L534.8 331.9 L538.8 332.3 L542.6 333.1 L548.8 335.3 L553.9 336.1 L559.6 337.0 L570.3 336.5 L575.8 335.3 L579.8 333.6 L584.7 333.4 L588.7 333.4 L598.3 330.8 L606.3 327.0 L608.2 321.5 L607.8 315.3 L605.5 309.9 L604.5 304.1 L606.2 300.6 L613.9 299.1 L621.8 301.1 L626.8 301.3 L630.7 303.1 L633.4 306.5 L636.7 312.6 L637.7 316.8 L637.9 323.3 L638.2 328.7 L634.2 332.6 L626.9 332.8 L621.4 333.1 L618.0 334.4 L612.5 337.4 L608.5 339.3 L603.8 341.0 L599.6 342.5 L596.4 343.3 L590.0 344.6 L582.6 346.3 L578.5 347.6 L573.4 349.3 L569.6 351.2 L564.3 351.4 L557.1 349.7 L548.8 347.8 L543.9 347.2 L539.0 347.0 L533.5 345.7 L530.1 344.4 L524.2 342.1 L516.5 339.9 L509.1 337.2 L504.4 331.9 L499.3 329.1 L493.6 327.8 L489.2 327.0 L483.7 326.7 L478.2 327.7 L472.8 329.0 L470.2 329.8 L464.9 330.1 L458.9 330.2 L454.7 330.7 L445.3 330.9 L439.6 332.4 L435.8 334.2 L430.9 335.8 L426.8 337.0 L420.5 339.1 L414.2 341.0 L408.2 344.0 L403.5 346.7 L397.2 350.9 L393.3 356.1 L390.2 362.2 L389.0 367.0 L389.2 370.4 L390.2 375.0 L391.4 379.4 L390.1 383.3 L388.2 388.1 L388.8 394.5 L390.9 398.3 L393.5 400.7 L395.8 402.9 L397.6 405.7 L397.6 409.7 L397.4 413.2 L397.7 416.2 L399.4 420.4 L401.3 423.7 L404.1 426.8 L406.7 429.2 L407.6 431.0 L408.9 434.2 L408.9 438.7 L407.6 442.7 L404.8 450.6 L406.5 455.6 L409.2 460.5 L414.3 465.8 L419.4 470.4 L424.7 474.9 L431.1 480.4 L436.2 488.5 L439.4 495.9 L440.5 504.4 L441.6 509.0 L443.1 512.9 L444.4 516.8 L448.8 520.9 L454.5 525.7 L459.9 529.1 L464.8 530.1 L470.1 534.8 L479.5 537.6 L489.5 539.3 L502.1 541.1 L510.9 540.9 L520.6 537.5 L529.8 532.2 L539.2 524.5 L546.8 517.4 L548.8 512.0 L549.8 507.0 L552.6 500.6 L555.8 495.5 L557.7 491.6 L559.2 489.6 L561.9 485.6 L568.4 482.1 L575.4 478.2 L585.4 474.1 L592.5 471.2 L598.7 467.2 L604.5 463.8 L610.4 460.6 L614.6 455.8 L616.6 451.9 L621.9 446.3 L626.8 444.9 L629.4 441.7 L630.4 438.2 L634.9 435.7 L640.0 432.8 L644.5 430.7 L649.5 427.2 L653.8 426.5 L659.7 425.2 L666.3 422.0 L676.7 419.8 L683.8 419.8 L693.2 417.3 L697.2 415.0 L702.4 412.4 L708.5 409.3 L716.9 407.2 L725.2 403.0 L735.5 398.6 L741.6 399.7 L745.1 402.3 L746.5 407.5 L749.1 410.3 L754.2 412.6 L759.2 415.7 L759.2 418.7 L753.3 419.9 L748.6 420.1 L741.6 420.3 L735.0 420.1 L725.2 420.6 L717.4 423.4 L712.3 430.9 L708.5 434.7 L703.8 440.7 L698.7 446.7 L688.1 445.6 L682.8 439.2 L667.6 436.4 L656.6 431.3 L640.5 440.5 L644.1 446.8 L639.1 449.9 L634.2 454.8 L629.0 460.9 L622.2 465.6 L614.2 471.9 L608.8 478.0 L605.3 485.1 L601.3 491.2 L595.2 496.1 L588.2 500.1 L575.8 505.7 L566.1 511.3 L560.5 516.7 L555.4 523.5 L549.3 531.3 L533.8 538.1 L529.8 541.2 L522.8 547.0 L517.6 552.9 L509.9 558.3 L499.8 562.3 L495.1 563.9 L489.0 567.0 L483.1 569.1 L475.1 569.8 L467.4 570.0 L459.0 570.0 L453.1 569.8 L447.2 567.7 L441.6 565.1 L434.8 561.6 L429.4 560.6 L417.5 559.9 L410.5 562.6 L399.9 564.3 L381.6 556.3 L371.0 551.2 L361.4 543.3 L356.6 536.3 L355.1 525.7 L359.3 520.2 L362.3 517.6 L367.0 515.9 L370.4 512.7 L370.4 509.5 L365.7 500.9 L361.6 489.2 L358.9 477.9 L357.0 470.7 L354.2 466.0 L346.1 459.0 L343.6 455.8 L339.3 448.6 L335.3 441.8 L330.6 436.3 L322.1 434.8 L317.9 433.2 L310.7 433.5 L304.2 434.3 L298.4 437.1 L291.8 442.4 L282.1 446.3 L274.0 448.5 L268.2 447.9 L260.1 443.1 L253.3 434.5 L247.2 423.7 L242.1 410.8 L240.8 402.4 L241.2 394.1 L241.2 383.3 L243.8 371.6 L247.1 366.3 L254.9 361.3 L262.4 355.2 L271.2 351.3 L277.2 350.4 L300.1 349.4 L306.7 351.3 L312.1 354.4 L315.1 360.7 L322.1 370.2 L328.4 372.9 L333.4 380.7 L335.1 384.3 L338.1 387.3 L342.4 387.2 L345.0 386.4 L346.9 379.7 L348.1 373.3 L348.8 365.8 L347.4 357.4 L343.3 349.4 L339.1 343.0 L338.9 333.8 L339.8 319.3 L335.0 308.0 L333.2 303.7 L314.8 297.6 L302.9 296.5 L289.7 294.2 L281.4 293.7 L276.5 294.3 L269.9 292.4 L262.9 290.0 L259.3 287.1 L260.0 283.3 L267.4 277.5 L269.7 272.2 L270.6 264.8 L269.9 256.1 L268.7 248.6 L265.1 241.6 L262.3 237.8 L257.8 232.9 L256.2 227.1 L256.8 221.7 L257.2 215.5 L256.1 204.4 L255.6 197.4 L260.0 190.4 L259.6 181.7 L256.8 175.4 L254.9 170.5 L255.1 166.0 L255.1 157.5 L253.2 146.5 L251.0 139.7 L248.1 130.7 L245.9 120.1 L248.5 111.2 L250.6 100.6 L249.1 90.2 L247.7 84.9 L246.5 79.6 L247.3 75.5 L248.6 72.1 L250.9 70.8 L256.2 70.0 L263.9 72.3Z","s":1.4773,"grid":[["v",39.9,513050],["v",113.7,513100],["v",187.6,513150],["v",261.5,513200],["v",335.3,513250],["v",409.2,513300],["v",483.1,513350],["v",556.9,513400],["v",630.8,513450],["v",704.7,513500],["v",778.5,513550],["v",852.4,513600],["v",926.3,513650],["h",625.6,4655400],["h",551.7,4655450],["h",477.9,4655500],["h",404.0,4655550],["h",330.1,4655600],["h",256.3,4655650],["h",182.4,4655700],["h",108.5,4655750],["h",34.7,4655800]]};
  function mapHtml() {
    var g = MAP.grid.map(function (l) { return l[0] === 'v' ? '<line x1="' + l[1] + '" y1="0" x2="' + l[1] + '" y2="640"/>' : '<line x1="0" y1="' + l[1] + '" x2="1000" y2="' + l[1] + '"/>'; }).join('');
    var bar = Math.round(100 * MAP.s);
    return '<section class="section section--alt" aria-labelledby="e-map-t"><div class="wrap">' +
      '<h2 class="h2" id="e-map-t" data-reveal>' + esc(u('mapT')) + '</h2>' +
      '<figure class="r-mapbox e-map" data-reveal><svg viewBox="0 0 1000 640" role="img" aria-label="' + esc(u('mapT')) + ': «Vila de Suso», 2,36 ha">' +
        '<defs><pattern id="e-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="10" stroke="#5F93AE" stroke-width="2" opacity=".35"/></pattern></defs>' +
        '<rect width="1000" height="640" fill="#F1F7F3"/><g stroke="#BCE0C9" stroke-width="1" opacity=".8">' + g + '</g>' +
        '<path class="e-poly-halo" d="' + MAP.d + '"/><path class="e-poly" d="' + MAP.d + '"/><path d="' + MAP.d + '" fill="url(#e-hatch)"/>' +
        '<g font-family="Karla, sans-serif" fill="#1F3B33"><g transform="translate(940 60)"><path d="M0 -26 L10 8 L0 2 L-10 8Z" fill="#1F3B33"/><text y="28" text-anchor="middle" font-size="15" font-weight="700">N</text></g>' +
        '<g transform="translate(40 600)"><rect width="' + bar + '" height="8" fill="#1F3B33"/><rect width="' + (bar / 2) + '" height="8" fill="#fff" stroke="#1F3B33"/><text y="-8" font-size="14">0</text><text x="' + bar + '" y="-8" font-size="14" text-anchor="middle">100 m</text></g>' +
        '<text x="40" y="52" font-family="Fraunces, serif" font-size="24" font-style="italic">«Vila de Suso»</text><text x="40" y="78" font-size="14" fill="#4A665C">IZHG 114041 · 2,36 ha</text></g>' +
      '</svg><figcaption>' + esc(u('mapNote')) + '</figcaption></figure>' +
      '<p class="e-links" data-reveal><a class="link" href="' + AR + '../data/humidal-vila-de-suso.geojson" download>' + esc(u('geo')) + ' ↓</a>' +
      '<a class="link" href="https://mapas.xunta.gal/visores/conservaciondanatureza/" target="_blank" rel="noopener">' + esc(u('visor')) + ' ↗</a>' +
      '<a class="link" href="' + AR + '../docs/DOG-2023-inventario-zonas-humidas.pdf" target="_blank" rel="noopener">' + esc(u('dog')) + ' ↗</a>' +
      '<a class="link" href="https://www.google.com/maps/search/?api=1&query=42.052137,-8.838926" target="_blank" rel="noopener">' + esc(u('gmaps')) + ' ↗</a></p>' +
      '</div></section>';
  }

  /* figuras dentro dun bloque de texto (ampliables, grupo 'bd' da caixa de ampliación) */
  function bfigHtml(f) {
    return '<div class="e-bfig">' + f.map(function (x) {
      var k = page.bdLb.length, cap = L(x[3]); page.bdLb.push([x[0], x[1], x[2], cap]);
      return '<figure><a href="' + AR + '../img/' + x[0] + '-xl.webp" data-lb="' + k + '" data-lbs="bd" aria-label="' + esc(u('enlarge') + ': ' + cap) + '">' +
        '<img src="' + AR + '../img/' + x[0] + '.webp"' + SS(AR + '../img/', x[0] + '.webp', '(max-width: 860px) 44vw, 260px') + ' alt="' + esc(cap) + '" loading="lazy" width="' + x[1] + '" height="' + x[2] + '"></a><figcaption>' + esc(cap) + '</figcaption></figure>';
    }).join('') + '</div>';
  }
  function galHtml(g) {
    return '<section class="section e-sec-gal"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('galT')) + '</h2><div class="e-gal' + (g.length <= 2 ? ' e-gal--row' : g.length === 3 ? (g[0][1] > g[0][2] * 1.2 ? ' e-gal--row e-gal--lead' : ' e-gal--row') : '') + '">' +
      g.map(function (x, i) {
        return '<figure class="e-gal__it" data-reveal style="--i:' + (i % 3) + ';--r:' + (x[1] / x[2]).toFixed(3) + '"><a href="' + AR + '../img/' + x[0] + '-xl.webp" data-lb="' + i + '" aria-label="' + esc(u('enlarge')) + ': ' + esc(L(x[3])) + '">' +
          '<img src="' + AR + '../img/' + x[0] + '.webp"' + SS(AR + '../img/', x[0] + '.webp', CARD_SIZES) + ' alt="' + esc(L(x[3])) + '" loading="lazy" width="' + x[1] + '" height="' + x[2] + '"></a><figcaption>' + esc(L(x[3])) + '</figcaption></figure>';
      }).join('') + '</div></div></section>';
  }
  /* modelo 3D de Sketchfab (o iframe só carga ao chegar a el) */
  function m3dHtml(m) {
    var h = L(T('Modelo 3D', 'Modelo 3D', '3D model')), by = L(T('de', 'de', 'by')), on = L(T('en', 'en', 'on'));
    return '<section class="section section--alt e-sec-vid"><div class="wrap"><h2 class="h2" data-reveal>' + esc(h) + '</h2>' +
      '<div class="e-video e-3d" data-reveal><iframe title="' + esc(m.t) + '" src="https://sketchfab.com/models/' + m.id + '/embed" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen></iframe></div>' +
      '<p class="e-3d__cred" data-reveal><a class="link" href="' + m.url + '" target="_blank" rel="noopener">' + esc(m.t) + '</a> ' + by + ' <a class="link" href="' + m.byUrl + '" target="_blank" rel="noopener">' + esc(m.by) + '</a> ' + on + ' <a class="link" href="https://sketchfab.com" target="_blank" rel="noopener">Sketchfab ↗</a></p></div></section>';
  }
  function vidHtml(v) {
    return '<section class="section section--alt e-sec-vid"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('vidT')) + '</h2>' +
      '<div class="e-video" data-reveal><iframe src="https://www.youtube-nocookie.com/embed/' + v.id + '" title="' + esc(L(v.t)) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
      '<p class="e-links" data-reveal><a class="link" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener">YouTube ↗</a></p></div></section>';
  }
  /* ---------- Toponimia (js/tracks.js, xerado de data/toponimia-do-monte.kmz) ---------- */
  var TK = window.MV_TRACKS || null, TCATS = ['cult', 'auga', 'relevo', 'campo', 'const', 'outros'], topoSel = 'all';
  var TCOL = { cult: '#B07A4E', auga: '#4F87A6', relevo: '#7D7F5A', campo: '#5E9E7E', const: '#C9A227', outros: '#8E9B95' };
  var TNOTE = { 'Manantial': ['Manancial', 'Manantial', 'Spring'], 'Castro': ['Castro', 'Castro', 'Hillfort'], 'Petróglifos': ['Petróglifos', 'Petroglifos', 'Rock carvings'],
    'Enclavado': ['Enclavado', 'Enclavado', 'Enclave'], 'Árbores senlleiras': ['Árbores senlleiras', 'Árboles singulares', 'Remarkable trees'], 'Construcións': ['Construcións', 'Construcciones', 'Buildings'],
    'Lugar de Interese Cultural': ['Lugar de interese cultural', 'Lugar de interés cultural', 'Site of cultural interest'], 'Elemento de Interese Cultural': ['Elemento de interese cultural', 'Elemento de interés cultural', 'Feature of cultural interest'],
    'Xacemento arqueolóxico': ['Xacemento arqueolóxico', 'Yacimiento arqueológico', 'Archaeological site'], 'Xacementos arqueolóxicos': ['Xacementos arqueolóxicos', 'Yacimientos arqueológicos', 'Archaeological sites'],
    'Muíño': ['Muíño', 'Molino', 'Mill'], 'Desaparecida': ['Desaparecida', 'Desaparecida', 'No longer exists'] };
  var tNote = function (d) { var t = TNOTE[d]; return !d ? '' : t ? t[{ gl: 0, es: 1, en: 2 }[lang] || 0] : d; };
  function topoFacts() {
    var n = {}; TK.topo.forEach(function (t) { n[t[4]] = (n[t[4]] || 0) + 1; });
    return [[T('Topónimos', 'Topónimos', 'Place names'), String(TK.topo.length)]].concat(['auga', 'relevo', 'campo', 'cult'].map(function (c) {
      return [{ gl: UI.gl['c_' + c], es: UI.es['c_' + c], en: UI.en['c_' + c] }, String(n[c] || 0)];
    }));
  }
  function topoProj(extra) {
    var pts = TK.topo.map(function (t) { return [t[2], t[3]]; }).concat(TK.linde ? TK.linde.per : [], extra || []);
    var la = pts.map(function (p) { return p[0]; }), lo = pts.map(function (p) { return p[1]; });
    var la0 = Math.min.apply(0, la), la1 = Math.max.apply(0, la), lo0 = Math.min.apply(0, lo), lo1 = Math.max.apply(0, lo);
    var kx = Math.cos((la0 + la1) / 2 * Math.PI / 180), W = 1000, pad = 30, sc = (W - 2 * pad) / ((lo1 - lo0) * kx), H = Math.round((la1 - la0) * sc + 2 * pad);
    return { W: W, H: H, sc: sc, P: function (p) { return [pad + (p[1] - lo0) * kx * sc, pad + (la1 - p[0]) * sc]; } };
  }
  function lindeSvg(pr) {
    if (!TK.linde || !TK.linde.per) return '';
    function ring(pts) { return pts.map(function (p, i) { var q = pr.P(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + 'Z'; }
    return '<path class="e-linde" fill-rule="evenodd" d="' + ring(TK.linde.per) + TK.linde.enc.map(function (e) { return ring(e.p); }).join('') + '"><title>' + esc(u('lindeT')) + '</title></path>';
  }
  function topoHtml() {
    var pr = topoProj(), mpp = 111320 / pr.sc, bar = [250, 500, 1000].filter(function (m) { return m / mpp < 200; }).pop();
    var trk = Object.keys(TK.routes).map(function (k) {
      return '<path d="' + TK.routes[k].line.map(function (p, i) { var q = pr.P(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + '"/>';
    }).join('');
    var dots = TK.topo.map(function (t, i) {
      var q = pr.P([t[2], t[3]]);
      return '<g class="tp" data-c="' + t[4] + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(t[0]) + '"><circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="6" fill="' + TCOL[t[4]] + '"/><title>' + esc(t[0] + (t[1] ? ' · ' + tNote(t[1]) : '')) + '</title></g>';
    }).join('');
    var chips = '<button class="e-chip" data-c="all" aria-pressed="true">' + esc(u('topoAll')) + ' <b>' + TK.topo.length + '</b></button>' + TCATS.map(function (c) {
      var n = TK.topo.filter(function (t) { return t[4] === c; }).length;
      return '<button class="e-chip" data-c="' + c + '" aria-pressed="false"><i style="background:' + TCOL[c] + '"></i>' + esc(u('c_' + c)) + ' <b>' + n + '</b></button>';
    }).join('');
    var list = TCATS.map(function (c) {
      return '<div class="e-tl" data-c="' + c + '"><h3><i style="background:' + TCOL[c] + '"></i>' + esc(u('c_' + c)) + '</h3><ul>' + TK.topo.map(function (t, i) {
        return t[4] !== c ? '' : '<li><button data-i="' + i + '">' + esc(t[0]) + (t[1] ? ' <small>' + esc(tNote(t[1])) + '</small>' : '') + '</button></li>';
      }).join('') + '</ul></div>';
    }).join('');
    return '<section class="section section--alt e-topo" id="mapa"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('topoT')) + '</h2>' +
      '<div class="e-chips" role="group" data-reveal>' + chips + '</div>' +
      '<figure class="r-mapbox e-topo__map" data-reveal><svg id="e-topo-svg" viewBox="0 0 ' + pr.W + ' ' + pr.H + '" role="img" aria-label="' + esc(u('topoT')) + '">' +
      '<rect width="' + pr.W + '" height="' + pr.H + '" fill="#F5F9F6"/>' + lindeSvg(pr) + '<g class="e-topo__trk">' + trk + '</g><g id="e-topo-dots">' + dots + '</g><g id="e-topo-lab"></g>' +
      '<g font-family="Karla, sans-serif" font-size="13" fill="#4A665C"><path d="M' + (pr.W - 34) + ' 46l10-26 10 26-10-6z"/><text x="' + (pr.W - 24) + '" y="62" text-anchor="middle" font-weight="700">N</text>' +
      '<path d="M24 ' + (pr.H - 22) + 'h' + (bar / mpp).toFixed(1) + '" stroke="#4A665C" stroke-width="3"/><text x="24" y="' + (pr.H - 30) + '">' + (bar >= 1000 ? '1 km' : bar + ' m') + '</text></g></svg>' +
      '<figcaption>' + esc(u('topoNote')) + (TK.linde ? ' ' + esc(u('topoLinde')) : '') + '</figcaption></figure>' +
      '<h2 class="h3 e-topo__lt" data-reveal>' + esc(u('topoList')) + '</h2><div class="e-tls" data-reveal>' + list + '</div></div></section>';
  }
  function topoBind() {
    var svg = $('#e-topo-svg'), pr = topoProj();
    function filter(c) {
      topoSel = c;
      $$('.e-chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === c); });
      $$('#e-topo-dots .tp').forEach(function (g) { g.classList.toggle('is-off', c !== 'all' && g.dataset.c !== c); });
      $$('.e-tl').forEach(function (d) { d.hidden = c !== 'all' && d.dataset.c !== c; });
    }
    function show(i, scroll) {
      var t = TK.topo[i], q = pr.P([t[2], t[3]]), end = q[0] > pr.W - 260;
      $$('#e-topo-dots .tp').forEach(function (g) { g.classList.toggle('is-on', +g.dataset.i === i); });
      $$('.e-tl button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.i === i); });
      $('#e-topo-lab').innerHTML = '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="13" fill="none" stroke="' + TCOL[t[4]] + '" stroke-width="3"/>' +
        '<text class="r-pin__l" x="' + (q[0] + (end ? -18 : 18)).toFixed(1) + '" y="' + (q[1] + 5).toFixed(1) + '" text-anchor="' + (end ? 'end' : 'start') + '">' + esc(t[0]) + '</text>';
      if (scroll) { var r = svg.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) svg.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'center' }); }
    }
    $('.e-chips').addEventListener('click', function (e) { var b = e.target.closest('.e-chip'); if (b) filter(b.dataset.c); });
    $('#e-topo-dots').addEventListener('click', function (e) { var g = e.target.closest('.tp'); if (g) show(+g.dataset.i); });
    $('#e-topo-dots').addEventListener('keydown', function (e) { var g = e.target.closest('.tp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(+g.dataset.i); } });
    $('.e-tls').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) { if (topoSel !== 'all' && TK.topo[+b.dataset.i][4] !== topoSel) filter('all'); show(+b.dataset.i, true); } });
    filter(topoSel);
  }
  /* ---------- Novos achados ---------- */
  function findsHtml() {
    var lbg = [], all = FINDS.map(function (f) { return [f.ll[0], f.ll[1]]; });
    var pr = TK ? topoProj(all) : null, map = '';
    if (pr) {
      var trk = Object.keys(TK.routes).map(function (k) {
        return '<path d="' + TK.routes[k].line.map(function (p, i) { var q = pr.P(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + '"/>';
      }).join('');
      var bg = TK.topo.map(function (t) { var q = pr.P([t[2], t[3]]); return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4"><title>' + esc(t[0]) + '</title></circle>'; }).join('');
      var pins = FINDS.map(function (f, i) {
        var q = pr.P(f.ll);
        return '<a href="#f-' + f.id + '" class="e-fpin e-fpin--' + f.ty + '"><circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="15"/><text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 5).toFixed(1) + '" text-anchor="middle">' + (i + 1) + '</text><title>' + (i + 1) + '. ' + esc(f.n) + '</title></a>';
      }).join('');
      map = '<figure class="r-mapbox e-topo__map" data-reveal><svg viewBox="0 0 ' + pr.W + ' ' + pr.H + '" role="img" aria-label="' + esc(u('fMap')) + '"><rect width="' + pr.W + '" height="' + pr.H + '" fill="#F5F9F6"/>' +
        '<g class="e-topo__trk">' + trk + '</g><g fill="#C9D3CE">' + bg + '</g><g class="e-fpins">' + pins + '</g>' +
        '<g font-family="Karla, sans-serif" font-size="13" fill="#4A665C"><path d="M' + (pr.W - 34) + ' 46l10-26 10 26-10-6z"/><text x="' + (pr.W - 24) + '" y="62" text-anchor="middle" font-weight="700">N</text></g></svg>' +
        '<figcaption>' + esc(u('fMapN')) + '</figcaption></figure>';
    }
    var items = FINDS.map(function (f, i) {
      var ph = (FIMG[f.id] || []).map(function (x, i) {
        var cap = f.n + ' · ' + u(x[3] ? 'f3d' : 'fPh'), k = lbg.length; lbg.push([x[0], x[1], x[2], cap]);
        return '<a href="' + AR + '../img/' + x[0] + '-xl.webp" data-lb="' + k + '"' + (x[3] ? ' class="is-3d"' : '') + ' aria-label="' + esc(u('enlarge')) + ': ' + esc(cap) + '"><img src="' + AR + '../img/' + x[0] + '.webp"' + SS(AR + '../img/', x[0] + '.webp', i ? '(max-width: 860px) calc(45vw - 23px), (max-width: 1366px) 21.5vw, 296px' : '(max-width: 860px) calc(90vw - 36px), (max-width: 1366px) 44vw, 602px') + ' alt="' + esc(cap) + '" loading="lazy" width="' + x[1] + '" height="' + x[2] + '">' + (x[3] ? '<span>3D</span>' : '') + '</a>';
      }).join('');
      var ll = f.ll[0].toFixed(6) + ', ' + f.ll[1].toFixed(6);
      return '<article class="e-find" id="f-' + f.id + '" data-reveal style="--i:' + (i % 2) + '"><div class="e-find__ph">' + ph + '</div><div class="e-find__b">' +
        '<p class="e-find__ty e-find__ty--' + f.ty + '"><b>' + (i + 1) + '</b>' + esc(L(FTY[f.ty])) + '</p><h3>' + esc(f.n) + '</h3><p>' + esc(L(f.d)) + '</p>' +
        '<p class="e-find__ll">' + ll + (f.alt ? ' · ' + f.alt + ' m' : '') + ' · <a class="link" href="https://www.google.com/maps?q=' + f.ll[0] + ',' + f.ll[1] + '" target="_blank" rel="noopener">' + esc(u('gmaps')) + ' ↗</a></p></div></article>';
    }).join('');
    page.lbg = lbg;
    return '<section class="section section--alt"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('fMap')) + '</h2>' + map + '</div></section>' +
      '<section class="section"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('fT')) + '</h2><div class="e-finds">' + items + '</div>' +
      '<p class="e-outro" data-reveal>' + esc(u('fSrc')) + '</p></div></section>';
  }
  function linksHtml(l) {
    return '<section class="section"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('linksT')) + '</h2><p class="e-links e-links--big" data-reveal>' +
      l.map(function (x) { var h = L(x[1]), ext = /^https?:/.test(h); return '<a class="btn btn--small" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(x[0])) + ' <span class="arrow-i" aria-hidden="true">' + (ext ? '↗' : '→') + '</span></a>'; }).join(' ') + '</p></div></section>';
  }
  function edHtml(ed) {
    var lbs = []; page.edLb = lbs;
    function thumb(x, cap, cls) {
      var k = lbs.length; lbs.push([x[0], x[1], x[2], cap]);
      return '<a class="e-ed__c' + (cls || '') + '" href="' + AR + '../img/' + x[0] + '-xl.webp" data-lb="' + k + '" data-lbs="ed" aria-label="' + esc(u('enlarge') + ': ' + cap) + '"><img src="' + AR + '../img/' + x[0] + '.webp"' + SS(AR + '../img/', x[0] + '.webp', '150px') + ' alt="' + esc(cap) + '" loading="lazy" width="' + x[1] + '" height="' + x[2] + '"></a>';
    }
    return '<section class="section section--alt"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('edT')) + '</h2><ol class="e-eds">' +
      ed.map(function (e, i) {
        return '<li class="e-ed' + (e.wide ? ' e-ed--wide' : '') + '" data-reveal style="--i:' + (i % 3) + '"><div class="e-ed__y">' + e.y + (e.d ? '<span>' + esc(L(e.d)) + '</span>' : '') +
          (e.cartel ? thumb(e.cartel, u('poster') + ' ' + e.y) : '') + (e.foto ? thumb(e.foto, L(e.foto[3]), ' e-ed__c--foto') : '') + '</div>' +
          '<div class="e-ed__b"><h3>' + esc(L(e.t)) + '</h3>' + (e.p ? '<p>' + esc(L(e.p)) + '</p>' : '') +
          (e.li ? '<ul>' + e.li.map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</ul>' : '') +
          (e.n ? '<p class="e-ed__n">' + esc(L(e.n)) + '</p>' : '') + '</div></li>' +
          (e.vid ? '<li class="e-ed-vid" data-reveal><div class="e-video"><iframe src="https://www.youtube-nocookie.com/embed/' + e.vid.id + '" title="' + esc(L(e.vid.t)) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="e-links"><a class="link" href="https://www.youtube.com/watch?v=' + e.vid.id + '" target="_blank" rel="noopener">YouTube ↗</a></p></li>' : '');
      }).join('') + '</ol></div></section>';
  }
  function listsHtml(ls, outro, g) {
    return '<section class="section' + (g && g.alt ? ' section--alt' : '') + '"><div class="wrap">' + (g ? '<h2 class="h2" data-reveal>' + esc(L(g.h)) + '</h2>' + (g.note ? '<p class="e-outro e-outro--top" data-reveal>' + esc(L(g.note)) + '</p>' : '') : '') + '<div class="e-lists">' + ls.map(function (b, i) {
      var tag = b.ol ? 'ol' : 'ul';
      return '<div class="e-block" data-reveal style="--i:' + i + '"><h2 class="h3">' + esc(L(b.h)) + '</h2><' + tag + ' class="e-list">' +
        b.items.map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</' + tag + '>' + (b.note ? '<p class="e-note">' + esc(L(b.note)) + '</p>' : '') + '</div>';
    }).join('') + '</div>' + (outro ? '<p class="e-outro" data-reveal>' + esc(L(outro)) + '</p>' : '') + '</div></section>';
  }
  /* Visor de fotos (dialog nativo) */
  var lb = null, lbI = 0, lbL = [];
  function lbShow(i) {
    var g = lbL; lbI = (i + g.length) % g.length; var x = g[lbI];
    lb.querySelector('img').src = AR + '../img/' + x[0] + '-xl.webp'; lb.querySelector('img').alt = L(x[3]);
    lb.querySelector('figcaption').textContent = L(x[3]) + '  ·  ' + (lbI + 1) + ' / ' + g.length;
  }
  function lbOpen(i) {
    if (!lb) {
      lb = document.createElement('dialog'); lb.className = 'e-lb';
      lb.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button class="e-lb__x" type="button">×</button><button class="e-lb__p" type="button" aria-label="‹">‹</button><button class="e-lb__n" type="button" aria-label="›">›</button>';
      document.body.appendChild(lb);
      lb.querySelector('.e-lb__x').onclick = function () { lb.close(); };
      lb.querySelector('.e-lb__p').onclick = function () { lbShow(lbI - 1); };
      lb.querySelector('.e-lb__n').onclick = function () { lbShow(lbI + 1); };
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') lbShow(lbI - 1); if (e.key === 'ArrowRight') lbShow(lbI + 1); });
    }
    lb.querySelector('.e-lb__x').setAttribute('aria-label', u('close'));
    lbShow(i); lb.showModal();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-lb]');
    if (!a || !lb && typeof HTMLDialogElement !== 'function') return;
    e.preventDefault();
    var k = +a.dataset.lb;
    lbL = a.dataset.lbs === 'bd' ? page.bdLb : a.dataset.lbs === 'ed' ? page.edLb : a.dataset.lbs === 'oi' ? page.oiLb : (page.lbg || page.gal);
    lbOpen(k);
  });

  function render() {
    root.lang = lang;
    var p = isHub ? HUB : page;
    document.title = L(p.n) + ' · Montes de Viladesuso';
    $('#e-back').textContent = p.back ? L(p.back.t) : u('back');
    if (p.back) $('#e-back').parentNode.setAttribute('href', p.back.h);
    $('#e-home').textContent = u('home');
    $('#e-hero').innerHTML = hero(p);
    var out = '';
    if (isHub) {
      out += '<section class="section"><div class="wrap">' + cards(PAGES) + '</div></section>';
      if (HUB.groups) HUB.groups.forEach(function (g) { if (g.video) out += vidHtml(g.video); out += listsHtml(g.lists, null, g); });
      if (HUB.video) out += vidHtml(HUB.video);
    } else {
      if (page.topo && TK) page.facts = topoFacts();
      if (page.facts) out += factsHtml(page.facts);
      if (page.body) {
        page.bdLb = [];
        out += '<section class="section"><div class="wrap e-prose">' + page.body.map(function (b, i) {
          return '<div class="e-block" data-reveal style="--i:' + (i % 2) + '"><h2 class="h3">' + esc(L(b.h)) + '</h2>' + b.p.map(function (t) { return '<p>' + esc(L(t)) + '</p>'; }).join('') + (b.f ? bfigHtml(b.f) : '') + (b.v ? '<div class="e-video"><iframe src="https://www.youtube-nocookie.com/embed/' + b.v.id + '" title="' + esc(L(b.v.t)) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><p class="e-links"><a class="link" href="https://www.youtube.com/watch?v=' + b.v.id + '" target="_blank" rel="noopener">YouTube ↗</a></p>' : '') + '</div>';
        }).join('') + '</div></section>';
      } else if (!page.hab && !page.finds) {
        out += '<section class="section"><div class="wrap e-prose"><p class="e-pending" data-reveal>{{texto_' + page.id.replace(/-/g, '_') + '}} · ' + esc(u('pending')) + '</p></div></section>';
      }
      if (page.hab) {
        out += '<section class="section"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('habList')) + '</h2><div class="e-habs">' + page.hab.map(habHtml).join('') + '</div>' +
          '<p class="e-outro" data-reveal>' + esc(L(page.outro)) + '</p></div></section>';
      }
      if (page.topo && TK) out += topoHtml();
      if (page.finds) out += findsHtml();
      if (page.ed) out += edHtml(page.ed);
      if (page.lists) out += listsHtml(page.lists, page.outro);
      if (page.outroImg) { var oi = page.outroImg; page.oiLb = [oi];
        out += '<section class="section e-sec-oi"><div class="wrap"><figure class="e-oi" data-reveal><a href="' + AR + '../img/' + oi[0] + '-xl.webp" data-lb="0" data-lbs="oi" aria-label="' + esc(u('enlarge') + ': ' + L(oi[3])) + '"><img src="' + AR + '../img/' + oi[0] + '-xl.webp"' + SS(AR + '../img/', oi[0] + '-xl.webp', '(max-width: 1320px) 92vw, 1240px') + ' alt="' + esc(L(oi[3])) + '" loading="lazy" width="' + oi[1] + '" height="' + oi[2] + '"></a><figcaption>' + esc(L(oi[3])) + '</figcaption></figure></div></section>'; }
      if (page.m3d) out += m3dHtml(page.m3d);
      if (page.gal) out += galHtml(page.gal);
      if (page.video) out += vidHtml(page.video);
      if (page.links) out += linksHtml(page.links);
      if (page.map && MAP) out += mapHtml();
      if (PAGES.length > 1) out += '<section class="section' + (page.map ? '' : ' section--alt') + '"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('others')) + '</h2>' +
        cards(PAGES.filter(function (x) { return x.id !== page.id; })) + '</div></section>';
    }
    $('#e-main').innerHTML = out;
    if (page && page.topo && TK) topoBind();
    $$('.lang [data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    reveal();
  }

  /* ---------- 5. Movemento ---------- */
  var io = 'IntersectionObserver' in window && motion ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  function reveal() { $$('[data-reveal]:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }
  var nav = $('#nav'), prog = $('.progress');
  function onScroll() {
    var y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty('--p', Math.min(1, Math.max(0, y / max)).toFixed(4));
    nav.classList.toggle('glass', y > 30);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 6. Idioma ---------- */
  $$('.lang [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === lang) return;
      document.body.classList.add('lang-switching');
      setTimeout(function () { lang = b.dataset.lang; store.set('mv-lang', lang); render(); onScroll(); document.body.classList.remove('lang-switching'); }, motion ? 180 : 0);
    });
  });

  render();
  onScroll();
  requestAnimationFrame(function () { root.classList.add('ready'); });
})();
