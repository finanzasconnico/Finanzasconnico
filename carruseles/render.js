// Uso: node carruseles/render.js carruseles/specs/<nombre>.json
// Genera carruseles/out/<nombre>/01.png ... (1080x1350) con la marca FinanzasconNico.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const name = path.basename(process.argv[2], '.json');
const outDir = path.join(__dirname, 'out', name); fs.mkdirSync(outDir, { recursive: true });
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(__dirname, 'fonts', f)).toString('base64');
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const css = `
@font-face{font-family:PF;font-weight:700;src:url(${font('playfair-display-latin-700-normal.woff2')})}
@font-face{font-family:PF;font-weight:900;src:url(${font('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:DM;font-weight:400;src:url(${font('dm-sans-latin-400-normal.woff2')})}
@font-face{font-family:DM;font-weight:500;src:url(${font('dm-sans-latin-500-normal.woff2')})}
@font-face{font-family:DM;font-weight:700;src:url(${font('dm-sans-latin-700-normal.woff2')})}
:root{--verde:#1a3d2e;--verde2:#2a5c45;--dorado:#c9a227;--dorado2:#e8c15a;--crema:#f8f6f1;--texto:#1a1a18;--gris:#8a8880}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;font-family:DM;overflow:hidden}
.s{width:1080px;height:1350px;position:relative;padding:110px 96px;display:flex;flex-direction:column;justify-content:center}
.dark{background:var(--verde);color:var(--crema)} .light{background:var(--crema);color:var(--texto)}
.kicker{font:700 30px DM;letter-spacing:6px;text-transform:uppercase;color:var(--dorado2);margin-bottom:36px}
.light .kicker{color:var(--dorado)}
h1{font:900 104px/1.05 PF;margin-bottom:40px} h1 b,h2 b{color:var(--dorado2)} .light h2 b{color:var(--dorado)}
h2{font:700 76px/1.1 PF;color:var(--verde);margin-bottom:36px} .dark h2{color:var(--crema)}
p{font:400 46px/1.42 DM} p b{font-weight:700;color:var(--verde2)} .dark p b{color:var(--dorado2)}
.sub{font:500 48px/1.35 DM;opacity:.92}
.num{font:900 180px/1 PF;color:var(--dorado);margin-bottom:10px}
.big{font:900 230px/1 PF;color:var(--dorado);margin-bottom:20px}
.label{font:700 50px/1.2 DM;color:var(--verde);margin-bottom:30px} .dark .label{color:var(--crema)}
.kw{display:inline-block;background:var(--dorado);color:var(--verde);font:900 92px PF;padding:18px 48px;border-radius:24px;margin:30px 0 40px}
.disc{position:absolute;left:96px;right:96px;bottom:150px;font:400 24px/1.35 DM;opacity:.7}
.foot{position:absolute;left:96px;right:96px;bottom:60px;display:flex;justify-content:space-between;align-items:center;font:700 28px DM;letter-spacing:1px}
.dark .foot{color:var(--dorado2)} .light .foot{color:var(--verde)}
.bar{position:absolute;left:0;top:0;width:100%;height:14px;background:var(--dorado)}
.arrow{font:700 34px DM}
`;
function slide(s, i, n) {
  const theme = s.theme || (s.type === 'cover' || s.type === 'cta' ? 'dark' : 'light');
  let body = '';
  if (s.type === 'cover') body = `${s.kicker?`<div class="kicker">${esc(s.kicker)}</div>`:''}<h1>${esc(s.title)}</h1>${s.subtitle?`<div class="sub">${esc(s.subtitle)}</div>`:''}`;
  else if (s.type === 'point') body = `${s.num?`<div class="num">${esc(s.num)}</div>`:''}${s.kicker?`<div class="kicker">${esc(s.kicker)}</div>`:''}<h2>${esc(s.title)}</h2>${s.body?`<p>${esc(s.body)}</p>`:''}`;
  else if (s.type === 'stat') body = `<div class="big">${esc(s.big)}</div><div class="label">${esc(s.label)}</div>${s.body?`<p>${esc(s.body)}</p>`:''}`;
  else if (s.type === 'cta') body = `<h2>${esc(s.title)}</h2><div class="sub">${esc(s.body||'Escribime por mensaje la palabra')}</div><div><span class="kw">${esc(s.keyword)}</span></div>${s.note?`<p>${esc(s.note)}</p>`:''}<div class="disc">${esc(spec.disclaimer || 'Operaciones a través de Balanz, a nombre del titular. Rendimientos no garantizados. Contenido informativo, no es una recomendación de inversión.')}</div>`;
  const arrow = i < n - 1 ? '<span class="arrow">Deslizá →</span>' : '<span>@finanzasconnico_</span>';
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s ${theme}"><div class="bar"></div>${body}<div class="foot"><span>FinanzasconNico · ${i+1}/${n}</span>${arrow}</div></div></body></html>`;
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const n = spec.slides.length;
  for (let i = 0; i < n; i++) {
    await p.setContent(slide(spec.slides[i], i, n), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const s=document.querySelector('.s'); return s.scrollHeight > 1350 || [...s.children].some(e=>e.getBoundingClientRect().bottom>1350); });
    if (over) console.log(`AVISO: placa ${i+1} desborda, acortá el texto`);
    await p.screenshot({ path: path.join(outDir, String(i + 1).padStart(2, '0') + '.png'), type: 'png' });
  }
  await b.close(); console.log(`${n} placas en ${outDir}`);
})();
