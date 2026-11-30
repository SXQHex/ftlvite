const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
await go('#durumlar');
await p.click('[data-sd=pg-err]');await p.waitForTimeout(400);console.log('err page',(await p.locator('#st-body').innerText()).replace(/\n/g,' ').slice(0,80));
await p.click('#st-retry');await p.waitForTimeout(1300);console.log('after retry rows',await p.locator('#st-body tr').count());
await go('#durumlar');await p.click('[data-sd=pg-load]');await p.waitForTimeout(400);console.log('skeleton',(await p.locator('#st-body').innerHTML()).includes('sk')||(await p.locator('#st-body tr').count()));await p.waitForTimeout(1500);console.log('loaded rows',await p.locator('#st-body tr').count());
// 409
await go('#durumlar');await p.click('[data-sd=pg-409]');await p.waitForTimeout(300);
await p.evaluate(()=>{const e=document.querySelector('#cal .ev:not(.past):not(.cx)');const r=e.getBoundingClientRect();window.__r=[r.left+r.width/2,r.top+10]});
const [x,y]=await p.evaluate(()=>window.__r);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+60,{steps:6});await p.mouse.up();await p.waitForTimeout(200);
console.log('savebar',await p.locator('#savebar').isVisible());
await p.click('#sb-save');await p.waitForTimeout(200);console.log('409 dlg',await p.locator('#st-dlg').isVisible(),(await p.locator('#st-dlg .card-h').innerText()).replace(/\n/g,' '));
await p.click('#st-over');await p.waitForTimeout(250);console.log('mv list items',await p.locator('#mv-list li').count());await p.keyboard.press('Escape');await p.waitForTimeout(150);
// read-only
await go('#durumlar');await p.click('[data-sd=ro]');await go('#program');console.log('ro attr',await p.evaluate(()=>document.body.hasAttribute('data-ro')),'add pe',await p.evaluate(()=>getComputedStyle(document.getElementById('cal-add')).pointerEvents));
await p.click('#ro-off');console.log('ro off',!(await p.evaluate(()=>document.body.hasAttribute('data-ro'))));
await b.close();console.log('ERR',errs)})();
