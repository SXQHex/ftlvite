const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(120);console.log('kpi',await t('#fn-kpi'));
console.log('ev rows',await p.locator('#fn-body tr:has-text("Etkinlik: Tango")').count());console.log('debt',(await t('#fn-debt')).slice(0,200));
console.log('stu debts',await p.evaluate(()=>window.__SH.stu().filter(s=>s.debt>0).map(s=>s.n+':'+s.debt).join(', ')));
await p.screenshot({path:'f1.png'});
// etkinlik: yeni kayıt (ödeme alındı), sonra iptal
await p.evaluate(()=>location.hash='#etkinlikler');await p.waitForTimeout(100);
const rows=await p.locator('#ev-body tr, [data-ev]').count();console.log('ev list items',rows);
console.log((await t('[data-view=etkinlikler]')).slice(0,160));
console.log('errs',errs);await b.close()})();
