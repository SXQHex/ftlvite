const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(100);console.log('kpi',await t('#fn-kpi'));
await p.evaluate(()=>location.hash='#etkinlikler');await p.waitForTimeout(100);
await p.click('[data-view=etkinlikler] >> text=Tango Milonga Atölyesi >> nth=0');await p.waitForTimeout(100);
console.log('detail',(await t('[data-view=etkinlikler]')).slice(0,300));
const rc=await p.locator('[data-rc]').count();console.log('rc',rc);
// Selin (paid) iptal
await p.click('[data-rc="Selin Aksoy"]');await p.waitForTimeout(100);console.log('dlg',(await t('#ed-db')).slice(0,200));
await p.fill('#ed-dwhy','Üye vazgeçti');await p.check('#ed-dconf').catch(()=>{});await p.click('#ed-dok');await p.waitForTimeout(150);
console.log('stu Selin cr',await p.evaluate(()=>window.__SH.stu().filter(x=>x.n==='Selin Aksoy').map(x=>x.cr)));
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(100);console.log('finans iade',await p.locator('#fn-body tr:has-text("İade: Etkinlik"), #fn-body tr:has-text("İade: Tango")').count(),'alacak',(await t('#fn-kpi')).slice(-70));
await p.screenshot({path:'f2.png'});
// Derya (due) iptal
await p.evaluate(()=>location.hash='#etkinlikler');await p.waitForTimeout(100);await p.click('[data-view=etkinlikler] >> text=Tango Milonga Atölyesi >> nth=0');await p.click('[data-rc="Derya Sönmez"]');await p.fill('#ed-dwhy','x vazgeçti');await p.check('#ed-dconf').catch(()=>{});await p.click('#ed-dok');await p.waitForTimeout(150);
console.log('derya debt',await p.evaluate(()=>window.__SH.stu().filter(x=>x.n==='Derya Sönmez').map(x=>x.debt)));
console.log('errs',errs);await b.close()})();
