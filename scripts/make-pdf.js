const p=require('puppeteer-core');
(async()=>{const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:2600,height:900});await pg.goto('file://'+require('path').resolve(__dirname,'..','one-pager.html')+'');await new Promise(r=>setTimeout(r,1500));
await pg.addStyleTag({content:'.board{overflow:visible!important;max-height:none!important}.hd,.rh,.hd.first{position:static!important}.tip,#tip{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}'});
await pg.emulateMediaType('screen');
const d=await pg.evaluate(()=>({w:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),h:document.documentElement.scrollHeight}));console.log(d);
await pg.pdf({path:process.argv[2]||'agentic-club.pdf',width:d.w+'px',height:(d.h+20)+'px',printBackground:true,pageRanges:'1',margin:{top:0,right:0,bottom:0,left:0}});
await b.close()})()
