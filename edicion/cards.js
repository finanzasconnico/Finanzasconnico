const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const F=f=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,f)).toString('base64');
const photo='data:image/jpeg;base64,'+fs.readFileSync(path.join(__dirname,'b64.txt'),'utf8');
const css=`@font-face{font-family:PF;font-weight:900;src:url(${F('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:PF;font-weight:700;src:url(${F('playfair-display-latin-700-normal.woff2')})}
@font-face{font-family:DM;font-weight:700;src:url(${F('dm-sans-latin-700-normal.woff2')})}
@font-face{font-family:DM;font-weight:500;src:url(${F('dm-sans-latin-500-normal.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:DM}
.c{width:1080px;height:1920px;background:radial-gradient(circle at 50% 40%,#2a5c45 0%,#1a3d2e 60%,#12291f 100%);color:#f8f6f1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px 380px}
.n{font:900 300px/1 PF;color:#e8c15a} .k{font:700 34px DM;letter-spacing:8px;color:#e8c15a;text-transform:uppercase;margin-bottom:30px}
.t{font:900 104px/1.08 PF} .t b{color:#e8c15a} .s{font:500 48px/1.3 DM;opacity:.9;margin-top:34px}
.eq{font:900 120px/1.1 PF;color:#e8c15a} .arrow{font:700 70px DM;color:#f8f6f1;margin:10px 0}
.small{font:500 34px DM;opacity:.75;margin-top:40px}
.ph{width:1080px;height:1920px;background:url(${photo}) center 20%/cover;position:relative}
.ph:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(18,41,31,.92) 78%)}
.lab{position:absolute;left:0;right:0;top:1120px;z-index:2;text-align:center;color:#f8f6f1}
.lab .t{font-size:96px} .lab .k{margin-bottom:12px}`;
const cards={
 b_photo:`<div class="ph"><div class="lab"><div class="k">1930 – 2026</div><div class="t">Warren <b>Buffett</b></div></div></div>`,
 b_1:`<div class="c"><div class="n">1</div><div class="t">No perder<br><b>dinero</b></div></div>`,
 b_2:`<div class="c"><div class="n">2</div><div class="t">Temeroso cuando otros son <b>codiciosos</b></div></div>`,
 b_chart:`<div class="c"><div class="k">Cuando todos venden en pánico</div>
 <svg width="900" height="560" viewBox="0 0 900 560"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e8c15a" stop-opacity=".35"/><stop offset="1" stop-color="#e8c15a" stop-opacity="0"/></linearGradient></defs>
 <path d="M20 150 L140 120 L240 160 L330 140 L400 330 L450 440 L500 400 L580 300 L660 230 L760 150 L880 70 L880 540 L20 540Z" fill="url(#g)"/>
 <path d="M20 150 L140 120 L240 160 L330 140 L400 330 L450 440" fill="none" stroke="#e07a5f" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M450 440 L500 400 L580 300 L660 230 L760 150 L880 70" fill="none" stroke="#e8c15a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
 <circle cx="450" cy="440" r="22" fill="#f8f6f1"/></svg>
 <div class="t" style="margin-top:30px">aparecen las <b>oportunidades</b></div></div>`,
 b_3:`<div class="c"><div class="n">3</div><div class="t">Largo plazo:<br><b>S&amp;P 500</b></div><div class="s">un fondo del índice, de bajo costo</div></div>`,
 b_recap:`<div class="c"><div class="t">Paciencia.<br>Largo plazo.<br><b>Sin miedo.</b></div></div>`,
 r_1:`<div class="c"><div class="k">La cuenta</div><div class="eq">USD 1.000<br><span style="color:#f8f6f1">× 12 meses</span></div><div class="arrow">=</div><div class="t"><b>USD 12.000</b><br>por año</div></div>`,
 r_5:`<div class="c"><div class="k">Si rinde</div><div class="n" style="font-size:230px">5%</div><div class="arrow">↓</div><div class="t">necesitás<br><b>USD 240.000</b></div></div>`,
 r_8:`<div class="c"><div class="k">Si rinde</div><div class="n" style="font-size:230px">8%</div><div class="arrow">↓</div><div class="t">necesitás<br><b>USD 150.000</b></div></div>`,
 r_ars:`<div class="c"><div class="k">En pesos, ≈20% anual</div><div class="t"><b>$100 millones</b></div><div class="arrow">↓</div><div class="t" style="font-size:88px">≈ USD 1.000<br>por mes</div><div class="small">Estimado, no garantizado. Considerá la inflación.</div></div>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
fs.mkdirSync('png',{recursive:true});
for(const [k,h] of Object.entries(cards)){await p.setContent(`<!doctype html><html><head><meta charset=utf-8><style>${css}</style></head><body>${h}</body></html>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`png/${k}.png`});}
await b.close();console.log(Object.keys(cards).length,'cards');})();
