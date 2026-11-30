const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=plan]');await p.waitForTimeout(100);
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.click('#ay-plan');console.log('opts',await p.locator('#pl-b .opt').allInnerTexts());console.log('dis',await p.locator('input[name=pl-p]').evaluateAll(a=>a.map(x=>x.disabled)),'ok dis',await p.locator('#pl-ok').isDisabled());
await p.check('input[value=isletme]');console.log('eff',await t('#pl-eff'));await p.screenshot({path:'a1.png'});await p.click('#pl-ok');console.log('up',await t('#ay-pl-badge'),await t('#ay-pl-mem'),await t('#ay-pl-adm'),await t('#ay-pl-st'));
await p.click('#ay-plan');await p.check('input[value=studyo]');await p.evaluate(()=>{window.__SH.settleOpen=()=>0});await p.waitForTimeout(100);await p.selectOption('#pl-kcn','Moda Merkez');console.log('down',await t('#pl-eff'));await p.click('#pl-ok');console.log('note',await t('#ay-pl-note'),'|',await t('#ay-pl-st'));
await p.click('#ay-pl-undo');console.log('undo',await t('#ay-pl-note'));
await p.click('#ay-pl-cardb');await p.fill('#pc-n','4111 1111 1111 1234');await p.fill('#pc-e','01/25');console.log('dis exp old',await p.locator('#pl-ok').isDisabled());await p.fill('#pc-e','11/29');await p.fill('#pc-c','123');await p.click('#pl-ok');console.log('card',await t('#ay-pl-card'));
await p.click('#ay-pl-cancel');await p.click('#pl-ok');console.log('cancel',await t('#ay-pl-note'),await t('#ay-pl-cs'));await p.screenshot({path:'a2.png'});
await p.click('#ay-pl-undo');console.log('restored',await t('#ay-pl-cs'));
await p.click('[data-inv="0"]');
console.log('hist',(await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-spanel=gecmis] li, #ay-hist li')];return e.slice(0,4).map(x=>x.innerText.replace(/\s+/g,' ').slice(0,90))})));
const m=await mk(400,'dark');await m.evaluate(()=>location.hash='#ayarlar');await m.click('[data-stab=plan]');await m.click('#ay-plan');console.log('400',await m.evaluate(()=>document.documentElement.scrollWidth));await m.screenshot({path:'a3.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
