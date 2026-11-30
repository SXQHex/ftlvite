const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,scheme){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:scheme,timezoneId:'Europe/Istanbul'});const p=await c.newPage();
p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push('CE '+m.text())});
await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');
const vis=()=>p.evaluate(()=>[...document.querySelectorAll('.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=yayin]');await p.waitForTimeout(100);await p.screenshot({path:'p1.png'});
console.log('save dis',await p.locator('#ay-yayin [data-save]').isDisabled());
await p.fill('#ay-py-slug','Ornek Dans!');console.log('slug h',await p.locator('#ay-py-slug-h').innerText(),'save dis',await p.locator('#ay-yayin [data-save]').isDisabled());
await p.fill('#ay-py-slug','ornek-dans');await p.fill('#ay-py-cons','Başvurumun işlenmesini ve benimle iletişime geçilmesini kabul ediyorum.');console.log('ver',await p.locator('#ay-py-ver').innerText(),'dis',await p.locator('#ay-yayin [data-save]').isDisabled());
await p.click('#ay-yayin [data-save]');console.log('ver after',await p.locator('#ay-py-ver').innerText());
await p.click('#ay-py-pv');await p.waitForTimeout(150);console.log('view',await vis(),'app hidden',await p.evaluate(()=>document.querySelector('.app').hidden));
console.log('prog',(await p.locator('#pt-days').innerText()).replace(/\n/g,' ').slice(0,420));
console.log('ev',(await p.locator('#pt-ev').innerText()).replace(/\n/g,' ').slice(0,300));await p.screenshot({path:'p2.png'});
await p.selectOption('#pt-fil','Pilates mat');console.log('fil',(await p.locator('#pt-days').innerText()).replace(/\n/g,' ').slice(0,160));
await p.click('.phead [data-route=p-basvuru]');await p.waitForTimeout(100);
await p.click('#pf-ok');console.log('errs',await p.locator('.pf-e').allInnerTexts());
await p.fill('#pf-n','Zeynep Arda');await p.fill('#pf-t','0533 400 50 60');await p.check('#pf-c');await p.fill('#pf-g','Salsa başlangıç grubu var mı?');await p.screenshot({path:'p3.png'});
await p.click('#pf-ok');console.log('done',await p.locator('#pf-done-h').innerText(),'|',await p.locator('#pf-done-p').innerText());
await p.click('#pf-again');await p.fill('#pf-n','Zeynep Arda');await p.fill('#pf-t','0533 400 50 60');await p.check('#pf-c');await p.click('#pf-ok');console.log('dup',await p.locator('#pf-done-h').innerText());
await p.click('#pf-again');await p.fill('#pf-n','Selin Aksoy');await p.fill('#pf-m','selin.aksoy@ornek.test');await p.check('#pf-c');await p.click('#pf-ok');
await p.click('#pv-back');await p.waitForTimeout(150);console.log('back',await vis());
await p.evaluate(()=>location.hash='#adaylar');await p.waitForTimeout(100);await p.click('[data-lt=basvurular]').catch(()=>{});
const ap=await p.evaluate(()=>[...document.querySelectorAll('#ba-body tr')].map(t=>t.innerText.replace(/\s+/g,' ').slice(0,140)));console.log('apps',ap.slice(0,3));console.log('count',await p.locator('[data-route=adaylar] .count').innerText());
await p.screenshot({path:'p4.png'});
// kapalı
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=yayin]');await p.uncheck('#ay-py-on');await p.click('#ay-yayin [data-save]');await p.click('#ay-py-pv');await p.waitForTimeout(100);console.log('closed view',await vis(),(await p.locator('#pk-p').innerText()));await p.screenshot({path:'p5.png'});
// 400 koyu
const m=await mk(400,'dark');await m.evaluate(()=>location.hash='#p-takvim');await m.waitForTimeout(150);
for(const h of ['p-takvim','p-basvuru']){await m.evaluate(h=>location.hash='#'+h,h);await m.waitForTimeout(80);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}
await m.screenshot({path:'p6.png'});
await m.evaluate(()=>location.hash='#ayarlar');await m.waitForTimeout(100);console.log('adm 400',await m.evaluate(()=>document.documentElement.scrollWidth));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup ids',dup);
console.log('ERR',errs);await b.close()})();
