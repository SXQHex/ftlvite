const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900},timezoneId:'Europe/Istanbul'})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
const egtFix=async why=>{await p.click('#role-sw [data-role=egt]');await p.waitForTimeout(300);await p.click('#eb-list [data-open=f]');
 if(true){await p.fill('#es-act','14:40');await p.fill('#es-why','Önceki ders uzadı');await p.click('#es-go');
  const n=await p.locator('#es-list li').count();for(let i=0;i<n;i++)await p.locator('#es-list li').nth(i).locator(i%4==3?'.no':'.ok').click();await p.click('#es-close');await p.click('#egt-dok');}
 await p.click('#es-fix');await p.fill('#egt-dwhy',why);await p.click('#egt-dok');return p.locator('#es-hint').innerText();};
console.log('hint1',await egtFix('Burak geldi'));
await p.click('#role-sw [data-role=admin]');await go('#gelen-kutusu');
await p.locator('.ib-row',{hasText:'yoklama düzeltmesi istedi'}).first().click();await p.waitForTimeout(300);
console.log('btns',await p.evaluate(()=>!!document.getElementById('ib-cok')&&!!document.getElementById('ib-cno')),'done btn',await p.evaluate(()=>!!document.getElementById('ib-done')));
await p.click('#ib-cno');console.log('dis',await p.evaluate(()=>document.getElementById('tm-dok').disabled));await p.fill('#ib-cw','Kayıtla uyuşmuyor');console.log('dis2',await p.evaluate(()=>document.getElementById('tm-dok').disabled));await p.click('#tm-dok');await p.waitForTimeout(200);
console.log('decided',await p.evaluate(()=>/Reddedildi: Kayıtla/.test(document.getElementById('ib-detail').textContent)&&!document.getElementById('ib-cok')));
await p.click('#role-sw [data-role=egt]');await p.waitForTimeout(300);await p.click('#eb-list [data-open=f]');
await p.waitForTimeout(400);console.log('hint2',await p.locator('#es-hint').innerText(),'fix visible',await p.locator('#es-fix').isVisible());
// tekrar iste, yönetici kabul
await p.click('#es-fix');await p.fill('#egt-dwhy','İkinci gerekçe');console.log('okdis',await p.locator('#egt-dok').isDisabled());await p.click('#egt-dok');console.log('hintX',await p.locator('#es-hint').innerText());
await p.click('#role-sw [data-role=admin]');await go('#gelen-kutusu');
await p.locator('.ib-row',{hasText:'yoklama düzeltmesi istedi'}).first().click();await p.waitForTimeout(300);
await p.click('#ib-cok');await p.waitForTimeout(200);console.log('accepted',await p.evaluate(()=>/Kabul edildi/.test(document.getElementById('ib-detail').textContent)));
await p.click('#role-sw [data-role=egt]');await p.waitForTimeout(300);await p.click('#eb-list [data-open=f]');console.log('titles',await p.locator('.ib-row').allInnerTexts().then(a=>a.filter(t=>/düzeltmesi/.test(t)).map(t=>t.slice(0,60))));await p.waitForTimeout(400);console.log('hint3',await p.locator('#es-hint').innerText());
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
