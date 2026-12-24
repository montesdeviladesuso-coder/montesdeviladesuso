/* =================================================================
   DATA · Contidos estruturados (GL / ES / EN)
   Fonte: cartafol "PÁXINA WEB" da comunidade (portada, historia,
   o monte en datos, patrimonio, rutas, aldea, contacto).
   ⚠️ Os valores {{entre_chaves}} son marcadores: substituílos cando
   a comunidade facilite o dato. Non inventar cifras nin toponimia.
   ================================================================= */
window.MV_DATA = (function () {
  var T = function (gl, es, en) { return { gl: gl, es: es || gl, en: en || es || gl }; };

  /* ---------- Liña do tempo ("aneis de crecemento") ----------
     key: fito principal · fire: lume · tbc: data por confirmar   */
  var timeline = [
    { y: '1983', k: 'key', t: T('Declarado Monte Veciñal en Man Común.', 'Declarado Monte Vecinal en Mano Común.', 'Declared a Community-Owned Commons Forest.'),
      u: 'https://drive.google.com/file/d/1EUQMP3ALSvSxjLCB6d0piEppgQ_I1YPe/view?usp=sharing', ul: T('Declaración (PDF)', 'Declaración (PDF)', 'Declaration (PDF)') },
    { y: '1984', k: 'key', t: T('Primeira xunta reitora, asemblearia, con 39 comuneiros.', 'Primera junta rectora, asamblearia, con 39 comuneros.', 'First governing board, chosen in assembly, with 39 commoners.') },
    { y: '1988–89', t: T('Construción do refuxio da Fonte do Toxo.', 'Construcción del refugio de la Fonte do Toxo.', 'Fonte do Toxo shelter built.') },
    { y: '1996', t: T('Edición de material didáctico sobre o monte.', 'Edición de material didáctico sobre el monte.', 'Educational materials about the forest published.') },
    { y: '1998', t: T('Primeiro plan de ordenación do monte.', 'Primer plan de ordenación del monte.', 'First forest management plan.') },
    { y: '2000', t: T('Casa de montes.', 'Casa de montes.', 'Community forest house.') },
    { y: '2003', t: T('Área de lecer O Cabezo.', 'Área recreativa O Cabezo.', 'O Cabezo picnic and leisure area.') },
    { y: '2006', k: 'fire', t: T('Incendio: arden 495 ha. Despois, as riadas.', 'Incendio: arden 495 ha. Después, las riadas.', 'Wildfire: 495 ha burned, followed by floods.'),
      u: 'cultura/incendios-e-riadas-2006.html', ul: T('Lume e riadas de 2006', 'Fuego y riadas de 2006', 'The 2006 fire and floods') },
    { y: '2009–18', t: T('Plan de ordenación 2009–2018.', 'Plan de ordenación 2009–2018.', 'Management plan 2009–2018.') },
    { y: '2011', k: 'key tbc', t: T('Sobreiras do Faro: primeiro Espazo Privado de Interese Natural (EPIN) de Galicia.', 'Sobreiras do Faro: primer Espacio Privado de Interés Natural (EPIN) de Galicia.', 'Sobreiras do Faro: Galicia’s first Private Area of Natural Interest (EPIN).') },
    { y: '2017', t: T('Sobreiras do Faro: declaradas Formación Senlleira no Catálogo galego de árbores senlleiras.', 'Sobreiras do Faro: declaradas Formación Singular en el Catálogo gallego de árboles singulares.', 'Sobreiras do Faro: listed as a “Singular Formation” in the Galician catalogue of notable trees.') },
    { y: '2020–29', k: 'key', t: T('Plan de ordenación vixente: catro cuarteis.', 'Plan de ordenación vigente: cuatro cuarteles.', 'Current management plan: four management units.') },
    { y: '2021', t: T('Fin do convenio-consorcio forestal: xestión plena da comunidade.', 'Fin del convenio-consorcio forestal: gestión plena de la comunidad.', 'End of the state forestry agreement: full community management.') },
    { y: '2022', t: T('Certificación forestal PEFC en grupo: o monte entra no certificado o 1 de abril.', 'Certificación forestal PEFC en grupo: el monte entra en el certificado el 1 de abril.', 'Group PEFC forest certification: the forest joins the certificate on 1 April.'),
      u: 'https://drive.google.com/file/d/16z3JnoS7aNcRr3DxE-j7ZmTLp47pP9pQ/view?usp=sharing', ul: T('Informe PEFC (PDF)', 'Informe PEFC (PDF)', 'PEFC report (PDF)') },
    { y: '2025', t: T('Convenio de custodia do territorio.', 'Convenio de custodia del territorio.', 'Land stewardship agreement.') }
  ];

  /* ---------- O monte en cifras: barras apiladas ---------- */
  var cuarteis = [
    { v: 269.99, c: '#5E9E7E', t: T('Cuartel 001 · Madeireiro / pasto', 'Cuartel 001 · Maderero / pasto', 'Unit 001 · Timber / grazing') },
    { v: 151.36, c: '#8FC7A6', t: T('Cuartel 002 · Protector / produtor', 'Cuartel 002 · Protector / productor', 'Unit 002 · Protection / production') },
    { v: 15.38, c: '#E3D3B5', t: T('Cuartel 003 · Pasto / madeireiro', 'Cuartel 003 · Pasto / maderero', 'Unit 003 · Pasture / timber') },
    { v: 66.95, c: '#A6CBE0', t: T('Cuartel 004 · Faixas de biomasa e prevención de incendios', 'Cuartel 004 · Fajas de biomasa y prevención de incendios', 'Unit 004 · Firebreaks and biomass management') }
  ];
  var especies = [
    { v: 280.64, c: '#5E9E7E', t: T('Piñeiro (bravo e insigne)', 'Pino (pinaster y radiata)', 'Pine (maritime and Monterey)') },
    { v: 93.55, c: '#A6CBE0', t: T('Eucalipto', 'Eucalipto', 'Eucalyptus') },
    { v: 8.7, c: '#8FC7A6', t: T('Sobreiras', 'Alcornoques', 'Cork oaks') },
    { v: 5.64, c: '#BCE0C9', t: T('Outras frondosas', 'Otras frondosas', 'Other broadleaves') },
    { v: 0.3, c: '#D3E6F0', t: T('Acacia e ciprés', 'Acacia y ciprés', 'Acacia and cypress') }
  ];

  /* ---------- Que facemos ---------- */
  var cats = [
    { id: 'all', t: T('Todo', 'Todo', 'All') },
    { id: 'xestion', t: T('Xestión forestal', 'Gestión forestal', 'Forest management') },
    { id: 'lumes', t: T('Prevención de incendios', 'Prevención de incendios', 'Fire prevention') },
    { id: 'biodiv', t: T('Biodiversidade', 'Biodiversidad', 'Biodiversity') },
    { id: 'patrimonio', t: T('Patrimonio', 'Patrimonio', 'Heritage') },
    { id: 'comunidade', t: T('Vida comunitaria', 'Vida comunitaria', 'Community life') }
  ];
  var ICON = {
    xestion: '<path d="M24 6l10 16h-6l8 12H12l8-12h-6z M24 34v8"/>',
    lumes: '<path d="M24 42c-8 0-13-5-13-12 0-8 7-11 8-20 5 4 6 8 6 12 2-2 3-4 3-7 5 4 9 9 9 15 0 7-5 12-13 12z"/>',
    biodiv: '<path d="M10 38C10 20 22 10 40 10c0 18-10 30-28 30z M10 38L28 20"/>',
    patrimonio: '<path d="M6 38h36 M10 38l4-14h20l4 14 M14 24l4-8h12l4 8"/>',
    comunidade: '<path d="M6 40V24l11-9 11 9v16z M28 40V28l7-6 7 6v12 M13 40v-9h8v9"/>'
  };
  /* Liñas de traballo («Que facemos»): texto do documento «Liñas de traballo» da comunidade (decembro 2026). */
  var works = [
    { c: 'xestion', t: T('Plan de ordenación 2020–2029', 'Plan de ordenación 2020–2029', 'Management plan 2020–2029'),
      d: T('Xestión planificada dos recursos forestais para garantir o aproveitamento sostible do monte.', 'Gestión planificada de los recursos forestales para garantizar el aprovechamiento sostenible del monte.', 'Planned management of the forest’s resources to ensure their sustainable use.') },
    { c: 'xestion', t: T('Gandería extensiva regulada', 'Ganadería extensiva regulada', 'Regulated extensive grazing'),
      d: T('285 ha inscritas no Rexistro de Terreos Forestais de Pastoreo. Fomento da gandería extensiva como actividade económica tradicional e ferramenta de xestión do territorio.', '285 ha inscritas en el Registro de Terrenos Forestales de Pastoreo. Fomento de la ganadería extensiva como actividad económica tradicional y herramienta de gestión del territorio.', '285 ha listed in the Register of Forest Grazing Land. We support extensive livestock farming as a traditional economic activity and a land-management tool.') },
    { c: 'xestion', t: T('Certificación forestal', 'Certificación forestal', 'Forest certification'),
      d: T('As 503,91 ha do monte contan cunha certificación de xestión forestal sostible baixo os selos PEFC e FSC desde 2022.', 'Las 503,91 ha del monte cuentan con una certificación de gestión forestal sostenible bajo los sellos PEFC y FSC desde 2022.', 'All 503.91 ha of the forest have held PEFC and FSC sustainable forest management certification since 2022.'),
      u: 'https://drive.google.com/file/d/16z3JnoS7aNcRr3DxE-j7ZmTLp47pP9pQ/view?usp=sharing', ul: T('Informe PEFC (PDF, 12/12/2026)', 'Informe PEFC (PDF, 12/12/2026)', 'PEFC report (PDF, 12/12/2026)'),
      u2: 'https://buscador-montes.pefc.es/', ul2: T('Buscador PEFC', 'Buscador PEFC', 'PEFC finder') },
    { c: 'xestion', t: T('Control de pragas', 'Control de plagas', 'Pest control'),
      d: T('Erradicación de especies invasoras e aplicación de tratamentos contra pragas forestais.', 'Erradicación de especies invasoras y aplicación de tratamientos contra plagas forestales.', 'Removing invasive species and treating forest pests.') },
    { c: 'xestion', t: T('Coidado da auga', 'Cuidado del agua', 'Caring for water'),
      d: T('Traballo conxunto coas traídas veciñais da parroquia para a conservación, protección e mantemento dos recursos hídricos.', 'Trabajo conjunto con las traídas vecinales de la parroquia para la conservación, protección y mantenimiento de los recursos hídricos.', 'Working with the parish’s community water supplies to conserve, protect and maintain water resources.') },
    { c: 'lumes', t: T('Rede de infraestruturas', 'Red de infraestructuras', 'Fire infrastructure network'),
      d: T('67 ha de faixas de xestión da biomasa, devasas e áreas cortalumes, 5 puntos de auga e 1 depósito para helicópteros.', '67 ha de fajas de gestión de la biomasa, cortafuegos y áreas cortafuegos, 5 puntos de agua y 1 depósito para helicópteros.', '67 ha of fuel-management strips, firebreaks and fire-break areas, 5 water points and 1 helicopter water tank.') },
    { c: 'lumes', t: T('Vixilancia contra os incendios', 'Vigilancia contra los incendios', 'Fire watch'),
      d: T('Implicación da veciñanza na protección do monte mediante grupos de vixilancia nos períodos de maior risco.', 'Implicación de los vecinos en la protección del monte mediante grupos de vigilancia en los periodos de mayor riesgo.', 'Neighbours help protect the forest through watch groups during the highest-risk periods.') },
    { c: 'biodiv', t: T('As Sobreiras do Faro', 'As Sobreiras do Faro', 'As Sobreiras do Faro'),
      d: T('Coidado e posta en valor do Espazo Privado de Interese Natural e da súa consideración como Formación Senlleira, o bosque de carácter mediterráneo máis occidental de Europa.', 'Cuidado y puesta en valor del Espacio Privado de Interés Natural y de su consideración como Formación Singular, el bosque de carácter mediterráneo más occidental de Europa.', 'Caring for and showcasing this Private Area of Natural Interest, also listed as a Singular Formation: Europe’s westernmost Mediterranean-type forest.'),
      u: 'espazos/sobreiras-do-faro.html', ul: T('Coñece as Sobreiras', 'Conoce las Sobreiras', 'About the Sobreiras') },
    { c: 'biodiv', t: T('Turbeiras da Groba', 'Turberas de A Groba', 'A Groba peat bogs'),
      d: T('Zona de alto valor ecolóxico, con brezais húmidos e plantas carnívoras. Coidámolas como auténticas esponxas do monte, fundamentais para a conservación da auga e da biodiversidade.', 'Zona de alto valor ecológico, con brezales húmedos y plantas carnívoras. Las cuidamos como auténticas esponjas del monte, fundamentales para la conservación del agua y de la biodiversidad.', 'An area of high ecological value, with wet heath and carnivorous plants. We look after them as the forest’s true sponges, vital for conserving water and biodiversity.') },
    { c: 'biodiv', t: T('Do eucalipto ás frondosas', 'Del eucalipto a las frondosas', 'From eucalyptus to native broadleaves'),
      d: T('Substitución de eucaliptos por árbores autóctonas para protexer o solo, a auga e a paisaxe.', 'Sustitución de eucaliptos por árboles autóctonos para proteger el suelo, el agua y el paisaje.', 'Replacing eucalyptus with native trees to protect the soil, water and landscape.') },
    { c: 'patrimonio', t: T('Valorización do patrimonio', 'Puesta en valor del patrimonio', 'Showcasing our heritage'),
      d: T('Mantemento e posta en valor dos diferentes xacementos arqueolóxicos presentes no monte veciñal.', 'Mantenimiento y puesta en valor de los diferentes yacimientos arqueológicos presentes en el monte vecinal.', 'Maintaining and showcasing the archaeological sites in the community forest.'),
      u: 'cultura/index.html', ul: T('Patrimonio cultural', 'Patrimonio cultural', 'Cultural heritage') },
    { c: 'patrimonio', t: T('Fontes, camiños e muíños', 'Fuentes, caminos y molinos', 'Springs, paths and mills'),
      d: T('Recuperación e conservación dos elementos tradicionais que forman parte da identidade e da memoria da parroquia.', 'Recuperación y conservación de los elementos tradicionales que forman parte de la identidad y la memoria de la parroquia.', 'Restoring and conserving the traditional features that are part of the parish’s identity and memory.') },
    { c: 'comunidade', t: T('Dinamización social', 'Dinamización social', 'Supporting local groups'),
      d: T('Colaboración e apoio ás diferentes asociacións e entidades sociais, culturais e deportivas para impulsar actividades que beneficien o conxunto da veciñanza.', 'Colaboración y apoyo a las diferentes asociaciones y entidades sociales, culturales y deportivas para impulsar actividades que beneficien al conjunto de los vecinos.', 'Working with and supporting local social, cultural and sports associations to promote activities that benefit the whole neighbourhood.') },
    { c: 'comunidade', t: T('Emprego no rural', 'Empleo en el rural', 'Rural jobs'),
      d: T('Creación de emprego local mediante a contratación directa de persoal para o coidado e mantemento do monte.', 'Creación de empleo local mediante la contratación directa de personal para el cuidado y mantenimiento del monte.', 'Creating local jobs by directly hiring staff to look after and maintain the forest.') },
    { c: 'comunidade', t: T('Festival do Rei Sol', 'Festival do Rei Sol', 'Rei Sol Festival'),
      d: T('Dende 2016, unha festa veciñal para poñer en valor o Castro do Cano dos Mouros: andaina, xantar popular, actividades infantís, teatro e música ao atardecer.', 'Desde 2016, una fiesta vecinal para poner en valor el Castro do Cano dos Mouros: caminata, comida popular, actividades infantiles, teatro y música al atardecer.', 'Since 2016, a community festival celebrating the Cano dos Mouros hillfort: a guided walk, shared lunch, children’s activities, theatre and music at sunset.'),
      u: 'cultura/festival-do-rei-sol.html', ul: T('Historia e edicións', 'Historia y ediciones', 'History and editions') },
    { c: 'comunidade', t: T('Centro Cultural de Viladesuso', 'Centro Cultural de Viladesuso', 'Viladesuso Cultural Centre'),
      d: T('Un espazo ao servizo da veciñanza para a celebración de asembleas, actividades, coidados e celebracións, así como para o desenvolvemento da vida comunitaria.', 'Un espacio al servicio de los vecinos para la celebración de asambleas, actividades, cuidados y celebraciones, así como para el desarrollo de la vida comunitaria.', 'A space for the neighbourhood to hold assemblies, activities, care services and celebrations, and for community life to grow.'),
      u: 'social/centro-cultural-de-viladesuso.html', ul: T('Coñece o Centro', 'Conoce el Centro', 'About the Centre') }
  ];

  /* ---------- Mapa esquemático ----------
     x/y: posición no esquema 1000×640 (NON xeorreferenciada).
     coords: substituír por "lat, lon" reais da cartografía.        */
  var layers = [
    { id: 'natural', c: '#5E9E7E', t: T('Natureza', 'Naturaleza', 'Nature') },
    { id: 'cultural', c: '#B07A4E', t: T('Patrimonio cultural', 'Patrimonio cultural', 'Cultural heritage') },
    { id: 'social', c: '#5F93AE', t: T('Uso social', 'Uso social', 'Community use') },
    { id: 'rutas', c: '#1F3B33', t: T('Rutas', 'Rutas', 'Trails') }
  ];
  var places = [
    { id: 'sobreiras', g: [42.044181, -8.854209], l: 'natural', x: 430, y: 380, n: 'Sobreiras do Faro', d: T('Sobreiral de ~7 ha nos montes do Faro e Pousiño, no canón do Broi. EPIN e Formación Senlleira.', 'Alcornocal de ~7 ha en los montes de Faro y Pousiño, en el cañón del Broi. EPIN y Formación Singular.', 'About 7 ha of cork oaks on Faro and Pousiño hills, in the Broi gorge. EPIN and Singular Formation.') },
    { id: 'miradores', l: 'natural', x: 340, y: 320, n: 'Miradores do canón do Broi', d: T('Vistas sobre o canón e o Atlántico.', 'Vistas sobre el cañón y el Atlántico.', 'Views over the gorge and the Atlantic.') },
    { id: 'turbeiras', g: [42.053958, -8.838475], la: 1, l: 'natural', x: 810, y: 250, n: 'Turbeiras da Groba', d: T('Zonas húmidas e brezais húmidos nas chairas altas.', 'Zonas húmedas y brezales húmedos en las llanuras altas.', 'Wetlands and wet heath on the high plateaus.') },
    { id: 'acordo', g: [42.054357, -8.834084], l: 'cultural', x: 640, y: 92, n: 'Pedra do Acordo', d: T('Onde se xuntan Viladesuso, Burgueira e Belesar, no lindeiro de Baiona e Oia. Aquí a xente reuníase para decidir.', 'Donde se juntan Viladesuso, Burgueira y Belesar, en el límite de Baiona y Oia. Aquí la gente se reunía para decidir.', 'Where Viladesuso, Burgueira and Belesar meet, on the Baiona–Oia boundary. People gathered here to decide.') },
    { id: 'mamoa', g: [42.051958, -8.837694], l: 'cultural', x: 730, y: 150, n: 'Mámoa da Cruz de Pau', d: T('Túmulo neolítico de 13,9 × 15,6 m, con 5 ortostatos visibles e unha pedra con 5 coviñas.', 'Túmulo neolítico de 13,9 × 15,6 m, con 5 ortostatos visibles y una piedra con 5 cazoletas.', 'Neolithic mound, 13.9 × 15.6 m, with 5 visible orthostats and a stone with 5 cup marks.') },
    { id: 'cano', g: [42.044311, -8.868917], l: 'cultural', x: 530, y: 245, n: 'Cano dos Mouros', d: T('Poboado fortificado da Idade do Ferro, con polo menos 16 cabanas detectadas en 2023. Segundo a lenda, o Rei Sol escondeu aquí un gran tesouro ao que se accedía por un túnel.', 'Poblado fortificado de la Edad del Hierro, con al menos 16 cabañas detectadas en 2023. Según la leyenda, el Rey Sol escondió aquí un gran tesoro al que se accedía por un túnel.', 'Fortified Iron Age village, with at least 16 huts detected in 2023. Legend says the Sun King hid a great treasure here, reached through a tunnel.') },
    { id: 'petro', g: [42.036456, -8.855931], l: 'cultural', x: 600, y: 430, n: 'Petróglifos (Arieiro, Danzantes)', d: T('Gravados rupestres. Agrupación de cazoletas con liñas. Sucos moi anchos.', 'Grabados rupestres. Agrupación de cazoletas con líneas. Surcos muy anchos.', 'Rock carvings. A cluster of cup marks with lines. Very wide grooves.') },
    { id: 'reisol', g: [42.04415, -8.870535], la: 1, l: 'cultural', x: 700, y: 350, n: 'Silla do Rei Sol', d: T('Cadeira de granito onde, segundo a lenda, un rei mouro se sentaba cada noite a ver o solpor; por iso a veciñanza chamoulle o Rei Sol.', 'Silla de granito donde, según la leyenda, un rey mouro se sentaba cada noche a ver la puesta de sol; por eso los vecinos lo llamaron el Rey Sol.', 'A granite chair where, legend says, a mouro king sat every evening to watch the sunset; that is why the villagers called him the Sun King (Rei Sol).') },
    { id: 'lobado', g: [42.052011, -8.844405], la: 1, l: 'social', x: 770, y: 450, n: 'Refuxio Outeiro do Lobado', d: T('Refuxio de monte. {{descricion}}', 'Refugio de monte. {{descricion}}', 'Mountain shelter. {{descricion}}') },
    { id: 'toxo', g: [42.0484474, -8.8451683], ll: [42.0484474, -8.8451683], l: 'social', x: 650, y: 530, n: 'Refuxio da Fonte do Toxo', d: T('Construído en 1988–89 pola comunidade.', 'Construido en 1988–89 por la comunidad.', 'Built by the community in 1988–89.') },
    { id: 'cabezo', g: [42.0423596, -8.882472], l: 'social', x: 200, y: 352, ll: [42.0423596, -8.882472], h: 'social/area-de-lecer-o-cabezo.html', n: 'Área de lecer O Cabezo', d: T('Zona de lecer aberta en 2003.', 'Zona recreativa abierta en 2003.', 'Leisure area opened in 2003.') },
    { id: 'preans', l: 'social', x: 480, y: 545, n: 'Presa de regadío dos Preáns', d: T('Presa para o regadío da veciñanza.', 'Presa para el riego del vecindario.', 'Irrigation dam for local farms.') },
    { id: 'casetas', g: [42.049212, -8.848732], l: 'social', x: 880, y: 380, n: 'Casetas das Veigas e do Niño do Corvo', d: T('Patrimonio forestal: antigas casetas do monte.', 'Patrimonio forestal: antiguas casetas del monte.', 'Forest heritage: old forest huts.') },
    { id: 'pousino', g: [42.03468, -8.861718], l: 'social', x: 540, y: 470, n: 'Caseta do Pousiño', d: T('Caseta do monte no Pousiño, no Roteiro no Pousiño.', 'Caseta del monte en O Pousiño, en la ruta de O Pousiño.', 'Forest hut at O Pousiño, on the O Pousiño trail.') },
    { id: 'centro', g: [42.0353742, -8.8735933], l: 'social', x: 188, y: 512, ll: [42.0353742, -8.8735933], n: 'Centro Cultural de Viladesuso', h: 'social/centro-cultural-de-viladesuso.html', d: T('Equipamento polivalente da parroquia construído pola Comunidade de Montes; acolle a Casa do Maior.', 'Equipamiento polivalente de la parroquia construido por la Comunidad de Montes; acoge la Casa do Maior.', 'The parish’s multi-purpose hall, built by the community forest; it houses the Casa do Maior.') },
  ];
  /* Rutas: percorridos esquemáticos entre puntos (ids) para o mapa da portada.
     O trazado real de cada ruta está en js/tracks.js (xerado dos KMZ de data/roteiros/). */
  var routes = [
    { id: 'r1', slug: 'sobreiras-do-faro', img: 'r-sobreiras.webp', vid: 'cl09D3QMfeQ', via: ['centro', 'miradores', 'sobreiras'], c: '#5E9E7E',
      des: '+210 / −210', dur: T('≈ 1 h 35 min', '≈ 1 h 35 min', '≈ 1 h 35 min'), dif: T('Baixa', 'Baja', 'Easy'),
      n: T('Ruta Sobreiras do Faro', 'Ruta Sobreiras do Faro', 'Sobreiras do Faro trail'), s: T('Dende a aldea', 'Desde la aldea', 'From the village'),
      i: T('Saímos da aldea e subimos ao monte a pé, como se fixo sempre, ata o sobreiral do Faro: o bosque de carácter mediterráneo máis occidental de Europa, no canón do río Broi.', 'Salimos de la aldea y subimos al monte a pie, como se hizo siempre, hasta el alcornocal del Faro: el bosque de carácter mediterráneo más occidental de Europa, en el cañón del río Broi.', 'We leave the village and climb the hill on foot, as people always have, to the Faro cork oak wood: Europe’s westernmost Mediterranean-type forest, in the Broi river gorge.'),
      see: [0, 5] },
    { id: 'r2', slug: 'sobreiras-do-faro-ii', img: 'r-castro.webp', via: ['cano', 'sobreiras'], c: '#8FC7A6',
      des: '+260 / −260', dur: T('≈ 1 h 55 min', '≈ 1 h 55 min', '≈ 1 h 55 min'), dif: T('Baixa', 'Baja', 'Easy'),
      n: T('Ruta Sobreiras do Faro II', 'Ruta Sobreiras do Faro II', 'Sobreiras do Faro trail II'), s: T('Dende Cano dos Mouros', 'Desde Cano dos Mouros', 'From Cano dos Mouros'),
      i: T('A variante curta: comeza no castro de Cano dos Mouros, sobre o seu outeiro rochoso, e baixa cara ao sobreiral polo monte.', 'La variante corta: empieza en el castro de Cano dos Mouros, sobre su otero rocoso, y baja hacia el alcornocal por el monte.', 'The short variant: it starts at the Cano dos Mouros hillfort, on its rocky knoll, and heads down through the forest to the cork oaks.'),
      see: [8, 0, 4] },
    { id: 'r4', slug: 'ruta-na-groba', img: 'g-turbeiras.webp', via: ['casetas', 'lobado', 'turbeiras', 'acordo', 'mamoa'], c: '#5F93AE',
      des: '+80 / −80', dur: T('≈ 1 h 05 min', '≈ 1 h 05 min', '≈ 1 h 05 min'), dif: T('Baixa', 'Baja', 'Easy'),
      n: T('Ruta na Groba', 'Ruta en A Groba', 'A Groba trail'), s: T('Polas chairas altas', 'Por las llanuras altas', 'Across the high plateaus'),
      i: T('Arriba, preto dos cumios da Groba e do Alto de Corroubelo, o monte ábrese en chairas de turbeiras e uceiras. Unha ruta de horizonte, refuxios e casetas do monte.', 'Arriba, cerca de las cumbres de A Groba y del Alto de Corroubelo, el monte se abre en llanuras de turberas y brezales. Una ruta de horizonte, refugios y casetas del monte.', 'Up high, near the summits of A Groba and Alto de Corroubelo, the forest opens into plateaus of peat bog and heath. A trail of wide horizons, shelters and old forest huts.'),
      see: [3, 2, 4] },
    { id: 'r5', slug: 'roteiro-na-aldea-e-o-faro', img: 'r-rei-sol.webp', via: ['centro', 'sobreiras', 'cano', 'reisol'], c: '#C9A227',
      des: '+310 / −310', dur: T('≈ 2 h 15 min', '≈ 2 h 15 min', '≈ 2 h 15 min'), dif: T('Baixa', 'Baja', 'Easy'),
      n: T('Roteiro na Aldea e O Faro', 'Ruta por la aldea y O Faro', 'Village and O Faro trail'), s: T('Circular dende a aldea', 'Circular desde la aldea', 'A loop from the village'),
      i: T('Unha volta circular de 6,5 km que sae da aldea e sobe ao Faro: pasa polos Sobreiros do Faro, o Castro Cano dos Mouros e a Silla do Rei Sol, e volve polo Castro da Curucha, a Sobreira de Belarmina, o Muíño de Budiño e a Fonte de Colón.', 'Una vuelta circular de 6,5 km que sale de la aldea y sube a O Faro: pasa por los alcornoques de O Faro, el Castro Cano dos Mouros y la Silla do Rei Sol, y vuelve por el Castro da Curucha, la Sobreira de Belarmina, el Muíño de Budiño y la Fonte de Colón.', 'A 6.5 km loop that leaves the village and climbs to O Faro: it passes the Faro cork oaks, the Cano dos Mouros hillfort and the Silla do Rei Sol, and returns past the Curucha hillfort, the Belarmina cork oak, the Budiño mill and the Fonte de Colón spring.'),
      see: [0, 8, 10] },
    { id: 'r6', slug: 'roteiro-no-pousino', img: 'r-petroglifos.webp', via: ['pousino', 'petro'], c: '#8A6BB0',
      des: '+340 / −340', dur: T('≈ 2 h 30 min', '≈ 2 h 30 min', '≈ 2 h 30 min'), dif: T('Media', 'Media', 'Moderate'),
      n: T('Roteiro no Pousiño', 'Ruta de O Pousiño', 'O Pousiño trail'), s: T('Circular polo monte do Pousiño', 'Circular por el monte de O Pousiño', 'A loop around O Pousiño'),
      i: T('Unha volta circular de 7 km polo Pousiño: o Outeiro do Carballo, O Corno, a Mámoa Lourido, a Caseta do Pousiño, os petróglifos do Arieiro e o Outeiro dos Pintos.', 'Una vuelta circular de 7 km por O Pousiño: el Outeiro do Carballo, O Corno, la Mámoa Lourido, la Caseta do Pousiño, los petroglifos de O Arieiro y el Outeiro dos Pintos.', 'A 7 km loop around O Pousiño: Outeiro do Carballo, O Corno, the Lourido burial mound, the Pousiño hut, the Arieiro rock carvings and Outeiro dos Pintos.'),
      see: [9, 2, 5] },
    { id: 'r7', slug: 'roteiro-no-faro-e-o-pousino', img: 'r-broi.webp', via: ['centro', 'pousino', 'petro', 'sobreiras', 'cano', 'reisol'], c: '#D06A4E',
      des: '+620 / −620', dur: T('≈ 4 h 20 min', '≈ 4 h 20 min', '≈ 4 h 20 min'), dif: T('Media', 'Media', 'Moderate'),
      n: T('Roteiro no Faro e O Pousiño', 'Ruta de O Faro y O Pousiño', 'O Faro and O Pousiño trail'), s: T('A volta longa dende a aldea', 'La vuelta larga desde la aldea', 'The long loop from the village'),
      i: T('A ruta máis longa: 12 km circulares dende a aldea que xuntan o Pousiño e O Faro, cos petróglifos do Chan do Arieiro, os Sobreiros do Faro, o Cano dos Mouros e a Silla do Rei.', 'La ruta más larga: 12 km circulares desde la aldea que unen O Pousiño y O Faro, con los petroglifos de Chan do Arieiro, los alcornoques de O Faro, el Cano dos Mouros y la Silla do Rei.', 'The longest trail: a 12 km loop from the village linking O Pousiño and O Faro, with the Chan do Arieiro rock carvings, the Faro cork oaks, Cano dos Mouros and the Silla do Rei.'),
      see: [9, 0, 8, 5] }
  ];

  /* ---------- Galería de patrimonio ---------- */
  var gallery = [
    { img: 'g-sobreiras.webp', h: 'espazos/sobreiras-do-faro.html', b: T('Natural', 'Natural', 'Natural'), n: 'Sobreiras do Faro', sci: 'Quercus suber · 9330', d: T('O bosque mediterráneo máis occidental de Europa.', 'El bosque mediterráneo más occidental de Europa.', 'Europe’s westernmost Mediterranean forest.'), m: T('Antigo pasto onde os maiores xogaban entre sobreiras illadas; co abandono dos usos, o bosque medrou.', 'Antiguo pasto donde los mayores jugaban entre alcornoques aislados; con el abandono de los usos, el bosque creció.', 'Former pasture where elders played among lone cork oaks; once traditional uses ended, the woodland grew.') },
    { img: 'g-carballeira', b: T('Natural', 'Natural', 'Natural'), n: T('Carballeiras', 'Robledales', 'Oak woods'), sci: 'Quercus robur · 9230', d: T('Carballeiras galaico-portuguesas.', 'Robledales galaico-portugueses.', 'Galician-Portuguese oak woods.'), m: T('Hábitat de interese comunitario (Directiva 92/43/CEE). Bosques de substratos ácidos que imos recuperando onde antes houbo eucalipto.', 'Hábitat de interés comunitario (Directiva 92/43/CEE). Bosques de sustratos ácidos que vamos recuperando donde antes hubo eucalipto.', 'Habitat of Community interest (Directive 92/43/EEC). Acid-soil woodland we are restoring where eucalyptus once grew.') },
    { img: 'g-uceiras.webp', b: T('Natural', 'Natural', 'Natural'), n: T('Uceiras e toxais', 'Brezales y tojales', 'Heath and gorse'), sci: 'Erica, Ulex · 4030 / 4090', d: T('Matogueira atlántica de solos ácidos.', 'Matorral atlántico de suelos ácidos.', 'Atlantic scrub on acid soils.'), m: T('Formacións arbustivas densas de uces, toxos e xestas. Refuxio de insectos, réptiles e aves.', 'Formaciones arbustivas densas de brezos, tojos y retamas. Refugio de insectos, reptiles y aves.', 'Dense heather, gorse and broom scrub. Shelter for insects, reptiles and birds.') },
    { img: 'g-turbeiras.webp', b: T('Natural', 'Natural', 'Natural'), n: T('Turbeiras da Groba', 'Turberas de A Groba', 'A Groba peat bogs'), sci: 'Drosera, Erica tetralix · 7110* / 4020*', d: T('Brañas e brezais húmidos nas chairas altas.', 'Turberas y brezales húmedos en las llanuras altas.', 'Bogs and wet heath on the high plateaus.'), m: T('Solos encharcados onde viven plantas insectívoras como a drosera. Gardan auga e carbono.', 'Suelos encharcados donde viven plantas insectívoras como la drosera. Guardan agua y carbono.', 'Waterlogged soils home to insect-eating plants like sundew. They store water and carbon.') },
    { img: 'g-rochedos', b: T('Natural', 'Natural', 'Natural'), n: T('Rochedos silíceos', 'Roquedos silíceos', 'Granite outcrops'), sci: 'Sedum, Sempervivum · 8220 / 8230', d: T('Vida pioneira sobre a pedra.', 'Vida pionera sobre la piedra.', 'Pioneer life on bare rock.'), m: T('Plantas crasas, liques e musgos que colonizan as fendas. Aquí viven endemismos de distribución moi restrinxida.', 'Plantas crasas, líquenes y musgos que colonizan las grietas. Aquí viven endemismos de distribución muy restringida.', 'Succulents, lichens and mosses colonise the cracks, including very localised endemics.') },
    { img: 'g-broi.webp', b: T('Natural', 'Natural', 'Natural'), n: T('Canón do río Broi', 'Cañón del río Broi', 'Broi river gorge'), sci: '', d: T('A forte pendente que abraza o noso monte.', 'La fuerte pendiente que abraza nuestro monte.', 'The steep slope that cradles our forest.'), m: T('Por iso o cuartel protector: solo, auga e diversidade antes que a produción.', 'Por eso el cuartel protector: suelo, agua y diversidad antes que la producción.', 'Hence the protection unit: soil, water and diversity before production.') },
    { img: 'g-pedra-acordo.webp', h: 'cultura/pedra-do-acordo.html', b: T('Cultural', 'Cultural', 'Cultural'), n: 'Pedra do Acordo', sci: '', d: T('Onde a xente se xuntaba para decidir.', 'Donde la gente se juntaba para decidir.', 'Where people met to decide.'), m: T('No lindeiro de Baiona e Oia, onde se xuntan Viladesuso, Burgueira e Belesar, con Mougás moi preto. Ao leste, o monte Foral da Groba; ao sur, A Cruz de Pau.', 'En el límite de Baiona y Oia, donde se juntan Viladesuso, Burgueira y Belesar, con Mougás muy cerca. Al este, el monte Foral de A Groba; al sur, A Cruz de Pau.', 'On the Baiona–Oia boundary where Viladesuso, Burgueira and Belesar meet, near Mougás. East lies Foral da Groba; south, A Cruz de Pau.') },
    { img: 'g-mamoa.webp', h: 'cultura/mamoa-da-cruz-de-pau.html', b: T('Cultural', 'Cultural', 'Cultural'), n: 'Mámoa da Cruz de Pau', sci: T('Neolítico', 'Neolítico', 'Neolithic'), d: T('Túmulo funerario de 15 m de diámetro.', 'Túmulo funerario de 15 m de diámetro.', 'Burial mound 15 m across.'), m: T('Cinco ortostatos visibles, restos de coiraza e, a 5 m ao oeste, unha pedra con cinco coviñas. Protexida cunha franxa de 40 m.', 'Cinco ortostatos visibles, restos de coraza y, a 5 m al oeste, una piedra con cinco cazoletas. Protegida con una franja de 40 m.', 'Five visible orthostats, remains of a stone cairn and, 5 m west, a stone with five cup marks. Protected by a 40 m strip.') },
    { img: 'g-castro.webp', h: 'cultura/castro-cano-dos-mouros.html', b: T('Cultural', 'Cultural', 'Cultural'), n: 'Cano dos Mouros', sci: T('Castro', 'Castro', 'Hillfort'), d: T('Poboado da Idade do Ferro.', 'Poblado de la Edad del Hierro.', 'Iron Age village.'), m: T('Segundo a lenda, o Rei Sol escondeu aquí un tesouro ao que se accedía por un túnel. Escavado por primeira vez en 2023: polo menos 16 cabanas.', 'Según la leyenda, el Rey Sol escondió aquí un tesoro al que se accedía por un túnel. Excavado por primera vez en 2023: al menos 16 cabañas.', 'Legend says the Sun King hid a treasure here, reached through a tunnel. First excavated in 2023: at least 16 huts.') },
    { img: 'g-petroglifos.webp', h: 'cultura/novos-achados.html', b: T('Cultural', 'Cultural', 'Cultural'), n: T('Petróglifos', 'Petroglifos', 'Rock art'), sci: 'Arieiro · Danzantes', d: T('Gravados na pedra do monte.', 'Grabados en la piedra del monte.', 'Carvings in the hillside rock.'), m: T('Agrupación de cazoletas con liñas. Sucos moi anchos.', 'Agrupación de cazoletas con líneas. Surcos muy anchos.', 'A cluster of cup marks with lines. Very wide grooves.') },
    { img: 'g-rei-sol.webp', h: 'cultura/festival-do-rei-sol.html', b: T('Cultural', 'Cultural', 'Cultural'), n: 'Silla do Rei Sol', sci: '', d: T('Lugar de lenda e de festa.', 'Lugar de leyenda y de fiesta.', 'A place of legend and celebration.'), m: T('Segundo a lenda, un rei mouro sentábase cada noite nesta cadeira de granito a ver o solpor. Por iso a veciñanza chamoulle o Rei Sol.', 'Según la leyenda, un rey mouro se sentaba cada noche en esta silla de granito a ver la puesta de sol. Por eso los vecinos lo llamaron el Rey Sol.', 'Legend says a mouro king sat on this granite chair every evening to watch the sunset. That is why the villagers called him the Sun King.') },
    { img: 'g-cabezo.webp', h: 'social/area-de-lecer-o-cabezo.html', b: T('Social', 'Social', 'Community'), n: T('Área de lecer O Cabezo', 'Área recreativa O Cabezo', 'O Cabezo leisure area'), sci: '', d: T('O monte tamén é para estar.', 'El monte también es para estar.', 'The forest is also for spending time.'), m: T('Antigo vertedoiro recuperado en 2003. Acolle o San Xoán e festas veciñais.', 'Antiguo vertedero recuperado en 2003. Acoge San Juan y fiestas vecinales.', 'A former tip reclaimed in 2003. It hosts Saint John’s Eve and local celebrations.') },
    { img: 'g-preans.webp', h: 'social/presa-de-regadio-dos-preans.html', b: T('Social', 'Social', 'Community'), n: T('Presa de regadío dos Preáns', 'Presa de riego de Os Preáns', 'Os Preáns irrigation dam'), sci: '', d: T('Auga para as terras de cultivo.', 'Agua para las tierras de cultivo.', 'Water for the farmland.'), m: T('A antiga «Presa de rego de auga», reformada pola Comunidade nos anos 90: máis capacidade e mellores conexións e caudal nos regos.', 'La antigua «Presa de rego de auga», reformada por la Comunidad en los años 90: más capacidad y mejores conexiones y caudal en los regueros.', 'The old “Presa de rego de auga”, renovated by the community in the 1990s: more capacity and better connections and flow in the channels.') }
  ];

  var aldea = ['Eirado', 'Igrexa', 'Fonte do Xardín', 'Costa', 'Panorámicas', 'Barrio de Serraseca', 'Escaleiras de Serraseca', 'O Cabezo', 'Muíño de Salero', 'Cabalos da Groba', 'Danzantes', 'A Foz', 'Sartaxes', 'Tenda do Serrallo', 'Porto dos Barcos', 'O Lugar', 'Sobreiras do Faro', 'Cano dos Mouros', 'Porto Senín', 'Fonte de Colón', 'O Pousiño', 'Finca Moreiras', 'Miradores do canón do Broi'];

  /* Chips de «Recunchos da parroquia» con foto (img/ald-<clave>.webp, tools/xerar-aldea.py):
     ao premelos cámbiase a foto da aldea. Os demais seguen sendo etiquetas. */
  var aldeaImg = {
    'Igrexa': { k: 'igrexa', alt: T('A igrexa de San Miguel de Viladesuso, co campanario de pedra', 'La iglesia de San Miguel de Viladesuso, con el campanario de piedra', 'The church of San Miguel de Viladesuso, with its stone bell tower') },
    'Fonte do Xardín': { k: 'fonte-do-xardin', alt: T('A Fonte do Xardín, de pedra, co seu cano de auga', 'La Fonte do Xardín, de piedra, con su caño de agua', 'The stone Fonte do Xardín spring, with its water spout') },
    'A Foz': { k: 'a-foz', alt: T('A costa da Foz: coios, rochas e o mar Atlántico', 'La costa de A Foz: cantos rodados, rocas y el océano Atlántico', 'The coast at A Foz: pebbles, rocks and the Atlantic') },
    'Escaleiras de Serraseca': { k: 'escaleiras-de-serraseca', alt: T('As Escaleiras de Serraseca: chanzos de pedra que soben entre muros e árbores, cun cano de auga ao lado', 'Las Escaleiras de Serraseca: peldaños de piedra que suben entre muros y árboles, con un caño de agua al lado', 'The Escaleiras de Serraseca: stone steps climbing between walls and trees, with a water spout beside them') },
    'Sartaxes': { k: 'sartaxes', alt: T('A costa de Sartaxes ao solpor: rochas, pozas e o Atlántico', 'La costa de Sartaxes al atardecer: rocas, pozas y el Atlántico', 'The Sartaxes coast at sunset: rocks, tide pools and the Atlantic') },
    'Costa': { k: 'costa', alt: T('A costa de Viladesuso vista dende o monte: casas, leiras e o mar Atlántico', 'La costa de Viladesuso vista desde el monte: casas, fincas y el océano Atlántico', 'The Viladesuso coast seen from the hill: houses, fields and the Atlantic') },
    'O Cabezo': { k: 'cabezo', alt: T('A área de lecer O Cabezo, co mar ao fondo', 'El área de ocio O Cabezo, con el mar al fondo', 'O Cabezo leisure area, with the sea behind') },
    'Cabalos da Groba': { k: 'burras', alt: T('Cabalos pacendo ceibes no monte', 'Caballos pastando en libertad en el monte', 'Horses grazing freely on the hill') },
    'Sobreiras do Faro': { k: 'sobreiras', alt: T('O bosque das Sobreiras do Faro', 'El bosque de las Sobreiras do Faro', 'The Sobreiras do Faro cork oak wood') },
    'Fonte de Colón': { k: 'fonte-de-colon', alt: T('A Fonte de Colón: fonte de pedra con dous canos baixo unha lousa, entre muros e herba', 'La Fonte de Colón: fuente de piedra con dos caños bajo una losa, entre muros y hierba', 'The Fonte de Colón: a stone fountain with two spouts under a slab, among walls and grass') },
    'Porto Senín': { k: 'porto-senin', alt: T('Porto Senín ao solpor: coios, rochas e o mar Atlántico', 'Porto Senín al atardecer: cantos rodados, rocas y el océano Atlántico', 'Porto Senín at sunset: pebbles, rocks and the Atlantic') },
    'Eirado': { k: 'eirado', alt: T('O lavadoiro do Eirado: pía de pedra baixo un tellado de madeira', 'El lavadero de O Eirado: pila de piedra bajo un tejado de madera', 'The Eirado wash house: a stone basin under a wooden roof') },
    'Danzantes': { k: 'danzantes', alt: T('Gravados na rocha dos Danzantes, alumeados de noite; destaca unha cruz', 'Grabados en la roca de Danzantes, iluminados de noche; destaca una cruz', 'Carvings on the Danzantes rock, lit at night; a cross stands out') },
    'O Pousiño': { k: 'pousino', alt: T('A Caseta do Pousiño, de pedra, entre monte baixo e árbores, co mar Atlántico ao fondo', 'La Caseta do Pousiño, de piedra, entre matorral y árboles, con el océano Atlántico al fondo', 'The stone Caseta do Pousiño hut, among scrub and trees, with the Atlantic behind') },
    'Porto dos Barcos': { k: 'porto-dos-barcos', alt: T('Porto dos Barcos: unha enseada entre rochas e coios, co mar Atlántico ao fondo', 'Porto dos Barcos: una ensenada entre rocas y cantos rodados, con el océano Atlántico al fondo', 'Porto dos Barcos: a cove between rocks and pebbles, with the Atlantic behind') },
    'Cano dos Mouros': { k: 'castro', alt: T('Veciñanza reunida no outeiro do castro do Cano dos Mouros', 'Vecinos reunidos en el cerro del castro de Cano dos Mouros', 'Neighbours gathered on the Cano dos Mouros hillfort') }
  };
  return { timeline: timeline, cuarteis: cuarteis, especies: especies, cats: cats, icons: ICON, works: works, layers: layers, places: places, routes: routes, gallery: gallery, aldea: aldea, aldeaImg: aldeaImg };
})();
