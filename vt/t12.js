const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');const vis=()=>p.evaluate(()=>[...document.querySelectorAll('.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join());
const login=async(e,pw)=>{await p.fill('#ax-le',e);await p.fill('#ax-lp',pw);await p.click('#ax-lgo')};
await p.evaluate(()=>location.hash='#a-giris');await p.waitForTimeout(150);console.log('v',await vis(),'app hidden',await p.evaluate(()=>document.querySelector('.app').hidden));await p.screenshot({path:'x1.png'});
await p.click('#ax-lgo');console.log('empty',await t('#ax-le-h'),'|',await t('#ax-lp-h'));
await login('ayse@ornek.test','yanlis');console.log('bad',await t('#ax-lerr'));
for(let i=0;i<4;i++)await login('ayse@ornek.test','yanlis');await login('ayse@ornek.test','Parola123!');console.log('lock',await t('#ax-lerr'));
// parola kurtarma
await p.click('#ax-lf a[href="#a-parola"]');await p.fill('#ax-pe','x@y.test');await p.click('#ax-pf button');console.log('sent',await t('#ax-p2-p'));await p.click('#ax-popen');await p.waitForTimeout(50);console.log('unreg',await vis());
await p.evaluate(()=>location.hash='#a-giris');await p.evaluate(()=>location.hash='#a-parola');await p.waitForTimeout(80);await p.fill('#ax-pe','ayse@ornek.test');await p.click('#ax-pf button');await p.click('#ax-popen');console.log('reset v',await vis());
await p.fill('#ax-np','kisa');await p.fill('#ax-np2','kisa');await p.click('#ax-nf button');console.log('still',await vis());
await p.fill('#ax-np','YeniParola99');await p.fill('#ax-np2','YeniParola99');await p.click('#ax-nf button');await p.waitForTimeout(100);console.log('flash',await vis(),await t('#ax-flash'));
await login('ayse@ornek.test','YeniParola99');await p.waitForTimeout(150);console.log('admin',await vis(),'app hidden',await p.evaluate(()=>document.querySelector('.app').hidden));
// güvenlik
await p.evaluate(()=>location.hash='#hesap');await p.click('[data-tab=guvenlik]');await p.click('#ac-mfa');await p.fill('#am-c','111111');await p.click('#ax-ok');console.log('mfa bad',await t('#am-c-h'));await p.fill('#am-c','123456');await p.click('#ax-ok');console.log('codes',(await t('#am-codes')));console.log('ok dis',await p.locator('#ax-ok').isDisabled());await p.screenshot({path:'x2.png'});await p.check('#am-ack');await p.click('#ax-ok');console.log('badge',await t('#ac-mfa-b'));
console.log('hist',(await t('#ac-hist')).slice(0,160));
// çıkış, mfa'lı giriş
await p.click('#ac-out');await p.waitForTimeout(150);console.log('out',await vis());
await login('ayse@ornek.test','YeniParola99');console.log('mfa v',await vis());await p.fill('#ax-mc','000000');await p.click('#ax-mf button');console.log('mfa err',await t('#ax-mc-h'));
await p.click('#ax-mrc');await p.fill('#ax-mc','K4M9-2XQ7');await p.click('#ax-mf button');await p.waitForTimeout(150);console.log('rc ok',await vis());
// çıkış, eğitmen, üye, doğrulanmamış
await p.evaluate(()=>location.hash='#hesap');await p.click('#ac-out');await login('elif.kara@ornek.test','Parola123!');await p.waitForTimeout(150);console.log('egt',await vis());
await p.evaluate(()=>location.hash='#egt-hesap').catch(()=>{});
await p.evaluate(()=>location.hash='#a-giris');await p.waitForTimeout(100);await login('selin.aksoy@ornek.test','Parola123!');await p.waitForTimeout(150);console.log('uye',await vis());
await p.evaluate(()=>location.hash='#m-hesap');await p.click('#mk-del');console.log('del eff',(await t('#ax-b')).slice(0,260));await p.fill('#ad-t','sil');await p.fill('#ad-p','x');await p.click('#ax-ok');console.log('del pw',await t('#ad-p-h'));await p.fill('#ad-p','Parola123!');await p.click('#ax-ok');await p.waitForTimeout(150);console.log('deleted',await vis());await p.screenshot({path:'x3.png'});
await p.evaluate(()=>location.hash='#a-giris');await login('yeni@ornek.test','Parola123!');console.log('unver',await vis(),await t('#ax-v-p'));await p.click('#ax-vopen');console.log('ver ok',await t('#ax-v2'));
await p.evaluate(()=>location.hash='#a-kayit');await p.click('#ax-sf button');console.log('signup err',await t('#ax-sn-h'),'|',await t('#ax-sc-h'));await p.fill('#ax-sn','Kerem Demir');await p.fill('#ax-se','kerem@ornek.test');await p.fill('#ax-sp','Guclu12345a');await p.check('#ax-sc');await p.click('#ax-sf button');console.log('signup',await vis());await p.screenshot({path:'x4.png'});
await p.evaluate(()=>location.hash='#a-davet');await p.fill('#ax-dp','Davet12345x');await p.check('#ax-dc');await p.click('#ax-df button');await p.waitForTimeout(100);console.log('davet',await t('#ax-flash'));
await p.evaluate(()=>location.hash='#a-davet-bitti');console.log('exp',await vis());
await p.click('#ax-back');await p.waitForTimeout(150);console.log('back',await vis());
const m=await mk(400,'dark');for(const h of ['a-giris','a-kayit','a-mfa','a-davet']){await m.evaluate(h=>location.hash='#'+h,h);await m.waitForTimeout(80);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}await m.evaluate(()=>location.hash='#a-giris');await m.screenshot({path:'x5.png'});
await m.evaluate(()=>location.hash='#hesap');await m.waitForTimeout(100);await m.click('#ac-pw').catch(()=>{});console.log('hesap400',await m.evaluate(()=>document.documentElement.scrollWidth));
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
