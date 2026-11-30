const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#gelen-kutusu');await p.waitForTimeout(150);
const side=()=>p.locator('[data-route="gelen-kutusu"] .count').innerText();
console.log('start',await t('#ib-count'),'side',await side(),'rows',await p.locator('.ib-item').count());
await p.locator('[data-ck]').nth(0).check();await p.locator('[data-ck]').nth(1).check();
console.log('sel',await t('#ib-bt'),'bulk vis',await p.locator('#ib-bulk').isVisible());await p.screenshot({path:'g1.png'});
await p.click('[data-bk=arch]');console.log('arch',await t('#ib-undo-t'),await t('#ib-count'),'side',await side());
await p.click('#ib-filter [data-f=arch]');console.log('arch tab',await t('#ib-count'),await p.locator('.ib-item').count());
await p.click('#ib-undo-b');console.log('undo',await t('#ib-count'));await p.click('#ib-filter [data-f=all]');console.log('all',await t('#ib-count'));
await p.click('#ib-sa');console.log('selall',await t('#ib-bt'));
await p.click('[data-bk=del]');console.log('del',await t('#ib-undo-t'),await t('#ib-rows'));await p.screenshot({path:'g2.png'});
await p.click('#ib-undo-b');console.log('restored',await t('#ib-count'),'detail',(await t('#ib-detail')).slice(0,60));
// tek ileti: sil/arşivle detaydan
await p.locator('.ib-row').first().click();await p.click('#ib-arch');console.log('one arch',await t('#ib-undo-t'),await t('#ib-count'));
// shift aralık
await p.locator('[data-ck]').nth(0).check();await p.keyboard.down('Shift');await p.locator('[data-ck]').nth(3).click();await p.keyboard.up('Shift');console.log('range',await t('#ib-bt'));
await p.fill('#ib-search','zzzz');console.log('empty',(await t('#ib-rows')).slice(0,80));
const q=await mk(400,'dark');await q.evaluate(()=>location.hash='#gelen-kutusu');await q.waitForTimeout(150);await q.locator('[data-ck]').nth(0).check();console.log('400',await q.evaluate(()=>document.documentElement.scrollWidth));await q.screenshot({path:'g3.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
