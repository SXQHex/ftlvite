const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const body=()=>p.evaluate(()=>document.body.innerText);
await p.evaluate(()=>window.__SH.roleTo('uye'));await go('#m-hesap');
console.log('editable',await p.evaluate(()=>!document.getElementById('mk-ad').readOnly));
await p.fill('#mk-ad','Selin');console.log('1 word dis',await p.evaluate(()=>document.getElementById('mk-save').disabled),await p.evaluate(()=>document.getElementById('mk-ad-h').textContent));
await p.fill('#mk-ad','Selin Arslan');console.log('en',!(await p.evaluate(()=>document.getElementById('mk-save').disabled)));await p.click('#mk-save');await p.waitForTimeout(250);
console.log('field',await p.evaluate(()=>document.getElementById('mk-ad').value));
await go('#m-dersler');console.log('member old gone',!(await body()).includes('Selin Aksoy'));
await p.evaluate(()=>window.__SH.roleTo('admin'));
for(const h of ['#uyeler','#finans','#talepler','#belgeler','#program','#gelen-kutusu','#denetim']){await go(h);const t=await body();console.log(h,'new',t.includes('Selin Arslan'),'old',t.includes('Selin Aksoy'));}
await go('#etkinlikler');await p.evaluate(()=>window.__SH.ev.open(2));await p.waitForTimeout(300);{const t=await body();console.log('etkinlik new',t.includes('Selin Arslan'),'old',t.includes('Selin Aksoy'));}
console.log('stu',await p.evaluate(()=>window.__SH.stu().filter(x=>x.a==='SA'||x.n.indexOf('Selin')>-1).map(x=>x.n+'/'+x.a).join(',')));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
