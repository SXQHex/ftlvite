const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:800}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
for(const h of ['studyo','adaylar','program','ayarlar','p-takvim']){await p.evaluate(x=>location.hash=x,'#'+h);await p.waitForTimeout(150);console.log(h,await p.evaluate(()=>document.documentElement.scrollWidth));}
await b.close();console.log('ERR',errs)})();
