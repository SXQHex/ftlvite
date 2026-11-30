const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
// Finans tahsilat
await p.evaluate(()=>location.hash='#finans');await p.waitForTimeout(150);await p.click('#fn-add');await p.fill('#fn-amt','300');await p.click('#fn-save');await p.waitForTimeout(100);
// tahsilat iptal
await p.locator('[data-void]').first().click();await p.fill('#fn-why','Yanlış üye');await p.click('#fn-dlg-ok');await p.waitForTimeout(100);
// etkinlik ödemesi
await p.evaluate(()=>{window.__SH.ev.open(2)});await p.waitForTimeout(150);await p.click('[data-rpay="Nehir Gür"]');await p.click('#ed-dok');await p.waitForTimeout(100);
// hakediş ödemesi
await p.evaluate(()=>location.hash='#hakedis');await p.waitForTimeout(150);await p.click('#hk-pay');await p.fill('#hp-amt','500');await p.click('#hp-ok');await p.waitForTimeout(100);
// seans yoklama kapat
await p.evaluate(()=>location.hash='#seans');await p.waitForTimeout(100);
const st=await p.locator('#att-start').isVisible();console.log('att-start',st);
if(st){await p.click('#att-start');await p.waitForTimeout(100);}
const cl=await p.locator('#att-close').isEnabled().catch(()=>false);console.log('close enabled',cl);if(cl){await p.click('#att-close');await p.waitForTimeout(100);}
await p.evaluate(()=>location.hash='#denetim');await p.waitForTimeout(200);
const rows=(await p.locator('#dn-body tr').allInnerTexts()).slice(0,8).map(x=>x.replace(/\s+/g,' ').slice(0,130));console.log(rows.join('\n'));
await p.screenshot({path:'d9.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
