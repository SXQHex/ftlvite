const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};const txt=()=>p.evaluate(()=>document.body.innerText);
// owner transfer -> Ekip
await go('#ayarlar');await p.click('[data-stab=org]');await p.click('#org-tn');await p.fill('#org-pw','secret1');await p.click('#tm-dok');await p.waitForTimeout(150);
await p.selectOption('#org-to','Mehmet K.');await p.fill('#org-nm','Ritim Dans Stüdyosu');await p.click('#tm-dok');await p.click('#org-ta');
await p.click('[data-stab=ekip]');console.log('ekip rows',await p.evaluate(()=>[...document.querySelectorAll('#tm-body tr')].map(r=>r.innerText.replace(/\s+/g,' ').slice(0,60))));
// closed read-only
await p.click('[data-stab=org]');await p.selectOption('#org-a','Mehmet K.');await p.click('#org-cl');await p.fill('#org-w','x');await p.fill('#org-nm','Ritim Dans Stüdyosu');await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('closed cls',await p.evaluate(()=>document.body.classList.contains('org-closed')));
await go('#uyeler');console.log('btn pe',await p.evaluate(()=>{const b=document.querySelector('[data-view=uyeler] .btn:not(.outline):not(.ghost)');return b?getComputedStyle(b).pointerEvents:'none-found'}));
await go('#ayarlar');await p.click('[data-stab=org]');await p.click('#org-ro');await p.click('#tm-dok');console.log('open cls',await p.evaluate(()=>document.body.classList.contains('org-closed')));
// operator audit
await go('#o-odemeler');await p.click('[data-pv="1"]');await p.click('#tm-dok');await p.click('#op-back');await p.waitForTimeout(300);await go('#denetim');console.log('audit has platform',(await txt()).includes('Platform: Selma O.'));
// archive badge + switcher
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await p.evaluate(()=>{window.__SH.settleOpen=()=>0});await p.click('#ay-plan');await p.check('input[value=studyo]');await p.selectOption('#pl-kcn','Bostancı Şube');await p.click('#pl-ok');await p.click('#ay-pl-now');await p.waitForTimeout(300);
await go('#merkezler');console.log('badge',(await txt()).includes('Arşiv (plan dışı)'));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
