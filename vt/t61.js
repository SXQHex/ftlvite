const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
await go('#program');
const ev=p.locator('.cal-col[data-d="4"] .ev:not(.cx):not(.past):not(.eve)').first();console.log('ev',await ev.innerText().then(t=>t.replace(/\s+/g,' ')));
await ev.scrollIntoViewIfNeeded();const bb=await ev.boundingBox();await p.mouse.move(bb.x+20,bb.y+10);await p.mouse.down();await p.mouse.move(bb.x+20,bb.y+66,{steps:6});await p.mouse.up();await p.waitForTimeout(200);
console.log('after drag',await ev.innerText().then(t=>t.replace(/\s+/g,' ')).catch(()=>'gone'),await p.evaluate(()=>document.getElementById('sb-msg').textContent));
await p.click('#sb-save');await p.waitForTimeout(200);
console.log('mv sheet',await p.evaluate(()=>[...document.querySelectorAll('[id^=mv-]')].map(e=>e.id+(e.tagName==='BUTTON'?'*':'')).join(',')));
await p.click('#mv-ok').catch(async()=>{});await p.waitForTimeout(300);
console.log('saved',await p.evaluate(()=>document.getElementById('savebar').hidden));
await p.evaluate(()=>window.__SH.roleTo('uye'));await go('#m-dersler');
const dayBtn=p.locator('#m-days button, [data-day] , .mdays button').filter({hasText:/Cum/}).first();console.log('daybtn',await dayBtn.count());if(await dayBtn.count()){await dayBtn.click();await p.waitForTimeout(250);console.log('fri list',(await p.evaluate(()=>document.querySelector('[data-view=m-dersler]').innerText.replace(/\s+/g,' '))).slice(0,400));}
console.log('member sees',await p.evaluate(()=>document.body.innerText.includes('Cuma')? 'has cuma':'?'));
console.log('calEff',await p.evaluate(()=>{const d=new Date(2026,10,6);return JSON.stringify(window.__SH.cal.filter(x=>x.d===4).map(x=>[x.id,x.s,JSON.stringify(window.__SH.calEff(x.id,d))]))}));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
