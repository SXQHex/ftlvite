const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:1280,height:900}});const p=await ctx.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const body=()=>p.evaluate(()=>document.body.innerText);
await go('#paketler');console.log('pk kpi',(await p.evaluate(()=>document.getElementById('pk-kpi').innerText)).replace(/\n/g,' '));
console.log('sold',await p.evaluate(()=>['8 derslik paket','12 derslik paket','Aylık sınırsız','Deneme dersi'].map(n=>window.__SH.finSold(n)+'/'+window.__SH.pkgAct(n)).join(' ')));
// audit
const before=await p.evaluate(()=>0);
await p.evaluate(()=>window.__SH.audit('Paketler','x','y','ok',''));
await go('#denetim');console.log('denetim has Paketler',(await body()).includes('Paketler'));
// zoom
await go('#hesap');await p.selectOption('#f-ol','125');
console.log('fs',await p.evaluate(()=>document.documentElement.style.fontSize+'|'+document.documentElement.style.zoom));
for(const h of ['#panel','#uyeler','#program','#finans']){await go(h);console.log(h,'ovf',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));}
await p.selectOption('#f-ol','100').catch(()=>{});await go('#hesap');await p.selectOption('#f-ol','100');await p.setViewportSize({width:400,height:800});await go('#uyeler');console.log('400 ovf',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
