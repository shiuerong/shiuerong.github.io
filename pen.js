/* 數學網頁共用的浮動畫筆（老師 2026-12-26）：右側「寫字／滑動」、四色、三種粗細、復原、擦掉、計算紙。
   用法：頁面先設定 window.PEN={el:()=>要畫的區塊, key:()=>這一題的代號, t:字串=>注音版字串, hc:()=>是不是高對比}，再載入 ../pen.js。
   每一題各有自己的筆跡；座標用區塊寬度換算，答題後下面變長也不會跑位。寫字時點一下按鈕，也可以按。 */
(()=>{
const O='stroke="#3b2a25" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',S=b=>`<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${b}</svg>`;
const IC={pen:S(`<path d="M9 39l3-11L32 8l8 8-20 20z" fill="#ffd45c" ${O}/><path d="M27 13l8 8" ${O}/><path d="M9 39l3-11 8 8z" fill="#f5d6b0" ${O}/>`),
hand:S(`<path d="M16 26V11a3.500 3.500 0 0 1 7 0v10-13a3.500 3.500 0 0 1 7 0v13-9a3.500 3.500 0 0 1 7 0v17c0 9-5 14-12 14-6 0-9-3-12-8l-6-9c-2-4 3-6 5-4z" fill="#ffe0bd" ${O}/>`),
undo:S(`<path d="M15 8L6 17l9 9" fill="none" stroke="#3b2a25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 17h19a11 11 0 0 1 0 22H16" fill="none" stroke="#3b2a25" stroke-width="5" stroke-linecap="round"/>`),
clear:S(`<path d="M8 30L26 10l14 12-17 19h-8z" fill="#ff9fb0" ${O}/><path d="M17 20l14 12" ${O}/><path d="M24 42h18" ${O}/>`),
paper:S(`<rect x="7" y="5" width="34" height="38" rx="4" fill="#fffdf6" ${O}/><path d="M16 5v38M25 5v38M34 5v38M7 15h34M7 24h34M7 33h34" stroke="#9cc4dd" stroke-width="2"/><path d="M15 20h8M19 16v8M28 28h8" ${O}/>`)};
const css=`#fpen{position:fixed;right:6px;top:50%;transform:translateY(-50%);z-index:15;display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px;border-radius:22px;background:rgba(34,51,43,.88);box-shadow:0 4px 14px rgba(0,0,0,.3);max-height:98vh;overflow:auto}
#fpen button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;border:3px solid #3b2a25;border-radius:14px;background:#fffdf8;color:#2b2018;width:64px;height:64px;font-family:"Huninn S","Huninn",sans-serif;font-weight:400}html.zy #fpen button{font-family:"Bpmf S","Huninn S","Huninn",sans-serif}
#fpen button:focus-visible{outline:5px solid #ff8a00;outline-offset:1px}#fpen button[aria-pressed=true]{background:#ffd45c;outline:4px solid #fff}
#fpen svg{width:40px;height:40px;display:block}#fpen #fToggle,#fpen #fPaper{flex-direction:column;font-size:18px;line-height:1.2;width:76px;height:auto;min-height:78px;padding:4px 0}#fpen.on #fPaper{width:100%;min-height:64px;flex-direction:row;gap:4px}#fpen.on #fPaper svg{width:32px;height:32px}
.fopts{display:none;grid-template-columns:64px 64px;gap:6px}#fpen.on .fopts{display:grid}.fopts i{display:block;width:32px;height:32px;border-radius:50%;border:3px solid #3b2a25}.fopts b{display:block;width:32px;border-radius:99px;background:#3b2a25}
#fpen.hc{background:#000;border:3px solid #fff}#fpen.hc button[aria-pressed=true]{background:#ffe600}
.finkc{position:absolute;pointer-events:none;z-index:12}body.pen .finkc{pointer-events:auto;touch-action:none;cursor:crosshair}body.pen{-webkit-user-select:none;user-select:none}
#fSheet{position:fixed;left:8px;right:158px;bottom:8px;height:46vh;z-index:13;border:5px solid #3b2a25;border-radius:18px;overflow:hidden;background:#fffdf6;background-image:linear-gradient(#cfe3ee 1.5px,transparent 1.5px),linear-gradient(90deg,#cfe3ee 1.5px,transparent 1.5px);background-size:44px 44px;box-shadow:0 -4px 18px rgba(0,0,0,.25)}
#fSheet[hidden]{display:none}#fSheet .finkc{inset:0;width:100%;height:100%}
.fpad{padding-right:158px!important}#fpen.on #fClear{grid-column:1/-1;width:100%}
@media(max-width:1099px){.fpad{padding-right:144px!important}#fSheet{right:144px}.fopts{grid-template-columns:52px 52px}#fpen .fopts button{width:52px;height:56px}}
@media(max-width:760px){.fpad{padding-right:max(12px,env(safe-area-inset-right,0px))!important;padding-bottom:140px!important}#fpen{top:auto;bottom:6px;transform:none;padding:5px;gap:5px;flex-direction:row}#fpen.on{display:grid;grid-template-columns:auto 74px}#fpen.on .fopts{grid-row:1/3;grid-column:1;grid-template-columns:repeat(5,48px);gap:5px;align-content:center}#fpen .fopts button{width:48px;height:60px}#fpen.on #fClear{grid-column:auto;width:48px}#fpen #fToggle,#fpen #fPaper,#fpen.on #fPaper{width:74px;min-height:62px;flex-direction:column;font-size:15px;white-space:nowrap;letter-spacing:-.05em}#fpen svg,#fpen.on #fPaper svg{width:30px;height:30px}#fSheet{left:6px;right:6px;bottom:auto;top:6px;height:46vh}}
@media print{#fpen,.finkc,#fSheet{display:none!important}}`;
document.head.append(Object.assign(document.createElement('style'),{textContent:css}));
const P=window.PEN||{},T=P.t||(s=>s),el=()=>P.el(),COL=['rgba(250,204,21,.45)','rgba(229,57,53,.9)','rgba(30,111,217,.9)','rgba(31,157,85,.9)'],NM=['黃色螢光筆','紅筆','藍筆','綠筆'];
let col=1,sz=4;try{const m=JSON.parse(localStorage.getItem('pen-pref')||'{}');col=m.col??1;sz=m.sz||4}catch(e){}
const keep=()=>{try{localStorage.setItem('pen-pref',JSON.stringify({col,sz}))}catch(e){}};
const bar=document.createElement('div');bar.id='fpen';bar.setAttribute('role','group');bar.setAttribute('aria-label','畫筆');
bar.innerHTML=`<button id="fToggle"></button><div class="fopts">${['#facc15','#e53935','#1e6fd9','#1f9d55'].map((c,i)=>`<button data-pc="${i}" aria-label="${NM[i]}"><i style="background:${c}"></i></button>`).join('')}${[[4,'細'],[9,'中'],[20,'粗']].map(([v,n])=>`<button data-ps="${v}" aria-label="${n}"><b style="height:${Math.min(v,18)}px"></b></button>`).join('')}<button id="fUndo" aria-label="復原上一筆">${IC.undo}</button><button id="fClear" aria-label="擦掉這一題的筆跡">${IC.clear}</button></div><button id="fPaper"></button>`;
document.body.append(bar);
const sheet=document.createElement('div');sheet.id='fSheet';sheet.hidden=true;document.body.append(sheet);
const on=()=>document.body.classList.contains('pen'),INK={};
/* 一塊可以寫字的地方 */
function pad(cv,box,key){let s=null,moved=0,x0=0,y0=0;const list=()=>INK[key()]??=[];cv.className='finkc';cv.setAttribute('aria-hidden','true');
 const paint=(c,q,w)=>{c.strokeStyle=q.c;c.lineWidth=q.w;c.lineCap=c.lineJoin='round';c.beginPath();q.p.forEach((a,i)=>i?c.lineTo(a[0]*w,a[1]*w):c.moveTo(a[0]*w,a[1]*w));if(q.p.length===1)c.lineTo(q.p[0][0]*w+.1,q.p[0][1]*w);c.stroke()};
 const draw=()=>{const b=box();if(!b||!b.w)return;const d=Math.min(devicePixelRatio||1,2);if(b.left!==undefined)Object.assign(cv.style,{left:b.left+'px',top:b.top+'px',width:b.w+'px',height:b.h+'px'});cv.width=b.w*d;cv.height=b.h*d;const c=cv.getContext('2d');c.scale(d,d);list().forEach(q=>paint(c,q,b.w))};
 const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.width]};
 cv.onpointerdown=e=>{if(!on()||s)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}s={c:COL[col],w:sz,p:[at(e)],id:e.pointerId};moved=0;x0=e.clientX;y0=e.clientY;list().push(s)};
 cv.onpointermove=e=>{if(!s||e.pointerId!==s.id)return;moved=Math.max(moved,Math.hypot(e.clientX-x0,e.clientY-y0));for(const q of e.getCoalescedEvents?.()||[e])s.p.push(at(q));const c=cv.getContext('2d'),w=cv.getBoundingClientRect().width;paint(c,{c:s.c,w:s.w,p:s.p.slice(-(e.getCoalescedEvents?.().length||1)-1)},w)};
 cv.onpointerup=cv.onpointercancel=e=>{if(!s||e.pointerId!==s.id)return;const l=list();s=null;
  if(e.type==='pointerup'&&moved<6&&cv.parentNode!==sheet){cv.style.pointerEvents='none';const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('button,a,input,[role=button]');cv.style.pointerEvents='';if(b&&!bar.contains(b)){l.pop();draw();b.click();return}}
  draw()};
 return {draw,list,busy:()=>!!s}}
