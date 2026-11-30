const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};const txt=()=>p.evaluate(()=>document.body.innerText);
const st=()=>p.evaluate(()=>document.getElementById('ay-pl-st').textContent);
await go('#ayarlar');await p.click('[data-stab=plan]');console.log('st0',await st());
await p.click('#ay-pl-pay');console.log('dis',await p.evaluate(()=>document.getElementById('tm-dok').disabled));await p.fill('#ph-r','HV-90001');console.log('en',!(await p.evaluate(()=>document.getElementById('tm-dok').disabled)));await p.click('#tm-dok');await p.waitForTimeout(150);console.log('st1',await st());
await p.click('#ay-pl-pay');console.log('dup',(await p.evaluate(()=>document.getElementById('tm-dlg').innerText)).includes('zaten inceleniyor'));await p.evaluate(()=>document.getElementById('tm-dcancel').click());
await go('#o-odemeler');console.log('row',(await txt()).includes('HV-90001'));
await p.click('[data-pv="5"]');await p.click('#tm-dok');await p.waitForTimeout(150);await p.click('#op-back');await p.waitForTimeout(300);
await go('#ayarlar');await p.click('[data-stab=plan]');console.log('st2',await st());
// reject path
await p.click('#ay-pl-pay');await p.fill('#ph-r','HV-90002');await p.click('#tm-dok');await p.waitForTimeout(100);await go('#o-odemeler');await p.click('[data-pr="6"]');await p.fill('#op-w2','Tutar eşleşmedi');await p.click('#tm-dok');await p.click('#op-back');await p.waitForTimeout(300);await go('#ayarlar');await p.click('[data-stab=plan]');console.log('st3',await st());
// report vs finans
await go('#finans');const fin=await p.evaluate(()=>document.getElementById('fn-kpi').innerText.replace(/\s+/g,' '));console.log('fin',fin.slice(0,120));
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await go('#merkezler');await p.click('[data-mct=rep]');await p.waitForTimeout(200);const rep=await p.evaluate(()=>document.querySelector('#mc-rep table tbody tr').innerText.replace(/\s+/g,' '));console.log('rep',rep);
const tot=await p.evaluate(()=>window.__SH.finTotals());console.log('tot',JSON.stringify(tot));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
