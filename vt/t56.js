const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
await go('#ayarlar');await p.evaluate(()=>{const f=document.getElementById('f-hb');f.value='0';f.dispatchEvent(new Event('change',{bubbles:true}))});
await go('#program');await p.evaluate(()=>{const o=Object.assign({},window.__SH.cal[0]);o.id='zz';o.d=6;o.s=600;o.t='Pazar demo';window.__SH.cal.push(o)});await go('#genel-bakis');await go('#program');await p.click('#cal-next');await p.waitForTimeout(200);
console.log('cols',await p.evaluate(()=>[...document.querySelectorAll('.cal-h')].map(h=>h.innerText.replace(/\s+/g,' ')).join('|')));
console.log('pw evs',await p.evaluate(()=>[...document.querySelectorAll('.cal-col[data-pw] .ev')].map(e=>e.className+'|'+e.innerText.replace(/\s+/g,' ').slice(0,30))));
const ev=p.locator('.cal-col[data-pw] .ev').first();
if(await ev.count()){
 console.log('has ro',await ev.evaluate(e=>e.classList.contains('ro')));
 const bb=await ev.boundingBox();await p.mouse.move(bb.x+20,bb.y+10);await p.mouse.down();await p.mouse.move(bb.x+20,bb.y+60,{steps:5});await p.mouse.up();await p.waitForTimeout(200);
 console.log('savebar',await p.evaluate(()=>{const s=document.getElementById('savebar');return s.hidden?'hidden':document.getElementById('sb-msg').textContent}));
 console.log('stay in pw col',await p.evaluate(()=>document.querySelectorAll('.cal-col[data-pw] .ev').length));
 // other-week items unaffected: first normal col events still in non-pw
 const ev2=p.locator('.cal-col[data-pw] .ev').first();await ev2.click();await p.waitForTimeout(300);console.log('sheet',await p.evaluate(()=>{const s=document.getElementById('oc-sheet');return s&&!s.hidden?s.innerText.replace(/\s+/g,' ').slice(0,160):'closed'}));
}
console.log('ERRS',errs.join('|')||'none');await b.close()})();
