const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
for(const [W,cs] of [[1280,'light'],[1280,'dark'],[400,'light']]){
const p=await (await b.newContext({viewport:{width:W,height:900},colorScheme:cs})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
await p.evaluate(()=>window.__SH.roleTo('uye'));await go('#m-dersler');
console.log(W,cs,'bell',await p.evaluate(()=>{const n=document.getElementById('m-bell-n');return n.hidden?'hidden':n.textContent}));
await p.click('#m-bell');await p.waitForTimeout(250);console.log('items',await p.evaluate(()=>document.querySelectorAll('#mb-list li').length),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1));
if(W===1280&&cs==='light'){await p.click('#mb-all');console.log('after read',await p.evaluate(()=>document.getElementById('m-bell-n').hidden));
 console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));}
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
