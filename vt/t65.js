const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
// slug
await go('#ayarlar');await p.click('[data-stab=yayin]');await p.fill('#ay-py-slug','yeni-adres');
console.log('hint',await p.evaluate(()=>document.getElementById('ay-py-slug-h').textContent));
await p.uncheck('#ay-py-on').catch(()=>{});await p.fill('#ay-py-slug','yeni-adres2');
console.log('hint off',await p.evaluate(()=>document.getElementById('ay-py-slug-h').textContent));
// public
await p.evaluate(()=>window.__SH.roleTo('pub'));await go('#p-takvim');
console.log('btns',await p.evaluate(()=>document.querySelectorAll('[data-pev]').length),'on?',await p.evaluate(()=>window.__SH.pubCfg().on));
await p.click('[data-pev]');await p.click('[data-pevf] button[type=submit]');
console.log('err',await p.evaluate(()=>document.querySelector('.pf-e[id^=pe-e]').textContent));
const id=await p.evaluate(()=>document.querySelector('[data-pevf]').getAttribute('data-pevf'));
await p.fill('#pe-n-'+id,'Ada Yılmaz');await p.fill('#pe-c-'+id,'ada.yilmaz@ornek.test');await p.check('#pe-o-'+id);await p.click('[data-pevf] button[type=submit]');
console.log('done',(await p.evaluate(()=>document.querySelector('#pt-ev .mnote').innerText)).slice(0,60));
await p.evaluate(()=>window.__SH.roleTo('admin'));await go('#adaylar');await p.click('[data-lt=apps]');
console.log('app listed',(await p.evaluate(()=>document.body.innerText)).includes('Ada Yılmaz'));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
