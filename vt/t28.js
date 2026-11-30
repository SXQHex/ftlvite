const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n').slice(1,4).join('|')));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(150);
console.log('rows',await p.locator('#st-body tr').count(),'selin',await p.locator('#st-body tr:has-text("Selin Aksoy")').count(),'foot',(await t('[data-view=uyeler] .card-f >> nth=0')).slice(0,60));
// kopya profilini aç
await p.locator('#st-body tr:has-text("Cem Demir")').nth(1).click();await p.waitForTimeout(100);await p.click('text=Profili aç');await p.waitForTimeout(200);console.log('profile',(await p.locator('[data-view=uye] h1').innerText()));
// davet
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(100);await p.click('#st-add');await p.fill('#s-eposta','yeni.uye@ornek.test');await p.click('#s2-save');await p.waitForTimeout(100);
console.log('invite row',await p.locator('#st-body tr:has-text("Yeni Uye")').count(),'foot',(await t('[data-view=uyeler] .card-f >> nth=0')).slice(0,60));
await p.click('#st-add');await p.fill('#s-eposta','yeni.uye@ornek.test');await p.click('#s2-save');console.log('toast dup',await p.locator('#toast').innerText());
await p.locator('#st-body tr:has-text("Yeni Uye")').first().click();await p.waitForTimeout(100);console.log('panel',(await t('[data-view=uyeler] aside, #st-panel')).slice(0,120));
// birleştir
await p.evaluate(()=>location.hash='#uye-birlestir');await p.waitForTimeout(150);
await p.fill('#mg-why','Aynı kişi');await p.check('#mg-ok');console.log('go dis',await p.locator('#mg-go').isDisabled());await p.click('#mg-go');await p.waitForTimeout(100);console.log('res',(await p.locator('#mg-detail').innerText()).slice(0,120));
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(150);console.log('after merge Selin rows',await p.locator('#st-body tr:has-text("Selin Aksoy")').count(),'Cem rows',await p.locator('#st-body tr:has-text("Cem Demir")').count());
// içe aktarma
const n0=await p.evaluate(()=>window.__SH.stu().length);
await p.click('#st-imp');await p.click('#im-s');await p.check('#im-ack').catch(()=>{});await p.click('#io-ok');await p.waitForTimeout(1800);console.log('done',(await t('#io-b')).slice(0,100));await p.click('#io-cancel');
console.log('stu',n0,'->',await p.evaluate(()=>window.__SH.stu().length));
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(100);console.log('foot',(await t('[data-view=uyeler] .card-f >> nth=0')).slice(0,60));
// ctrl K, denetim
await p.evaluate(()=>location.hash='#denetim');await p.waitForTimeout(150);console.log((await p.locator('#dn-body tr').allInnerTexts()).slice(0,4).map(x=>x.replace(/\s+/g,' ').slice(0,90)).join('\n'));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
