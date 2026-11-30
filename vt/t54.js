const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const [W,cs] of [[1280,'light'],[1280,'dark'],[400,'light']]){
const p=await (await b.newContext({viewport:{width:W,height:900},colorScheme:cs})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html#o-organizasyonlar');await p.waitForTimeout(400);
const txt=()=>p.evaluate(()=>document.body.innerText);const dlg=()=>p.evaluate(()=>{const d=document.getElementById('tm-dlg');return d&&!d.hidden?d.innerText:''});
const ov=()=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
await p.click('[data-od="1"]');console.log(W,cs,'detail',(await txt()).includes('Askıya al'),'overflow',await ov());
if(W!==1280||cs!=='light')continue;
await p.click('#op-su');await p.fill('#op-pw','secret1');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('dis',await p.evaluate(()=>document.getElementById('tm-dok').disabled));await p.fill('#op-sw','Şüpheli ödeme');await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('askıda',(await txt()).includes('Askı')&&(await txt()).includes('Şüpheli ödeme'));
await p.click('#op-back');await p.waitForTimeout(300);console.log('bar',await p.evaluate(()=>{const b=document.getElementById('org-bar');return b&&!b.hidden&&b.innerText.includes('askıya alındı')}));
await p.evaluate(()=>location.hash='#ayarlar');await p.waitForTimeout(250);await p.click('[data-stab=org]');console.log('close disabled',await p.evaluate(()=>document.getElementById('org-cl').disabled));
await p.evaluate(()=>location.hash='#o-organizasyonlar');await p.waitForTimeout(300);
await p.selectOption('#op-w','d');await p.click('#op-un');console.log('destek unsusp ok',(await dlg()).includes('Askı kaldırılsın'));await p.evaluate(()=>document.getElementById('tm-dcancel').click());
await p.selectOption('#op-w','p');await p.click('#op-un');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('geri',(await txt()).includes('Askıya al'),await p.evaluate(()=>document.getElementById('org-bar')&&document.getElementById('org-bar').hidden));
await p.click('#op-dback');await p.click('[data-od="2"]');await p.click('[data-gr="2"]');await p.fill('#op-gw','x');await p.click('#tm-dok');await p.waitForTimeout(150);console.log('grace in detail',(await txt()).includes('ek süre'));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
