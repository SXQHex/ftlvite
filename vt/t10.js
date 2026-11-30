const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-pl-cancel');await p.click('#pl-ok');
await p.click('[data-stab=gecmis]').catch(()=>{});console.log((await p.locator('[data-spanel=gecmis]').innerText().catch(()=>'nopanel')).slice(0,200));await b.close()})();
