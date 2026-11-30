const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(200)};
const vis=(sel)=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&e.offsetParent)},sel);
// B6 üye seçimi: 150 üye
await p.evaluate(()=>window.__SH.planGhost(140));
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=baslangic]');
await p.selectOption('#pl-ks',{index:1});await p.selectOption('#pl-kc',{index:1});await p.selectOption('#pl-kd',{index:1});
console.log('mem ui',await p.locator('#pl-mc').innerText(),'ok dis',await p.locator('#pl-ok').isDisabled());
await p.fill('#pl-mq','Örnek Üye 12');await p.waitForTimeout(100);console.log('search rows',await p.locator('#pl-ml input').count());
await p.fill('#pl-mq','');await p.waitForTimeout(80);await p.click('#pl-mnext');console.log('page2',await p.locator('#pl-ml input').count());
for(let i=0;i<3;i++){await p.click('#pl-mpg');await p.click('#pl-mnext');}
await p.click('#pl-mpg');console.log('after sel',await p.locator('#pl-mc').innerText(),'ok dis',await p.locator('#pl-ok').isDisabled());
await p.check('#pl-m0');console.log('zero',await p.locator('#pl-mc').innerText(),'ok dis',await p.locator('#pl-ok').isDisabled());
await p.uncheck('#pl-m0');await p.click('#pl-mpg');console.log('one page',await p.locator('#pl-mc').innerText(),'ok dis',await p.locator('#pl-ok').isDisabled());
await p.click('#pl-ok');await p.waitForTimeout(150);console.log('note',(await p.locator('#ay-pl-note').innerText()).replace(/\n/g,' '));
await p.click('#ay-pl-now');await p.waitForTimeout(250);
// B7
await go('#ayarlar');await p.click('[data-stab=bildirim]');console.log('B7 note',await vis('#ay-nt-basic'),'hat form',await vis('#ay-hat'));
// B5 raporlar
await go('#raporlar');console.log('B5 note',await vis('#rp-basic'),'egitmen tab',await vis('[data-rt=egitmen]'));
await p.click('#rp-exp');await p.waitForTimeout(150);console.log('export opts',await p.locator('#ex-r option').allInnerTexts());await p.keyboard.press('Escape');
await p.evaluate(()=>document.querySelector('#io-cancel,#io-x')&&document.querySelector('#io-cancel,#io-x').click());
// yoklama kapanışı
await go('#program');
const n0=await p.evaluate(()=>window.__SH.hkOf?window.__SH.hkOf('Elif Kara').rows.length:-1);
await p.evaluate(()=>window.__SH.hkClose&&window.__SH.hkClose());
console.log('hk rows same',n0===await p.evaluate(()=>window.__SH.hkOf('Elif Kara').rows.length));
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=studyo]');await p.click('#pl-ok');await p.waitForTimeout(250);
await go('#ayarlar');await p.click('[data-stab=bildirim]');console.log('restored note hidden',!(await vis('#ay-nt-basic')),'hat',await vis('#ay-hat'));
await go('#raporlar');console.log('rp-basic hidden',!(await vis('#rp-basic')));
await b.close();console.log('ERR',errs)})();
