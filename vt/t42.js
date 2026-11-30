const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:800}})).newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#ayarlar');await p.waitForTimeout(150);await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await p.evaluate(()=>location.hash='#merkezler');await p.waitForTimeout(120);await p.click('[data-mct=pol]');await p.waitForTimeout(150);
console.log(await p.evaluate(()=>{const o=[];document.querySelectorAll('[data-view=merkezler] *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>402&&e.offsetParent)o.push(e.tagName+'#'+e.id+'.'+(e.className+'').slice(0,40)+' '+Math.round(r.right))});return o.slice(0,10)}));
await b.close()})();
