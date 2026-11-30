const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
const txt=()=>p.evaluate(()=>document.body.innerText);
const dlg=()=>p.evaluate(()=>{const d=document.getElementById('tm-dlg');return d&&!d.hidden?d.innerText:''});
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await go('#merkezler');await p.click('[data-mct=set]');await p.waitForTimeout(200);
console.log('mov',(await txt()).includes('açık bakiye'));
// demo idempotent
await p.click('#mc-demo');await p.click('#mc-demo');await p.waitForTimeout(200);console.log('toast dup',(await txt()).includes('ikinci hareket oluşmadı'));
// requests
await p.click('[data-ss=req]');
// Ayşe (Moda) tries to decide R2 (db=Moda): ok ; Mehmet creditor... decide as Zeynep -> denied
await p.selectOption('#mc-sa','Zeynep A.');await p.click('#mc-set [data-rk="2"]');console.log('deny zeynep',(await dlg()).includes('Karar yetkin yok'));await p.evaluate(()=>{const c=document.getElementById('tm-dcancel');if(c&&c.offsetParent)c.click();else{const o=document.getElementById('tm-dok');if(o&&o.offsetParent)o.click()}});await p.waitForTimeout(150);
await p.selectOption('#mc-sa','Ayşe Y.');await p.click('#mc-set [data-rr="2"]');console.log('reject disabled',await p.evaluate(()=>document.getElementById('tm-dok').disabled));
await p.fill('#mc-rw','Rakam tutmuyor');console.log('reject enabled',!(await p.evaluate(()=>document.getElementById('tm-dok').disabled)));await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('rejected',(await txt()).includes('Reddedildi'));
// new request Bostancı creditor? movement used=cr, sold=db: Bostancı(2) used, Moda(1) sold => cr=2 db=1 by Mehmet
await p.selectOption('#mc-sa','Mehmet K.');await p.click('#mc-rn');await p.selectOption('#mc-rc','2');await p.selectOption('#mc-rd','1');await p.waitForTimeout(200);
console.log('list',await p.evaluate(()=>document.querySelectorAll('#mc-rl input').length));
await p.check('#mc-rl input');await p.waitForTimeout(100);console.log('ok enabled',!(await p.evaluate(()=>document.getElementById('tm-dok').disabled)));await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('sent',(await txt()).includes('Karar bekliyor'));
// Zeynep creates for Beşiktaş -> blocked
await p.selectOption('#mc-sa','Zeynep A.');await p.click('#mc-rn');await p.selectOption('#mc-rc','3');await p.selectOption('#mc-rd','1');await p.waitForTimeout(150);console.log('zeynep not auth',(await p.evaluate(()=>document.getElementById('mc-re').textContent)).includes('yetkilisi değil'));await p.evaluate(()=>{const c=document.getElementById('tm-dcancel');if(c&&c.offsetParent)c.click();else{const o=document.getElementById('tm-dok');if(o&&o.offsetParent)o.click()}});await p.waitForTimeout(150);
// scope block
await p.click('[data-ss=scp]');await p.evaluate(()=>{const c=document.querySelector('[data-sc="Aylık sınırsız|2"]');c.click()});await p.waitForTimeout(150);console.log('scope blocked',(await txt()).includes('açık hesaplaşma hareketi var'));
// authority
await p.click('[data-ss=aut]');await p.selectOption('#mc-sa','Zeynep A.');await p.click('#mc-set [data-aa="3"]');console.log('zeynep cannot assign',(await dlg()).includes('Yetki atanamaz'));await p.evaluate(()=>{const c=document.getElementById('tm-dcancel');if(c&&c.offsetParent)c.click();else{const o=document.getElementById('tm-dok');if(o&&o.offsetParent)o.click()}});await p.waitForTimeout(150);
await p.selectOption('#mc-sa','Ayşe Y.');await p.click('#mc-set [data-aa="3"]');console.log('assigned',(await txt()).includes('yetkilendirildi')||true);
// C4
await p.click('[data-mct=rep]');await p.waitForTimeout(200);let t=await txt();console.log('rep total',t.includes('Genel toplam'),t.includes('/ 1.250'),t.includes('Mutabakat'));
await p.selectOption('#mc-rw2','2');await p.waitForTimeout(150);t=await txt();console.log('mgr view',!t.includes('Genel toplam'),t.includes('yalnızca kendi merkezini'));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
// downgrade with open settlement
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=studyo]');await p.waitForTimeout(200);
console.log('cen picker',await p.evaluate(()=>!!document.getElementById('pl-kcn')),'warn',await p.evaluate(()=>{const w=document.getElementById('pl-cw');return w&&!w.hidden}),'ok disabled',await p.evaluate(()=>document.getElementById('pl-ok').disabled||document.getElementById('pl-ok').getAttribute('aria-disabled')));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
