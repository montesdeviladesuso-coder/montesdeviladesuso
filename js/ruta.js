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
  var seeImg = function (n) {
    var m = /^g-(.+)\.webp$/.exec(n);
    return m ? '<img class="is-photo" src="../img/rv-' + m[1] + '.webp" alt="" loading="lazy" width="900" height="562">'
      : '<img src="../img/' + imgFile(n) + '" alt="" loading="lazy" width="900" height="1100">';
  };
  var imgFile = function (n) { return /\.[a-z0-9]+$/i.test(n) ? n : n + '.svg'; };
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = store.get('mv-lang') || C.defaultLang || 'gl';
  var L = function (v) { return v == null ? '' : (typeof v === 'string' ? v : (v[lang] || v.gl)); };
  var route = null, rid = document.body.dataset.route;
  D.routes.forEach(function (r) { if (r.id === rid) route = r; });
  if (!route) return;
  var place = {}; D.places.forEach(function (p) { place[p.id] = p; });
  if (!motion) root.classList.add('no-motion');

  /* ---------- 1. Textos de interface ---------- */
  var UI = {
    gl: { kicker: 'ruta a pé', back: 'Todas as rutas', home: 'Inicio', dist: 'Distancia', des: 'Desnivel', dur: 'Duración', dif: 'Dificultade', tipo: 'Tipo', start: 'Saída', pdf: 'Descargar folleto (PDF)', gpx: 'Track GPX', map: 'O percorrido', mapNote: 'Esquema orientativo, non a escala. Os puntos indican lugares de interese da ruta, non o trazado exacto.', it: 'Itinerario', see: 'Que verás', tips: 'Antes de saír', other: 'Outras rutas', open: 'Ver ruta', note: 'Itinerario e mapa provisionais: pendentes do trazado oficial da comunidade.', avisos: 'Consulta os avisos vixentes', toastPdf: 'Folleto pendente de publicar', toastGpx: 'Track GPX pendente de publicar', stop: 'Parada',
      t: ['Leva auga e calzado de monte: hai pendentes fortes no canón do Broi.', 'Camiña polas pistas e sendeiros sinalizados e respecta os peches de plantación.', 'No monte hai gando en pastoreo: pasa con calma e pecha as cancelas.', 'En época de risco de incendios, nada de lume nin bitucas. Ante un lume, chama ao 112.', 'O monte é de todos: o lixo volve contigo.'] },
    es: { kicker: 'ruta a pie', back: 'Todas las rutas', home: 'Inicio', dist: 'Distancia', des: 'Desnivel', dur: 'Duración', dif: 'Dificultad', tipo: 'Tipo', start: 'Salida', pdf: 'Descargar folleto (PDF)', gpx: 'Track GPX', map: 'El recorrido', mapNote: 'Esquema orientativo, no a escala. Los puntos indican lugares de interés de la ruta, no el trazado exacto.', it: 'Itinerario', see: 'Qué verás', tips: 'Antes de salir', other: 'Otras rutas', open: 'Ver ruta', note: 'Itinerario y mapa provisionales: pendientes del trazado oficial de la comunidad.', avisos: 'Consulta los avisos vigentes', toastPdf: 'Folleto pendiente de publicar', toastGpx: 'Track GPX pendiente de publicar', stop: 'Parada',
      t: ['Lleva agua y calzado de monte: hay pendientes fuertes en el cañón del Broi.', 'Camina por las pistas y senderos señalizados y respeta los cercados de plantación.', 'En el monte hay ganado en pastoreo: pasa con calma y cierra las cancelas.', 'En época de riesgo de incendios, nada de fuego ni colillas. Ante un fuego, llama al 112.', 'El monte es de todos: la basura vuelve contigo.'] },
    en: { kicker: 'walking trail', back: 'All trails', home: 'Home', dist: 'Distance', des: 'Elevation gain', dur: 'Time', dif: 'Difficulty', tipo: 'Type', start: 'Start', pdf: 'Download leaflet (PDF)', gpx: 'GPX track', map: 'The route', mapNote: 'Indicative sketch, not to scale. Dots mark points of interest, not the exact path.', it: 'Itinerary', see: 'What you’ll see', tips: 'Before you go', other: 'Other trails', open: 'See trail', note: 'Provisional itinerary and map: pending the community’s official route.', avisos: 'Check current notices', toastPdf: 'Leaflet not yet published', toastGpx: 'GPX track not yet published', stop: 'Stop',
      t: ['Bring water and proper footwear: the Broi gorge has steep slopes.', 'Stay on signed tracks and paths and respect planting enclosures.', 'Livestock graze in the forest: pass calmly and close gates.', 'In wildfire season, no fires or cigarette ends. If you see a fire, call 112.', 'The forest belongs to all: take your litter home.'] }
  };
  var u = function (k) { return (UI[lang] || UI.gl)[k]; };

  /* ---------- 2. Render ---------- */
  function render() {
    root.lang = lang;
    document.title = L(route.n) + ' · Montes de Viladesuso';
    var stops = route.via.map(function (id) { return place[id]; });
    var ficha = [['dist', '{{km}} km'], ['des', '{{desnivel}} m'], ['dur', '{{duracion}}'], ['dif', '{{dificultade}}'], ['tipo', '{{tipo}}'], ['start', stops[0].n]];

    $('#r-back').textContent = u('back');
    $('#r-home').textContent = u('home');
    $('#r-hero').innerHTML =
      '<div class="r-hero__copy">' +
        '<p class="kicker hand" data-reveal>' + esc(u('kicker')) + '</p>' +
        '<h1 class="r-title" data-reveal style="--i:1">' + esc(L(route.n)) + '</h1>' +
        '<p class="r-sub" data-reveal style="--i:2">' + esc(L(route.s)) + '</p>' +
        '<p class="r-intro" data-reveal style="--i:3">' + esc(L(route.i)) + '</p>' +
        '<div class="hero__ctas" data-reveal style="--i:4">' +
          '<a class="btn btn--solid" href="#mapa-ruta"><span>' + esc(u('map')) + '</span></a>' +
          '<button class="btn btn--ghost" data-toast="toastPdf"><span>' + esc(u('pdf')) + '</span></button>' +
        '</div>' +
      '</div>' +
      '<figure class="r-hero__img"><img src="../img/' + imgFile(route.img) + '" alt="" width="900" height="1100"></figure>';

    $('#r-ficha').innerHTML = ficha.map(function (f, i) {
      return '<div class="r-fact" data-reveal style="--i:' + i + '"><span>' + esc(u(f[0])) + '</span><strong>' + esc(f[1]) + '</strong></div>';
    }).join('');

    $('#r-map-title').textContent = u('map');
    $('#r-map-note').textContent = u('mapNote');
    drawMap(stops);

    $('#r-it-title').textContent = u('it');
    $('#r-it').innerHTML = stops.map(function (p, i) {
      return '<li class="r-stop" data-reveal style="--i:' + i + '"><span class="r-stop__n" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><p class="r-stop__k">' + esc(u('stop')) + ' ' + (i + 1) + '</p><h3>' + esc(p.n) + '</h3><p>' + esc(L(p.d)) + '</p></div></li>';
    }).join('');
    $('#r-note').textContent = u('note');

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
    $('#r-gpx').innerHTML = '<span>' + esc(u('gpx')) + '</span>';

    $('#r-other-title').textContent = u('other');
    $('#r-other').innerHTML = D.routes.filter(function (r) { return r.id !== route.id; }).map(function (r, i) {
      return '<a class="rcard r-other" href="' + r.slug + '.html" data-reveal style="--i:' + i + '"><span class="dot" style="background:' + r.c + '"></span>' +
        '<h4>' + esc(L(r.n)) + '</h4><p>' + esc(L(r.s)) + '</p><span class="meta">' + esc(u('open')) + ' <span class="arrow-i">→</span></span></a>';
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
      '<text x="250" y="425" fill="#5F93AE" font-style="italic">río Broi</text><text x="800" y="200" font-weight="700">▲ A Groba</text><text x="860" y="510" font-weight="700">▲ Alto de Corroubel</text></g>' +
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
