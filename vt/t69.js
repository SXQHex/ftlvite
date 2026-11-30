const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
const go=async h=>{await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(300)};
await go('#belgeler');
await p.click('#bd-add');await p.fill('#bd-ad','Atölye katılım şartları');await p.click('#bd-kind [data-v=txt]');await p.check('#bd-need input[value="Etkinlik kaydı"]');await p.fill('#bd-txt','Atölyeye katılım şartlarını okudum, kabul ediyorum.');await p.click('#bd-show');await p.check('#bd-ok');await p.click('#bd-pub');await p.waitForTimeout(300);
console.log('state Selin',await p.evaluate(()=>window.__SH.evDocState('Selin Aksoy','Atölye katılım şartları')));
await go('#etkinlikler');
await p.evaluate(()=>{var r=[...document.querySelectorAll('[data-view=etkinlikler] tr[data-id], [data-view=etkinlikler] [data-id]')].filter(x=>/Tango/.test(x.textContent))[0];if(r)r.click()});await p.waitForTimeout(300);
const btn=await p.evaluate(()=>{var b=[...document.querySelectorAll('button')].filter(x=>/Katılımcı ekle/.test(x.textContent)&&x.offsetParent)[0];if(b){b.click();return 1}return 0});await p.waitForTimeout(300);
console.log('opened',btn,await p.evaluate(()=>(document.getElementById('er-list')||{}).textContent.includes('Belge onayı yok')));
// üye kabul eder → artık uygun
await go('#m-hesap');await p.evaluate(()=>{});
console.log('ERRS',errs.length?errs.join('|'):'none');await b.close()})();
