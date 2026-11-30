const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
await go('#program');
console.log('pzt heads',await p.evaluate(()=>[...document.querySelectorAll('#cal .cal-h')].map(e=>e.innerText.replace(/\n/g,'')).join(' ')),await p.locator('#cal-range').innerText());
await p.evaluate(()=>{const s=document.getElementById('f-hb');s.value='0';s.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(200);
console.log('paz heads',await p.evaluate(()=>[...document.querySelectorAll('#cal .cal-h')].map(e=>e.innerText.replace(/\n/g,'')).join(' ')),await p.locator('#cal-range').innerText(),'cols',await p.locator('#cal .cal-col').count(),'ro',await p.locator('#cal .ev.ro').count(),'today',await p.locator('#cal .cal-h.is-today').innerText());
await p.click('#cal-next');await p.waitForTimeout(150);console.log('next',await p.locator('#cal-range').innerText());await p.click('#cal-today');
await p.evaluate(()=>{const s=document.getElementById('f-hb');s.value='1';s.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(150);
console.log('back',await p.locator('#cal-range').innerText());
// inbox
const n0=await p.evaluate(()=>document.querySelectorAll('#ib-rows .ib-row').length);
await p.evaluate(()=>window.__SH.ibAdd({title:'Test düzeltme',body:'x'}));await go('#gelen-kutusu');
console.log('inbox',n0,'->',await p.evaluate(()=>document.querySelectorAll('#ib-rows .ib-row').length));
// owners
await go('#adaylar');console.log('owners',await p.evaluate(()=>[...document.querySelectorAll('#lb-own option')].map(o=>o.textContent).join('|')),await p.evaluate(()=>[...document.querySelectorAll('#au-own option')].map(o=>o.textContent).join('|')));
// lead stages
await p.click('[data-lt=list]');await p.locator('#ld-body tr').first().click();await p.waitForTimeout(200);console.log('stages',await p.evaluate(()=>[...document.querySelectorAll('#ld-st option')].map(o=>o.textContent).join('|')));
await b.close();console.log('ERR',errs)})();
