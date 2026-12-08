// Usage: node scripts/build-cheatsheet.js   (needs puppeteer-core and Chrome; set CHROME to override)
// Reads the data from one-pager.html and writes cheatsheet.html + agentic-club-cheatsheet.pdf
const p=require('puppeteer-core'),path=require('path'),fs=require('fs');
const root=path.resolve(__dirname,'..');
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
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
   const m=d.querySelector('.chip'),im=m.querySelector('img');
   const gh=[...d.querySelectorAll('a.gh')].map(a=>({h:a.href,t:a.title}));
   items.push({n:short(q.t),full:q.t,hot:q.hot,un:q.un,k:l.k,href:m.getAttribute('href')||'',img:im?im.getAttribute('src'):'',gh,desc:DESC[c.id+'|'+q.t]||''})}));
  const dm=ROWDOM[c.id]||DOM[c.id];
  return{id:c.id,n:c.n,u:c.u,logo:dm?fav(dm):'',s:c.s,flag:flag(c),ctry:ctry(c),items}};
 CATS.forEach(g=>{const cos=g[1].map(id=>CO.find(c=>c.id===id)).filter(Boolean);cos.forEach(c=>seen.add(c.id));cats.push({cat:g[0],cos:cos.map(mk)})});
 const rest=CO.filter(c=>!seen.has(c.id));if(rest.length)cats.push({cat:'Other',cos:rest.map(mk)});
 return{cats,layers:COLS_ALL.map(l=>({k:l.k,n:l.n,c:KC[l.k]})),date:document.querySelector('footer').textContent.split('·')[0].trim()}});
const L=Object.fromEntries(data.layers.map(l=>[l.k,l]));
let nco=0,nit=0;
const body=data.cats.map(g=>`<section class="cat" id="c-${esc(g.cat.replace(/\W+/g,'-'))}"><h2>${esc(g.cat)} <small>${g.cos.length}</small></h2><div class="cols">`+g.cos.map(c=>{nco++;
 return `<div class="co"><div class="ch"><a class="lg" href="${esc(c.u)}" target="_blank" rel="noopener" title="${esc(c.n)} website"><i>${esc(c.s)}</i>${c.logo?`<img src="${esc(c.logo)}" alt="" onload="this.previousSibling.remove()" onerror="this.remove()">`:''}</a><a class="cn" href="${esc(c.u)}" target="_blank" rel="noopener">${esc(c.n)}</a><span class="fl" title="${esc(c.ctry)}">${esc(c.flag)}</span></div><div class="its">`+
 c.items.map(i=>{nit++;const l=L[i.k];
  const tag=i.href?'a':'span';
  const main=`<${tag} class="it${i.hot?' hot':''}${i.un?' un':''}" data-k="${i.k}" style="--c:${l.c}" ${i.href?`href="${esc(i.href)}" target="_blank" rel="noopener"`:''} title="${esc(l.n+' — '+i.full+(i.desc?': '+i.desc:''))}">${i.img?`<img src="${esc(i.img)}" alt="" loading="lazy" onerror="this.remove()">`:''}${esc(i.n)}</${tag}>`;
  const ex=i.gh.map(g=>`<a class="x" data-k="${i.k}" href="${esc(g.h)}" target="_blank" rel="noopener" title="${esc(g.t)}: ${esc(i.n)}">${/huggingface/.test(g.h)?'🤗':'⌥'}</a>`).join('');
  return ex?`<span class="w">${main}${ex}</span>`:main}).join('')+`</div></div>`}).join('')+`</div></section>`).join('\n');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Agentic Club cheat sheet</title>
