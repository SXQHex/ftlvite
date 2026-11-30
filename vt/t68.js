const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const T=i=>p.evaluate(i=>document.getElementById(i).textContent.trim(),i);
// admin: Hakediş anlaşma durumu
await go('#hakedis');console.log('admin ag rows',await p.evaluate(()=>/metin kabulü bekliyor/.test(document.getElementById('ag-body').textContent)),await p.evaluate(()=>/metin kabul edildi/.test(document.getElementById('ag-body').textContent)));
// egt kabul
await go('#egt-hakedis');console.log('btn',await p.evaluate(()=>!!document.getElementById('eh-agr-b')),(await T('eh-agr')).slice(-120));
await p.click('#eh-agr-b');console.log('ok dis',await p.evaluate(()=>document.getElementById('tm-dok').disabled));await p.check('#eh-agr-ok');await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('after',await p.evaluate(()=>/Kabul edildi/.test(document.getElementById('eh-agr').textContent)&&!document.getElementById('eh-agr-b')));
// member: bildirim e-posta durumu
await go('#m-bildirim');console.log('mail badges',await p.evaluate(()=>document.querySelectorAll('#mb-list .badge.soft').length),await p.evaluate(()=>/gönderilemedi|gönderildi/.test(document.getElementById('mb-list').textContent)));
// member digital doc
await p.evaluate(()=>{});await go('#m-hesap');console.log('docs',await p.evaluate(()=>document.querySelectorAll('#mk-docs li').length));
// etkinlik: Belgeler'de dijital belge yayınlı değil iken fallback
await go('#etkinlikler');console.log('ev ok',await p.evaluate(()=>!!document.querySelector('[data-view=etkinlikler]')));
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
