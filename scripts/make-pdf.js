// Usage: node scripts/make-pdf.js [out.pdf]  (needs puppeteer-core and Chrome)
const p=require('puppeteer-core'),path=require('path');
const CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
(async()=>{const b=await p.launch({executablePath:CHROME,headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:1500,height:900});
await pg.goto('file://'+path.resolve(__dirname,'..','one-pager.html')+'?cards');await new Promise(r=>setTimeout(r,1500));
await pg.evaluate(async()=>{const imgs=[...document.images];imgs.forEach(i=>{i.loading='eager'});
 await Promise.all(imgs.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,20000)})))});
await new Promise(r=>setTimeout(r,1500));
await pg.addStyleTag({content:'.tip{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}'});
const h=await pg.evaluate(()=>document.documentElement.scrollHeight);console.log('height',h);
await pg.emulateMediaType('screen');
await pg.pdf({path:process.argv[2]||'agentic-club.pdf',width:'1500px',height:'15000px',printBackground:true,margin:{top:'0',right:'0',bottom:'0',left:'0'}});
await b.close()})()
