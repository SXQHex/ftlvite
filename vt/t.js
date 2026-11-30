const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,scheme){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:scheme,timezoneId:'Europe/Istanbul'});const p=await c.newPage();
p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push('CE '+m.text())});
await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');
const vis=async()=>p.evaluate(()=>[...document.querySelectorAll('.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
await p.click('#role-sw [data-role=egt]');console.log('view',await vis(),'nav',await p.evaluate(()=>[...document.querySelectorAll('#sidebar .sb-item')].filter(a=>a.offsetParent).map(a=>a.textContent.trim()).join('|')));
console.log('slots',await p.locator('#eb-list .slot').count(),await p.locator('#eb-next .slot').count(),await p.locator('#eb-kpi').innerText());
await p.screenshot({path:'s1.png'});
// yoklama
await p.click('#eb-list [data-open=f]');console.log('view',await vis());
console.log('go disabled',await p.locator('#es-go').isDisabled(),await p.locator('#es-sh').innerText().catch(()=>''));
await p.fill('#es-act','14:40');console.log('why shown',await p.locator('#es-why-w').isVisible(),'go dis',await p.locator('#es-go').isDisabled());
await p.fill('#es-why','Önceki ders uzadı');await p.click('#es-go');
console.log('list',await p.locator('#es-list li').count(),await p.locator('#es-sum').innerText(),'close dis',await p.locator('#es-close').isDisabled());
const n=await p.locator('#es-list li').count();for(let i=0;i<n;i++)await p.locator('#es-list li').nth(i).locator(i%4==3?'.no':'.ok').click();
console.log(await p.locator('#es-sum').innerText(),'close dis',await p.locator('#es-close').isDisabled());
await p.screenshot({path:'s2.png'});
await p.click('#es-close');await p.screenshot({path:'s3.png'});await p.click('#egt-dok');
console.log('closed',await p.locator('#es-badges').innerText(),await p.locator('#es-fix').isVisible());
await p.click('#es-fix');console.log('ok dis',await p.locator('#egt-dok').isDisabled());await p.fill('#egt-dwhy','Burak geldi');await p.click('#egt-dok');console.log(await p.locator('#es-hint').innerText());
// hakedis
await p.click('#sidebar [data-route=egt-hakedis]');console.log(await p.locator('#eh-kpi').innerText().then(t=>t.replace(/\n/g,' ')),'rows',await p.locator('#eh-lines tbody tr').count(),'yeni',await p.locator('#eh-lines .badge.solid').count());
await p.screenshot({path:'s4.png'});
await p.click('#sidebar [data-route=egt-program]');await p.screenshot({path:'s5.png'});
// guard
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(100);console.log('guard',await vis());
// admin geri: seans yoklamasi yansidi mi
await p.click('#role-sw [data-role=admin]');console.log('admin',await vis(),await p.locator('#att-badge').innerText());
await p.evaluate(()=>location.hash='#hakedis');await p.waitForTimeout(100);console.log('admin hk lines contain Yeni/live');
// 400px koyu
const m=await mk(400,'dark');await m.click('#role-sw [data-role=egt]').catch(async()=>{await m.evaluate(()=>location.hash='#egt-bugun')});
for(const h of ['egt-bugun','egt-program','egt-hakedis','egt-seans']){await m.evaluate(h=>location.hash='#'+h,h);await m.waitForTimeout(80);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}
await m.evaluate(()=>location.hash='#egt-bugun');await m.waitForTimeout(80);await m.screenshot({path:'s6.png'});
console.log('ERR',errs);await b.close()})();