<style>
:root{--ink:#14161c;--mute:#6b7180;--line:#e2e2da;--bg:#f7f7f3;--card:#fff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:12px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif}
.page{max-width:2000px;margin:0 auto;padding:16px 18px 30px}
h1{margin:0;font-size:24px;letter-spacing:-.03em}.sub{color:var(--mute);margin:4px 0 10px;max-width:1100px}
.bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}
.bar a.btn,.bar input{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:5px 12px;font-size:12px;color:var(--ink);text-decoration:none}
.bar a.btn.dl{background:var(--ink);color:#fff;border-color:var(--ink)}
.bar input{min-width:230px}
.leg{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px}
.leg button{font:inherit;font-size:11px;border:1px solid var(--line);border-left:4px solid var(--c);background:var(--card);border-radius:6px;padding:2px 7px;cursor:pointer;color:var(--ink)}
.leg button[aria-pressed=true]{background:var(--ink);color:#fff}
.cat{margin:0 0 14px}.cat h2{margin:0 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;border-bottom:2px solid var(--ink);padding-bottom:3px}
.cat h2 small{color:var(--mute);font-weight:400}
.cols{columns:6 260px;column-gap:12px}
.co{break-inside:avoid;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:6px 7px;margin:0 0 8px}
.ch{display:flex;align-items:center;gap:6px;margin-bottom:4px}
.lg{position:relative;width:18px;height:18px;border-radius:4px;background:#eef0f4;display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden;text-decoration:none;color:var(--mute);font-size:8px;font-weight:700}
.lg i{font-style:normal}.lg img{width:18px;height:18px;object-fit:contain;background:#fff}
.cn{font-weight:700;font-size:12.5px;color:var(--ink);text-decoration:none}.cn:hover{text-decoration:underline}.fl{margin-left:auto;font-size:12px}
.its{display:flex;flex-wrap:wrap;gap:3px}
.it{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;line-height:1.15;color:var(--ink);text-decoration:none;background:#fafaf7;border:1px solid var(--line);border-left:3px solid var(--c);border-radius:4px;padding:1px 4px}
a.it:hover{background:#fffbe8;border-color:var(--ink);border-left-color:var(--c)}
.it img{width:11px;height:11px;border-radius:2px;object-fit:contain;flex:none}
.it.hot{font-weight:600}.it.un{font-style:italic;opacity:.7}
.w{display:inline-flex;align-items:center;gap:1px}.x{font-size:9px;text-decoration:none;color:var(--mute);padding:0 1px;line-height:1}.x:hover{background:#e5e7eb;border-radius:3px}
.hide{display:none!important}
footer{color:var(--mute);margin-top:6px}
body.pdf .bar,body.pdf .leg button:not([data-k]){display:none}
@media print{.bar{display:none}}
</style></head><body><div class="page">
<h1>The Agentic Club — cheat sheet</h1>
<div class="sub">${nco} companies, ${nit} products on one page. Click a logo or company for its website, a product for its page, ⌥ for the GitHub repo and 🤗 for Hugging Face. The colored edge shows the layer. ${esc(data.date)}.</div>
<div class="bar"><a class="btn dl" href="agentic-club-cheatsheet.pdf" download>Download PDF (clickable)</a><a class="btn" href="one-pager.html">Full matrix</a><input id="q" type="search" placeholder="Filter products or companies…" aria-label="Filter">${data.cats.map(g=>`<a class="btn" href="#c-${esc(g.cat.replace(/\W+/g,'-'))}">${esc(g.cat)}</a>`).join('')}</div>
<div class="leg" id="leg">${data.layers.map(l=>`<button type="button" data-k="${l.k}" style="--c:${l.c}" aria-pressed="false">${esc(l.n)}</button>`).join('')}</div>
${body}
<footer>Generated from one-pager.html by scripts/build-cheatsheet.js.</footer>
</div>
<script>
const on=new Set();const q=document.getElementById('q');
function apply(){const t=q.value.trim().toLowerCase();
 document.querySelectorAll('.co').forEach(co=>{let any=false;const nm=co.querySelector('.cn').textContent.toLowerCase().includes(t);
  co.querySelectorAll('.its > *').forEach(w=>{const it=w.classList.contains('w')?w.firstElementChild:w;const ok=(!on.size||on.has(it.dataset.k))&&(!t||nm||it.textContent.toLowerCase().includes(t));w.classList.toggle('hide',!ok);if(ok)any=true});
  co.classList.toggle('hide',!any)});
 document.querySelectorAll('.cat').forEach(s=>s.classList.toggle('hide',!s.querySelector('.co:not(.hide)')))}
q.addEventListener('input',apply);
document.getElementById('leg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);b.setAttribute('aria-pressed',on.has(k));apply()});
</script></body></html>`;
fs.writeFileSync(path.join(root,'cheatsheet.html'),html);
console.log('companies',nco,'products',nit);
// PDF: one long page with live links
const pg2=await b.newPage();await pg2.setViewport({width:1900,height:900});
await pg2.goto('file://'+path.join(root,'cheatsheet.html'));
await pg2.evaluate(async()=>{document.body.classList.add('pdf');const imgs=[...document.images];imgs.forEach(i=>{i.loading='eager'});
 await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,25000)})))});
await new Promise(r=>setTimeout(r,2000));
await pg2.emulateMediaType('screen');
const h=await pg2.evaluate(()=>document.documentElement.scrollHeight);console.log('height',h);
await pg2.pdf({path:path.join(root,'agentic-club-cheatsheet.pdf'),width:'1900px',height:(h+10)+'px',printBackground:true,pageRanges:'1',margin:{top:'0',right:'0',bottom:'0',left:'0'}});
await b.close()})();
