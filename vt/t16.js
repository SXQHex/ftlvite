const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');const vis=()=>p.evaluate(()=>[...document.querySelectorAll('section.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
await p.keyboard.press('Control+k');console.log('open',await p.locator('#cp').isVisible(),'focus',await p.evaluate(()=>document.activeElement.id));console.log('empty',(await t('#cp-list')).slice(0,100));await p.screenshot({path:'k1.png'});
await p.keyboard.type('selin');console.log('selin',await t('#cp-list'));await p.keyboard.press('Enter');await p.waitForTimeout(150);console.log('profile',await vis(),(await t('#pf-head')).slice(0,40),'cp',await p.locator('#cp').isVisible());
await p.keyboard.press('Control+k');await p.keyboard.type('odeme');console.log('fold',(await t('#cp-list')).slice(0,100));await p.keyboard.press('Control+k');console.log('toggle closed',!(await p.locator('#cp').isVisible()));
await p.keyboard.press('Control+k');await p.keyboard.type('yayin');await p.keyboard.press('Enter');await p.waitForTimeout(200);console.log('ayar yayin',await vis(),await p.locator('[data-stab=yayin]').getAttribute('aria-selected'));
await p.keyboard.press('Control+k');await p.keyboard.type('uye davet');await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter');await p.waitForTimeout(200);console.log('davet sheet',await p.locator('#s-eposta').isVisible());await p.keyboard.press('Escape');
await p.keyboard.press('Control+k');await p.keyboard.type('zzzz');console.log('none',await t('#cp-list'),await t('#cp-n'));await p.keyboard.press('Escape');console.log('esc',!(await p.locator('#cp').isVisible()));
await p.click('#topbar .search');console.log('btn open',await p.locator('#cp').isVisible());await p.keyboard.press('Escape');
await p.click('[data-role=egt]');await p.waitForTimeout(150);await p.keyboard.press('Control+k');await p.keyboard.type('finans');console.log('egt finans',await t('#cp-list'));await p.keyboard.press('Escape');
await p.click('[data-role=uye]');await p.waitForTimeout(150);await p.keyboard.press('Control+k');console.log('uye shell cp',await p.locator('#cp').isVisible());
const m=await mk(400,'dark');await m.keyboard.press('Control+k');await m.keyboard.type('a');console.log('400',await m.evaluate(()=>document.documentElement.scrollWidth),await m.screenshot({path:'k2.png'}).then(()=>'ok'));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
