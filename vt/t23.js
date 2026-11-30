const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
await p.evaluate(()=>location.hash='#seans');await p.waitForTimeout(100);await p.click('#att-start');await p.waitForTimeout(100);
console.log(await p.locator('#att-list').innerHTML().then(h=>h.slice(0,400)));
const bs=p.locator('#att-list button');console.log('btns',await bs.count());
for(let i=0;i<await bs.count();i+=1){const t=await bs.nth(i).innerText();if(/Geldi/.test(t)&&await bs.nth(i).isEnabled())await bs.nth(i).click().catch(()=>{});}
console.log('close en',await p.locator('#att-close').isEnabled());
await p.click('#att-close',{timeout:3000}).catch(e=>console.log('cl fail'));await p.waitForTimeout(100);
await p.evaluate(()=>location.hash='#denetim');await p.waitForTimeout(150);
console.log((await p.locator('#dn-body tr').first().innerText()).replace(/\s+/g,' '));console.log('ERR',errs);await b.close()})();
