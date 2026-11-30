const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');
for(const [h,q,v] of [['#uyeler','#st-search','uyeler'],['#paketler','#pk-search','paketler'],['#etkinlikler','#ev-q','etkinlikler']]){
 await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(150);
 const n0=await p.locator(`[data-view=${v}] tbody tr`).count();
 await p.fill(q,'zzzz');await p.waitForTimeout(100);
 console.log(h,'rows',n0,'empty',await p.locator(`[data-view=${v}] .empty-row`).count(),'icon',await p.locator(`[data-view=${v}] .empty-row svg`).count());
 if(h==='#uyeler')await p.screenshot({path:'e1.png'});
 await p.click(`[data-view=${v}] [data-clr]`);await p.waitForTimeout(100);
 console.log(' after clear',await p.locator(`[data-view=${v}] tbody tr`).count(),'val',await p.inputValue(q));
}
// finans: filtre seg
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(150);
const btns=await p.locator('#fn-filter button').allInnerTexts();console.log('fn seg',btns);
const q=await mk(400,'dark');await q.evaluate(()=>location.hash='#uyeler');await q.waitForTimeout(150);await q.fill('#st-search','zzzz');await q.waitForTimeout(100);console.log('400',await q.evaluate(()=>document.documentElement.scrollWidth));await q.screenshot({path:'e2.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
