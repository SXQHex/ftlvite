const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>console.log('PE',e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=plan]');await p.waitForTimeout(100);
console.log(await p.evaluate(()=>{const e=document.getElementById('ay-pl-inv');return e.innerHTML.slice(0,300)+' | n='+document.querySelectorAll('[data-inv]').length}));
await p.screenshot({path:'a4.png'});await b.close()})();
