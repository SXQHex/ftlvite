const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());p.setDefaultTimeout(6000);await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const txt=()=>p.evaluate(()=>document.body.innerText);
const adm=async()=>{await p.evaluate(()=>window.__SH.roleTo('admin'));await go('#talepler')};const mem=async()=>{await p.evaluate(()=>window.__SH.roleTo('uye'));await go('#m-ozel')};
await mem();console.log('member seed',(await p.evaluate(()=>document.getElementById('mo-list').innerText.replace(/\s+/g,' ').slice(0,200))));
await p.click('#mo-new');await p.selectOption('#mq-c','Deniz Yalçın').catch(()=>{});await p.fill('#mq-d','2026-11-12');await p.fill('#mq-t','14:00');await p.waitForTimeout(150);
console.log('err',await p.evaluate(()=>document.getElementById('mq-e').textContent),'ok dis',await p.evaluate(()=>document.getElementById('m-sh-ok').disabled));
await p.click('#m-sh-ok');await p.waitForTimeout(200);console.log('member has wait',(await p.evaluate(()=>document.getElementById('mo-list').innerText)).includes('14:00'));
await adm();await p.click('#tl-filter [data-f=pend]').catch(()=>{});console.log('admin sees',(await txt()).includes('Çar 12 Kas')||(await txt()).includes('Per 12 Kas'));
// admin proposes alternative for new request
const row=p.locator('#tl-body tr',{hasText:'Selin Aksoy'}).filter({hasText:'14:00'});await row.click();await p.waitForTimeout(200);
console.log('sheet',await p.evaluate(()=>document.getElementById('tl-sheet')?document.getElementById('tl-sheet').innerText.slice(0,80):'none'));
await p.click('#tl-alt');await p.waitForTimeout(150);await p.fill('#tl-ad','2026-11-12');await p.selectOption('#tl-at',{index:6});await p.click('#tl-send');await p.waitForTimeout(200);
await mem();console.log('member alt',(await p.evaluate(()=>document.getElementById('mo-list').innerText)).includes('Alternatif önerildi'));
await p.locator('#mo-list li',{hasText:'14:00'}).locator('[data-a=racc]').click();await p.click('#m-sh-ok');await p.waitForTimeout(200);
await adm();await p.click('#tl-filter [data-f=done]').catch(()=>{});console.log('DONE LIST',(await p.evaluate(()=>document.getElementById('tl-body').innerText.replace(/\s+/g,' '))).slice(0,500));console.log('admin ok',(await p.evaluate(()=>document.getElementById('tl-body').innerText)).includes('15:00'));
// withdraw seed R1 from member
await mem();await p.locator('#mo-list li',{hasText:'16:00'}).locator('[data-a=rwd]').click();await p.click('#m-sh-ok');await p.waitForTimeout(200);
await adm();await p.click('#tl-filter [data-f=done]').catch(()=>{});console.log('admin wd',(await p.evaluate(()=>document.getElementById('tl-body').innerText)).includes('Geri çekildi'));
// admin reject seed R8 alt? use R3 unrelated; approve R1 gone. Reject path for new request
await mem();await p.click('#mo-new');await p.fill('#mq-d','2026-11-13');await p.fill('#mq-t','11:00');await p.click('#m-sh-ok');await p.waitForTimeout(200);
await adm();await p.click('#tl-filter [data-f=pend]').catch(()=>{});await p.locator('#tl-body tr',{hasText:'Selin Aksoy'}).filter({hasText:'11:00'}).click();await p.click('#tl-reject');await p.fill('#tl-why','Eğitmen izinli');await p.click('#tl-send');await p.waitForTimeout(200);
await mem();console.log('member rejected',(await p.evaluate(()=>document.getElementById('mo-list').innerText)).includes('Stüdyo reddetti'));
console.log('dup ids',await p.evaluate(()=>{const m={};document.querySelectorAll('[id]').forEach(e=>m[e.id]=(m[e.id]||0)+1);return Object.keys(m).filter(k=>m[k]>1)}));
console.log('ERRS',errs.join('|')||'none');await b.close()})();
