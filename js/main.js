/* =================================================================
   Montes de Viladesuso · "O monte que respira" — JS vanilla
   Índice:
   0. Utilidades e estado        8. Galería horizontal + tilt
   1. Idioma (GL/ES/EN)          9. Aldea, rutas, liña do tempo, cifras
   2. Intro                     10. Bucle de scroll (progreso, menú,
   3. Reveal, split, glow           parallax, selo, expand, galería,
   4. Pastillas e tablists          marquesina, sendeiros, sección activa)
   5. Canvas de vento           11. Contadores
   6. Que facemos (filtro)      12. Microinteraccións (magnéticos,
   7. Mapa ↔ lista                  menú móbil, flotante, toasts, copiar)
   ================================================================= */
(function () {
  'use strict';

  /* ---------- 0. Utilidades e estado ---------- */
  var C = window.CONFIG || {}, D = window.MV_DATA, I = window.I18N;
  var root = document.documentElement;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var motion = !RM.matches;
  var on = function (k) { return motion && C[k] !== false; };
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a || 0, v)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // Imaxes: nome sen extensión = ilustración .svg; con extensión (p. ex. .webp) = fotografía
  var imgFile = function (n) { return /\.[a-z0-9]+$/i.test(n) ? n : n + '.svg'; };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  if (!motion) root.classList.add('no-motion');

  var GL = {};
  var lang = document.documentElement.getAttribute('data-lang-page') || store.get('mv-lang') || C.defaultLang || 'gl';
  /* Cada idioma ten a súa URL (/, /es/, /en/): os botóns de idioma levan data-href á páxina equivalente.
     AR = prefixo ata a raíz dos recursos (img/, data/, docs/) dende as páxinas /es/ e /en/ */
  var AR = document.documentElement.getAttribute('data-ar') || '';
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang][data-href]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); store.set('mv-lang', b.dataset.lang); location.href = b.dataset.href + location.hash;
  }, true);
  var L = function (v) { return v == null ? '' : (typeof v === 'string' ? v : (v[lang] || v.gl)); };
  var tr = function (k) { return (I[lang] && I[lang][k]) || GL[k] || (I.gl && I.gl[k]) || k; };

  /* ---------- 1. Idioma ---------- */
  function captureGL() {
    $$('[data-i18n]').forEach(function (el) { var k = el.dataset.i18n; if (!(k in GL)) GL[k] = el.innerHTML.trim(); });
    $$('[data-i18n-alt]').forEach(function (el) { GL[el.dataset.i18nAlt] = el.getAttribute('alt'); });
    $$('[data-i18n-aria]').forEach(function (el) { var k = el.dataset.i18nAria; if (!(k in GL)) GL[k] = el.getAttribute('aria-label'); });
  }
  function applyLang(l, animate) {
    var swap = function () {
      lang = l;
      root.lang = l;
      $$('[data-i18n]').forEach(function (el) {
        var v = l === 'gl' ? GL[el.dataset.i18n] : tr(el.dataset.i18n);
        if (v == null) return;
        el.innerHTML = v;
        if (el.hasAttribute('data-split')) split(el);
        if (el.hasAttribute('data-glow')) glowify(el);
      });
      $$('[data-i18n-alt]').forEach(function (el) { el.alt = l === 'gl' ? GL[el.dataset.i18nAlt] : tr(el.dataset.i18nAlt); });
      $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', l === 'gl' ? GL[el.dataset.i18nAria] : tr(el.dataset.i18nAria)); });
      $$('[data-lang]').forEach(function (b) {
        var sel = b.dataset.lang === l;
        if (b.getAttribute('role') === 'tab') { b.setAttribute('aria-selected', sel); b.tabIndex = sel ? 0 : -1; }
        else b.setAttribute('aria-pressed', sel);
      });
      renderDynamic();
      formatCounts();
      var lg = $('.nav > .lang'); if (lg) movePill(lg, $('[aria-selected="true"]', lg));
      updateNavPill(true);
      store.set('mv-lang', l);
      document.body.classList.remove('lang-switching');
    };
    if (animate && motion) { document.body.classList.add('lang-switching'); setTimeout(swap, 180); } else swap();
  }

  /* ---------- 2. Intro "a néboa que se abre" ---------- */
  var windGo = function () {};
  function ready() { root.classList.add('ready'); windGo(); }
  function startIntro() {
    var intro = $('#intro');
    if (!root.classList.contains('intro-on') || !on('intro')) { root.classList.remove('intro-on', 'intro-shown'); requestAnimationFrame(ready); return; }
    store.sset('mv-intro', '1');
    var done = false;
    var finish = function () { if (done) return; done = true; root.classList.remove('intro-on'); ready(); };
    setTimeout(ready, 1900);                                // o hero empeza a revelarse mentres a intro sobe
    intro.addEventListener('animationend', function (e) { if (e.animationName === 'introOut') finish(); });
    setTimeout(finish, 2800);
    setTimeout(finish, C.introFallbackMs || 3200);          // fallback seguro
    var fast = function () { if (done) return; intro.classList.add('fast'); setTimeout(finish, 380); };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, fast, { once: true, passive: true }); });
  }

  /* ---------- 3. Reveal, split e texto que se ilumina ---------- */
  function split(el) {
    if (!on('split')) return;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + esc(w) + '</span>'; }).join(' ');
  }
  function glowify(el) {
    if (!on('glowText')) return;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="gw">' + esc(w) + '</span>'; }).join(' ');
    el._gw = $$('.gw', el);
  }
  var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  function observeReveal(scope) {
    $$('[data-reveal], [data-split]', scope).forEach(function (el) {
      if (!on('reveal') || !revealIO) el.classList.add('in'); else revealIO.observe(el);
    });
  }

  /* ---------- 4. Pastillas deslizantes e tablists ---------- */
  function ensurePill(group) {
    var p = group.querySelector(':scope > .pill');
    if (!p) { p = document.createElement(group.tagName === 'UL' ? 'li' : 'span'); p.className = 'pill'; p.setAttribute('aria-hidden', 'true'); group.prepend(p); }
    return p;
  }
  function movePill(group, el) {
    if (!group) return;
    var p = ensurePill(group);
    if (!el || !el.offsetParent) { p.classList.remove('on'); return; }
    var g = group.getBoundingClientRect(), r = el.getBoundingClientRect();
    p.style.width = r.width + 'px'; p.style.height = r.height + 'px';
    p.style.transform = 'translate(' + (r.left - g.left) + 'px,' + (r.top - g.top) + 'px)';
    p.classList.add('on');
  }
  /* Tablist accesible: frechas ←→, Inicio/Fin */
  function tablist(group, onSelect) {
    group.addEventListener('click', function (e) { var t = e.target.closest('[role="tab"]'); if (t && group.contains(t)) select(t, true); });
    group.addEventListener('keydown', function (e) {
      var tabs = $$('[role="tab"]', group), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); n = (n + tabs.length) % tabs.length; tabs[n].focus(); select(tabs[n], true);
    });
    function select(t, user) {
      $$('[role="tab"]', group).forEach(function (b) { var s = b === t; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
      movePill(group, t); onSelect(t, user);
    }
    return select;
  }

  /* ---------- 5. Canvas de vento: follas e trazos ---------- */
  function wind() {
    var cv = $('#wind'); if (!cv || !on('windCanvas')) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999 }, run = false, raf = 0, parts = [];
    var COLS = [['#BCE0C9', '#A6CBE0'], ['#8FC7A6', '#D3E6F0'], ['#BCE0C9', '#8FC7A6'], ['#D3E6F0', '#A6CBE0']];
    function size() { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function make(initial) {
      var leaf = Math.random() < .55;
      return {
        leaf: leaf, x: initial ? Math.random() * W : -80, y: Math.random() * H,
        s: leaf ? 8 + Math.random() * 14 : 40 + Math.random() * 90, vx: .15 + Math.random() * .35,
        ph: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .006,
        a: leaf ? .35 + Math.random() * .35 : .25 + Math.random() * .3, col: COLS[(Math.random() * COLS.length) | 0], ox: 0, oy: 0
      };
    }
    function draw(p, t) {
      var x = p.x + p.ox, y = p.y + Math.sin(t * .0006 + p.ph) * 14 + p.oy;
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = p.a;
      var g = ctx.createLinearGradient(-p.s, 0, p.s, 0); g.addColorStop(0, p.col[0]); g.addColorStop(1, p.col[1]);
      if (p.leaf) {
        ctx.rotate(p.rot + Math.sin(t * .001 + p.ph) * .35);
        ctx.beginPath(); ctx.moveTo(-p.s, 0);
        ctx.bezierCurveTo(-p.s * .3, -p.s * .55, p.s * .4, -p.s * .45, p.s, 0);
        ctx.bezierCurveTo(p.s * .4, p.s * .45, -p.s * .3, p.s * .55, -p.s, 0);
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-p.s * .8, 0); ctx.lineTo(p.s * .8, 0); ctx.stroke();
      } else {
        var w = Math.sin(t * .0008 + p.ph) * p.s * .18;
        ctx.beginPath(); ctx.moveTo(-p.s / 2, 0);
        ctx.bezierCurveTo(-p.s / 6, -12 + w, p.s / 6, 12 - w, p.s / 2, -2);
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
      }
      ctx.restore();
    }
    function tick(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.rot += p.vr;
        /* Repulsión amable: apartar unha póla, non un remuíño */
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.sqrt(dx * dx + dy * dy), R = 130, tx = 0, ty = 0;
        if (d < R && d > 0) { var f = (1 - d / R) * 34; tx = dx / d * f; ty = dy / d * f; }
        p.ox += (tx - p.ox) * .05; p.oy += (ty - p.oy) * .05;
        if (p.x - p.s > W + 40) parts[i] = make(false);
        draw(p, t);
      }
      raf = requestAnimationFrame(tick);
    }
    size(); for (var i = 0; i < (C.windCount || 48); i++) parts.push(make(true));
    window.addEventListener('resize', size);
    var hero = $('.hero');
    hero.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
    /* Só se anima co hero á vista e xa sen a intro por riba (antes non se ve e
       rouba tempo ao primeiro pintado nos móbiles) */
    var vis = false;
    windGo = function () {
      var want = vis && root.classList.contains('ready');
      if (want && !run) { run = true; raf = requestAnimationFrame(tick); }
      else if (!want && run) { run = false; cancelAnimationFrame(raf); }
    };
    new IntersectionObserver(function (en) { vis = en[0].isIntersecting; windGo(); }).observe(hero);
  }

  /* ---------- 6. Que facemos: filtro con pastilla ---------- */
  var curCat = 'all', selectCat;
  function renderFilter() {
    var f = $('#filter');
    f.innerHTML = D.cats.map(function (c) {
      var s = c.id === curCat;
      return '<button role="tab" id="cat-' + c.id + '" aria-controls="work-grid" aria-selected="' + s + '" tabindex="' + (s ? 0 : -1) + '" data-cat="' + c.id + '">' + esc(L(c.t)) + '</button>';
    }).join('');
    $('#work-grid').setAttribute('role', 'tabpanel');
    requestAnimationFrame(function () { movePill(f, $('[aria-selected="true"]', f)); });
  }
  function renderWorks(anim) {
    var grid = $('#work-grid');
    var catName = function (id) { for (var i = 0; i < D.cats.length; i++) if (D.cats[i].id === id) return L(D.cats[i].t); };
    var list = D.works.filter(function (w) { return curCat === 'all' || w.c === curCat; });
    grid.setAttribute('aria-labelledby', 'cat-' + curCat);
    grid.innerHTML = list.map(function (w, i) {
      return '<article class="work' + (anim ? ' enter' : '') + '" style="--i:' + i + '">' +
        '<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">' + D.icons[w.c] + '</svg>' +
        '<h3>' + esc(L(w.t)) + '</h3><p>' + esc(L(w.d)) + '</p>' +
        (w.u ? '<p class="work__link">' + [[w.u, w.ul], [w.u2, w.ul2]].filter(function (x) { return x[0]; }).map(function (x) { var ext = /^https?:/.test(x[0]); return '<a class="link" href="' + esc(x[0]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(x[1])) + (ext ? ' ↗' : ' →') + '</a>'; }).join(' · ') + '</p>' : '') +
        '<span class="cat">' + esc(catName(w.c)) + '</span></article>';
    }).join('');
  }
  function initFilter() {
    renderFilter(); renderWorks(false);
    selectCat = tablist($('#filter'), function (t) {
      if (t.dataset.cat === curCat) return;
      curCat = t.dataset.cat;
      var cards = $$('.work', $('#work-grid'));
      if (!motion) return renderWorks(false);
      cards.forEach(function (c) { c.classList.add('out'); });
      setTimeout(function () { renderWorks(true); }, 300);
    });
  }

  /* ---------- 7. Mapa ↔ lista ---------- */
  var NS = 'http://www.w3.org/2000/svg', layerOn = { natural: true, cultural: true, social: true, rutas: true };
  var placeById = {}; D.places.forEach(function (p) { placeById[p.id] = p; });
  var layerById = {}; D.layers.forEach(function (l) { layerById[l.id] = l; });
  function smoothPath(pts) {
    if (pts.length < 2) return '';
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + (p1.x + (p2.x - p0.x) / 6) + ' ' + (p1.y + (p2.y - p0.y) / 6) + ',' + (p2.x - (p3.x - p1.x) / 6) + ' ' + (p2.y - (p3.y - p1.y) / 6) + ',' + p2.x + ' ' + p2.y;
    }
    return d;
  }
  /* Mapa xeográfico: se hai límite do monte (js/tracks.js), os puntos colócanse nas súas coordenadas reais */
  var GEO = window.MV_TRACKS && window.MV_TRACKS.linde ? (function () {
    var TK = window.MV_TRACKS, per = TK.linde.per, H = 760, padY = 40, xE = 820;
    var la = per.map(function (p) { return p[0]; }), lo = per.map(function (p) { return p[1]; });
    var la0 = Math.min.apply(0, la), la1 = Math.max.apply(0, la), lo1 = Math.max.apply(0, lo);
    var kx = Math.cos((la0 + la1) / 2 * Math.PI / 180), sc = (H - 2 * padY) / (la1 - la0);
    function P(p) { return [xE - (lo1 - p[1]) * kx * sc, padY + (la1 - p[0]) * sc]; }
    function path(pts, close) { return pts.map(function (p, i) { var q = P(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + (close ? 'Z' : ''); }
    D.places.forEach(function (p) { if (p.g) { var q = P(p.g); p.x = Math.round(q[0]); p.y = Math.round(q[1]); } });
    return { TK: TK, H: H, P: P, path: path, sc: sc };
  })() : null;
  function renderMapGeo(svg) {
    var G = GEO, TK = G.TK, mpp = 111320 / G.sc, bar = [250, 500, 1000].filter(function (m) { return m / mpp < 160; }).pop();
    svg.setAttribute('viewBox', '0 0 1000 ' + G.H);
    var lab = function (ll, txt, cls) { var q = G.P(ll); return '<text x="' + q[0].toFixed(0) + '" y="' + q[1].toFixed(0) + '"' + (cls || '') + '>' + txt + '</text>'; };
    var bg = '<defs><linearGradient id="sea" x1="0" x2="1"><stop offset="0" stop-color="#D3E6F0"/><stop offset="1" stop-color="#D3E6F0" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="1000" height="' + G.H + '" fill="#F5F9F6"/><rect width="170" height="' + G.H + '" fill="url(#sea)"/>' +
      '<path class="linde" fill-rule="evenodd" d="' + G.path(TK.linde.per, 1) + TK.linde.enc.map(function (e) { return G.path(e.p, 1); }).join('') + '"><title>' + esc(tr('map.linde')) + '</title></path>' +
      '<g font-family="Karla, sans-serif" fill="#4A665C" font-size="13">' +
      '<text x="24" y="' + (G.H / 2) + '" fill="#5F93AE" font-style="italic" font-size="18" font-family="Fraunces, serif">← Atlántico</text>' +
      lab([42.043267, -8.858139], 'río Broi', ' fill="#5F93AE" font-style="italic" text-anchor="end" dx="-10" dy="18"') +
      lab([42.057976, -8.835518], '▲ A Groba', ' font-weight="700" dx="-8" dy="-10"') +
      '<text x="500" y="24" text-anchor="middle">Baiona ↑</text><text x="500" y="' + (G.H - 14) + '" text-anchor="middle">A Guarda ↓</text>' +
      '<path d="M' + (1000 - 24 - bar / mpp).toFixed(1) + ' ' + (G.H - 22) + 'h' + (bar / mpp).toFixed(1) + '" stroke="#4A665C" stroke-width="3"/><text x="' + (1000 - 24) + '" y="' + (G.H - 30) + '" text-anchor="end">' + (bar >= 1000 ? '1 km' : bar + ' m') + '</text></g>';
    var routes = D.routes.map(function (r) {
      var t = TK.routes[r.slug]; if (!t) return '';
      return '<g class="route" data-layer="rutas" data-route="' + r.id + '"><path d="' + G.path(t.line) + '" stroke="' + r.c + '"/><title>' + esc(L(r.n)) + '</title></g>';
    }).join('');
    var pts = D.places.filter(function (p) { return p.g; }).map(function (p) {
      var c = layerById[p.l].c, tx = p.la ? '<text x="' + (p.x - 13) + '" y="' + (p.y + 4) + '" text-anchor="end">' : '<text x="' + (p.x + 13) + '" y="' + (p.y + 4) + '">';
      return '<g class="mp" tabindex="0" role="button" data-id="' + p.id + '" data-layer="' + p.l + '" style="color:' + c + '" aria-label="' + esc(p.n) + '">' +
        '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="12"/><circle class="core" cx="' + p.x + '" cy="' + p.y + '" r="6.5" fill="' + c + '" stroke="#fff" stroke-width="2"/>' +
        tx + esc(p.n) + '</text></g>';
    }).join('');
    svg.innerHTML = bg + routes + pts;
    applyLayers();
  }
  function renderMap() {
    var svg = $('#mapsvg');
    if (GEO) return renderMapGeo(svg);
    var bg = '' +
      '<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1="0" y1="0" x2="0" y2="8" stroke="#A6CBE0" stroke-width="1" opacity=".5"/></pattern></defs>' +
      '<rect width="1000" height="640" fill="#F5F9F6"/>' +
      '<path d="M0 0H150C120 90 170 160 130 250S150 400 110 470 140 590 120 640H0Z" fill="#D3E6F0"/><path d="M0 0H150C120 90 170 160 130 250S150 400 110 470 140 590 120 640H0Z" fill="url(#hatch)"/>' +
      '<path d="M150 0C120 90 170 160 130 250S150 400 110 470 140 590 120 640" fill="none" stroke="#A6CBE0" stroke-width="2"/>' +
      '<g fill="none" stroke="#BCE0C9" stroke-width="1.4">' +
      [1, 2, 3, 4, 5].map(function (k) { return '<ellipse cx="830" cy="230" rx="' + (40 * k) + '" ry="' + (28 * k) + '" transform="rotate(-12 830 230)"/>'; }).join('') +
      [1, 2, 3].map(function (k) { return '<ellipse cx="900" cy="540" rx="' + (36 * k) + '" ry="' + (24 * k) + '"/>'; }).join('') + '</g>' +
      '<path d="M790 300C690 320 600 350 520 385S330 420 128 400" fill="none" stroke="#A6CBE0" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M200 20C400 60 560 40 700 70S900 60 1000 40" fill="none" stroke="#4A665C" stroke-width="1.2" stroke-dasharray="2 6" opacity=".6"/>' +
      '<g font-family="Karla, sans-serif" fill="#4A665C" font-size="13">' +
      '<text x="30" y="320" fill="#5F93AE" font-style="italic" font-size="18" font-family="Fraunces, serif">Atlántico</text>' +
      '<text x="250" y="425" fill="#5F93AE" font-style="italic">río Broi</text>' +
      '<text x="800" y="200" font-weight="700">▲ A Groba</text><text x="860" y="510" font-weight="700">▲ Alto de Corroubelo</text>' +
      '<text x="210" y="40">Baiona ↑</text><text x="200" y="625">A Guarda ↓</text></g>';
    var routes = D.routes.map(function (r) {
      var pts = r.via.map(function (id) { return placeById[id]; });
      return '<g class="route" data-layer="rutas" data-route="' + r.id + '"><path d="' + smoothPath(pts) + '" stroke="' + r.c + '"/><title>' + esc(L(r.n)) + '</title></g>';
    }).join('');
    var pts = D.places.map(function (p) {
      var c = layerById[p.l].c;
      return '<g class="mp" tabindex="0" role="button" data-id="' + p.id + '" data-layer="' + p.l + '" style="color:' + c + '" aria-label="' + esc(p.n) + '">' +
        '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="12"/><circle class="core" cx="' + p.x + '" cy="' + p.y + '" r="6.5" fill="' + c + '" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + (p.x + 13) + '" y="' + (p.y + 4) + '">' + esc(p.n) + '</text></g>';
    }).join('');
    svg.innerHTML = bg + routes + pts;
    applyLayers();
  }
  function renderLayers() {
    var box = $('#map-layers');
    box.setAttribute('aria-label', tr('ui.layers'));
    box.innerHTML = D.layers.map(function (l) {
      return '<button class="layer" aria-pressed="' + layerOn[l.id] + '" data-layer="' + l.id + '"><i style="background:' + l.c + '"></i>' + esc(L(l.t)) + '</button>';
    }).join('');
  }
  function applyLayers() {
    $$('#mapsvg [data-layer]').forEach(function (g) { g.classList.toggle('off', !layerOn[g.dataset.layer]); });
    $$('#place-list [data-layer]').forEach(function (li) { li.hidden = !layerOn[li.dataset.layer]; });
  }
  function coordsHtml(p) {
    var ll = p.ll || p.g; // g = posición xa medida para o mapa
    var c = ll ? ll[0].toFixed(6) + ', ' + ll[1].toFixed(6) : '{{lat, lon}}';
    return '<span>' + c + '</span> <button class="btn btn--small" data-copy="' + c + '" data-toast="toast.coords">' + esc(tr('ui.copyCoords')) + '</button>' +
      (ll ? ' <a class="btn btn--small" href="https://www.google.com/maps/search/?api=1&amp;query=' + ll[0] + '%2C' + ll[1] + '" target="_blank" rel="noopener">Google Maps ↗</a>' : '');
  }
  function renderList() {
    var html = D.places.map(function (p) {
      return '<li data-layer="' + p.l + '"><h3><i style="background:' + layerById[p.l].c + '"></i>' + esc(p.n) + '</h3><p>' + esc(L(p.d)) +
        '</p><p class="coords">' + coordsHtml(p) + ' ' +
        '<button class="btn btn--small" data-goto="' + p.id + '">' + esc(tr('ui.seeMap')) + '</button></p></li>';
    }).join('') + D.routes.map(function (r) {
      return '<li data-layer="rutas"><h3><i style="background:' + r.c + '"></i>' + esc(L(r.n)) + '</h3><p>' + esc(L(r.s)) + ' · ' +
        r.via.map(function (id) { return esc(placeById[id].n); }).join(' → ') + '</p></li>';
    }).join('');
    $('#place-list').innerHTML = html;
    applyLayers();
  }
  var openPlaceId = null;
  function openPlace(id) {
    var p = placeById[id], card = $('#map-card'); if (!p) return;
    openPlaceId = id;
    $$('#mapsvg .mp').forEach(function (g) { g.classList.toggle('active', g.dataset.id === id); });
    card.innerHTML = '<button class="x" aria-label="' + esc(tr('ui.close')) + '">×</button>' +
      '<p class="notice__k" style="color:' + layerById[p.l].c + '">' + esc(L(layerById[p.l].t)) + '</p>' +
      '<h3>' + esc(p.n) + '</h3><p>' + esc(L(p.d)) + '</p>' +
      '<p class="coords">' + coordsHtml(p) + '</p>' + (p.h ? '<p><a class="link" href="' + p.h + '">' + esc(tr('ui.know')) + ' →</a></p>' : '');
    card.hidden = false;
  }
  function closePlace() { openPlaceId = null; $('#map-card').hidden = true; $$('#mapsvg .mp.active').forEach(function (g) { g.classList.remove('active'); }); }
  var selectView;
  function initMap() {
    renderMap(); renderLayers(); renderList();
    /* Shimmer mentres "carga" o mapa (ao substituír por teselas reais, quitar .shimmer no evento load) */
    setTimeout(function () { $('#map-panel').classList.add('loaded'); }, motion ? 900 : 0);
    var svg = $('#mapsvg');
    svg.addEventListener('click', function (e) { var g = e.target.closest('.mp'); if (g) openPlace(g.dataset.id); });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest('.mp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPlace(g.dataset.id); } });
    $('#map-card').addEventListener('click', function (e) { if (e.target.closest('.x')) { var id = openPlaceId; closePlace(); var g = $('#mapsvg .mp[data-id="' + id + '"]'); if (g) g.focus(); } });
    $('#map-panel').addEventListener('keydown', function (e) { if (e.key === 'Escape') closePlace(); });
    $('#map-layers').addEventListener('click', function (e) {
      var b = e.target.closest('.layer'); if (!b) return;
      $$('#mapsvg .route').forEach(function (g) { g.style.opacity = ''; });
      layerOn[b.dataset.layer] = !layerOn[b.dataset.layer]; b.setAttribute('aria-pressed', layerOn[b.dataset.layer]); applyLayers();
    });
    selectView = tablist($('#mapview'), function (t) {
      var map = t.dataset.view === 'map';
      $('#map-panel').hidden = !map; $('#list-panel').hidden = map;
    });
    $('#place-list').addEventListener('click', function (e) {
      var b = e.target.closest('[data-goto]'); if (!b) return;
      selectView($('#tab-map')); openPlace(b.dataset.goto);
      var g = $('#mapsvg .mp[data-id="' + b.dataset.goto + '"]'); if (g) g.focus();
    });
    requestAnimationFrame(function () { movePill($('#mapview'), $('#tab-map')); });
  }

  /* ---------- 8. Galería horizontal + tarxetas con tilt 3D ---------- */
  /* srcset coa copia lixeira de 640 px (js/imgw.js, tools/xerar-variantes.py) */
  var SS = function (d, f, s) { return window.imgSet ? window.imgSet(d, f, s) : ''; };
  function renderGallery() {
    var tr_ = $('#g-track');
    tr_.innerHTML = D.gallery.map(function (g, i) {
      var name = L(g.n), more = L(g.m);
      return '<figure class="gcard" data-i="' + i + '">' +
        '<img src="' + AR + 'img/' + imgFile(g.img) + '"' + SS(AR + 'img/', imgFile(g.img), '(max-width: 1000px) 260px, 360px') + ' alt="" loading="lazy" width="900" height="1100">' +
        '<span class="gcard__badge">' + esc(L(g.b)) + '</span>' +
        '<figcaption class="gcard__panel"><h3>' + esc(name) + '</h3>' + (L(g.sci) ? '<span class="sci">' + esc(L(g.sci)) + '</span>' : '') +
        '<p>' + esc(L(g.d)) + '</p><div class="gcard__more" id="gm-' + i + '"><p>' + esc(more) + '</p>' + (g.h ? '<p><a class="link" href="' + g.h + '">' + esc(tr('ui.know')) + ' →</a></p>' : '') + '</div>' +
        '<button class="gcard__plus" aria-expanded="false" aria-controls="gm-' + i + '" aria-label="' + esc(tr('ui.openCard') + ' ' + name) + '">+</button></figcaption></figure>';
    }).join('');
    gallerySize();
  }
  function initGallery() {
    renderGallery();
    var track = $('#g-track');
    track.addEventListener('click', function (e) {
      var b = e.target.closest('.gcard__plus'); if (!b) return;
      var card = b.closest('.gcard'), open = !card.classList.contains('open');
      card.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    });
    if (on('tilt') && fine) {
      track.addEventListener('pointermove', function (e) {
        var card = e.target.closest('.gcard'); if (!card) return;
        var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--tilt-x', ((px - .5) * 12).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (-(py - .5) * 12).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      track.addEventListener('pointerout', function (e) {
        var card = e.target.closest('.gcard'); if (!card || card.contains(e.relatedTarget)) return;
        card.style.setProperty('--tilt-x', '0deg'); card.style.setProperty('--tilt-y', '0deg');
      });
    }
    /* Teclado: frechas desprazan a galería */
    track.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var dir = e.key === 'ArrowRight' ? 1 : -1;
      if (horizontalMode()) { var s = $('#patrimonio'); window.scrollBy({ top: dir * (s.offsetHeight - innerHeight) / (D.gallery.length - 1), behavior: motion ? 'smooth' : 'auto' }); }
      else track.scrollBy({ left: dir * 300, behavior: motion ? 'smooth' : 'auto' });
    });
    track.addEventListener('scroll', function () { if (!horizontalMode()) galleryCounter(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)); }, { passive: true });
  }
  function horizontalMode() { return on('hGallery') && innerWidth > 860; }
  function gallerySize() {
    var s = $('#patrimonio'), track = $('#g-track');
    if (horizontalMode()) s.style.setProperty('--gh', (track.scrollWidth - innerWidth + innerHeight * 1.15) + 'px');
    else s.style.removeProperty('--gh');
  }
  var lastIdx = -1;
  function galleryCounter(p) {
    var n = D.gallery.length, idx = Math.min(n, Math.round(p * (n - 1)) + 1);
    $('#g-progress').parentNode.style.setProperty('--gp', p);
    $('#g-progress').style.transform = 'scaleX(' + p + ')';
    if (idx !== lastIdx) { lastIdx = idx; $('#g-counter').textContent = String(idx).padStart(2, '0') + '/' + String(n).padStart(2, '0'); }
  }

  /* ---------- 9. Liña do tempo, cifras, aldea, rutas ---------- */
  function fmt(n, dec) {
    var s = n.toFixed(dec || 0);
    return lang === 'en' ? s : s.replace('.', ',');
  }
  function renderTimeline() {
    $('#timeline').innerHTML = D.timeline.map(function (t) {
      return '<li class="tl ' + (t.k || '') + '"><b>' + t.y + '</b><span>' + esc(L(t.t)) + '</span>' +
        (t.u ? (/^https?:/.test(t.u) ? '<a class="link tl__link" href="' + esc(t.u) + '" target="_blank" rel="noopener">' + esc(L(t.ul)) + ' ↗</a>' : '<a class="link tl__link" href="' + esc(t.u) + '">' + esc(L(t.ul)) + ' →</a>') : '') + '</li>';
    }).join('');
  }
  function renderStack(id, legendId, rows) {
    var total = rows.reduce(function (a, r) { return a + r.v; }, 0);
    var el = $('#' + id);
    el.innerHTML = rows.map(function (r, i) {
      var pc = r.v / total * 100;
      return '<span style="--w:' + pc.toFixed(2) + '%;--i:' + i + ';background:' + r.c + '" title="' + esc(L(r.t)) + ': ' + fmt(r.v, 2) + ' ha"></span>';
    }).join('');
    el.setAttribute('aria-label', rows.map(function (r) { return L(r.t) + ' ' + fmt(r.v / total * 100, 1) + ' %'; }).join('; '));
    $('#' + legendId).innerHTML = rows.map(function (r) {
      return '<li><i style="background:' + r.c + '"></i>' + esc(L(r.t)) + '<b>' + fmt(r.v, 2) + ' ha · ' + fmt(r.v / total * 100, 1) + ' %</b></li>';
    }).join('');
  }
  function renderAldea() {
    var AI = D.aldeaImg || {};
    $('#chips').innerHTML = D.aldea.map(function (a) {
      return AI[a] ? '<li><button type="button" class="chip-b" aria-pressed="false" aria-controls="aldea-img" data-ald="' + esc(a) + '">' + esc(a) + '</button></li>' : '<li>' + esc(a) + '</li>';
    }).join('');
  }
  /* Chips con foto: cambian a foto da aldea (fundido); premer outra vez volve á foto xeral */
  (function () {
    var fig = $('#aldea-img'), chips = $('#chips');
    if (!fig || !chips) return;
    var img = fig.querySelector('img'), cap = fig.querySelector('figcaption');
    var def = null, cur = null, tok = 0;
    function show(name) {
      if (!def) def = { src: img.getAttribute('src'), srcset: img.getAttribute('srcset'), sizes: img.getAttribute('sizes'), alt: img.getAttribute('alt'), w: img.getAttribute('width'), h: img.getAttribute('height') };
      var it = name && D.aldeaImg[name], t = ++tok, src, ss = '', w, h;
      if (it) {
        var k = 'ald-' + it.k, m = window.IMGW && window.IMGW[k];
        src = AR + 'img/' + k + '.webp'; w = m ? m[0] : 1200; h = Math.round(w / (4 / 3.4));
        if (m) ss = m.slice(1).map(function (x) { return AR + 'img/' + k + '-' + x + '.webp ' + x + 'w'; }).concat(src + ' ' + m[0] + 'w').join(', ');
      }
      var pre = new Image();
      if (ss) { pre.sizes = def.sizes; pre.srcset = ss; }
      pre.src = it ? src : def.src;
      if (!it && def.srcset) { pre.sizes = def.sizes; pre.srcset = def.srcset; }
      fig.classList.add('is-swap');
      var go = function () {
        if (t !== tok) return;
        if (it) { img.srcset = ss; img.src = src; img.alt = L(it.alt); img.width = w; img.height = h; }
        else { img.srcset = def.srcset || ''; img.src = def.src; img.alt = def.alt; img.width = def.w; img.height = def.h; }
        cap.textContent = it ? name : ''; cap.hidden = !it;
        requestAnimationFrame(function () { fig.classList.remove('is-swap'); });
      };
      (pre.decode ? pre.decode() : Promise.resolve()).then(go, go);
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ald]'); if (!b) return;
      var name = b.getAttribute('data-ald'), on = cur !== name;
      chips.querySelectorAll('[data-ald]').forEach(function (x) { x.setAttribute('aria-pressed', String(on && x === b)); });
      cur = on ? name : null;
      show(cur);
      /* no móbil a foto queda baixo os chips: achegala se non se ve */
      var r = fig.getBoundingClientRect();
      if (on && (r.top > innerHeight * .6 || r.bottom < 0)) fig.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  })();
  function renderRoutes() {
    $('#route-grid').innerHTML = D.routes.map(function (r, i) {
      var pts = r.via.map(function (id) { return placeById[id]; });
      var minx = Math.min.apply(0, pts.map(function (p) { return p.x; })), maxx = Math.max.apply(0, pts.map(function (p) { return p.x; }));
      var miny = Math.min.apply(0, pts.map(function (p) { return p.y; })), maxy = Math.max.apply(0, pts.map(function (p) { return p.y; }));
      var norm = pts.map(function (p) { return { x: 10 + (p.x - minx) / Math.max(1, maxx - minx) * 180, y: 10 + (p.y - miny) / Math.max(1, maxy - miny) * 50 }; });
      /* trazado real (js/tracks.js) se existe: silueta da ruta a escala */
      var tk = window.MV_TRACKS && window.MV_TRACKS.routes[r.slug], shape = '';
      if (tk) {
        var la = tk.line.map(function (q) { return q[0]; }), lo = tk.line.map(function (q) { return q[1]; });
        var a0 = Math.min.apply(0, la), a1 = Math.max.apply(0, la), o0 = Math.min.apply(0, lo), o1 = Math.max.apply(0, lo), kx = Math.cos(a0 * Math.PI / 180);
        var sc = Math.min(180 / ((o1 - o0) * kx), 56 / (a1 - a0)), dx = (200 - (o1 - o0) * kx * sc) / 2, dy = (70 - (a1 - a0) * sc) / 2;
        shape = '<path d="' + tk.line.map(function (q, k) { return (k ? 'L' : 'M') + (dx + (q[1] - o0) * kx * sc).toFixed(1) + ' ' + (dy + (a1 - q[0]) * sc).toFixed(1); }).join('') + '" fill="none" stroke="' + r.c + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="' + (dx + (tk.line[0][1] - o0) * kx * sc).toFixed(1) + '" cy="' + (dy + (a1 - tk.line[0][0]) * sc).toFixed(1) + '" r="4" fill="#1F3B33" stroke="#fff" stroke-width="1.5"/>';
      }
      return '<article class="rcard" data-reveal style="--i:' + i + '">' +
        '<svg viewBox="0 0 200 70" aria-hidden="true">' + (shape || '<path d="' + smoothPath(norm) + '" fill="none" stroke="' + r.c + '" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round"/>' +
        norm.map(function (p) { return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="#fff" stroke="' + r.c + '" stroke-width="2"/>'; }).join('')) + '</svg>' +
        '<h4>' + esc(L(r.n)) + '</h4><p>' + esc(L(r.s)) + '</p><span class="meta">' + esc(tk ? (lang === 'en' ? tk.km.replace(',', '.') : tk.km) + ' km · ' + tr('ui.circ') : tr('ui.km')) + '</span>' +
        '<p><a class="link" href="rutas/' + r.slug + '.html">' + esc(tr('ui.pdf')) + '</a> · <a class="link" href="#mapa" data-route-focus="' + r.id + '">' + esc(tr('ui.seeMap')) + '</a></p></article>';
    }).join('');
    observeReveal($('#route-grid'));
  }
  function renderDynamic() {
    renderTimeline();
    renderStack('stack-cuarteis', 'legend-cuarteis', D.cuarteis);
    renderStack('stack-especies', 'legend-especies', D.especies);
    renderFilter(); renderWorks(false);
    renderMap(); renderLayers(); renderList();
    if (openPlaceId) openPlace(openPlaceId);
    renderGallery(); lastIdx = -1;
    renderRoutes();
    renderIrdi();
    var b = $('.burger'); if (b) b.setAttribute('aria-label', tr(b.getAttribute('aria-expanded') === 'true' ? 'menu.close' : 'menu.open'));
  }

  /* ---------- 9b. Risco de incendios (IRDI diario, Concello de Oia) ----------
     data/irdi.json xérase cada día con tools/irdi.py (GitHub Actions)
     a partir de mediorural.xunta.gal. Se falta ou está vello, dise. */
  var IRDI_LEVELS = [
    { id: 'baixo', i: '<12', t: { gl: 'Baixo', es: 'Bajo', en: 'Low' } },
    { id: 'moderado', i: '12–24', t: { gl: 'Moderado', es: 'Moderado', en: 'Moderate' } },
    { id: 'alto', i: '24–38', t: { gl: 'Alto', es: 'Alto', en: 'High' } },
    { id: 'moi-alto', i: '38–50', t: { gl: 'Moi alto', es: 'Muy alto', en: 'Very high' } },
    { id: 'extremo', i: '≥50', t: { gl: 'Extremo', es: 'Extremo', en: 'Extreme' } }
  ];
  var IRDI_TXT = {
    upd: { gl: 'Actualizado o ', es: 'Actualizado el ', en: 'Updated ' },
    old: { gl: 'Último dato dispoñible: ', es: 'Último dato disponible: ', en: 'Latest available: ' },
    none: { gl: 'Non puidemos cargar o índice de hoxe. Consúltao na fonte oficial.', es: 'No pudimos cargar el índice de hoy. Consúltalo en la fuente oficial.', en: 'We could not load today’s index. Check the official source.' },
    d: { gl: 'Índice IRDI en Oia', es: 'Índice IRDI en Oia', en: 'IRDI index in Oia' },
    na: { gl: 'Consultar', es: 'Consultar', en: 'Check' }
  };
  var irdi = null, irdiFailed = false;
  var IRDI_DAYS = { gl: ['domingo', 'luns', 'martes', 'mércores', 'xoves', 'venres', 'sábado'], es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  var IRDI_MONTHS = { gl: ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'], es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  function irdiWhen(d, short) {
    var l = IRDI_DAYS[lang] ? lang : 'gl', M = IRDI_MONTHS[l][d.getMonth()], day = d.getDate();
    var hm = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    if (short) return l === 'en' ? M.slice(0, 3) + ' ' + day : day + ' ' + M.slice(0, 3) + '.';
    if (l === 'en') return IRDI_DAYS.en[d.getDay()] + ', ' + M + ' ' + day + ', ' + hm;
    return IRDI_DAYS[l][d.getDay()] + ', ' + day + ' de ' + M + (l === 'gl' ? ', ás ' : ', a las ') + hm;
  }
  function irdiDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s || '');
    return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null;
  }
  function renderIrdi() {
    var box = $('#irdi'); if (!box) return;
    var lv = irdi && IRDI_LEVELS.filter(function (x) { return x.id === irdi.nivel; })[0];
    var d = lv && irdiDate(irdi.actualizado);
    // Vello: máis de 36 h dende a actualización da Xunta (hora de Galicia ≈ local).
    var stale = !d || (Date.now() - d.getTime()) > 36 * 3600 * 1000;
    $('#irdi-scale').innerHTML = IRDI_LEVELS.map(function (x) {
      var cur = lv && x.id === lv.id;
      return '<li class="irdi__lv irdi--' + x.id + (cur ? ' is-current' : '') + '"' + (cur ? ' aria-current="true"' : '') + '><span>' + esc(L(x.t)) + '</span><small>' + esc(x.i) + '</small></li>';
    }).join('');
    var ess = $('#irdi-ess');
    ['baixo', 'moderado', 'alto', 'moi-alto', 'extremo'].forEach(function (id) { box.classList.remove('irdi--' + id); ess.classList.remove('irdi--' + id); });
    box.classList.toggle('is-stale', !!lv && stale);
    if (lv) {
      var when = irdiWhen(d);
      box.classList.add('irdi--' + lv.id); ess.classList.add('irdi--' + lv.id);
      $('#irdi-v').textContent = L(lv.t);
      $('#irdi-i').textContent = 'IRDI ' + lv.i;
      $('#irdi-upd').textContent = L(stale ? IRDI_TXT.old : IRDI_TXT.upd) + when + '.';
      $('#irdi-ess-v').textContent = L(lv.t);
      $('#irdi-ess-d').textContent = L(IRDI_TXT.d) + ' · ' + irdiWhen(d, true) + (stale ? ' ⚠' : '');
    } else if (irdiFailed) {
      $('#irdi-v').textContent = '—';
      $('#irdi-i').textContent = '';
      $('#irdi-upd').textContent = L(IRDI_TXT.none);
      $('#irdi-ess-v').textContent = L(IRDI_TXT.na);
    }
  }
  function loadIrdi() {
    if (!$('#irdi') || !window.fetch) return;
    fetch(AR + 'data/irdi.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { irdi = j; renderIrdi(); })
      .catch(function () { irdiFailed = true; renderIrdi(); });
  }

  /* ---------- 10. Bucle de scroll ---------- */
  var sY = -1, lastY = window.scrollY, marqX = 0, marqDir = 1, marqBoost = 0, marqVisible = true;
  var nav = $('#nav'), prog = $('.progress'), marq = $('#marquee');
  var speedEls = $$('[data-speed]'), expand = $('.expand'), frame = $('.expand__frame'), ecopy = $('.expand__copy');
  var lines = $$('.trail, .steps__line'), glowEl = $('[data-glow]');
  var sections = $$('main section[id]');
  var navLinks = $$('.nav__links a');
  var activeId = null;

  function updateNavPill(force) {
    var y = innerHeight * .4, cur = null;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top < y) cur = s.id; });
    var link = null;
    navLinks.forEach(function (a) { if (a.hash === '#' + cur) link = a; });
    if (cur !== activeId || force) {
      activeId = cur;
      navLinks.forEach(function (a) { if (a === link) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      movePill($('.nav__links .pill-group'), link);
    }
  }
  function onScroll() {
    var y = window.scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    prog.style.setProperty('--p', clamp(y / max).toFixed(4));
    nav.classList.toggle('glass', y > 30);

    /* parallax (capas do hero) */
    if (on('parallax') && y < vh * 1.4) speedEls.forEach(function (el) { el.style.translate = '0 ' + (y * (1 - parseFloat(el.dataset.speed))).toFixed(1) + 'px'; });

    /* imaxe que se expande */
    if (on('expandImage') && innerWidth > 860) {
      var r = expand.getBoundingClientRect(), pr = clamp(-r.top / (r.height - vh));
      frame.style.setProperty('--e', clamp(pr / .65).toFixed(4));
      ecopy.style.setProperty('--t', clamp((pr - .6) / .3).toFixed(4));
    }

    /* galería horizontal fixada */
    if (horizontalMode()) {
      var gs = $('#patrimonio'), gr = gs.getBoundingClientRect(), track = $('#g-track');
      var gp = clamp(-gr.top / (gr.height - vh));
      track.style.transform = 'translate3d(' + (-gp * (track.scrollWidth - innerWidth)).toFixed(1) + 'px,0,0)';
      galleryCounter(gp);
    }

    /* sendeiros que se debuxan */
    if (on('drawLines')) lines.forEach(function (l) {
      var r = l.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      l.style.setProperty('--draw', (1 - clamp((vh - r.top) / (vh * .55 + r.height))).toFixed(4));
    }); else lines.forEach(function (l) { l.style.setProperty('--draw', 0); });

    /* texto "quen somos" palabra a palabra */
    if (glowEl && glowEl._gw) {
      var gr2 = glowEl.getBoundingClientRect();
      var p = clamp((vh * .82 - gr2.top) / (gr2.height + vh * .3)), n = Math.round(p * glowEl._gw.length);
      for (var i = 0; i < glowEl._gw.length; i++) glowEl._gw[i].classList.toggle('on', i < n);
    }
    updateNavPill(false);
  }
  function loop() {
    var y = window.scrollY, dy = y - lastY; lastY = y;
    if (y !== sY) { sY = y; onScroll(); }
    /* marquesiña: acelera coa velocidade do scroll e inviste ao subir */
    if (on('marquee') && marqVisible) {
      if (dy) marqDir = dy > 0 ? 1 : -1;
      marqBoost += (Math.min(Math.abs(dy) * .5, 22) - marqBoost) * .1;
      marqX -= marqDir * (.6 + marqBoost);
      var half = marq.scrollWidth / 2; if (half) { if (marqX <= -half) marqX += half; if (marqX > 0) marqX -= half; }
      marq.style.transform = 'translate3d(' + marqX.toFixed(1) + 'px,0,0)';
    }
    /* selo: xira só e un pouco máis co scroll */
    requestAnimationFrame(loop);
  }
  if (marq && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { marqVisible = e[0].isIntersecting; }).observe(marq);

  /* ---------- 11. Contadores ---------- */
  var counted = new WeakSet();
  function formatCounts() {
    $$('.count').forEach(function (el) {
      if (el.dataset.plain !== undefined) return;
      if (!on('counters') || counted.has(el) || !el._started) el.textContent = fmt(parseFloat(el.dataset.to), +el.dataset.dec || 0);
    });
  }
  function initCounters() {
    if (!on('counters')) return formatCounts();
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var el = e.target, to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, t0 = performance.now(), dur = 2400;
        var from = el.dataset.plain !== undefined ? to - 60 : 0; el._started = true;
        (function step(t) {
          var k = clamp((t - t0) / dur), ease = 1 - Math.pow(1 - k, 4), v = from + (to - from) * ease;
          el.textContent = el.dataset.plain !== undefined ? Math.round(v) : fmt(v, dec);
          if (k < 1) requestAnimationFrame(step); else counted.add(el);
        })(t0);
      });
    }, { threshold: .6 });
    $$('.count').forEach(function (el) { el.textContent = el.dataset.plain !== undefined ? el.dataset.to - 60 : fmt(0, +el.dataset.dec || 0); io.observe(el); });
  }

  /* ---------- 12. Microinteraccións ---------- */
  function magnetic() {
    if (!on('magnetic') || !fine) return;
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }
  function mobileMenu() {
    var b = $('.burger'), m = $('#mobile-menu');
    function set(open) {
      b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', tr(open ? 'menu.close' : 'menu.open'));
      if (open) { m.hidden = false; void m.offsetWidth; m.classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(function () { var a = $('a', m); if (a) a.focus(); }, 60); }
      else { m.classList.remove('open'); document.body.style.overflow = ''; setTimeout(function () { if (!m.classList.contains('open')) m.hidden = true; }, motion ? 700 : 0); }
    }
    b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
    m.addEventListener('click', function (e) {
      var a = e.target.closest('a'), h = a && a.getAttribute('href'), t = h && h.charAt(0) === '#' && document.getElementById(h.slice(1));
      if (t) {
        /* Ligazóns internas: pechar o menú e desprazar nós mesmos. Safari en iOS non sempre fai
           o salto ao ancla mentres o menú (fixo, con body overflow:hidden) se está pechando. */
        e.preventDefault(); set(false);
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          t.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' });
          if (history.pushState) history.pushState(null, '', h); else location.hash = h;
          if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
          t.focus({ preventScroll: true });
        }); });
        return;
      }
      if (a) set(false);
      var l = e.target.closest('[data-lang]'); if (l) applyLang(l.dataset.lang, true);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { set(false); b.focus(); } });
  }
  var toastT;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function copyText(s) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(s).catch(function () { return legacyCopy(s); });
    return legacyCopy(s);
  }
  function legacyCopy(s) {
    var ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove();
    return Promise.resolve();
  }
  function clicks() {
    document.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (c) { e.preventDefault(); copyText(c.dataset.copy).then(function () { toast(tr(c.dataset.toast || 'toast.mail')); }); return; }
      var d = e.target.closest('a[data-toast]'); if (d) toast(tr(d.dataset.toast));
      var rf = e.target.closest('[data-route-focus]');
      if (rf) {
        D.layers.forEach(function (l) { layerOn[l.id] = l.id === 'rutas'; }); renderLayers(); applyLayers();
        selectView($('#tab-map'));
        $$('#mapsvg .route').forEach(function (g) { g.style.opacity = g.dataset.route === rf.dataset.routeFocus ? 1 : .15; });
      }
    });
  }
  /* Solicitude de alta: formulario emerxente que prepara o correo (a web non garda datos) */
  function alta() {
    var dlg = $('#alta'), f = $('#alta-f'), err = $('#alta-err');
    if (!dlg || !f || typeof dlg.showModal !== 'function') return; // sen <dialog>: queda o mailto do botón
    var MES = ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'];
    function v(n) { return (f.elements[n].value || '').trim().replace(/\s+/g, ' '); }
    function texto() {
      var d = new Date(), num = v('num');
      return 'C.M.V.M.C. VILADESUSO\nSOLICITUDE NOVO COMUNEIRO\n\n' +
        'Don / Dona ' + v('nome') + ', con D.N.I. ' + v('dni').toUpperCase() + ', con domicilio no Barrio ' + v('barrio') +
        (num ? ', nº ' + num : '') + ', de Viladesuso no Concello de Oia, solicito ser admitido/a como comuneiro/a da C.M.V.M.C. de Viladesuso, ' +
        'aceptando as condicións dos Estatutos polos que se rixe dita Comunidade.\n\n' +
        'Declaro cumprir os requisitos:\n- Ter casa aberta con fume.\n- Vivir habitualmente en Viladesuso.\n\n' +
        'Documentación que achego:\n- Fotocopia do D.N.I.\n- Certificado de empadroamento.\n\n' +
        'Viladesuso, a ' + d.getDate() + ' de ' + MES[d.getMonth()] + ' de ' + d.getFullYear() + '.\n\n' + v('nome');
    }
    function ok() {
      var bad = null;
      ['nome', 'dni', 'barrio'].forEach(function (n) { var el = f.elements[n], e = !v(n); el.setAttribute('aria-invalid', e); if (e && !bad) bad = el; });
      ['req', 'est'].forEach(function (n) { var el = f.elements[n]; el.setAttribute('aria-invalid', !el.checked); if (!el.checked && !bad) bad = el; });
      err.hidden = !bad; if (bad) bad.focus();
      return !bad;
    }
    $$('[data-alta]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); err.hidden = true; dlg.showModal(); document.body.style.overflow = 'hidden'; setTimeout(function () { f.elements.nome.focus(); }, 30); });
    });
    f.addEventListener('input', function (e) { var t = e.target; if (t.type === 'checkbox' ? t.checked : t.value.trim()) t.removeAttribute('aria-invalid'); if (!$('[aria-invalid="true"]', f)) err.hidden = true; });
    dlg.addEventListener('close', function () { document.body.style.overflow = ''; });
    $('[data-alta-x]', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // clic fóra da caixa
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!ok()) return;
      location.href = 'mailto:info@montesdeviladesuso.gal?subject=' + encodeURIComponent('Solicitude novo comuneiro/a – ' + v('nome')) + '&body=' + encodeURIComponent(texto());
    });
    $('[data-alta-copy]', dlg).addEventListener('click', function () { if (ok()) { var b = this, t0 = b.innerHTML; copyText(texto()).then(function () { b.textContent = tr('toast.alta'); setTimeout(function () { b.innerHTML = t0; }, 2200); }); } });
  }
  function fab() {
    var bub = $('#fab-bubble'), ms = C.fabBubbleMs;
    if (!ms || store.sget('mv-bubble')) return;
    setTimeout(function () { bub.hidden = false; }, ms);
    $('.fab__close').addEventListener('click', function () { bub.hidden = true; store.sset('mv-bubble', '1'); });
  }

  /* ---------- Arranque ---------- */
  captureGL();
  if (!C.activeNotices) $$('.live-dot, .has-dot .sr-only').forEach(function (el) { el.remove(); });
  $('#year').textContent = new Date().getFullYear();
  $$('[data-split]').forEach(split);
  if (glowEl) glowify(glowEl);
  renderDynamic();
  initFilter();
  initMap();
  initGallery();
  renderAldea();
  loadIrdi();
  if (lang !== 'gl') applyLang(lang, false);
  observeReveal(document);
  tablist($('.nav > .lang'), function (t, user) { if (user && t.dataset.lang !== lang) applyLang(t.dataset.lang, true); });
  wind();
  initCounters();
  magnetic();
  mobileMenu();
  clicks();
  alta();
  fab();
  startIntro();
  window.addEventListener('resize', function () { gallerySize(); sY = -1; updateNavPill(true); var lg = $('.nav > .lang'); movePill(lg, $('[aria-selected="true"]', lg)); movePill($('#filter'), $('#filter [aria-selected="true"]')); movePill($('#mapview'), $('#mapview [aria-selected="true"]')); });
  window.addEventListener('load', function () { gallerySize(); sY = -1; var lg = $('.nav > .lang'); movePill(lg, $('[aria-selected="true"]', lg)); movePill($('#filter'), $('#filter [aria-selected="true"]')); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { gallerySize(); sY = -1; updateNavPill(true); });
  RM.addEventListener && RM.addEventListener('change', function () { location.reload(); });
  requestAnimationFrame(loop);
})();
