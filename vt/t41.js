const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:800}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#ayarlar');await p.waitForTimeout(150);await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
for(const t of ['list','mgr','pol','dis','ppl','app']){await p.evaluate(()=>location.hash='#merkezler');await p.waitForTimeout(120);await p.click('[data-mct='+t+']');await p.waitForTimeout(120);console.log(t,await p.evaluate(()=>document.documentElement.scrollWidth));}
await p.click('#mc-add');await p.waitForTimeout(150);console.log('sheet',await p.evaluate(()=>document.documentElement.scrollWidth));
const d=await p.evaluate(()=>{const o=new Set();document.querySelectorAll('[id]').forEach(e=>{});const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.filter((x,i)=>ids.indexOf(x)!==i)});console.log('dup ids',d);
await b.close();console.log('ERR',errs)})();
