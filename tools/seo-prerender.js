/* Pre-renderizado para buscadores e IA (chamado por tools/seo.py).
   Abre cada páxina no servidor local e deixa que o JS a pinte no seu idioma.
   - Galego: devolve o HTML dos contedores dinámicos (sen iframes, SVG nin scripts).
   - /es/ e /en/: devolve a páxina enteira xa traducida: contedores pintados,
     textos data-i18n do dicionario window.I18N, textos que o JS pon por id,
     <title> e meta description no idioma. O JS volve pintalo igual ao cargar.
   Uso: node tools/seo-prerender.js <entrada.json> <saida.json> */
const { chromium } = require('playwright');
const fs = require('fs');
const [, , inFile, outFile] = process.argv;
const job = JSON.parse(fs.readFileSync(inFile, 'utf8'));

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  // Só o servidor local: nada de YouTube, Google, etc.
  await ctx.route(/^https?:\/\/(?!localhost:)/, r => r.abort());
  const out = { pages: {}, errors: [] };
  for (const pg of job.pages) {
    const p = await ctx.newPage();
    p.on('pageerror', e => out.errors.push(pg.file + ': ' + e.message));
    await p.goto(job.base + pg.file, { waitUntil: 'load' });
    await p.waitForTimeout(400);
    out.pages[pg.file] = await p.evaluate(async (pg) => {
      const clean = el => {
        const c = el.cloneNode(true);
        c.querySelectorAll('iframe, svg, script, canvas, noscript, template').forEach(n => n.remove());
        c.querySelectorAll('[style]').forEach(n => { if (/transform|opacity/.test(n.getAttribute('style'))) n.removeAttribute('style'); });
        c.querySelectorAll('[data-reveal]').forEach(n => n.classList.remove('in'));
        return c.innerHTML.replace(/\s*\n\s*/g, '\n').trim();
      };
      const txt = el => el ? el.textContent.trim().replace(/\s+/g, ' ') : '';
      const r = { containers: {} };
      pg.ids.forEach(id => { const el = document.getElementById(id); if (el) r.containers[id] = clean(el); });
      r.h1 = txt(document.querySelector('h1'));
      const img = document.querySelector('#e-hero img, #r-hero img, .r-hero img');
      r.img = img ? (img.getAttribute('src') || '') : '';
      r.intro = txt(document.querySelector('.r-intro')) || txt(document.querySelector('.r-sub'));
      if (pg.lang === 'gl') return r;

      // ---- Páxina enteira traducida (es/en) a partir do HTML fonte
      const raw = await (await fetch(location.href, { cache: 'no-store' })).text();
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      const I = (window.I18N || {})[pg.lang] || {};
      for (const [id, html] of Object.entries(r.containers)) {
        const d = doc.getElementById(id); if (d) d.innerHTML = '<!--pre-->' + html + '<!--/pre-->';
      }
      doc.querySelectorAll('[data-i18n]').forEach(el => { const v = I[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
      doc.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = I[el.dataset.i18nAlt]; if (v != null) el.setAttribute('alt', v); });
      doc.querySelectorAll('[data-i18n-aria]').forEach(el => { const v = I[el.dataset.i18nAria]; if (v != null) el.setAttribute('aria-label', v); });
      // Textos que o JS pon por id (migas, títulos de sección das rutas…): só elementos sen fillos
      if (pg.idText) doc.querySelectorAll('[id]').forEach(d => {
        if (r.containers[d.id] != null || d.children.length) return;
        const live = document.getElementById(d.id);
        if (live && !live.children.length && live.textContent.trim()) d.textContent = live.textContent;
      });
      // Textos fixos das plantillas (fóra do JS)
      const S = pg.fixed || {};
      const set = (sel, fn) => doc.querySelectorAll(sel).forEach(fn);
      if (S.skip) set('a.skip', el => { el.textContent = S.skip; });
      if (S.homeAria) set('a.nav__brand', el => el.setAttribute('aria-label', S.homeAria));
      if (S.logoAlt) set('img.footer__logo', el => el.setAttribute('alt', S.logoAlt));
      if (S.map) set('.footer a[href$="#mapa"]', el => { el.textContent = S.map; });
      if (S.navAria) set('nav.r-navlinks', el => el.setAttribute('aria-label', S.navAria));
      doc.querySelectorAll('section[aria-label]#e-hero, section[aria-label]#r-hero').forEach(el => { if (r.h1) el.setAttribute('aria-label', r.h1); });
      // <title> e descrición
      if (pg.title) doc.title = pg.title; else if (r.h1) doc.title = r.h1 + ' · Montes de Viladesuso';
      const md = doc.querySelector('meta[name="description"]');
      let desc = pg.desc || r.intro;
      if (desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, '') + '…';
      if (md && desc) md.setAttribute('content', desc);
      r.html = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML + '\n';
      return r;
    }, pg);
    await p.close();
  }
  // Datos globais (lugares e rutas, nos tres idiomas) dende a portada
  const p = await ctx.newPage();
  await p.goto(job.base + 'index.html', { waitUntil: 'load' });
  out.data = await p.evaluate(() => {
    const D = window.MV_DATA, TK = window.MV_TRACKS || {};
    const T = v => (v && typeof v === 'object') ? { gl: v.gl || '', es: v.es || v.gl || '', en: v.en || v.es || v.gl || '' } : { gl: v || '', es: v || '', en: v || '' };
    const byId = {}; D.places.forEach(x => { byId[x.id] = x; });
    let c = null;
    if (TK.linde && TK.linde.per) {
      const per = TK.linde.per, n = per.length;
      c = [per.reduce((s, q) => s + q[0], 0) / n, per.reduce((s, q) => s + q[1], 0) / n];
    }
    return {
      center: c,
      places: D.places.map(x => ({ id: x.id, n: T(x.n), d: T(x.d), l: x.l, h: x.h || '', g: x.ll || x.g || null })),
      routes: D.routes.map(r => ({
        id: r.id, slug: r.slug, n: T(r.n), s: T(r.s), i: T(r.i), des: (T(r.des)).gl, dur: T(r.dur), dif: T(r.dif),
        km: TK.routes && TK.routes[r.slug] ? TK.routes[r.slug].km : '',
        img: r.img || '', stops: (r.via || []).map(id => byId[id] ? T(byId[id].n) : T(id))
      }))
    };
  });
  await b.close();
  fs.writeFileSync(outFile, JSON.stringify(out));
})();
