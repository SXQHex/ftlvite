const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const W of [1280,400]){
const p=await (await b.newContext({viewport:{width:W,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
const txt=()=>p.evaluate(()=>document.body.innerText);const dlg=()=>p.evaluate(()=>{const d=document.getElementById('tm-dlg');return d&&!d.hidden?d.innerText:''});
const ok=()=>p.evaluate(()=>document.getElementById('tm-dok').disabled);
const close=async()=>{await p.evaluate(()=>document.getElementById('tm-dcancel').click());await p.waitForTimeout(100)};
await go('#ayarlar');await p.click('[data-stab=org]');await p.waitForTimeout(200);
console.log(W,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
if(W===400)continue;
// non-owner denied
await p.selectOption('#org-a','Mehmet K.');await p.click('#org-tn');console.log('deny OM',(await dlg()).includes('Sahip değil'));await close();
await p.selectOption('#org-a','Ayşe Y.');
// transfer: fresh auth
await p.click('#org-tn');console.log('pw ask',(await dlg()).includes('Parola'));await p.fill('#org-pw','secret1');await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('xfer form',(await dlg()).includes('Yeni Sahip'),'dis',await ok());
await p.selectOption('#org-to','Mehmet K.');await p.fill('#org-nm','Ritim Dans Stüdyosu');console.log('en',!(await ok()));await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('pending',(await txt()).includes('kabul bekleniyor'));
await p.click('#org-ta');console.log('new owner',(await txt()).includes('Mehmet K.')&&!(await txt()).includes('Sahipliği devret')===false);
console.log('actor',await p.evaluate(()=>document.getElementById('org-a').value));
// back to Mehmet owner. delete w/o export/close
await p.click('#org-dl');console.log('need export',(await dlg()).includes('Önce dışa aktar'));await close();
await p.click('#org-ep');await p.waitForTimeout(900);console.log('export ready',(await txt()).includes('ritim-export'));
await p.click('#org-dl');console.log('need close',(await dlg()).includes('Önce kapat'));await close();
// close
await p.click('#org-cl');await p.fill('#org-w','Sezon sonu');console.log('dis name',await ok());await p.fill('#org-nm','Ritim Dans Stüdyosu');await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('closed',(await txt()).includes('Organizasyon kapalı'),await p.evaluate(()=>!document.getElementById('org-bar').hidden));
// delete
await p.click('#org-dl');await p.fill('#org-pw','secret1');await p.click('#tm-dok');await p.waitForTimeout(150);await p.fill('#org-nm','Ritim Dans Stüdyosu');await p.click('#tm-dok');await p.waitForTimeout(2000);
console.log('partial',(await txt()).includes('Kısmen tamamlandı'),'not done',!(await txt()).includes('Tüm adımlar bitti'));
await p.click('#org-rt');console.log('retry',(await txt()).includes('Yeniden deneme bekliyor'));await p.click('#org-rs');console.log('done',(await txt()).includes('Tüm adımlar bitti'));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
await p.click('#org-rr');
// business open settlement blocks close
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
await p.click('[data-stab=org]');console.log('biz block',(await txt()).includes('açık hesaplaşma var'));
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
