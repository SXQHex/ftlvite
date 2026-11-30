const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');await p.evaluate(()=>location.hash='#m-hesap');await p.waitForTimeout(150);
console.log('0',(await p.locator('#mk-ics').innerText()).slice(0,80));
await p.click('#ics-new');console.log('url',await p.inputValue('#ics-u'));await p.screenshot({path:'i1.png'});
await p.click('#m-sh-cancel');console.log('1',(await p.locator('#mk-ics').innerText()).replace(/\n/g,' ').slice(0,200));
await p.click('#ics-rot');await p.click('#m-sh-ok');const u2=await p.inputValue('#ics-u');console.log('rot',u2);await p.click('#m-sh-cancel');
await p.click('#ics-off');await p.click('#m-sh-ok');console.log('off',(await p.locator('#mk-ics').innerText()).slice(0,60));
await p.screenshot({path:'i2.png'});
const m=await mk(400,'dark');await m.evaluate(()=>location.hash='#m-hesap');await m.waitForTimeout(150);await m.click('#ics-new');console.log('400',await m.evaluate(()=>document.documentElement.scrollWidth));await m.screenshot({path:'i3.png'});
console.log('ERR',errs);await b.close()})();
