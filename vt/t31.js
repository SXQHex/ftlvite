const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const c=await b.newContext({viewport:{width:400,height:800},colorScheme:'dark'});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
for(const h of ['#uyeler','#uye-birlestir','#adaylar','#otomasyon']){await p.evaluate(x=>location.hash=x,h);await p.waitForTimeout(150);console.log(h,await p.evaluate(()=>document.documentElement.scrollWidth));}
await p.evaluate(()=>location.hash='#ayarlar');await p.click('[data-stab=ekip]');await p.waitForTimeout(100);console.log('ekip',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.locator('[data-tmact]').first().click();await p.waitForTimeout(150);console.log('acting',await p.evaluate(()=>document.documentElement.scrollWidth));await p.screenshot({path:'k1.png'});
console.log('ERR',errs);await b.close()})();