const c1=document.createElement('canvas'),c2=document.createElement('canvas');document.body.append(c1);sheet.append(c2);
const main=pad(c1,()=>{const e=el();if(!e)return null;const r=e.getBoundingClientRect(),X=scrollX,Y=scrollY,top=r.top+Y;return {left:r.left+X,top,w:r.width,h:Math.max(r.height,Math.min(innerHeight-20,innerHeight+Y-top-6))}},()=>'q'+P.key());
const paper=pad(c2,()=>{const r=c2.getBoundingClientRect();return {w:r.width,h:r.height}},()=>'p'+P.key());
const cur=()=>sheet.hidden?main:paper;
let rq=0;const redraw=()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{if(!main.busy())main.draw();if(!sheet.hidden&&!paper.busy())paper.draw()})};
function ui(){const o=on();bar.classList.toggle('on',o);bar.classList.toggle('hc',!!P.hc?.());const t=$('fToggle'),h=(a,b)=>a+`<span>${T(b)}</span>`;
 t.innerHTML=h(o?IC.pen:IC.hand,o?'寫字':'滑動');t.setAttribute('aria-pressed',o);t.setAttribute('aria-label',o?'現在是寫字，換成滑動':'現在是滑動，換成寫字');
 $('fPaper').innerHTML=h(IC.paper,'計算紙');$('fPaper').setAttribute('aria-pressed',!sheet.hidden);
 bar.querySelectorAll('[data-pc]').forEach(q=>q.setAttribute('aria-pressed',+q.dataset.pc===col));bar.querySelectorAll('[data-ps]').forEach(q=>q.setAttribute('aria-pressed',+q.dataset.ps===sz))}
const $=i=>document.getElementById(i);
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
 if(b.id==='fToggle'){document.body.classList.toggle('pen');if(!on())sheet.hidden=true}
 else if(b.id==='fPaper'){sheet.hidden=!sheet.hidden;if(!sheet.hidden)document.body.classList.add('pen')}
 else if(b.id==='fClear')cur().list().length=0;else if(b.id==='fUndo')cur().list().pop();
 else if(b.dataset.pc)col=+b.dataset.pc;else if(b.dataset.ps)sz=+b.dataset.ps;
 keep();ui();redraw()});
/* 換題、換字級、版面改變時重畫 */
new MutationObserver(redraw).observe(P.watch?.()||el(),{childList:true,subtree:true});new ResizeObserver(redraw).observe(P.watch?.()||el());
addEventListener('resize',redraw);addEventListener('load',redraw);document.addEventListener('click',()=>setTimeout(()=>{ui();redraw()},0));document.fonts?.ready.then(redraw);
(P.pad?.()||document.querySelector('main')).classList.add('fpad');ui();redraw();
})();
