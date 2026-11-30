const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const debt=()=>p.evaluate(()=>window.__SH.stu().filter(s=>/Derya|Nehir/.test(s.n)).map(s=>s.n+':'+s.debt+'/'+s.pay.length).join(', '));
console.log('before',await debt());
await p.evaluate(()=>{window.__SH.ev.open(2)});await p.waitForTimeout(200);
console.log('btns',await p.locator('[data-rpay]').count());
await p.screenshot({path:'c1.png'});
await p.click('[data-rpay="Derya Sönmez"]');await p.selectOption('#ed-pm','Nakit');await p.screenshot({path:'c2.png'});await p.click('#ed-dok');await p.waitForTimeout(150);
console.log('btns after',await p.locator('[data-rpay]').count(),'after',await debt());
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(150);
console.log('fin rows',await p.locator('#fn-body tr:has-text("Tango Milonga")').allInnerTexts());
// ödenmiş kaydı iptal: iade alacak olmalı
await p.evaluate(()=>{window.__SH.ev.open(2)});await p.waitForTimeout(150);
await p.click('[data-rc="Derya Sönmez"]');await p.waitForTimeout(100);console.log('dlg',(await p.locator('#ed-db').innerText()).replace(/\n/g,' ').slice(0,260));
const q=await (await b.newContext({viewport:{width:400,height:800}})).newPage();await q.route(/fonts\./,r=>r.abort());await q.goto('file://'+process.cwd()+'/test2.html');await q.evaluate(()=>{window.__SH.ev.open(2)});await q.waitForTimeout(200);console.log('400',await q.evaluate(()=>document.documentElement.scrollWidth));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
