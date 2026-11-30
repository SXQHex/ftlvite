const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s.replace('var SHARED = {};','var SHARED = {}; window.__SH = SHARED;')+'</body></html>');
const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(250)};
const vis=(sel)=>p.evaluate(s=>{const e=document.querySelector(s);return !!(e&&e.offsetParent)},sel);
const nav=()=>p.evaluate(()=>[...document.querySelectorAll('.sb-nav .sb-item')].filter(a=>a.offsetParent).map(a=>a.getAttribute('data-route')).join(','));
console.log('pro nav has merkezler',(await nav()).includes('merkezler'));
await go('#merkezler');console.log('pro page',(await p.evaluate(()=>document.body.innerText)).includes('Planı yükselt'));
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');await p.check('input[value=isletme]');await p.click('#pl-ok');await p.waitForTimeout(250);
console.log('biz nav',(await nav()).includes('merkezler'));
await p.click('#sidebar .studio');await p.waitForTimeout(100);console.log('pop',await p.locator('#ctr-pop [data-pc]').allInnerTexts());
await p.click('#ctr-pop [data-pc="2"]');await p.waitForTimeout(150);console.log('label',await p.locator('#sidebar .studio small').innerText(),'bar',await vis('#ctr-bar'));
await p.click('#ctr-bar-b');console.log('back',await p.locator('#sidebar .studio small').innerText());
await go('#merkezler');console.log('count',await p.locator('#mc-count').innerText(),'rows',await p.locator('#mc-body tr').count());
// ekle x2 -> 5
for(const n of ['Kartal Şube','Ataşehir Şube']){await p.click('#mc-add');await p.fill('#mc-n2',n);await p.fill('#mc-loc','İstanbul');await p.click('#mc-save');await p.waitForTimeout(120);}
console.log('count',await p.locator('#mc-count').innerText());
await p.click('#mc-add');await p.waitForTimeout(120);console.log('6th',await p.locator('#tm-dt').innerText(),await vis('#mc-sheet'));await p.click('#tm-dcancel');
// düzenle: son aktif pasif engeli test (tek tek pasif)
await p.locator('#mc-body tr').nth(1).click();await p.fill('#mc-n2','Moda Merkez');await p.waitForTimeout(80);console.log('dup err',await p.locator('#mc-err').innerText());await p.fill('#mc-n2','Bostancı Şube 2');console.log('save dis',await p.locator('#mc-save').isDisabled());await p.click('#mc-cancel');
// yöneticiler
await p.click('[data-mct=mgr]');await p.waitForTimeout(100);
await p.locator('[data-mx^="2|"]').click();await p.waitForTimeout(120);console.log('last mgr',await p.locator('#tm-dt').innerText());await p.click('#tm-dcancel');
await p.selectOption('[data-ms="2"]',{index:0});await p.click('[data-ma="2"]');await p.waitForTimeout(100);console.log('mgr2',await p.locator('#mc-mgr tr:has-text("Bostancı") td').nth(1).innerText());
// politikalar
await p.click('[data-mct=pol]');await p.waitForTimeout(100);
await p.click('[data-pm="iptal|req"]');await p.waitForTimeout(120);console.log('req dlg',await p.locator('#tm-dt').innerText(),(await p.locator('#tm-db').innerText()).replace(/\n/g,' ').slice(0,90));await p.click('#tm-dok');await p.waitForTimeout(120);
console.log('override disabled',await p.locator('[data-po="iptal|2"]').isDisabled());
// disiplin
await p.click('[data-mct=dis]');await p.waitForTimeout(100);
await p.locator('[data-dc="Salsa|1"]').uncheck({force:true}).catch(()=>{});await p.waitForTimeout(100);console.log('dlock',await p.locator('#mc-derr').innerText(),await p.locator('[data-dc="Salsa|1"]').isChecked());
await p.fill('#mc-dn','Kizomba');await p.click('#mc-da');await p.waitForTimeout(100);console.log('rows',await p.locator('#mc-dis tbody tr').count());
// egt 403 ve pro'ya dön
await go('#ayarlar');await p.click('[data-stab=plan]');await p.click('#ay-plan');
console.log('downgrade studyo disabled',await p.locator('input[value=studyo]').isDisabled());
await b.close();console.log('ERR',errs)})();
