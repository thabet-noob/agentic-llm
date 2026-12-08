// Usage: node scripts/build-cheatsheet.js   (needs puppeteer-core and Chrome; set CHROME to override)
// Reads the data from one-pager.html and writes cheatsheet.html plus two PDFs (matrix and cards).
const p=require('puppeteer-core'),path=require('path'),fs=require('fs');
const root=path.resolve(__dirname,'..');
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const slug=s=>s.replace(/\W+/g,'-');
(async()=>{
const b=await p.launch({executablePath:CHROME,headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:1500,height:900});
await pg.goto('file://'+path.join(root,'one-pager.html'));await new Promise(r=>setTimeout(r,1500));
const data=await pg.evaluate(()=>{
 CO.forEach(route);
 const seen=new Set(),cats=[];
 const mk=c=>{const items=[];
  COLS_ALL.forEach(l=>V(c,l.k).map(parse).sort((a,b)=>b.hot-a.hot).forEach(q=>{
   const d=document.createElement('div');d.innerHTML=chip(q,c,l.k);
   const m=d.querySelector('.chip'),im=m.querySelector('img'),hfa=m.querySelector('a.hfl'),tx=m.querySelector('a.tx');
   const gh=[...d.querySelectorAll('a.gh')].map(a=>({h:a.href,t:a.title}));
   items.push({n:short(q.t),full:q.t,hot:q.hot,un:q.un,k:l.k,href:(tx||m).getAttribute('href')||'',hf:hfa?hfa.href:'',img:im?im.getAttribute('src'):'',gh,desc:DESC[c.id+'|'+q.t]||''})}));
  const dm=ROWDOM[c.id]||DOM[c.id];
  return{id:c.id,n:c.n,u:c.u,logo:dm?fav(dm):'',s:c.s,flag:flag(c),ctry:ctry(c),items}};
 CATS.forEach(g=>{const cos=g[1].map(id=>CO.find(c=>c.id===id)).filter(Boolean);cos.forEach(c=>seen.add(c.id));cats.push({cat:g[0],cos:cos.map(mk)})});
 const rest=CO.filter(c=>!seen.has(c.id));if(rest.length)cats.push({cat:'Other',cos:rest.map(mk)});
 return{cats,layers:COLS_ALL.map(l=>({k:l.k,n:l.n,c:KC[l.k]})),date:document.querySelector('footer').textContent.split('·')[0].trim()}});
const L=Object.fromEntries(data.layers.map(l=>[l.k,l]));
let nco=0,nit=0;
const chipHtml=i=>{const l=L[i.k];
 const tag=i.href?'a':'span';
 const img=i.img?`<img src="${esc(i.img)}" alt="" loading="lazy" onerror="this.remove()">`:'';
 const main=i.hf?`<span class="it${i.hot?' hot':''}${i.un?' un':''}" data-k="${i.k}" style="--c:${l.c}" title="${esc(l.n+' — '+i.full+(i.desc?': '+i.desc:''))}"><a class="hl" href="${esc(i.hf)}" target="_blank" rel="noopener" title="Hugging Face">${img}</a>${i.href?`<a class="tx" href="${esc(i.href)}" target="_blank" rel="noopener">${esc(i.n)}</a>`:esc(i.n)}</span>`:`<${tag} class="it${i.hot?' hot':''}${i.un?' un':''}" data-k="${i.k}" style="--c:${l.c}" ${i.href?`href="${esc(i.href)}" target="_blank" rel="noopener"`:''} title="${esc(l.n+' — '+i.full+(i.desc?': '+i.desc:''))}">${i.img?`<img src="${esc(i.img)}" alt="" loading="lazy" onerror="this.remove()">`:''}${esc(i.n)}</${tag}>`;
 const ex=i.gh.map(g=>`<a class="x" data-k="${i.k}" href="${esc(g.h)}" target="_blank" rel="noopener" title="${esc(g.t)}: ${esc(i.n)}">${/huggingface/.test(g.h)?'🤗':'⌥'}</a>`).join('');
 return ex?`<span class="w">${main}${ex}</span>`:main};
const head=c=>`<a class="lg" href="${esc(c.u)}" target="_blank" rel="noopener" title="${esc(c.n)} website"><i>${esc(c.s)}</i>${c.logo?`<img src="${esc(c.logo)}" alt="" onload="this.previousSibling.remove()" onerror="this.remove()">`:''}</a><a class="cn" href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.n)}</a><span class="fl" title="${esc(c.ctry)}">${esc(c.flag)}</span>`;
const matrix=`<table class="m"><thead><tr><th class="c0">Company</th>${data.layers.map(l=>`<th data-k="${l.k}" style="--c:${l.c}">${esc(l.n)}</th>`).join('')}</tr></thead><tbody>`+
 data.cats.map(g=>`<tr class="band" id="m-${esc(slug(g.cat))}"><th colspan="${data.layers.length+1}">${esc(g.cat)} <small>${g.cos.length}</small></th></tr>`+
  g.cos.map(c=>{nco++;return `<tr class="row" data-n="${esc(c.n.toLowerCase())}"><th class="c0"><div class="ch">${head(c)}</div></th>`+
   data.layers.map(l=>`<td data-k="${l.k}">${c.items.filter(i=>i.k===l.k).map(i=>{nit++;return chipHtml(i)}).join('')}</td>`).join('')+`</tr>`}).join('')).join('')+`</tbody></table>`;
const cards=data.cats.map(g=>`<section class="cat" id="c-${esc(slug(g.cat))}"><h2>${esc(g.cat)} <small>${g.cos.length}</small></h2><div class="cols">`+
 g.cos.map(c=>`<div class="co" data-n="${esc(c.n.toLowerCase())}"><div class="ch">${head(c)}</div><div class="its">${c.items.map(chipHtml).join('')}</div></div>`).join('')+`</div></section>`).join('\n');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Agentic Club cheat sheet</title>
<style>
:root{--ink:#14161c;--mute:#6b7180;--line:#e2e2da;--bg:#f7f7f3;--card:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:12px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif}
.page{padding:16px 18px 30px}
h1{margin:0;font-size:24px;letter-spacing:-.03em}.sub{color:var(--mute);margin:4px 0 10px;max-width:1200px}
.bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}
.btn,.bar input{font:inherit;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:5px 12px;font-size:12px;color:var(--ink);text-decoration:none;cursor:pointer}
.btn.dl{background:var(--ink);color:#fff;border-color:var(--ink)}.btn[aria-pressed=true]{background:#fffbe8;border-color:var(--ink);font-weight:600}
.bar input{min-width:230px;cursor:text}
.leg{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px}
.leg button{font:inherit;font-size:11px;border:1px solid var(--line);border-left:4px solid var(--c);background:var(--card);border-radius:6px;padding:2px 7px;cursor:pointer;color:var(--ink)}
.leg button[aria-pressed=true]{background:var(--ink);color:#fff}
.ch{display:flex;align-items:center;gap:6px}
.lg{position:relative;width:18px;height:18px;border-radius:4px;background:#eef0f4;display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden;text-decoration:none;color:var(--mute);font-size:8px;font-weight:700}
.lg i{font-style:normal}.lg img{width:18px;height:18px;object-fit:contain;background:#fff}
.cn{font-weight:700;font-size:12.5px;color:var(--ink);text-decoration:none}.cn:hover{text-decoration:underline}.fl{margin-left:auto;font-size:12px}
.it{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;line-height:1.15;color:var(--ink);text-decoration:none;background:#fafaf7;border:1px solid var(--line);border-left:3px solid var(--c);border-radius:4px;padding:1px 4px;max-width:100%}
a.it:hover{background:#fffbe8;border-color:var(--ink);border-left-color:var(--c)}
.it img{width:11px;height:11px;border-radius:2px;object-fit:contain;flex:none}
.it a{color:inherit;text-decoration:none;display:inline-flex;align-items:center}.it .tx:hover{text-decoration:underline}.it.hot{font-weight:600}.it.un{font-style:italic;opacity:.7}
.w{display:inline-flex;align-items:center;gap:1px}.x{font-size:9px;text-decoration:none;color:var(--mute);padding:0 1px;line-height:1}.x:hover{background:#e5e7eb;border-radius:3px}
.hide{display:none!important}
/* matrix */
.v-matrix{overflow:auto;max-height:calc(100vh - 20px);background:var(--card);border:1px solid var(--line);border-radius:10px}
table.m{border-collapse:separate;border-spacing:0;table-layout:fixed;width:2100px}
table.m th.c0{width:132px}
table.m .it{font-size:9.5px;line-height:1.1;padding:0 3px;gap:2px}table.m .it img{width:9px;height:9px}table.m .x{font-size:8px}table.m .cn{font-size:11px}table.m .lg,table.m .lg img{width:15px;height:15px}table.m .fl{font-size:10px}
table.m thead th{position:sticky;top:0;z-index:4;background:var(--card);text-align:left;font-size:11px;padding:4px 4px;font-size:10px;border-bottom:2px solid var(--ink);border-top:3px solid var(--c,var(--ink))}
table.m thead th.c0{left:0;z-index:6;border-top-color:var(--ink)}
table.m tbody th.c0{position:sticky;left:0;z-index:2;background:var(--card);text-align:left;font-weight:400;padding:2px 5px;border-bottom:1px solid var(--line);border-right:1px solid var(--line)}
table.m td{vertical-align:top;padding:2px 3px;border-bottom:1px solid var(--line);border-left:1px solid var(--line);overflow-wrap:anywhere}
table.m td .it,table.m td .w{margin:0 1px 2px 0}
table.m tr.row:hover td,table.m tr.row:hover th.c0{background:#fffdf0}
table.m tr.band th{position:sticky;left:0;background:#14161c;color:#fff;text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;padding:4px 8px}
table.m tr.band small{opacity:.7;font-weight:400}
/* cards */
.v-cards{display:none}
body.cards .v-cards{display:block}body.cards .v-matrix{display:none}
.cat{margin:0 0 14px}.cat h2{margin:0 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;border-bottom:2px solid var(--ink);padding-bottom:3px}
.cat h2 small{color:var(--mute);font-weight:400}
.cols{columns:6 260px;column-gap:12px}
.co{break-inside:avoid;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:6px 7px;margin:0 0 8px}
.co .ch{margin-bottom:4px}.its{display:flex;flex-wrap:wrap;gap:3px}
footer{color:var(--mute);margin-top:6px}
body.pdf .bar{display:none}body.pdf .v-matrix{max-height:none;overflow:visible;border:0}
body.pdf table.m thead th,body.pdf table.m tr.band th,body.pdf table.m tbody th.c0{position:static}
@media print{.bar{display:none}}
</style></head><body><div class="page">
<h1>The Agentic AI Club — cheat sheet</h1>
<div class="sub">${nco} companies, ${nit} products on one page. Matrix: companies are rows, layers are columns, so you can compare. Click a logo or company for its website, a product for its page, ⌥ for the GitHub repo and 🤗 for Hugging Face. ${esc(data.date)}.</div>
<div class="bar"><a class="btn dl" href="agentic-club-cheatsheet.pdf" download>PDF matrix (clickable)</a><a class="btn" href="agentic-club-cheatsheet-cards.pdf" download>PDF cards</a><button class="btn" id="vm" type="button" aria-pressed="true">Matrix</button><button class="btn" id="vc" type="button" aria-pressed="false">Cards</button><a class="btn" href="one-pager.html">Full matrix (detailed)</a><input id="q" type="search" placeholder="Filter products or companies…" aria-label="Filter"></div>
<div class="leg" id="leg">${data.layers.map(l=>`<button type="button" data-k="${l.k}" style="--c:${l.c}" aria-pressed="false" title="Show only this layer">${esc(l.n)}</button>`).join('')}</div>
<div class="v-matrix">${matrix}</div>
<div class="v-cards">${cards}</div>
<footer>Generated from one-pager.html by scripts/build-cheatsheet.js.</footer>
</div>
<script>
const on=new Set(),q=document.getElementById('q');
function apply(){const t=q.value.trim().toLowerCase();
 document.querySelectorAll('.v-matrix thead th[data-k],.v-matrix td').forEach(e=>e.classList.toggle('hide',on.size>0&&!on.has(e.dataset.k)));
 const chipOk=it=>!t||it.textContent.toLowerCase().includes(t);
 document.querySelectorAll('.v-matrix tr.row').forEach(r=>{const nm=!t||r.dataset.n.includes(t);let any=false;
  r.querySelectorAll('td').forEach(td=>{td.querySelectorAll('.it').forEach(it=>{const w=it.closest('.w')||it;const ok=nm||chipOk(it);w.classList.toggle('hide',!ok)});if(!td.classList.contains('hide')&&td.querySelector('.it:not(.hide)')&&[...td.querySelectorAll('.it')].some(it=>!(it.closest('.w')||it).classList.contains('hide')))any=true});
  r.classList.toggle('hide',!any)});
 document.querySelectorAll('.v-matrix tr.band').forEach(b=>{let n=b.nextElementSibling,any=false;while(n&&!n.classList.contains('band')){if(!n.classList.contains('hide'))any=true;n=n.nextElementSibling}b.classList.toggle('hide',!any)});
 document.querySelectorAll('.co').forEach(co=>{let any=false;const nm=!t||co.dataset.n.includes(t);
  co.querySelectorAll('.its > *').forEach(w=>{const it=w.classList.contains('w')?w.firstElementChild:w;const ok=(!on.size||on.has(it.dataset.k))&&(nm||chipOk(it));w.classList.toggle('hide',!ok);if(ok)any=true});
  co.classList.toggle('hide',!any)});
 document.querySelectorAll('.cat').forEach(s=>s.classList.toggle('hide',!s.querySelector('.co:not(.hide)')))}
q.addEventListener('input',apply);
document.getElementById('leg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);b.setAttribute('aria-pressed',on.has(k));apply()});
function view(c){document.body.classList.toggle('cards',c);vm.setAttribute('aria-pressed',!c);vc.setAttribute('aria-pressed',c)}
vm.onclick=()=>view(false);vc.onclick=()=>view(true);
if(/[?&]cards/.test(location.search))view(true);
function fit(){const m=document.body.classList.contains('cards')||document.body.classList.contains('pdf');document.querySelector('.v-matrix').style.zoom='';const w=document.querySelector('table.m').offsetWidth+40;document.body.style.zoom=(!m&&innerWidth<w)?Math.max(.4,innerWidth/w):''}
addEventListener('resize',fit);fit();vm.addEventListener('click',fit);vc.addEventListener('click',fit);
</script></body></html>`;
fs.writeFileSync(path.join(root,'cheatsheet.html'),html);
console.log('companies',nco,'products',nit);
const pdf=async(cards,width,file)=>{
 const pg2=await b.newPage();await pg2.setViewport({width,height:900});
 await pg2.goto('file://'+path.join(root,'cheatsheet.html'));
 await pg2.evaluate(async c=>{document.body.classList.add('pdf');view(c);const imgs=[...document.images];imgs.forEach(i=>{i.loading='eager'});
  await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,25000)})))},cards);
 await new Promise(r=>setTimeout(r,2000));
 await pg2.emulateMediaType('screen');
 const d=await pg2.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight}));console.log(file,d);
 await pg2.pdf({path:path.join(root,file),width:Math.max(width,d.w)+'px',height:(d.h+10)+'px',printBackground:true,pageRanges:'1',margin:{top:'0',right:'0',bottom:'0',left:'0'}});
 await pg2.close()};
await pdf(false,2150,'agentic-club-cheatsheet.pdf');
await pdf(true,1900,'agentic-club-cheatsheet-cards.pdf');
await b.close()})();
