const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const st=(n)=>p.evaluate((n)=>window.__SH.stu().filter(s=>s.n===n).map(s=>s.debt+'/'+s.pay.length)[0],n);
console.log('kerem',await st('Kerem Zorlu'),'derya',await st('Derya Sönmez'));
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(150);
await p.click('#fn-add');await p.selectOption('#fn-uye',{label:/Kerem/}.source?undefined:undefined).catch(()=>{});
const opts=await p.locator('#fn-uye option').allInnerTexts();console.log(opts.slice(0,12));
const val=await p.evaluate(()=>[...document.querySelectorAll('#fn-uye option')].filter(o=>/Kerem/.test(o.textContent))[0]?.value);
await p.selectOption('#fn-uye',val);console.log('amt',await p.inputValue('#fn-amt'));await p.click('#fn-save');await p.waitForTimeout(150);
console.log('kerem after',await st('Kerem Zorlu'));
await p.evaluate(()=>location.hash='#gelen-kutusu');await p.waitForTimeout(150);
const tk=await p.locator('.ib-row:has-text("Kerem Zorlu")').allInnerTexts();console.log(tk.map(x=>x.replace(/\s+/g,' ').slice(0,100)));
// üye paneli -> finans
await p.evaluate(()=>{const m=window.__SH.stu().filter(s=>s.debt>0&&s.on)[0];window.__SH.selectMember(m.id);location.hash='#uyeler'});await p.waitForTimeout(200);
console.log('dbg who',await p.evaluate(()=>window.__SH.stu().filter(s=>s.debt>0&&s.on).map(s=>s.n+':'+s.debt)));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
