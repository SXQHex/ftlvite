const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const W of [1280,400]){
const p=await (await b.newContext({viewport:{width:W,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html#ayarlar');await p.waitForTimeout(300);
await p.click('[data-stab=plan]');console.log(W,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
if(W===400)continue;
await p.click('#ay-bl-edit');await p.fill('#bl-n','123');console.log('err',await p.evaluate(()=>document.getElementById('bl-e').innerText),await p.evaluate(()=>document.getElementById('tm-dok').disabled));
await p.fill('#bl-n','12345678901');await p.fill('#bl-t','Yeni Unvan A.Ş.');console.log('ok enabled',!(await p.evaluate(()=>document.getElementById('tm-dok').disabled)));await p.click('#tm-dok');await p.waitForTimeout(150);
console.log('list',await p.evaluate(()=>document.getElementById('ay-bl').innerText.replace(/\s+/g,' ')));
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
