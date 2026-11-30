const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
fs.writeFileSync('/tmp/inv-test.pdf','%PDF-1.4 test');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const dis=()=>p.evaluate(()=>document.getElementById('tm-dok').disabled);
const close=async()=>{await p.evaluate(()=>document.getElementById('tm-dcancel').click());await p.waitForTimeout(100)};
// Plan listesi: mevcut yayınlı
await go('#ayarlar');await p.click('[data-stab=plan]');console.log('plan inv',await p.evaluate(()=>document.querySelectorAll('#ay-pl-inv li').length),await p.evaluate(()=>/RD-2026-0114/.test(document.getElementById('ay-pl-inv').textContent)));
// operatör
await go('#ayarlar');await p.click('[data-stab=org]');await p.click('#org-op');await p.waitForTimeout(300);
console.log('queue',await p.evaluate(()=>document.querySelectorAll('#op-queue li[data-x],#op-queue li').length));
await p.click('[data-od="1"]');console.log('inv list',await p.evaluate(()=>document.querySelectorAll('#op-ivl li').length));
await p.click('#op-ivu');console.log('dis0',await dis());
await p.fill('#op-in','RD-2026-0114');await p.setInputFiles('#op-if','/tmp/inv-test.pdf');console.log('dup dis',await dis(),await p.evaluate(()=>document.getElementById('op-ier').textContent.trim()));
await p.fill('#op-in','RD-2026-0130');console.log('ok dis',await dis());await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('draft row',await p.evaluate(()=>/RD-2026-0130/.test(document.getElementById('op-ivl').textContent)&&/Yüklendi, yayınlanmadı/.test(document.getElementById('op-ivl').textContent)),'customer sees',await p.evaluate(()=>window.__SH.invOf(1).length));
await p.click('[data-ip]');await p.click('#tm-dok');await p.waitForTimeout(200);console.log('pub',await p.evaluate(()=>window.__SH.invOf(1).length));
// destek yetkisiz
await p.selectOption('#op-w','d');await p.click('[data-od="1"]').catch(()=>{});await p.click('#op-ivu');console.log('deny',await p.evaluate(()=>document.getElementById('tm-dt').textContent));await close();await p.selectOption('#op-w','p');
// kuyruktan org oluştur
await p.click('#op-dback').catch(()=>{});await p.click('[data-ot=org]');await p.click('[data-su="1"]');await p.waitForTimeout(300);
console.log('prefill',await p.inputValue('#op-n'),await p.inputValue('#op-e'),await p.evaluate(()=>document.getElementById('op-ah').textContent),'dis',await dis());await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('queue after',await p.evaluate(()=>document.getElementById('op-queue').textContent.includes('Kaya Dans')),await p.evaluate(()=>/Kaya Dans Atölyesi/.test(document.body.innerText)));
// elle
await p.click('#op-new');await p.fill('#op-n','Elle Stüdyo');await p.fill('#op-e','x@y.co');console.log('hint',await p.evaluate(()=>document.getElementById('op-ah').textContent));await close();
// müşteri planı
await p.click('#op-back');await go('#ayarlar');await p.click('[data-stab=plan]');console.log('plan inv after',await p.evaluate(()=>document.querySelectorAll('#ay-pl-inv li').length));
console.log('overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
