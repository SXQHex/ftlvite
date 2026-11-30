const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const th of ['light','dark']){const c=await b.newContext({viewport:{width:1280,height:800},colorScheme:th});const p=await c.newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#ayarlar');await p.waitForTimeout(150);await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await p.evaluate(()=>location.hash='#merkezler');await p.waitForTimeout(150);await p.click('[data-mct=ppl]');await p.waitForTimeout(150);await p.screenshot({path:'c2-'+th+'-ppl.png'});
await p.click('[data-mct=app]');await p.waitForTimeout(150);await p.screenshot({path:'c2-'+th+'-app.png'});}
await b.close()})();
