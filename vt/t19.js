const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');await p.evaluate(()=>location.hash='#program');await p.waitForTimeout(300);
console.log('hash',await p.evaluate(()=>location.hash));
console.log('eve',await p.locator('#cal .ev.eve').allInnerTexts());
await p.evaluate(()=>{document.getElementById('cal-scroll').scrollTop=(18-8)*56});await p.screenshot({path:'b1.png'});
await p.locator('#cal .ev.eve').first().click();await p.waitForTimeout(200);console.log('after',await p.evaluate(()=>location.hash));
const q=await mk(400,'dark');await q.evaluate(()=>location.hash='#program');await q.waitForTimeout(300);console.log('400',await q.evaluate(()=>document.documentElement.scrollWidth),await q.locator('#cal .ev.eve').count());
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
