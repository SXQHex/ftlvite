const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return [p,c]}
const [p,c]=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');const vis=()=>p.evaluate(()=>[...document.querySelectorAll('section.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
await p.evaluate(()=>location.hash='#bu-yok');await p.waitForTimeout(120);console.log('404',await vis(),(await t('#sx-body')).slice(0,120),'crumb',await t('#crumb'));await p.screenshot({path:'s1.png'});
await p.click('#sx-body a.btn');await p.waitForTimeout(100);console.log('home',await vis());
await p.evaluate(()=>location.hash='#yardim');await p.click('a[href="#durumlar"]');await p.waitForTimeout(100);console.log('cat',await vis(),await p.locator('#st-cat .card').count());await p.screenshot({path:'s2.png',fullPage:true});
await p.click('[data-sd=load]');await p.waitForTimeout(200);console.log('skeleton',await p.locator('#sc0 .sk').count());await p.waitForTimeout(1600);console.log('loaded',(await t('#sc0')).slice(0,40));
await p.click('[data-sd=retry]');await p.waitForTimeout(1300);console.log('retry',(await t('#sc3')).slice(0,40));await p.waitForTimeout(2000);
await p.click('[data-sd=conf]');console.log('dlg',await p.locator('#st-dlg').isVisible());await p.click('#st-load');console.log('dlg closed',await p.locator('#st-dlg').isVisible());
await p.click('[data-sd=ro]');console.log('ro',await p.locator('#ro-bar').isVisible());await p.click('#ro-off');
await p.click('[data-sd=dup]');await p.click('[data-sd=dup]');console.log('toast',await p.locator('.toast, #toast').first().innerText().catch(()=>'?'));
await c.setOffline(true);await p.evaluate(()=>window.dispatchEvent(new Event('offline')));console.log('offline bar',await p.locator('#off-bar').isVisible());await p.evaluate(()=>window.dispatchEvent(new Event('online')));console.log('online',await p.locator('#off-bar').isVisible());await c.setOffline(false);
await p.click('[data-sd="403"]');await p.waitForTimeout(150);console.log('403',await vis(),(await t('#sx-body')).slice(0,100));await p.screenshot({path:'s3.png'});
await p.evaluate(()=>location.hash='#egt-bugun');await p.waitForTimeout(100);console.log('egt ok',await vis());
const [m]=await mk(400,'dark');await m.evaluate(()=>location.hash='#durumlar');await m.waitForTimeout(120);console.log('400 cat',await m.evaluate(()=>document.documentElement.scrollWidth));await m.evaluate(()=>location.hash='#yok');await m.waitForTimeout(100);console.log('400 404',await m.evaluate(()=>document.documentElement.scrollWidth));await m.screenshot({path:'s4.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
