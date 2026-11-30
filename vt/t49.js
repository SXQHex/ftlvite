const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const [W,cs] of [[1280,'light'],[1280,'dark'],[400,'light']]){
const p=await (await b.newContext({viewport:{width:W,height:900},colorScheme:cs})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
const txt=()=>p.evaluate(()=>document.body.innerText);const dlg=()=>p.evaluate(()=>{const d=document.getElementById('tm-dlg');return d&&!d.hidden?d.innerText:''});
const ok=()=>p.evaluate(()=>document.getElementById('tm-dok').disabled);const close=async()=>{await p.evaluate(()=>document.getElementById('tm-dcancel').click());await p.waitForTimeout(100)};
await go('#ayarlar');await p.click('[data-stab=org]');await p.click('#org-op');await p.waitForTimeout(300);
console.log(W,cs,'op shell',await p.evaluate(()=>!document.getElementById('opshell').hidden&&document.querySelector('.app').hidden));
for(const t of ['org','pay','own']){await p.click('[data-ot='+t+']');console.log(W,t,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));}
if(W===1280&&cs==='light'){
await p.click('[data-ot=pay]');
await p.click('[data-pv="1"]');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('verified',(await txt()).includes('Mavi Salsa dönemi')||(await txt()).includes('Doğrulandı'));
await p.click('[data-ot=org]');console.log('mavi aktif',await p.evaluate(()=>[...document.querySelectorAll('tbody tr')].find(r=>r.innerText.includes('Mavi Salsa')).innerText.includes('Aktif')));
await p.click('[data-gr="4"]');console.log('grace dis',await ok());await p.fill('#op-gw','Havale yolda');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('ek süre',(await txt()).includes('Ek süre'));
await p.click('[data-gr="4"]');await p.selectOption('#op-d','14');await p.fill('#op-gw','x');await p.click('#tm-dok');await p.click('[data-gr="4"]');await p.selectOption('#op-d','7');await p.fill('#op-gw','y');await p.click('#tm-dok');await p.waitForTimeout(100);
await p.click('[data-gr="4"]');console.log('cap',(await dlg()).includes('Üst sınıra')||(await dlg()).includes('Gün'));await close();
await p.click('#op-new');await p.fill('#op-n','mavi salsa');await p.fill('#op-e','a@b.co');console.log('dup name dis',await ok());await p.fill('#op-n','Yeni Stüdyo');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('created',(await txt()).includes('Davet bekliyor'));
await p.click('[data-ot=own]');await p.click('[data-px="1"]');await p.fill('#op-pw','secret1');await p.click('#tm-dok');await p.waitForTimeout(100);await p.fill('#op-pr','Görev bitti');await p.click('#tm-dok');await p.waitForTimeout(100);
await p.click('[data-px="0"]');console.log('last owner',(await dlg()).includes('Son Platform sahibi'));await close();
await p.selectOption('#op-w','d');await p.click('[data-ot=own]');await p.click('#op-po-add');console.log('destek denied',(await dlg()).includes('Yetkin yok'));await close();
await p.selectOption('#op-w','x');console.log('403',(await txt()).includes('erişimin yok'));
await p.selectOption('#op-w','p');
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
await p.click('#op-back');await p.waitForTimeout(300);console.log('back',await p.evaluate(()=>!document.querySelector('.app').hidden&&document.getElementById('opshell').hidden));
}}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
