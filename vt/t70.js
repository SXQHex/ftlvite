const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};const vis=id=>p.evaluate(i=>!document.getElementById(i).closest('[hidden]'),id);
const login=async e=>{await go('#a-giris');await p.fill('#ax-le',e);await p.fill('#ax-lp','Parola123!');await p.click('#ax-lf button[type=submit]');await p.waitForTimeout(400)};
await login('cok@ornek.test');console.log('hash',await p.evaluate(()=>location.hash),await p.evaluate(()=>document.querySelectorAll('#ax-al-l input').length),'disabled',await p.evaluate(()=>document.querySelectorAll('#ax-al-l input:disabled').length));
console.log('go dis',await p.evaluate(()=>document.getElementById('ax-al-go').disabled));
await p.check('#ax-al-l input[value="0"]');await p.click('#ax-al-go');console.log('step2',await vis('ax-al-c'),await p.evaluate(()=>document.querySelectorAll('#ax-al-c input').length));
await p.click('#ax-al-back');console.log('back',await vis('ax-al-l'));
await p.check('#ax-al-l input[value="0"]');await p.click('#ax-al-go');await p.check('#ax-al-c input[value="1"]');await p.click('#ax-al-go2');await p.waitForTimeout(400);
console.log('after',await p.evaluate(()=>location.hash),await p.evaluate(()=>document.querySelector('.studio-txt small').textContent));
// egt org tek merkez
await p.evaluate(()=>{location.hash='#a-giris'});await login('cok@ornek.test');await p.check('#ax-al-l input[value="1"]');await p.click('#ax-al-go');await p.waitForTimeout(400);console.log('egt',await p.evaluate(()=>document.body.classList.contains('role-egt')));
await login('erisim@ornek.test');console.log('empty',await vis('ax-al-ask'));
await login('ayse@ornek.test');console.log('ayse direct',await p.evaluate(()=>location.hash));
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
