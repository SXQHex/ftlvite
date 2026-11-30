const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#denetim');await p.waitForTimeout(150);
console.log('side',await t('[data-route=denetim] .count'),'st',await t('#dn-st'));console.log((await t('#dn-body')).slice(0,200));await p.screenshot({path:'d1.png'});
await p.selectOption('#dn-res','denied');console.log('denied',(await t('#dn-body')).slice(0,120));await p.selectOption('#dn-res','');
await p.selectOption('#dn-mod','Finans');console.log('fin rows',await p.locator('#dn-body tr').count());await p.selectOption('#dn-mod','');
await p.fill('#dn-q','zzz');console.log('empty',await t('#dn-body'));await p.fill('#dn-q','');
await p.click('#dn-per [data-p="1"]');console.log('today',await p.locator('#dn-body tr').count());await p.click('#dn-per [data-p="0"]');console.log('all',await t('#dn-st'));await p.click('#dn-more').catch(()=>{});
await p.click('#dn-body tr:has-text("Toplu bildirim")');console.log('detail',(await t('#dn-b')).slice(0,260));await p.screenshot({path:'d2.png'});await p.click('#dn-goop');await p.waitForTimeout(100);console.log('ops tab',await t('#dn-kpi'));
// işlemler
console.log('ops',(await t('#dn-ops')).slice(0,500));await p.screenshot({path:'d3.png'});
await p.click('[data-oa=retry][data-id="OP-2040"]');await p.waitForTimeout(4500);console.log('partial after',(await t('[data-opid="OP-2040"]')));
await p.click('[data-oa=retry][data-id="OP-2038"]');await p.waitForTimeout(100);console.log('dbl dis',await p.locator('[data-oa=retry][data-id="OP-2038"]').count());await p.waitForTimeout(4500);console.log('2038',await t('[data-opid="OP-2038"]'));
await p.click('[data-oa=pv]');console.log('pv',(await t('#dn-b')).slice(0,160));await p.click('#dn-ok');await p.waitForTimeout(5500);console.log('2041',await t('[data-opid="OP-2041"]'));
console.log('running 2037',await t('[data-opid="OP-2037"]'));
console.log('side now',await t('[data-route=denetim] .count').catch(()=>'hidden'));
await p.click('[data-dt=kayit]');await p.click('#dn-per [data-p="1"]');console.log('today log',(await t('#dn-body')).slice(0,200));
await p.click('#dn-exp');await p.waitForTimeout(100);console.log('exp',(await t('[data-opid="OP-2042"]')).slice(0,100),await t('#dn-n'));
const m=await mk(400,'dark');await m.evaluate(()=>location.hash='#denetim');await m.waitForTimeout(120);console.log('400 log',await m.evaluate(()=>document.documentElement.scrollWidth));await m.click('[data-dt=islem]');console.log('400 ops',await m.evaluate(()=>document.documentElement.scrollWidth));await m.screenshot({path:'d4.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
