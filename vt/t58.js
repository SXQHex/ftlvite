const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const W of [1280,400]){
const p=await (await b.newContext({viewport:{width:W,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html#ayarlar');await p.waitForTimeout(300);
const txt=()=>p.evaluate(()=>document.body.innerText);
await p.click('[data-stab=plan]');await p.click('#ay-pl-cancel');await p.click('#pl-ok');await p.waitForTimeout(150);
await p.click('#ay-pl-end');await p.waitForTimeout(150);
console.log(W,'ro',await p.evaluate(()=>document.body.hasAttribute('data-ro')&&!document.getElementById('ro-bar').hidden),'note',(await txt()).includes('panel salt okunur'),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
if(W===400)continue;
await p.evaluate(()=>location.hash='#program');await p.waitForTimeout(250);console.log('bar persists',await p.evaluate(()=>!document.getElementById('ro-bar').hidden));
await p.evaluate(()=>location.hash='#ayarlar');await p.click('#ro-go');await p.waitForTimeout(200);
console.log('plan tab',await p.evaluate(()=>document.querySelector('[data-stab=plan]').getAttribute('aria-selected')));
await p.click('#ay-pl-restart');await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('restarted',await p.evaluate(()=>!document.body.hasAttribute('data-ro')&&document.getElementById('ro-bar').hidden),(await txt()).includes('Abonelik etkin'));
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
