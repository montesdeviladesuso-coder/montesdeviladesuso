/* =================================================================
   RUTA · Landing de cada ruta (rutas/<slug>.html)
   Substitúe aos PDF de ruta. Todo o contido sae de js/data.js
   (routes, places, gallery): engadir unha ruta alí e xerar a súa
   páxina co modelo de rutas/ (ver README).
   Índice: 0. Estado · 1. Textos UI · 2. Render · 3. Mapa da ruta
           4. Movemento (reveal, trazo, progreso) · 5. Idioma, toasts
   ================================================================= */
(function () {
  'use strict';

  /* ---------- 0. Estado ---------- */
  var D = window.MV_DATA, C = window.CONFIG || {};
  var root = document.documentElement;
  var motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // Imaxes: nome sen extensión = ilustración .svg; con extensión (p. ex. .webp) = fotografía
  /* Fotos (.webp): recorte apaisado propio rv-*.webp para «Que verás»; ilustracións SVG: a de sempre */
  /* srcset coa copia lixeira de 640 px (js/imgw.js, tools/xerar-variantes.py) */
  var SS = function (d, f, s) { return window.imgSet ? window.imgSet(d, f, s) : ''; };
  /* sizes da cabeceira, tendo en conta o recorte das fotos apaisadas (js/imgw.js) */
  var HERO_SIZES = function (f) { return window.imgHeroSizes ? window.imgHeroSizes(f) : '(max-width: 860px) 88vw, (max-width: 1380px) 38vw, 524px'; };
  var S43 = function (d, f) { return window.imgSrc43 ? window.imgSrc43(d, f) : ''; };
  /* sizes do móbil: 88vw e non os 90vw reais a propósito. Nos Android habituais (412 px a 1,75×)
     a foto precisa 649 px e a copia de 640 quedaba un 1,4 % curta, así que o navegador baixaba
     o orixinal (até 70 KB máis por foto). Estirar un 1,4 % non se nota. */
  var SEE_SIZES = '(max-width: 700px) 88vw, 400px';
  var seeImg = function (n) {
    var m = /^g-(.+)\.webp$/.exec(n);
    return m ? '<img class="is-photo" src="' + AR + '../img/rv-' + m[1] + '.webp"' + SS(AR + '../img/', 'rv-' + m[1] + '.webp', SEE_SIZES) + ' alt="" loading="lazy" width="900" height="562">'
      : '<img src="' + AR + '../img/' + imgFile(n) + '"' + SS(AR + '../img/', imgFile(n), SEE_SIZES) + ' alt="" loading="lazy" width="900" height="1100">';
  };
  var imgFile = function (n) { return /\.[a-z0-9]+$/i.test(n) ? n : n + '.svg'; };
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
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
  var route = null, rid = document.body.dataset.route;
  D.routes.forEach(function (r) { if (r.id === rid) route = r; });
  if (!route) return;
  var place = {}; D.places.forEach(function (p) { place[p.id] = p; });
  /* Trazado real (js/tracks.js, xerado dos KMZ da Comunidade); se non hai, mapa esquemático */
  var TK = window.MV_TRACKS || null, TR = TK && TK.routes[route.slug] || null;
  var TY = { 'Manantial': { es: 'Manantial', en: 'Spring' }, 'Castro': { es: 'Castro', en: 'Hillfort' }, 'Petróglifos': { es: 'Petroglifos', en: 'Rock carvings' },
    'Enclavado': { es: 'Enclavado', en: 'Enclave' }, 'Árbores senlleiras': { es: 'Árboles singulares', en: 'Remarkable trees' }, 'Construcións': { es: 'Construcciones', en: 'Buildings' },
    'Lugar de Interese Cultural': { es: 'Lugar de interés cultural', en: 'Site of cultural interest' }, 'Muíño': { es: 'Molino', en: 'Mill' } };
  var tyL = function (t) { return !t ? '' : (lang === 'gl' ? t : ((TY[t] || {})[lang] || t)); };
  var kmF = function (v) { return lang === 'en' ? String(v) : String(v).replace('.', ','); };
  var gmaps = function (ll) { return 'https://www.google.com/maps/search/?api=1&query=' + ll[0] + '%2C' + ll[1]; };
  if (!motion) root.classList.add('no-motion');

  /* ---------- 1. Textos de interface ---------- */
  var UI = {
    gl: { circ: 'Circular', mapNoteT: 'Trazado real do roteiro, debuxado a partir do ficheiro da Comunidade de Montes. Os números son as paradas; os puntos grises, topónimos do monte (pasa o rato para ver o nome).', mapNoteT2: 'Trazado real do roteiro, debuxado a partir do ficheiro da Comunidade de Montes. Os puntos grises son topónimos do monte (pasa o rato para ver o nome).', seeMap: 'Ver no mapa', topo: 'Toponimia do monte', startPt: 'Saída', north: 'N', kicker: 'ruta a pé', back: 'Todas as rutas', home: 'Inicio', dist: 'Distancia', des: 'Desnivel', dur: 'Duración', dif: 'Dificultade', tipo: 'Tipo', start: 'Saída', pdf: 'Descargar folleto (PDF)', gpx: 'Track GPX', map: 'O percorrido', mapNote: 'Esquema orientativo, non a escala. Os puntos indican lugares de interese da ruta, non o trazado exacto.', it: 'Itinerario', see: 'Que verás', tips: 'Antes de saír', other: 'Outras rutas', open: 'Ver ruta', note: 'Itinerario e mapa provisionais: pendentes do trazado oficial da comunidade.', avisos: 'Consulta os avisos vixentes', toastPdf: 'Folleto pendente de publicar', toastGpx: 'Track GPX pendente de publicar', stop: 'Parada',
      t: ['Leva auga e calzado de monte: hai pendentes fortes no canón do Broi.', 'Camiña polas pistas e sendeiros sinalizados e respecta os peches de plantación.', 'No monte hai gando en pastoreo: pasa con calma e pecha as cancelas.', 'En época de risco de incendios, nada de lume nin bitucas. Ante un lume, chama ao 112.', 'O monte é de todos: o lixo volve contigo.'] },
    es: { circ: 'Circular', mapNoteT: 'Trazado real de la ruta, dibujado a partir del archivo de la Comunidad de Montes. Los números son las paradas; los puntos grises, topónimos del monte (pasa el ratón para ver el nombre).', mapNoteT2: 'Trazado real de la ruta, dibujado a partir del archivo de la Comunidad de Montes. Los puntos grises son topónimos del monte (pasa el ratón para ver el nombre).', seeMap: 'Ver en el mapa', topo: 'Toponimia del monte', startPt: 'Salida', north: 'N', kicker: 'ruta a pie', back: 'Todas las rutas', home: 'Inicio', dist: 'Distancia', des: 'Desnivel', dur: 'Duración', dif: 'Dificultad', tipo: 'Tipo', start: 'Salida', pdf: 'Descargar folleto (PDF)', gpx: 'Track GPX', map: 'El recorrido', mapNote: 'Esquema orientativo, no a escala. Los puntos indican lugares de interés de la ruta, no el trazado exacto.', it: 'Itinerario', see: 'Qué verás', tips: 'Antes de salir', other: 'Otras rutas', open: 'Ver ruta', note: 'Itinerario y mapa provisionales: pendientes del trazado oficial de la comunidad.', avisos: 'Consulta los avisos vigentes', toastPdf: 'Folleto pendiente de publicar', toastGpx: 'Track GPX pendiente de publicar', stop: 'Parada',
      t: ['Lleva agua y calzado de monte: hay pendientes fuertes en el cañón del Broi.', 'Camina por las pistas y senderos señalizados y respeta los cercados de plantación.', 'En el monte hay ganado en pastoreo: pasa con calma y cierra las cancelas.', 'En época de riesgo de incendios, nada de fuego ni colillas. Ante un fuego, llama al 112.', 'El monte es de todos: la basura vuelve contigo.'] },
    en: { circ: 'Loop', mapNoteT: 'Actual route, drawn from the community forest’s own file. Numbers mark the stops; grey dots are local place names (hover to see them).', mapNoteT2: 'Actual route, drawn from the community forest’s own file. Grey dots are local place names (hover to see them).', seeMap: 'See on map', topo: 'Forest place names', startPt: 'Start', north: 'N', kicker: 'walking trail', back: 'All trails', home: 'Home', dist: 'Distance', des: 'Elevation gain', dur: 'Time', dif: 'Difficulty', tipo: 'Type', start: 'Start', pdf: 'Download leaflet (PDF)', gpx: 'GPX track', map: 'The route', mapNote: 'Indicative sketch, not to scale. Dots mark points of interest, not the exact path.', it: 'Itinerary', see: 'What you’ll see', tips: 'Before you go', other: 'Other trails', open: 'See trail', note: 'Provisional itinerary and map: pending the community’s official route.', avisos: 'Check current notices', toastPdf: 'Leaflet not yet published', toastGpx: 'GPX track not yet published', stop: 'Stop',
      t: ['Bring water and proper footwear: the Broi gorge has steep slopes.', 'Stay on signed tracks and paths and respect planting enclosures.', 'Livestock graze in the forest: pass calmly and close gates.', 'In wildfire season, no fires or cigarette ends. If you see a fire, call 112.', 'The forest belongs to all: take your litter home.'] }
  };
  var u = function (k) { return (UI[lang] || UI.gl)[k]; };

  /* ---------- 2. Render ---------- */
  function render() {
    root.lang = lang;
    document.title = L(route.n) + ' · Montes de Viladesuso';
    var stops = TR && TR.it ? TR.stops.map(function (t) {
      var pl = t.pl && place[t.pl];
      return { n: t.n, d: pl ? pl.d : tyL(t.ty), km: t.km };
    }) : route.via.map(function (id) { return place[id]; });
    var start = TR ? '<a class="link" href="' + gmaps(TR.line[0]) + '" target="_blank" rel="noopener">' + esc(TR.start || u('seeMap')) + ' ↗</a>' : esc(stops[0].n);
    var ficha = [['dist', esc((TR ? kmF(TR.km) : '{{km}}') + ' km')], ['des', route.des ? esc(route.des) + ' m' : '{{desnivel}} m'], ['dur', route.dur ? esc(L(route.dur)) : '{{duracion}}'], ['dif', route.dif ? esc(L(route.dif)) : '{{dificultade}}'], ['tipo', esc(TR ? u('circ') : '{{tipo}}')], ['start', start]];

    $('#r-back').textContent = u('back');
    $('#r-home').textContent = u('home');
    $('#r-hero').innerHTML =
      '<div class="r-hero__copy">' +
        '<p class="kicker hand" data-rise>' + esc(u('kicker')) + '</p>' +
        '<h1 class="r-title" data-rise style="--i:1">' + esc(L(route.n)) + '</h1>' +
        '<p class="r-sub" data-rise style="--i:2">' + esc(L(route.s)) + '</p>' +
        '<p class="r-intro" data-rise style="--i:3">' + esc(L(route.i)) + '</p>' +
        '<div class="hero__ctas" data-rise style="--i:4">' +
          '<a class="btn btn--solid" href="#mapa-ruta"><span>' + esc(u('map')) + '</span></a>' +
          '<button class="btn btn--ghost" data-toast="toastPdf"><span>' + esc(u('pdf')) + '</span></button>' +
        '</div>' +
      '</div>' +
      '<figure class="r-hero__img"><picture>' + S43(AR + '../img/', imgFile(route.img)) + '<img src="' + AR + '../img/' + imgFile(route.img) + '"' + SS(AR + '../img/', imgFile(route.img), HERO_SIZES(imgFile(route.img))) + ' alt="" width="900" height="1100" fetchpriority="high"></picture></figure>';

    $('#r-ficha').innerHTML = ficha.map(function (f, i) {
      return '<div class="r-fact" data-reveal style="--i:' + i + '"><span>' + esc(u(f[0])) + '</span><strong>' + f[1] + '</strong></div>';
    }).join('');

    $('#r-map-title').textContent = u('map');
    $('#r-map-note').textContent = TR ? u(TR.it ? 'mapNoteT' : 'mapNoteT2') : u('mapNote');
    if (TR) drawTrack(); else drawMap(stops);

    var vs = $('#r-vid-sec');
    if (vs && route.vid) {
      vs.hidden = false;
      $('#r-vid-title').textContent = { gl: 'Vídeo da ruta', es: 'Vídeo de la ruta', en: 'Route video' }[lang] || 'Vídeo da ruta';
      if (!$('#r-vid iframe')) {
        $('#r-vid').innerHTML = '<div class="e-video" data-reveal><iframe src="https://www.youtube-nocookie.com/embed/' + route.vid + '" title="' + esc(L(route.n)) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>' +
          '<p class="e-links" data-reveal><a class="link" href="https://www.youtube.com/watch?v=' + route.vid + '" target="_blank" rel="noopener">YouTube ↗</a></p>';
      }
    }
    $('#r-it-title').textContent = u('it');
    $('#r-it').innerHTML = stops.map(function (p, i) {
      return '<li class="r-stop" data-reveal style="--i:' + i + '"><span class="r-stop__n" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><p class="r-stop__k">' + esc(u('stop')) + ' ' + (i + 1) + (p.km != null ? ' · km ' + esc(kmF(p.km)) : '') + '</p><h3>' + esc(p.n) + '</h3>' + (L(p.d) ? '<p>' + esc(L(p.d)) + '</p>' : '') + '</div></li>';
    }).join('');
    $('#r-note').textContent = TR ? '' : u('note');
    $('#r-note').hidden = !!TR;

    $('#r-see-title').textContent = u('see');
    $('#r-see').innerHTML = route.see.map(function (gi, i) {
      var g = D.gallery[gi];
      return '<article class="r-card" data-reveal style="--i:' + i + '">' + seeImg(g.img) +
        '<div><span class="gcard__badge">' + esc(L(g.b)) + '</span><h3>' + esc(L(g.n)) + '</h3>' + (L(g.sci) ? '<span class="sci">' + esc(L(g.sci)) + '</span>' : '') +
        '<p>' + esc(L(g.m)) + '</p></div></article>';
    }).join('');

    $('#r-tips-title').textContent = u('tips');
    $('#r-tips').innerHTML = u('t').map(function (t, i) { return '<li data-reveal style="--i:' + i + '">' + esc(t) + '</li>'; }).join('');
    $('#r-avisos').textContent = u('avisos');
    var gpx = $('#r-gpx');
    if (TR && gpx.tagName === 'BUTTON') {
      var a = document.createElement('a'); a.className = gpx.className; a.id = 'r-gpx'; a.href = 'gpx/' + route.slug + '.gpx'; a.setAttribute('download', route.slug + '.gpx');
      gpx.parentNode.replaceChild(a, gpx); gpx = a;
    }
    gpx.innerHTML = '<span>' + esc(u('gpx')) + '</span>';
    if (TR && !$('#r-topo')) gpx.insertAdjacentHTML('afterend', ' · <a class="link" id="r-topo" href="../cultura/toponimia-do-monte.html"></a>');
    if ($('#r-topo')) $('#r-topo').textContent = u('topo');

    $('#r-other-title').textContent = u('other');
    $('#r-other').innerHTML = D.routes.filter(function (r) { return r.id !== route.id; }).map(function (r, i) {
      return '<a class="rcard r-other" href="' + r.slug + '.html" data-reveal style="--i:' + i + '"><span class="dot" style="background:' + r.c + '"></span>' +
        '<h3>' + esc(L(r.n)) + '</h3><p>' + esc(L(r.s)) + '</p><span class="meta">' + esc(u('open')) + ' <span class="arrow-i">→</span></span></a>';
    }).join('');

    $$('.lang [data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    reveal();
  }

  /* ---------- 3. Mapa esquemático só con esta ruta ---------- */
  function path(pts) {
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + (p1.x + (p2.x - p0.x) / 6) + ' ' + (p1.y + (p2.y - p0.y) / 6) + ',' + (p2.x - (p3.x - p1.x) / 6) + ' ' + (p2.y - (p3.y - p1.y) / 6) + ',' + p2.x + ' ' + p2.y;
    }
    return d;
  }
  function drawMap(stops) {
    var others = D.places.filter(function (p) { return route.via.indexOf(p.id) < 0; });
    $('#r-map').innerHTML =
      '<rect width="1000" height="640" fill="#F5F9F6"/>' +
      '<path d="M0 0H150C120 90 170 160 130 250S150 400 110 470 140 590 120 640H0Z" fill="#D3E6F0"/>' +
      '<g fill="none" stroke="#BCE0C9" stroke-width="1.4">' +
      [1, 2, 3, 4, 5].map(function (k) { return '<ellipse cx="830" cy="230" rx="' + 40 * k + '" ry="' + 28 * k + '" transform="rotate(-12 830 230)"/>'; }).join('') +
      [1, 2, 3].map(function (k) { return '<ellipse cx="900" cy="540" rx="' + 36 * k + '" ry="' + 24 * k + '"/>'; }).join('') + '</g>' +
      '<path d="M790 300C690 320 600 350 520 385S330 420 128 400" fill="none" stroke="#A6CBE0" stroke-width="5" stroke-linecap="round"/>' +
      '<g font-family="Karla, sans-serif" fill="#4A665C" font-size="13"><text x="30" y="320" fill="#5F93AE" font-style="italic" font-size="18" font-family="Fraunces, serif">Atlántico</text>' +
      '<text x="250" y="425" fill="#5F93AE" font-style="italic">río Broi</text><text x="800" y="200" font-weight="700">▲ A Groba</text><text x="860" y="510" font-weight="700">▲ Alto de Corroubelo</text></g>' +
      others.map(function (p) { return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="#BCC9C3"/>'; }).join('') +
      '<path class="r-trace-bg" d="' + path(stops) + '" stroke="' + route.c + '"/>' +
      '<path class="r-trace" pathLength="1" d="' + path(stops) + '" stroke="' + route.c + '"/>' +
      stops.map(function (p, i) {
        return '<g class="r-pin" style="--i:' + i + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="' + route.c + '" stroke="#fff" stroke-width="3"/>' +
          '<text x="' + p.x + '" y="' + (p.y + 5) + '" text-anchor="middle" fill="#fff" font-weight="700" font-size="14" font-family="Karla, sans-serif">' + (i + 1) + '</text>' +
          '<text class="r-pin__l" x="' + (p.x + 22) + '" y="' + (p.y + 5) + '">' + esc(p.n) + '</text></g>';
      }).join('');
    $('#r-map').setAttribute('aria-label', u('map') + ': ' + stops.map(function (p) { return p.n; }).join(' → '));
  }

  /* Mapa real: proxección equirrectangular local do trazado KMZ, axustada a 1000×640 */
  function drawTrack() {
    var W = 1000, H = 640, pad = 46, line = TR.line;
    var la = line.map(function (p) { return p[0]; }), lo = line.map(function (p) { return p[1]; });
    var la0 = Math.min.apply(0, la), la1 = Math.max.apply(0, la), lo0 = Math.min.apply(0, lo), lo1 = Math.max.apply(0, lo);
    var kx = Math.cos((la0 + la1) / 2 * Math.PI / 180), w = (lo1 - lo0) * kx, h = la1 - la0;
    var sc = Math.min((W - 2 * pad) / w, (H - 2 * pad) / h), ox = (W - w * sc) / 2, oy = (H - h * sc) / 2;
    var P = function (p) { return [ox + (p[1] - lo0) * kx * sc, oy + (la1 - p[0]) * sc]; };
    var d = line.map(function (p, i) { var q = P(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('');
    var mpp = 111320 / sc, bar = [100, 200, 250, 500, 1000].filter(function (m) { return m / mpp < 180; }).pop() || 100;
    var topo = (TK.topo || []).map(function (t) { var q = P([t[2], t[3]]); return { n: t[0], x: q[0], y: q[1] }; })
      .filter(function (t) { return t.x > 8 && t.x < W - 8 && t.y > 8 && t.y < H - 8; });
    /* etiquetas sen solaparse: dereita, esquerda ou desprazadas */
    var boxes = [], n = TR.stops.length;
    function place_(x, y, txt) {
      var tw = txt.length * 7.6 + 6, opts = [];
      [0, -20, 20, -38, 38].forEach(function (dy) { opts.push([x + 20, y + 5 + dy, 'start']); opts.push([x - 20, y + 5 + dy, 'end']); });
      for (var k = 0; k < opts.length; k++) {
        var o = opts[k], bx = o[2] === 'start' ? o[0] : o[0] - tw, b = [bx, o[1] - 14, bx + tw, o[1] + 4];
        if (b[0] < 4 || b[2] > W - 4 || b[1] < 4 || b[3] > H - 4) continue;
        if (boxes.some(function (c) { return b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]; })) continue;
        boxes.push(b); return o;
      }
      return [x + 20, y + 5, 'start'];
    }
    var pts = TR.stops.map(function (t) { var q = P(t.ll); boxes.push([q[0] - 16, q[1] - 16, q[0] + 16, q[1] + 16]); return q; });
    var s0 = P(line[0]); boxes.push([s0[0] - 16, s0[1] - 16, s0[0] + 16, s0[1] + 16]);
    var pins = TR.stops.map(function (t, i) {
      var q = pts[i], o = place_(q[0], q[1], t.n), st = 'style="--i:' + (4 * i / n).toFixed(2) + '"';
      return '<g class="r-pin" ' + st + '>' + (TR.it
        ? '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="13" fill="' + route.c + '" stroke="#fff" stroke-width="3"/>' +
          '<text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 5).toFixed(1) + '" text-anchor="middle" fill="#fff" font-weight="700" font-size="13" font-family="Karla, sans-serif">' + (i + 1) + '</text>'
        : '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="7" fill="#fff" stroke="' + route.c + '" stroke-width="4"/>') +
        '<text class="r-pin__l" x="' + o[0].toFixed(1) + '" y="' + o[1].toFixed(1) + '" text-anchor="' + o[2] + '">' + esc(t.n) + '</text></g>';
    }).join('');
    var so = place_(s0[0], s0[1], u('startPt'));
    $('#r-map').innerHTML =
      '<rect width="' + W + '" height="' + H + '" fill="#F5F9F6"/>' +
      '<g fill="#BCC9C3">' + topo.map(function (t) { return '<circle cx="' + t.x.toFixed(1) + '" cy="' + t.y.toFixed(1) + '" r="3.2"><title>' + esc(t.n) + '</title></circle>'; }).join('') + '</g>' +
      '<path class="r-trace-bg" d="' + d + '" stroke="' + route.c + '"/>' +
      '<path class="r-trace" pathLength="1" d="' + d + '" stroke="' + route.c + '"/>' +
      '<g><circle cx="' + s0[0].toFixed(1) + '" cy="' + s0[1].toFixed(1) + '" r="10" fill="#1F3B33" stroke="#fff" stroke-width="3"/>' +
      '<text class="r-pin__l" x="' + so[0].toFixed(1) + '" y="' + so[1].toFixed(1) + '" text-anchor="' + so[2] + '">' + esc(u('startPt')) + '</text></g>' + pins +
      '<g font-family="Karla, sans-serif" font-size="12" fill="#4A665C"><path d="M' + (W - 34) + ' 46l10-26 10 26-10-6z" fill="#4A665C"/><text x="' + (W - 24) + ' " y="62" text-anchor="middle" font-weight="700">' + u('north') + '</text>' +
      '<path d="M24 ' + (H - 24) + 'h' + (bar / mpp).toFixed(1) + '" stroke="#4A665C" stroke-width="3"/><text x="24" y="' + (H - 32) + '">' + (bar >= 1000 ? bar / 1000 + ' km' : bar + ' m') + '</text></g>';
    $('#r-map').setAttribute('aria-label', u('map') + ': ' + (TR.start ? TR.start + ' → ' : '') + TR.stops.map(function (t) { return t.n; }).join(' → '));
  }

  /* ---------- 4. Movemento ---------- */
  var io = 'IntersectionObserver' in window && motion ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  function reveal() { $$('[data-reveal]:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }
  var nav = $('#nav'), prog = $('.progress'), mapBox = $('.r-mapbox'), itLine = $('.r-it');
  function onScroll() {
    var y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    prog.style.setProperty('--p', clamp(y / max).toFixed(4));
    nav.classList.toggle('glass', y > 30);
    /* o sendeiro debúxase mentres o mapa entra en pantalla */
    var r = mapBox.getBoundingClientRect();
    mapBox.style.setProperty('--draw', motion ? (1 - clamp((vh - r.top) / (vh * .5 + r.height * .5))).toFixed(4) : 0);
    var r2 = itLine.getBoundingClientRect();
    itLine.style.setProperty('--line', motion ? clamp((vh * .7 - r2.top) / r2.height).toFixed(4) : 1);
  }
  var ticking = false;
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; onScroll(); }); } }, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- 5. Idioma e toasts ---------- */
  $$('.lang [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === lang) return;
      document.body.classList.add('lang-switching');
      setTimeout(function () { lang = b.dataset.lang; store.set('mv-lang', lang); render(); onScroll(); document.body.classList.remove('lang-switching'); }, motion ? 180 : 0);
    });
  });
  var tt;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-toast]'); if (!b) return;
    e.preventDefault();
    var t = $('#toast'); t.textContent = u(b.dataset.toast); t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 2600);
  });

  render();
  onScroll();
  requestAnimationFrame(function () { root.classList.add('ready'); });
})();
