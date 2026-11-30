const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const T=i=>p.evaluate(i=>document.getElementById(i).textContent.trim(),i);
await go('#belgeler');
await p.click('[data-bt=cat]');console.log('cat rows',await p.evaluate(()=>document.querySelectorAll('#bd-cat tr').length),await T('bd-cat-count'));
// dijital belge
await p.click('#bd-add');await p.fill('#bd-ad','Etkinlik katılım onayı');await p.click('#bd-kind [data-v=txt]');
console.log('txt vis',await p.evaluate(()=>!document.getElementById('bd-txt-w').hidden&&document.getElementById('bd-file-w').hidden));
await p.check('#bd-need input[value="Etkinlik kaydı"]');console.log('show dis (no text)',await p.evaluate(()=>document.getElementById('bd-show').disabled));
await p.fill('#bd-txt','Etkinlik sırasında fotoğraf çekilebilir, kabul ediyorum.');console.log('show dis',await p.evaluate(()=>document.getElementById('bd-show').disabled));
await p.click('#bd-show');await p.check('#bd-ok');await p.click('#bd-pub');await p.waitForTimeout(300);
await p.click('[data-bt=docs]');console.log('badge Dijital',await p.evaluate(()=>/Dijital/.test(document.getElementById('bd-body').textContent)));
// katalog: taslak yayınla
await p.click('[data-bt=cat]');await p.click('#bd-cat tr[data-code="member.event_terms"]');await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('event_terms',await p.evaluate(()=>window.__SH.catGet('member.event_terms').st));
// geçersiz kıl instructor.agreement
await p.evaluate(()=>{});
await p.click('[data-bt=cat]');await p.click('#bd-cat tr[data-code="instructor.agreement"]');
console.log('has x btns',await p.evaluate(()=>document.querySelectorAll('.bc-x').length));
await p.click('.bc-x:nth-of-type(2)').catch(async()=>{await p.evaluate(()=>document.querySelectorAll('.bc-x')[1].click())});await p.waitForTimeout(200);
console.log('agr st',await p.evaluate(()=>window.__SH.catGet('instructor.agreement').st),'dlg closed',await p.evaluate(()=>document.getElementById('tm-dlg').hidden),'leftover x',await p.evaluate(()=>document.querySelectorAll('.bc-x').length));
console.log('agrAcc',JSON.stringify(await p.evaluate(()=>window.__SH.agrAcc('Elif K.'))));
// geri yayınlama: kaldırılan içerik salt okunur
await p.evaluate(()=>{});
// kabul akışı: taslak kaydet+yayınla yeni catalog durumu için test: member.privacy yeni taslak
await p.click('#bd-cat tr[data-code="member.privacy"]');await p.click('#tm-dok');console.log('privacy',JSON.stringify(await p.evaluate(()=>window.__SH.catGet('member.privacy')).st));
await p.click('#bd-cat tr[data-code="member.privacy"]');await p.click('#tm-dok');console.log('privacy2',await p.evaluate(()=>window.__SH.catGet('member.privacy').rev+window.__SH.catGet('member.privacy').st));
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
