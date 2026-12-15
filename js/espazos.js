/* =================================================================
   ESPAZOS NATURAIS DE ALTO VALOR · Patrimonio natural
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
  var lang = store.get('mv-lang') || C.defaultLang || 'gl';
  var L = function (v) { return v == null ? '' : (typeof v === 'string' ? v : (v[lang] || v.gl)); };
  var T = function (gl, es, en) { return { gl: gl, es: es, en: en }; };
  var pid = document.body.dataset.espazo;
  if (!motion) root.classList.add('no-motion');

  /* ---------- 1. Textos de interface ---------- */
  var UI = {
    gl: { topoT: 'Mapa da toponimia', topoAll: 'Todos', topoN: 'Topónimos', topoList: 'Todos os nomes', topoNote: 'Toca un punto ou un nome para velo no mapa. As liñas son as rutas do monte.', othersC: 'Máis patrimonio cultural', c_cult: 'Patrimonio cultural', c_auga: 'Fontes, regueiras e ríos', c_relevo: 'Outeiros, altos e penedos', c_campo: 'Campos, chans e pinais', c_const: 'Camiños e construcións', c_outros: 'Outros lugares', edT: 'Edicións', galT: 'Galería', vidT: 'Vídeo', linksT: 'Para saber máis', close: 'Pechar', enlarge: 'Ampliar foto', crumbS1: 'Patrimonio', crumbS2: 'Patrimonio social', othersS: 'Máis patrimonio social', photo: 'Foto pendente', crumb1: 'Patrimonio natural', crumb2: 'Espazos naturais de alto valor', home: 'Inicio', back: 'Patrimonio', open: 'Coñecer', others: 'Outros espazos de alto valor', soon: 'En preparación', facts: 'Datos clave', more: 'Ficha xeral do hábitat', moreNote: 'Descrición xeral do tipo de hábitat a escala peninsular (non específica de Viladesuso).', prio: 'Hábitat prioritario', def: 'Que é', eco: 'Onde e como vive', flora: 'Flora', fauna: 'Fauna', mapT: 'Cartografía oficial', mapNote: 'Polígono do Inventario de zonas húmidas de Galicia (Xunta de Galicia). Proxección ETRS89 / UTM fuso 29N. Cuadrícula de 50 m.', geo: 'Descargar polígono (GeoJSON)', visor: 'Visor de conservación da natureza (Xunta)', dog: 'Resolución de inclusión (DOG, 13/03/2023, PDF)', gmaps: 'Ver en Google Maps', pending: 'Texto pendente de redacción pola comunidade.', habList: 'Hábitats presentes no monte' },
    es: { topoT: 'Mapa de la toponimia', topoAll: 'Todos', topoN: 'Topónimos', topoList: 'Todos los nombres', topoNote: 'Toca un punto o un nombre para verlo en el mapa. Las líneas son las rutas del monte.', othersC: 'Más patrimonio cultural', c_cult: 'Patrimonio cultural', c_auga: 'Fuentes, regatos y ríos', c_relevo: 'Oteros, altos y peñas', c_campo: 'Campos, llanos y pinares', c_const: 'Caminos y construcciones', c_outros: 'Otros lugares', edT: 'Ediciones', galT: 'Galería', vidT: 'Vídeo', linksT: 'Para saber más', close: 'Cerrar', enlarge: 'Ampliar foto', crumbS1: 'Patrimonio', crumbS2: 'Patrimonio social', othersS: 'Más patrimonio social', photo: 'Foto pendiente', crumb1: 'Patrimonio natural', crumb2: 'Espacios naturales de alto valor', home: 'Inicio', back: 'Patrimonio', open: 'Conocer', others: 'Otros espacios de alto valor', soon: 'En preparación', facts: 'Datos clave', more: 'Ficha general del hábitat', moreNote: 'Descripción general del tipo de hábitat a escala peninsular (no específica de Viladesuso).', prio: 'Hábitat prioritario', def: 'Qué es', eco: 'Dónde y cómo vive', flora: 'Flora', fauna: 'Fauna', mapT: 'Cartografía oficial', mapNote: 'Polígono del Inventario de zonas húmedas de Galicia (Xunta de Galicia). Proyección ETRS89 / UTM huso 29N. Cuadrícula de 50 m.', geo: 'Descargar polígono (GeoJSON)', visor: 'Visor de conservación de la naturaleza (Xunta)', dog: 'Resolución de inclusión (DOG, 13/03/2023, PDF, en gallego)', gmaps: 'Ver en Google Maps', pending: 'Texto pendiente de redacción por la comunidad.', habList: 'Hábitats presentes en el monte' },
    en: { topoT: 'Place-name map', topoAll: 'All', topoN: 'Place names', topoList: 'All the names', topoNote: 'Tap a dot or a name to see it on the map. Lines show the forest trails.', othersC: 'More cultural heritage', c_cult: 'Cultural heritage', c_auga: 'Springs, streams and rivers', c_relevo: 'Hills, heights and rocks', c_campo: 'Fields, flats and pine stands', c_const: 'Paths and structures', c_outros: 'Other places', edT: 'Editions', galT: 'Gallery', vidT: 'Video', linksT: 'Find out more', close: 'Close', enlarge: 'Enlarge photo', crumbS1: 'Heritage', crumbS2: 'Social heritage', othersS: 'More social heritage', photo: 'Photo coming soon', crumb1: 'Natural heritage', crumb2: 'High-value natural areas', home: 'Home', back: 'Heritage', open: 'Discover', others: 'Other high-value areas', soon: 'Coming soon', facts: 'Key facts', more: 'General habitat profile', moreNote: 'General description of the habitat type across the Iberian Peninsula (not specific to Viladesuso).', prio: 'Priority habitat', def: 'What it is', eco: 'Where and how it lives', flora: 'Flora', fauna: 'Fauna', mapT: 'Official mapping', mapNote: 'Polygon from the Galician Wetlands Inventory (Xunta de Galicia). ETRS89 / UTM zone 29N. 50 m grid.', geo: 'Download polygon (GeoJSON)', visor: 'Nature conservation viewer (Xunta)', dog: 'Inclusion resolution (DOG, 13/03/2023, PDF, in Galician)', gmaps: 'View on Google Maps', pending: 'Text pending from the community.', habList: 'Habitats found in the forest' }
  };
  var u = function (k) { return (UI[lang] || UI.gl)[k]; };

  /* ---------- 2. Contido ---------- */
  var PAGES = [
    { id: 'humidal-da-groba', img: 'g-turbeiras.webp', soon: false,
      n: T('Humidal da Groba', 'Humedal de A Groba', 'A Groba wetland'),
      s: T('Zona húmida inventariada', 'Zona húmeda inventariada', 'Listed wetland'),
      card: T('Unha zona húmida da serra recollida no Inventario de zonas húmidas de Galicia.', 'Una zona húmeda de la sierra recogida en el Inventario de zonas húmedas de Galicia.', 'A hillside wetland recorded in the Galician Wetlands Inventory.'),
      i: T('Na serra da Groba, dentro do monte de Viladesuso, hai unha zona húmida incluída no Inventario de zonas húmidas de Galicia co nome de «Vila de Suso».',
           'En la sierra de A Groba, dentro del monte de Viladesuso, hay una zona húmeda incluida en el Inventario de zonas húmedas de Galicia con el nombre de «Vila de Suso».',
           'In the Serra da Groba hills, within the Viladesuso community forest, there is a wetland included in the Galician Wetlands Inventory under the name “Vila de Suso”.'),
      facts: [
        [T('Inventario', 'Inventario', 'Inventory'), T('Zonas húmidas de Galicia', 'Zonas húmedas de Galicia', 'Galician wetlands')],
        [T('Nome no inventario', 'Nombre en el inventario', 'Inventory name'), 'Vila de Suso'],
        [T('Código IZHG', 'Código IZHG', 'IZHG code'), '114041 · 114041.01'],
        [T('Superficie', 'Superficie', 'Area'), '2,36 ha'],
        [T('Coordenadas UTM 29N', 'Coordenadas UTM 29N', 'UTM 29N coords'), '513.274 · 4.655.552'],
        [T('Inclusión', 'Inclusión', 'Listed'), T('DOG 13/03/2023', 'DOG 13/03/2023', 'DOG 13/03/2023')]
      ],
      body: null, map: true },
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
      ] }
  ];
  var HUB = { n: T('Espazos naturais de alto valor', 'Espacios naturales de alto valor', 'High-value natural areas'),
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
        [T('Acolle', 'Acoge', 'Houses'), 'Casa do Maior de Viladesuso']
      ],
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
    { id: 'area-de-lecer-o-cabezo', img: 'g-cabezo.svg', ph: 'photo',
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
        [T('Festas', 'Fiestas', 'Celebrations'), T('San Xoán e eventos das asociacións', 'San Juan y eventos de las asociaciones', 'Saint John’s Eve and local association events')]
      ],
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
      card: T('Infraestrutura hidráulica construída pola Comunidade nos anos 90 para o regadío.', 'Infraestructura hidráulica construida por la Comunidad en los años 90 para el riego.', 'Water infrastructure built by the community in the 1990s for irrigation.'),
      i: T('A presa de regadío dos Preáns é unha infraestrutura hidráulica promovida e construída pola Comunidade de Montes durante a década dos anos 90.',
           'La presa de riego de Os Preáns es una infraestructura hidráulica promovida y construida por la Comunidad de Montes durante la década de los años 90.',
           'The Os Preáns irrigation dam is a piece of water infrastructure promoted and built by the community forest in the 1990s.'),
      facts: [
        [T('Construción', 'Construcción', 'Built'), T('Década de 1990', 'Década de 1990', '1990s')],
        [T('Iniciativa', 'Iniciativa', 'Initiative'), T('Comunidade de Montes', 'Comunidad de Montes', 'Community forest')],
        [T('Uso', 'Uso', 'Use'), T('Regadío das terras agrícolas', 'Riego de las tierras agrícolas', 'Irrigating farmland')]
      ],
      body: [
        { h: T('Almacenar e repartir a auga', 'Almacenar y repartir el agua', 'Storing and supplying water'),
          p: [T('Foi construída co obxectivo de dotar a parroquia dun sistema de almacenamento e abastecemento de auga destinado ao regadío das terras agrícolas.',
                'Se construyó con el objetivo de dotar a la parroquia de un sistema de almacenamiento y abastecimiento de agua destinado al riego de las tierras agrícolas.',
                'It was built to give the parish a system for storing and supplying water to irrigate its farmland.')] },
        { h: T('Ao servizo do campo', 'Al servicio del campo', 'Serving the fields'),
          p: [T('A súa construción respondeu á necesidade de dispoñer dun recurso hídrico que permitise mellorar as condicións para o desenvolvemento das actividades agrícolas, facilitando o acceso á auga para o regadío e contribuíndo ao aproveitamento dos terreos de cultivo da parroquia.',
                'Su construcción respondió a la necesidad de disponer de un recurso hídrico que permitiese mejorar las condiciones para el desarrollo de las actividades agrícolas, facilitando el acceso al agua para el riego y contribuyendo al aprovechamiento de los terrenos de cultivo de la parroquia.',
                'It met the need for a water supply that would improve conditions for farming, making irrigation water available and helping the parish make the most of its cropland.')] }
      ] }
  ];
  var HUB_S = { n: T('Patrimonio social', 'Patrimonio social', 'Social heritage'),
    s: T('Construído pola veciñanza comuneira', 'Construido por el vecindario comunero', 'Built by the commoners'),
    i: T('A Comunidade de Montes de Viladesuso foi creando e desenvolvendo ao longo do tempo un patrimonio social propio, froito do esforzo colectivo, do traballo e do compromiso da veciñanza comuneira: infraestruturas e espazos de uso común construídos e acondicionados pola propia Comunidade para dar resposta ás necesidades sociais, culturais e comunitarias da parroquia.',
         'La Comunidad de Montes de Viladesuso ha ido creando y desarrollando a lo largo del tiempo un patrimonio social propio, fruto del esfuerzo colectivo, del trabajo y del compromiso del vecindario comunero: infraestructuras y espacios de uso común construidos y acondicionados por la propia Comunidad para responder a las necesidades sociales, culturales y comunitarias de la parroquia.',
         'Over time, the Viladesuso community forest has built up its own social heritage through the collective effort, work and commitment of its commoners: shared facilities and spaces built and fitted out by the community itself to meet the parish’s social, cultural and community needs.'),
    img: 'aldea.webp' };
  /* ---------- 2c. Cultura (cultura/<slug>.html): Festival do Rei Sol ---------- */
  var CULT = [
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
        [T('Organiza', 'Organiza', 'Organiser'), T('Asociación de Veciños de Viladesuso', 'Asociación de Vecinos de Viladesuso', 'Viladesuso Residents’ Association')],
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
          p: [T('O Festival do Rei Sol é un proxecto colectivo. A súa organización articúlase arredor da Asociación de Veciños de Viladesuso, coa colaboración da Comunidade de Montes Veciñais en Man Común de Viladesuso e do Concello de Oia, ademais doutras entidades e persoas que se suman en cada edición.',
                'El Festival do Rei Sol es un proyecto colectivo. Su organización gira en torno a la Asociación de Vecinos de Viladesuso, con la colaboración de la Comunidad de Montes Vecinales en Mano Común de Viladesuso y del Concello de Oia, además de otras entidades y personas que se suman en cada edición.',
                'The Rei Sol Festival is a collective project. It is organised by the Viladesuso Residents’ Association, with the support of the Viladesuso community forest and Oia Council, plus other groups and people who join in each year.'),
              T('Desde a Comunidade de Montes consideramos fundamental apoiar este tipo de iniciativas porque poñen en valor o monte, o castro e o patrimonio comunitario, e porque reforzan o vínculo entre a veciñanza e o seu territorio.',
                'Desde la Comunidad de Montes consideramos fundamental apoyar este tipo de iniciativas porque ponen en valor el monte, el castro y el patrimonio comunitario, y porque refuerzan el vínculo entre el vecindario y su territorio.',
                'The community forest considers it essential to support initiatives like this, because they showcase the forest, the hillfort and our shared heritage, and strengthen the bond between local people and their land.')] }
      ],
      ed: [
        { y: '2016', d: null, t: T('A primeira festa ao Rei Sol', 'La primera fiesta al Rei Sol', 'The first Rei Sol celebration'),
          p: T('Primeira referencia documentada: unha festa para poñer en valor o castro, dar visibilidade ao xacemento e implicar á veciñanza.', 'Primera referencia documentada: una fiesta para poner en valor el castro, dar visibilidad al yacimiento e implicar al vecindario.', 'First documented reference: a celebration to showcase the hillfort, raise the site’s profile and involve local people.') },
        { y: '2017', d: T('Dende o 15 de setembro', 'Desde el 15 de septiembre', 'From 15 September'), t: T('A conta atrás e a consolidación', 'La cuenta atrás y la consolidación', 'Countdown and consolidation'),
          p: T('O festival xa tiña entidade propia e vinculaba o nome do Rei Sol co territorio, co castro e coa comunidade veciñal. O programa completo non aparece detallado nas fontes consultadas.', 'El festival ya tenía entidad propia y vinculaba el nombre del Rei Sol con el territorio, el castro y la comunidad vecinal. El programa completo no aparece detallado en las fuentes consultadas.', 'The festival now had its own identity, linking the Rei Sol name to the land, the hillfort and the community. The full programme is not detailed in the sources consulted.') },
        { y: '2018', d: T('14–16 de setembro', '14–16 de septiembre', '14–16 September'), t: T('O Cano dos Mouros, escenario principal', 'El Cano dos Mouros, escenario principal', 'Cano dos Mouros takes centre stage'),
          li: [T('Charla e presentacións (venres 14)', 'Charla y presentaciones (viernes 14)', 'Talk and presentations (Friday 14)'), T('Andaina guiada pola contorna do castro', 'Caminata guiada por el entorno del castro', 'Guided walk around the hillfort'), T('Xantar popular', 'Comida popular', 'Community lunch'), T('Obradoiro de arqueoloxía experimental', 'Taller de arqueología experimental', 'Experimental archaeology workshop'), T('Música, danza e teatro', 'Música, danza y teatro', 'Music, dance and theatre'), T('Aposta polo patrimonio inmaterial', 'Apuesta por el patrimonio inmaterial', 'A focus on intangible heritage')],
          p: T('Colaboraron a Asociación de Veciños, a Comunidade de Montes e o Concello de Oia, entre outras entidades.', 'Colaboraron la Asociación de Vecinos, la Comunidad de Montes y el Concello de Oia, entre otras entidades.', 'The Residents’ Association, the community forest and Oia Council worked together, among others.') },
        { y: '2021', d: T('Domingo 12 de setembro', 'Domingo 12 de septiembre', 'Sunday 12 September'), t: T('O regreso ao Cano dos Mouros', 'El regreso al Cano dos Mouros', 'Back at Cano dos Mouros'),
          p: T('Despois dun período de interrupción, a cita volveu ao propio castro.', 'Tras un periodo de interrupción, la cita volvió al propio castro.', 'After a break, the festival returned to the hillfort itself.'),
          li: [T('Andaina guiada pola contorna', 'Caminata guiada por el entorno', 'Guided walk'), T('Xantar popular', 'Comida popular', 'Community lunch'), T('Tarde no castro: arqueoloxía experimental, música, danza e teatro', 'Tarde en el castro: arqueología experimental, música, danza y teatro', 'Afternoon at the hillfort: experimental archaeology, music, dance and theatre'), T('Concerto de peche', 'Concierto de cierre', 'Closing concert')] },
        { y: '2022', d: T('Domingo 18 de setembro', 'Domingo 18 de septiembre', 'Sunday 18 September'), t: T('Concerto folk ao atardecer', 'Concierto folk al atardecer', 'Folk concert at sunset'),
          li: [T('Andaina guiada desde a contorna do monte ata o castro', 'Caminata guiada desde el entorno del monte hasta el castro', 'Guided walk from the forest to the hillfort'), T('Xantar popular', 'Comida popular', 'Community lunch'), T('No castro: arqueoloxía experimental, música, danza e teatro', 'En el castro: arqueología experimental, música, danza y teatro', 'At the hillfort: experimental archaeology, music, dance and theatre'), T('Concerto folk ao atardecer', 'Concierto folk al atardecer', 'Folk concert at sunset')] },
        { y: '2024', d: T('7 e 8 de setembro', '7 y 8 de septiembre', '7–8 September'), t: T('Fin de semana cultural', 'Fin de semana cultural', 'A cultural weekend'),
          li: [T('Xantar popular', 'Comida popular', 'Community lunch'), T('Actividades no Castro do Cano dos Mouros', 'Actividades en el Castro do Cano dos Mouros', 'Activities at the Cano dos Mouros hillfort'), T('Andaina guiada', 'Caminata guiada', 'Guided walk'), T('Música e actividades culturais', 'Música y actividades culturales', 'Music and cultural activities')] },
        { y: '2025', d: T('5–7 de setembro', '5–7 de septiembre', '5–7 September'), t: T('Tres días de programación e máis actividades', 'Tres días de programación y más actividades', 'Three days and more activities'), wide: true,
          p: T('O festival deu un paso máis e ampliou a súa programación a tres días. A cita foi organizada pola Asociación Veciñal de San Miguel de Viladesuso e pola Comunidade de Montes de Viladesuso, co obxectivo de reforzar a convivencia veciñal e poñer en valor o patrimonio e a memoria da parroquia.',
               'El festival dio un paso más y amplió su programación a tres días. La cita fue organizada por la Asociación Vecinal de San Miguel de Viladesuso y la Comunidad de Montes de Viladesuso, con el objetivo de reforzar la convivencia vecinal y poner en valor el patrimonio y la memoria de la parroquia.',
               'The festival took another step forward and grew to three days. It was organised by the San Miguel de Viladesuso Residents’ Association and the Viladesuso community forest, to strengthen community life and showcase the parish’s heritage and memory.'),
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
        { y: '2026', d: T('4, 5 e 6 de setembro', '4, 5 y 6 de septiembre', '4–6 September'), t: T('Un fin de semana de cultura, tradición e convivencia', 'Un fin de semana de cultura, tradición y convivencia', 'A weekend of culture, tradition and community'), wide: true,
          p: T('Organizado pola Asociación Veciñal de San Miguel e pola Comunidade de Montes de Viladesuso: tres xornadas de actividades gratuítas e sen necesidade de inscrición previa. Durante a tarde do sábado e a mañá do domingo haberá bebida e empanadas a prezos populares.',
               'Organizado por la Asociación Vecinal de San Miguel y la Comunidad de Montes de Viladesuso: tres jornadas de actividades gratuitas y sin necesidad de inscripción previa. Durante la tarde del sábado y la mañana del domingo habrá bebida y empanadas a precios populares.',
               'Organised by the San Miguel Residents’ Association and the Viladesuso community forest: three days of free activities, with no booking needed. On Saturday afternoon and Sunday morning there will be drinks and empanadas at low prices.'),
          li: [T('Venres 4, 20:00 h: paseo e visita nocturna polo núcleo de Viladesuso, de dúas horas, coordinada por unha guía local, desde a igrexa parroquial ata o Eirado. Coincide cos 230 anos de historia da parroquia desde 1796.',
                 'Viernes 4, 20:00 h: paseo y visita nocturna por el núcleo de Viladesuso, de dos horas, coordinada por una guía local, desde la iglesia parroquial hasta el Eirado. Coincide con los 230 años de historia de la parroquia desde 1796.',
                 'Friday 4, 8 pm: a two-hour evening walk and night tour of Viladesuso village, led by a local guide, from the parish church to the Eirado. It marks 230 years of parish history since 1796.'),
               T('Sábado 5, 17:00 h: xogos e competicións populares na área de O Cabezo, xunto á PO-552, da man de Barafunda Animación, para familias e veciñanza.',
                 'Sábado 5, 17:00 h: juegos y competiciones populares en el área de O Cabezo, junto a la PO-552, de la mano de Barafunda Animación, para familias y vecindario.',
                 'Saturday 5, 5 pm: traditional games and contests at the O Cabezo area, by the PO-552 road, run by Barafunda Animación, for families and neighbours.'),
               T('Domingo 6, xornada grande do Rei Sol: 12:00 h, na Casa dos Montes de Viladesuso, presentación da novela «El artista maldito», do escritor local Ánxelo González Vicente. 18:00 h, no Cano dos Mouros, taller «As cores da Prehistoria». 19:00 h, teatro da compañía N+1 con «Circunloquio» (teatro xestual, danza e acrobacia). 21:00 h, contemplación comunitaria do atardecer e música de Os Remexidos.',
                 'Domingo 6, jornada grande del Rei Sol: 12:00 h, en la Casa dos Montes de Viladesuso, presentación de la novela «El artista maldito», del escritor local Ánxelo González Vicente. 18:00 h, en el Cano dos Mouros, taller «As cores da Prehistoria». 19:00 h, teatro de la compañía N+1 con «Circunloquio» (teatro gestual, danza y acrobacia). 21:00 h, contemplación comunitaria del atardecer y música de Os Remexidos.',
                 'Sunday 6, the main Rei Sol day: 12 noon, at the Casa dos Montes de Viladesuso, launch of the novel “El artista maldito” by local writer Ánxelo González Vicente. 6 pm, at Cano dos Mouros, the workshop “As cores da Prehistoria” (The colours of prehistory). 7 pm, theatre by the N+1 company with “Circunloquio” (physical theatre, dance and acrobatics). 9 pm, watching the sunset together, with music by Os Remexidos.')],
          n: T('A edición de 2026 mantén o espírito do festival e reforza a súa dimensión cultural, patrimonial e veciñal, cun programa que vai da visita nocturna ao teatro, da prehistoria á literatura e do atardecer á música.',
               'La edición de 2026 mantiene el espíritu del festival y refuerza su dimensión cultural, patrimonial y vecinal, con un programa que va de la visita nocturna al teatro, de la prehistoria a la literatura y del atardecer a la música.',
               'The 2026 edition keeps the festival’s spirit and strengthens its cultural, heritage and community side, with a programme ranging from a night tour to theatre, from prehistory to literature and from sunset to music.') }
      ],
      lists: [
        { h: T('O que se mantén', 'Lo que se mantiene', 'What stays the same'), items: [
          T('O Castro do Cano dos Mouros como escenario principal', 'El Castro do Cano dos Mouros como escenario principal', 'The Cano dos Mouros hillfort as the main venue'),
          T('A andaina guiada para coñecer o territorio', 'La caminata guiada para conocer el territorio', 'A guided walk to get to know the land'),
          T('O xantar popular como espazo de convivencia', 'La comida popular como espacio de convivencia', 'A community lunch to share'),
          T('Arqueoloxía experimental, música, danza e teatro', 'Arqueología experimental, música, danza y teatro', 'Experimental archaeology, music, dance and theatre'),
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
          T('Colaborando coa Asociación de Veciños de Viladesuso', 'Colaborando con la Asociación de Vecinos de Viladesuso', 'Help the Viladesuso Residents’ Association'),
          T('Apoiando a Comunidade de Montes de Viladesuso', 'Apoyando a la Comunidad de Montes de Viladesuso', 'Support the Viladesuso community forest'),
          T('Difundindo o festival e o valor do castro', 'Difundiendo el festival y el valor del castro', 'Spread the word about the festival and the hillfort'),
          T('Coidando o patrimonio e a contorna durante e despois do evento', 'Cuidando el patrimonio y el entorno durante y después del evento', 'Look after the heritage and surroundings during and after the event')],
          note: T('As datas e os programas varían en cada edición: consulta a programación oficial antes de asistir.', 'Las fechas y los programas varían en cada edición: consulta la programación oficial antes de asistir.', 'Dates and programmes change every year: check the official programme before you go.') }
      ],
      outro: T('Por riba das datas e dos programas, o festival representa a capacidade da veciñanza de organizarse, de coidar o seu patrimonio e de converter o Castro do Cano dos Mouros nun lugar vivo. Desde a Comunidade de Montes seguiremos apoiando e difundindo esta cita, porque o Rei Sol tamén é noso.',
               'Más allá de las fechas y los programas, el festival representa la capacidad del vecindario para organizarse, cuidar su patrimonio y convertir el Castro do Cano dos Mouros en un lugar vivo. Desde la Comunidad de Montes seguiremos apoyando y difundiendo esta cita, porque el Rei Sol también es nuestro.',
               'Beyond dates and programmes, the festival shows how local people can organise themselves, care for their heritage and turn the Cano dos Mouros hillfort into a living place. The community forest will keep supporting and promoting it, because the Rei Sol belongs to us all.'),
      links: [
        [T('Ruta patrimonial: o camiño ata o castro', 'Ruta patrimonial: el camino hasta el castro', 'Heritage trail: the way to the hillfort'), '../rutas/ruta-patrimonial.html'],
        [T('A lenda do Rei Sol', 'La leyenda del Rei Sol', 'The Rei Sol legend'), '../index.html#patrimonio']
      ] },
    { id: 'toponimia-do-monte', img: 'r-pedra-acordo.webp', topo: true,
      back: { t: T('Patrimonio', 'Patrimonio', 'Heritage'), h: '../index.html#patrimonio' },
      crumb: [[T('Patrimonio', 'Patrimonio', 'Heritage'), '../index.html#patrimonio']],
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
      links: [[T('Rutas polo monte', 'Rutas por el monte', 'Trails in the forest'), '../index.html#rutas'], [T('Descargar a capa (KMZ, Google Earth)', 'Descargar la capa (KMZ, Google Earth)', 'Download the layer (KMZ, Google Earth)'), '../data/toponimia-do-monte.kmz']] }
  ];

  /* Ligazóns co cartafol explícito: así funcionan tamén se o índice se serve como /social ou /espazos (sen barra final) */
  var SEC = document.body.dataset.seccion;
  var DIR = '../' + (SEC === 'social' ? 'social' : SEC === 'cultura' ? 'cultura' : 'espazos') + '/';
  if (SEC === 'cultura') { PAGES = CULT; HUB = null; ['gl', 'es', 'en'].forEach(function (k) { UI[k].others = UI[k].othersC; }); }
  if (document.body.dataset.seccion === 'social') { PAGES = SOCIAL; HUB = HUB_S; UI.gl.crumb1 = UI.gl.crumbS1; UI.gl.crumb2 = UI.gl.crumbS2; UI.gl.others = UI.gl.othersS; UI.es.crumb1 = UI.es.crumbS1; UI.es.crumb2 = UI.es.crumbS2; UI.es.others = UI.es.othersS; UI.en.crumb1 = UI.en.crumbS1; UI.en.crumb2 = UI.en.crumbS2; UI.en.others = UI.en.othersS; }

  /* ---------- 3. Render ---------- */
  var page = null; PAGES.forEach(function (p) { if (p.id === pid) page = p; });
  var isHub = pid === 'index';
  if (!page && !isHub) return;

  function hero(p) {
    var img = p.img ? '<figure class="r-hero__img"><img src="../img/' + p.img + '" alt="" width="900" height="990"></figure>'
      : '<figure class="r-hero__img e-ph"><span>' + esc(u(p.ph || 'soon')) + '</span></figure>';
    return '<div class="r-hero__copy">' +
      '<nav class="e-crumb" aria-label="Breadcrumb" data-reveal>' + (p.crumb ?
        p.crumb.map(function (c) { return '<a class="link" href="' + c[1] + '">' + esc(L(c[0])) + '</a><span aria-hidden="true">›</span>'; }).join('') + '<span aria-current="page">' + esc(L(p.n)) + '</span>' :
        '<a class="link" href="../index.html#patrimonio">' + esc(u('crumb1')) + '</a><span aria-hidden="true">›</span>' +
        (isHub ? '<span aria-current="page">' + esc(u('crumb2')) + '</span>' : '<a class="link" href="' + DIR + 'index.html">' + esc(u('crumb2')) + '</a>')) + '</nav>' +
      '<h1 class="r-title" data-reveal style="--i:1">' + esc(L(p.n)) + '</h1>' +
      '<p class="r-sub" data-reveal style="--i:2">' + esc(L(p.s)) + '</p>' +
      '<p class="r-intro" data-reveal style="--i:3">' + esc(L(p.i)) + '</p></div>' + img;
  }
  function factsHtml(f) {
    return '<div class="wrap r-ficha e-ficha" style="--n:' + f.length + '">' + f.map(function (x, i) {
      return '<div class="r-fact" data-reveal style="--i:' + i + '"><span>' + esc(L(x[0])) + '</span><strong>' + esc(L(x[1])) + '</strong></div>';
    }).join('') + '</div>';
  }
  function cards(list) {
    return '<div class="e-cards">' + list.map(function (p, i) {
      var media = p.img ? '<img src="../img/' + p.img + '" alt="" loading="lazy" width="900" height="990">' : '<div class="e-ph e-ph--card"><span>' + esc(u(p.ph || 'soon')) + '</span></div>';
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
      '<figure class="r-mapbox e-map" data-reveal><svg viewBox="0 0 1000 640" role="img" aria-label="' + esc(u('mapT')) + ': Vila de Suso, 2,36 ha">' +
        '<defs><pattern id="e-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="10" stroke="#5F93AE" stroke-width="2" opacity=".35"/></pattern></defs>' +
        '<rect width="1000" height="640" fill="#F1F7F3"/><g stroke="#BCE0C9" stroke-width="1" opacity=".8">' + g + '</g>' +
        '<path class="e-poly-halo" d="' + MAP.d + '"/><path class="e-poly" d="' + MAP.d + '"/><path d="' + MAP.d + '" fill="url(#e-hatch)"/>' +
        '<g font-family="Karla, sans-serif" fill="#1F3B33"><g transform="translate(940 60)"><path d="M0 -26 L10 8 L0 2 L-10 8Z" fill="#1F3B33"/><text y="28" text-anchor="middle" font-size="15" font-weight="700">N</text></g>' +
        '<g transform="translate(40 600)"><rect width="' + bar + '" height="8" fill="#1F3B33"/><rect width="' + (bar / 2) + '" height="8" fill="#fff" stroke="#1F3B33"/><text y="-8" font-size="14">0</text><text x="' + bar + '" y="-8" font-size="14" text-anchor="middle">100 m</text></g>' +
        '<text x="40" y="52" font-family="Fraunces, serif" font-size="24">Vila de Suso</text><text x="40" y="78" font-size="14" fill="#4A665C">IZHG 114041 · 2,36 ha</text></g>' +
      '</svg><figcaption>' + esc(u('mapNote')) + '</figcaption></figure>' +
      '<p class="e-links" data-reveal><a class="link" href="../data/humidal-vila-de-suso.geojson" download>' + esc(u('geo')) + ' ↓</a>' +
      '<a class="link" href="https://mapas.xunta.gal/visores/conservaciondanatureza/" target="_blank" rel="noopener">' + esc(u('visor')) + ' ↗</a>' +
      '<a class="link" href="../docs/DOG-2023-inventario-zonas-humidas.pdf" target="_blank" rel="noopener">' + esc(u('dog')) + ' ↗</a>' +
      '<a class="link" href="https://www.google.com/maps/search/?api=1&query=42.052137,-8.838926" target="_blank" rel="noopener">' + esc(u('gmaps')) + ' ↗</a></p>' +
      '</div></section>';
  }

  function galHtml(g) {
    return '<section class="section e-sec-gal"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('galT')) + '</h2><div class="e-gal">' +
      g.map(function (x, i) {
        return '<figure class="e-gal__it" data-reveal style="--i:' + (i % 3) + '"><a href="../img/' + x[0] + '-xl.webp" data-lb="' + i + '" aria-label="' + esc(u('enlarge')) + ': ' + esc(L(x[3])) + '">' +
          '<img src="../img/' + x[0] + '.webp" alt="' + esc(L(x[3])) + '" loading="lazy" width="' + x[1] + '" height="' + x[2] + '"></a><figcaption>' + esc(L(x[3])) + '</figcaption></figure>';
      }).join('') + '</div></div></section>';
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
  function topoProj() {
    var pts = TK.topo.map(function (t) { return [t[2], t[3]]; });
    var la = pts.map(function (p) { return p[0]; }), lo = pts.map(function (p) { return p[1]; });
    var la0 = Math.min.apply(0, la), la1 = Math.max.apply(0, la), lo0 = Math.min.apply(0, lo), lo1 = Math.max.apply(0, lo);
    var kx = Math.cos((la0 + la1) / 2 * Math.PI / 180), W = 1000, pad = 30, sc = (W - 2 * pad) / ((lo1 - lo0) * kx), H = Math.round((la1 - la0) * sc + 2 * pad);
    return { W: W, H: H, sc: sc, P: function (p) { return [pad + (p[1] - lo0) * kx * sc, pad + (la1 - p[0]) * sc]; } };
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
      '<rect width="' + pr.W + '" height="' + pr.H + '" fill="#F5F9F6"/><g class="e-topo__trk">' + trk + '</g><g id="e-topo-dots">' + dots + '</g><g id="e-topo-lab"></g>' +
      '<g font-family="Karla, sans-serif" font-size="13" fill="#4A665C"><path d="M' + (pr.W - 34) + ' 46l10-26 10 26-10-6z"/><text x="' + (pr.W - 24) + '" y="62" text-anchor="middle" font-weight="700">N</text>' +
      '<path d="M24 ' + (pr.H - 22) + 'h' + (bar / mpp).toFixed(1) + '" stroke="#4A665C" stroke-width="3"/><text x="24" y="' + (pr.H - 30) + '">' + (bar >= 1000 ? '1 km' : bar + ' m') + '</text></g></svg>' +
      '<figcaption>' + esc(u('topoNote')) + '</figcaption></figure>' +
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
  function linksHtml(l) {
    return '<section class="section"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('linksT')) + '</h2><p class="e-links e-links--big" data-reveal>' +
      l.map(function (x) { var h = L(x[1]), ext = /^https?:/.test(h); return '<a class="btn btn--small" href="' + esc(h) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(x[0])) + ' <span class="arrow-i" aria-hidden="true">' + (ext ? '↗' : '→') + '</span></a>'; }).join(' ') + '</p></div></section>';
  }
  function edHtml(ed) {
    return '<section class="section section--alt"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('edT')) + '</h2><ol class="e-eds">' +
      ed.map(function (e, i) {
        return '<li class="e-ed' + (e.wide ? ' e-ed--wide' : '') + '" data-reveal style="--i:' + (i % 3) + '"><div class="e-ed__y">' + e.y + (e.d ? '<span>' + esc(L(e.d)) + '</span>' : '') + '</div>' +
          '<div class="e-ed__b"><h3>' + esc(L(e.t)) + '</h3>' + (e.p ? '<p>' + esc(L(e.p)) + '</p>' : '') +
          (e.li ? '<ul>' + e.li.map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</ul>' : '') +
          (e.n ? '<p class="e-ed__n">' + esc(L(e.n)) + '</p>' : '') + '</div></li>';
      }).join('') + '</ol></div></section>';
  }
  function listsHtml(ls, outro) {
    return '<section class="section"><div class="wrap"><div class="e-lists">' + ls.map(function (b, i) {
      var tag = b.ol ? 'ol' : 'ul';
      return '<div class="e-block" data-reveal style="--i:' + i + '"><h2 class="h3">' + esc(L(b.h)) + '</h2><' + tag + ' class="e-list">' +
        b.items.map(function (t) { return '<li>' + esc(L(t)) + '</li>'; }).join('') + '</' + tag + '>' + (b.note ? '<p class="e-note">' + esc(L(b.note)) + '</p>' : '') + '</div>';
    }).join('') + '</div>' + (outro ? '<p class="e-outro" data-reveal>' + esc(L(outro)) + '</p>' : '') + '</div></section>';
  }
  /* Visor de fotos (dialog nativo) */
  var lb = null, lbI = 0;
  function lbShow(i) {
    var g = page.gal; lbI = (i + g.length) % g.length; var x = g[lbI];
    lb.querySelector('img').src = '../img/' + x[0] + '-xl.webp'; lb.querySelector('img').alt = L(x[3]);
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
    e.preventDefault(); lbOpen(+a.dataset.lb);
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
    } else {
      if (page.topo && TK) page.facts = topoFacts();
      if (page.facts) out += factsHtml(page.facts);
      if (page.body) {
        out += '<section class="section"><div class="wrap e-prose">' + page.body.map(function (b, i) {
          return '<div class="e-block" data-reveal style="--i:' + (i % 2) + '"><h2 class="h3">' + esc(L(b.h)) + '</h2>' + b.p.map(function (t) { return '<p>' + esc(L(t)) + '</p>'; }).join('') + '</div>';
        }).join('') + '</div></section>';
      } else if (!page.hab) {
        out += '<section class="section"><div class="wrap e-prose"><p class="e-pending" data-reveal>{{texto_' + page.id.replace(/-/g, '_') + '}} · ' + esc(u('pending')) + '</p></div></section>';
      }
      if (page.hab) {
        out += '<section class="section"><div class="wrap"><h2 class="h2" data-reveal>' + esc(u('habList')) + '</h2><div class="e-habs">' + page.hab.map(habHtml).join('') + '</div>' +
          '<p class="e-outro" data-reveal>' + esc(L(page.outro)) + '</p></div></section>';
      }
      if (page.topo && TK) out += topoHtml();
      if (page.ed) out += edHtml(page.ed);
      if (page.lists) out += listsHtml(page.lists, page.outro);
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
