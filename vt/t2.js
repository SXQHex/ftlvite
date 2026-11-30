const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:800}});const p=await c.newPage();
await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const vis=()=>p.evaluate(()=>[...document.querySelectorAll('.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
await p.click('#role-sw [data-role=egt]');await p.waitForTimeout(100);await p.click('#role-sw [data-role=admin]');await p.waitForTimeout(150);
console.log('admin',await vis(),await p.evaluate(()=>[...document.querySelectorAll('#sidebar .sb-item')].filter(a=>a.offsetParent).length));
await p.evaluate(()=>location.hash='#egt-seans');await p.waitForTimeout(150);console.log('deeplink',await vis(),await p.locator('#es-title').innerText());
// admin kayit eğitmenle senkron
await p.click('#role-sw [data-role=admin]');await p.waitForTimeout(100);await p.evaluate(()=>location.hash='#seans');await p.waitForTimeout(100);
await p.click('#att-start');console.log('admin started',await p.locator('#att-badge').innerText());
await p.click('#role-sw [data-role=egt]');await p.waitForTimeout(100);await p.evaluate(()=>location.hash='#egt-seans');await p.waitForTimeout(100);console.log('egt sees live',await p.locator('#es-live').isVisible());
await p.emulateMedia({colorScheme:'dark'});await p.screenshot({path:'s7.png'});
await b.close()})();
