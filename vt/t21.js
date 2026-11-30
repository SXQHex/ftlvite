const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#raporlar');await p.waitForTimeout(200);
console.log('kpi30',await t('#rp-kpi'));console.log('pk',await t('#rp-pk-sub'),'|',(await t('#rp-pk')).slice(-60));
await p.screenshot({path:'r1.png'});
await p.click('[data-r="90"]');console.log('kpi90',await t('#rp-kpi'));
await p.click('[data-r="x"]');console.log('custom',await t('#rp-kpi'));
await p.click('[data-rt=tahsilat]');console.log('tahsilat',await t('#rt-kpi'));
await p.click('[data-b=pk]');console.log('paket rows',(await t('#rt-body')).slice(-80));
// ödeme al sonrası tahsil edilen artar
const before=await t('#rt-kpi');
await p.evaluate(()=>{window.__SH.ev.open(2)});await p.waitForTimeout(150);await p.click('[data-rpay="Nehir Gür"]');await p.click('#ed-dok');await p.waitForTimeout(100);
await p.evaluate(()=>location.hash='#raporlar');await p.waitForTimeout(200);console.log('after',await t('#rt-kpi'));
const q=await mk(400,'dark');await q.evaluate(()=>location.hash='#raporlar');await q.waitForTimeout(200);console.log('400',await q.evaluate(()=>document.documentElement.scrollWidth));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
