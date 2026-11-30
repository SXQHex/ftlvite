const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const W of [1280,400]){
const p=await (await b.newContext({viewport:{width:W,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await go('#merkezler');
for(const t of ['set','rep'])for(const sb of (t==='set'?['mov','req','scp','aut']:[''])){await p.click('[data-mct='+t+']');if(sb)await p.click('[data-ss='+sb+']');await p.waitForTimeout(100);
 console.log(W,t,sb,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));}
if(W===1280){
await p.evaluate(()=>{window.__SH.settleOpen=()=>0});
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=studyo]');await p.waitForTimeout(200);
console.log('ok before pick',await p.evaluate(()=>document.getElementById('pl-ok').disabled));
await p.selectOption('#pl-kcn','Bostancı Şube');await p.waitForTimeout(200);console.log('ok after pick',await p.evaluate(()=>document.getElementById('pl-ok').disabled));
await p.click('#pl-ok');await p.waitForTimeout(300);
console.log('pend note',(await p.evaluate(()=>document.body.innerText)).includes('Tutulacak merkez: Bostancı Şube'));
await p.click('#ay-pl-now');await p.waitForTimeout(300);
console.log('centers',JSON.stringify(await p.evaluate(()=>window.__SH.centers().map(c=>[c.n,c.on,!!c.arch]))));
}}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
