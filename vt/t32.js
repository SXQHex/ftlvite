const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const nav=()=>p.evaluate(()=>[...document.querySelectorAll('.sb-nav .sb-item')].filter(a=>a.offsetParent).map(a=>a.getAttribute('data-route')).join(','));
const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
console.log('pro nav',await nav());
// Starter'a düşür
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=plan]');await p.waitForTimeout(100);console.log('plan',await t('#ay-pl-mem'),await t('#ay-pl-sal'));
await p.click('#ay-plan');await p.check('input[value=baslangic]');console.log('ok disabled before pick',await p.locator('#pl-ok').isDisabled());
await p.selectOption('#pl-ks',{index:1});await p.selectOption('#pl-kc',{index:1});await p.selectOption('#pl-kd',{index:1});console.log('ok disabled after pick',await p.locator('#pl-ok').isDisabled());
await p.click('#pl-ok');await p.waitForTimeout(150);console.log('note',await t('#ay-pl-note'));
await p.click('#ay-pl-now');await p.waitForTimeout(200);console.log('starter nav',await nav());
for(const h of ['#hakedis','#etkinlikler','#otomasyon']){await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(200);console.log(h,(await p.evaluate(()=>document.body.innerText)).includes('Planı yükselt'));}
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=plan]');await p.waitForTimeout(100);
await p.click('#ay-plan');await p.check('input[value=studyo]');await p.click('#pl-ok');await p.waitForTimeout(200);console.log('restored nav',await nav());
await b.close();console.log('ERR',errs)})();
