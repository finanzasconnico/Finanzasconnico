const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const F=f=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,f)).toString('base64');
const css=`@font-face{font-family:PF;font-weight:900;src:url(${F('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:DM;font-weight:700;src:url(${F('dm-sans-latin-700-normal.woff2')})}
@font-face{font-family:DM;font-weight:500;src:url(${F('dm-sans-latin-500-normal.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:DM}
.c{width:1080px;height:1920px;background:radial-gradient(circle at 50% 40%,#2a5c45 0%,#1a3d2e 60%,#12291f 100%);color:#f8f6f1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px 380px}
.k{font:700 36px DM;letter-spacing:8px;color:#e8c15a;text-transform:uppercase;margin-bottom:30px}
.t{font:900 100px/1.08 PF} .t b{color:#e8c15a} .big{font:900 150px/1 PF;color:#e8c15a;margin:10px 0}
.s{font:500 50px/1.35 DM;opacity:.92;margin-top:30px}
.row{display:flex;gap:40px;align-items:stretch;justify-content:center;width:100%;margin-top:20px}
.box{flex:1;border:4px solid #e8c15a;border-radius:36px;padding:40px 26px;background:rgba(0,0,0,.15)}
.box h3{font:900 72px PF;color:#e8c15a;margin-bottom:20px}.box p{font:500 42px/1.35 DM}
.vs{font:900 80px PF;color:#f8f6f1;align-self:center}
.chip{display:inline-block;border:3px solid #e8c15a;border-radius:60px;padding:18px 40px;margin:12px;font:700 52px DM}
.warn{color:#e07a5f}`;
const cards={
 s_1:`<div class="c"><div class="k">Argentina y EE.UU.</div><div class="big">USD 20.000</div><div class="t">millones</div><div class="s">renovaron el swap por un año más</div></div>`,
 s_2:`<div class="c"><div class="k">¿Qué es un swap?</div><div class="t">Una <b>línea de crédito</b><br>en dólares</div><div class="row"><div class="box"><h3>BCRA</h3><p>Banco Central<br>de Argentina</p></div><div class="vs">⇄</div><div class="box"><h3>EE.UU.</h3><p>acceso a dólares<br>si hace falta</p></div></div></div>`,
 s_3:`<div class="c"><div class="k">¿Por qué importa?</div><div class="t">Un <b>respaldo</b><br>que da tranquilidad</div><div class="s">a los mercados, en caso de necesitarlo</div></div>`,
 s_4:`<div class="c"><div class="k">Resultado</div><div class="t">Bajó el<br><b>riesgo país</b></div>
 <svg width="860" height="420" viewBox="0 0 860 420" style="margin-top:40px"><path d="M30 60 L160 80 L280 70 L400 150 L520 200 L640 280 L830 360" fill="none" stroke="#e8c15a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><polygon points="830,360 790,330 800,380" fill="#e8c15a"/></svg></div>`,
 s_5:`<div class="c"><div class="t"><span class="warn">Ojo:</span><br>no es plata<br><b>regalada</b></div><div class="s">y no resuelve todo</div></div>`,
 bb_1:`<div class="c"><div class="row" style="margin-top:0"><div class="box"><h3>BANCO</h3></div><div class="vs">vs</div><div class="box"><h3>BROKER</h3></div></div><div class="s">¿dónde conviene tener tu plata?</div></div>`,
 bb_2:`<div class="c"><div class="k">El banco</div><div class="t">Para el<br><b>día a día</b></div><div style="margin-top:30px"><span class="chip">Cobrar</span><span class="chip">Pagar la tarjeta</span><span class="chip">Transferir</span></div></div>`,
 bb_3:`<div class="c"><div class="k">Para invertir en el banco</div><div class="t">Pocas opciones<br>y suelen <b>pagar poco</b></div></div>`,
 bb_4:`<div class="c"><div class="k">En un broker</div><div style="margin-top:10px"><span class="chip">Bonos</span><span class="chip">Acciones</span><span class="chip">Fondos</span><span class="chip">Invertir en el exterior</span></div></div>`,
 bb_5:`<div class="c"><div class="k">Lo ideal</div><div class="row"><div class="box"><h3>Banco</h3><p>la plata del<br>día a día</p></div><div class="box"><h3>Broker</h3><p>lo que querés<br>hacer crecer</p></div></div></div>`
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [k,h] of Object.entries(cards)){await p.setContent(`<!doctype html><html><head><meta charset=utf-8><style>${css}</style></head><body>${h}</body></html>`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`png/${k}.png`});}
await b.close();console.log(Object.keys(cards).length,'cards');})();
