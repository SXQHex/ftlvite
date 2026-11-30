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
await p.click('#role-sw [data-role=uye]');await p.waitForTimeout(150);
console.log('view',await vis(),'app hidden',await p.evaluate(()=>document.querySelector('.app').hidden),'mshell',await p.evaluate(()=>!document.getElementById('mshell').hidden));
console.log('notes',(await p.locator('#md-notes').innerText()).replace(/\n/g,' | '));
console.log('cards',await p.locator('#md-list .slot').count(),(await p.locator('#md-list').innerText()).replace(/\n/g,' ').slice(0,300));
await p.screenshot({path:'m1.png'});
// iptal bugünkü ders (geç iptal)
await p.click('#md-list [data-a=cancel]');console.log('sheet',(await p.locator('#m-sh-b').innerText()).replace(/\n/g,' | '));await p.screenshot({path:'m2.png'});
await p.click('#m-sh-ok');console.log('after cancel',(await p.locator('#md-list').innerText()).replace(/\n/g,' ').slice(0,200));
const adm=await p.evaluate(()=>{const s=__SH.stu().filter(x=>x.n==='Selin Aksoy')[0];return [s.av,s.rs,s.cn,s.next]});console.log('stu av/rs/cn/next',adm);
// yeniden kayıt (geç ders)
await p.click('#md-list [data-a=book]');console.log('book sheet',(await p.locator('#m-sh-b').innerText()).replace(/\n/g,' | ').slice(0,300));await p.click('#m-sh-ok');
console.log('stu after book',await p.evaluate(()=>{const s=__SH.stu().filter(x=>x.n==='Selin Aksoy')[0];return [s.av,s.rs,s.cn,s.next]}));
// Cuma dolu ders -> bekleme listesi
await p.click('#md-days [data-day="2026-11-06"]');console.log('cuma',(await p.locator('#md-list').innerText()).replace(/\n/g,' ').slice(0,400));
await p.click('#md-list [data-a=wjoin]');await p.click('#m-sh-ok');
await p.evaluate(()=>location.hash='#m-rez');await p.waitForTimeout(100);
console.log('rez wl',(await p.locator('#mr-wl').innerText()).replace(/\n/g,' '));
await p.click('#mr-wl [data-a=wdemo]');await p.waitForTimeout(100);console.log('offer',(await p.locator('#mr-wl').innerText()).replace(/\n/g,' '),'cnt',await p.locator('#m-cnt').innerText());
await p.click('#mr-wl [data-a=offer]');await p.screenshot({path:'m3.png'});await p.click('#m-sh-ok');
console.log('up',(await p.locator('#mr-up').innerText()).replace(/\n/g,' ').slice(0,300),'| wl',(await p.locator('#mr-wl').innerText()).replace(/\n/g,' ').slice(0,80));
await p.screenshot({path:'m4.png'});
// haklarim
await p.click('.mnav [data-route=m-haklarim]');await p.waitForTimeout(100);console.log('hak',(await p.locator('#mh-body').innerText()).replace(/\n/g,' ').slice(0,420));await p.screenshot({path:'m5.png'});
// ozel ders
await p.click('.mnav [data-route=m-ozel]');await p.waitForTimeout(100);console.log('ozel',(await p.locator('#mo-list').innerText()).replace(/\n/g,' ').slice(0,300));
await p.click('#mo-new');await p.fill('#mq-d','2026-11-08');await p.fill('#mq-t','16:00');console.log('err pazar',await p.locator('#mq-e').innerText().catch(()=>''), 'ok dis',await p.locator('#m-sh-ok').isDisabled());
await p.fill('#mq-d','2026-11-05');console.log('err per',await p.locator('#mq-e').isVisible()?await p.locator('#mq-e').innerText():'(yok)','ok dis',await p.locator('#m-sh-ok').isDisabled());
await p.fill('#mq-t','07:00');console.log('err erken',await p.locator('#mq-e').isVisible()?await p.locator('#mq-e').innerText():'(yok)');
await p.fill('#mq-t','11:00');console.log('ok dis',await p.locator('#m-sh-ok').isDisabled());await p.screenshot({path:'m6.png'});await p.click('#m-sh-ok');
await p.click('#mo-list [data-a=racc]');await p.click('#m-sh-ok');console.log('ozel2',(await p.locator('#mo-list').innerText()).replace(/\n/g,' ').slice(0,360));
// hesap
await p.click('.mnav [data-route=m-hesap]');await p.waitForTimeout(100);await p.fill('#mk-mail','selin.yeni@ornek.test');console.log('save dis',await p.locator('#mk-save').isDisabled());await p.click('#mk-save');console.log('mail h',await p.locator('#mk-mail-h').innerText());
console.log('docs',(await p.locator('#mk-docs').innerText()).replace(/\n/g,' ').slice(0,300));await p.screenshot({path:'m7.png'});
// guard + geri
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(100);console.log('guard',await vis());
await p.click('#m-role [data-role=admin]');await p.waitForTimeout(150);console.log('admin',await vis(),'app',await p.evaluate(()=>!document.querySelector('.app').hidden),'mshell hidden',await p.evaluate(()=>document.getElementById('mshell').hidden));
// yönetici tarafı: Selin profili rez sayısı
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(100);
// 400px koyu
const m=await mk(400,'dark');await m.evaluate(()=>location.hash='#m-dersler');await m.waitForTimeout(150);
for(const h of ['m-dersler','m-rez','m-haklarim','m-ozel','m-hesap']){await m.evaluate(h=>location.hash='#'+h,h);await m.waitForTimeout(80);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}
await m.evaluate(()=>location.hash='#m-dersler');await m.waitForTimeout(80);await m.screenshot({path:'m8.png'});
await m.click('#md-list [data-a=cancel]');await m.screenshot({path:'m9.png'});
// duplicate ids
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup ids',dup);
console.log('ERR',errs);await b.close()})();
