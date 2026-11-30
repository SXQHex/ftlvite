const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:400,height:800}})).newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#studyo');await p.waitForTimeout(200);
console.log(await p.evaluate(()=>{const o=[];document.querySelectorAll('[data-view=studyo] *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>402&&e.offsetParent)o.push(e.tagName+'#'+e.id+'.'+(e.className+'').slice(0,30)+' '+Math.round(r.right))});return o.slice(0,8)}));
await b.close()})();
