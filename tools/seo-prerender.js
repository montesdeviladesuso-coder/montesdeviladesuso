/* Pre-renderizado en galego para buscadores e IA (chamado por tools/seo.py).
   Abre cada páxina no servidor local, deixa que o JS pinte o contido e
   devolve o HTML dos contedores dinámicos (sen iframes, SVG nin scripts),
   para gardalo no HTML estático. O JS volve pintalos igual ao cargar.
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
    out.pages[pg.file] = await p.evaluate(ids => {
      const clean = el => {
        const c = el.cloneNode(true);
        c.querySelectorAll('iframe, svg, script, canvas, noscript, template').forEach(n => n.remove());
        c.querySelectorAll('[style]').forEach(n => { if (/transform|opacity/.test(n.getAttribute('style'))) n.removeAttribute('style'); });
        c.querySelectorAll('[data-reveal]').forEach(n => n.classList.remove('in'));
        return c.innerHTML.replace(/\s*\n\s*/g, '\n').trim();
      };
      const r = { containers: {} };
      ids.forEach(id => { const el = document.getElementById(id); if (el) r.containers[id] = clean(el); });
      const h1 = document.querySelector('h1'); r.h1 = h1 ? h1.textContent.trim().replace(/\s+/g, ' ') : '';
      const img = document.querySelector('#e-hero img, #r-hero img, .r-hero img');
      r.img = img ? (img.getAttribute('src') || '') : '';
      return r;
    }, pg.ids);
    await p.close();
  }
  // Datos globais (lugares e rutas) dende a portada
  const p = await ctx.newPage();
  await p.goto(job.base + 'index.html', { waitUntil: 'load' });
  out.data = await p.evaluate(() => {
    const D = window.MV_DATA, TK = window.MV_TRACKS || {};
    const gl = v => (v && typeof v === 'object' ? v.gl : v) || '';
    const byId = {}; D.places.forEach(x => { byId[x.id] = x; });
    let c = null;
    if (TK.linde && TK.linde.per) {
      const per = TK.linde.per, n = per.length;
      c = [per.reduce((s, q) => s + q[0], 0) / n, per.reduce((s, q) => s + q[1], 0) / n];
    }
    return {
      center: c,
      places: D.places.map(x => ({ id: x.id, n: gl(x.n), d: gl(x.d), l: x.l, h: x.h || '', g: x.ll || x.g || null })),
      routes: D.routes.map(r => ({
        id: r.id, slug: r.slug, n: gl(r.n), s: gl(r.s), i: gl(r.i), des: gl(r.des), dur: gl(r.dur), dif: gl(r.dif),
        km: TK.routes && TK.routes[r.slug] ? TK.routes[r.slug].km : '',
        img: r.img || '', stops: (r.via || []).map(id => byId[id] ? gl(byId[id].n) : id)
      }))
    };
  });
  await b.close();
  fs.writeFileSync(outFile, JSON.stringify(out));
})();
