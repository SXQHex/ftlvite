const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const s=fs.readFileSync('ftksaas-tasarim.html','utf8');
fs.writeFileSync('test2.html','<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+s+'</body></html>');
const b=await chromium.launch();const errs=[];
async function mk(w,sc){const c=await b.newContext({viewport:{width:w,height:900},colorScheme:sc});const p=await c.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/font|ERR_|net::/i.test(m.text()))errs.push(m.text())});await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');return p}
const p=await mk(1280,'light');const t=async(id)=>(await p.locator(id).innerText()).replace(/\n/g,' ');
await p.evaluate(()=>location.hash='#raporlar');await p.waitForTimeout(100);
console.log('kpi',await t('#rp-kpi'));
await p.click('[data-r=x]');console.log('custom',await t('#rp-dh'),'|',await t('#rp-sub'));
await p.fill('#rp-d2','2026-09-01');console.log('err',await t('#rp-dh'));await p.fill('#rp-d2','2026-11-04');await p.fill('#rp-d1','2025-01-01');console.log('err2',await t('#rp-dh'));await p.fill('#rp-d1','2026-10-01');
await p.click('[data-rt=tahsilat]');console.log('tah',await t('#rt-kpi'));console.log((await t('#rt-body')).slice(0,200));
await p.click('[data-b=egt]');console.log('egt',(await t('#rt-body')).slice(0,150));await p.click('[data-b=pk]');
await p.click('[data-rt=egitmen]');console.log('egt kpi',await t('#re-kpi'));await p.screenshot({path:'r1.png'});
await p.click('#rp-exp');console.log('sel',await p.inputValue('#ex-r'));await p.click('#io-ok');await p.waitForTimeout(700);console.log('job',await t('#ri-exp'));await p.waitForTimeout(2500);console.log('job2',await t('#ri-exp'));
// uzun aralik başarısız
await p.click('[data-rt=ozet]');await p.fill('#rp-d1','2026-01-01');await p.click('#rp-exp');await p.click('#io-ok');await p.waitForTimeout(3500);console.log('fail',await t('#ri-exp'));await p.click('[data-jre]');await p.waitForTimeout(3500);console.log('retry',(await t('#ri-exp')).slice(0,160));
await p.screenshot({path:'r2.png'});
// import
await p.evaluate(()=>location.hash='#uyeler');await p.waitForTimeout(100);await p.click('#st-imp');await p.click('#im-s');console.log('prev',await t('#io-b').then(x=>x.slice(0,500)));await p.screenshot({path:'r3.png'});
console.log('ok dis',await p.locator('#io-ok').isDisabled());await p.check('#im-ack');await p.click('#im-flt [data-f=err]');console.log('err rows',(await t('#io-b')).slice(150,420));await p.check('#im-ack').catch(()=>{});
await p.click('#io-ok');await p.waitForTimeout(1600);console.log('done',await t('#io-b'));await p.click('#io-ok');console.log('rows',(await t('#io-b')).slice(0,120));await p.click('#io-cancel');
// tekrar aynı dosya
await p.click('#st-imp');await p.click('#im-s');console.log('again',(await t('#io-b')).slice(0,100));await p.click('#io-cancel');
await p.evaluate(()=>location.hash='#raporlar');await p.click('[data-rt=islem]');console.log('imps',await t('#ri-imp'));
// gecersiz dosya
await p.evaluate(()=>location.hash='#uyeler');await p.click('#st-imp');await p.setInputFiles('#im-f',{name:'x.csv',mimeType:'text/csv',buffer:Buffer.from('Ad;Telefon\nA B;0532')});console.log('bad file',await t('#im-e'));
const m=await mk(400,'dark');for(const h of ['raporlar','uyeler']){await m.evaluate(h=>location.hash='#'+h,h);await m.waitForTimeout(80);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}
await m.evaluate(()=>location.hash='#raporlar');for(const k of ['tahsilat','egitmen','islem']){await m.click('[data-rt='+k+']');console.log(k,await m.evaluate(()=>document.documentElement.scrollWidth));}await m.screenshot({path:'r4.png'});
await m.evaluate(()=>location.hash='#uyeler');await m.click('#st-imp');await m.click('#im-s');console.log('imp400',await m.evaluate(()=>document.documentElement.scrollWidth));await m.screenshot({path:'r5.png'});
const dup=await p.evaluate(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.keys(c).filter(k=>c[k]>1)});console.log('dup',dup,'ERR',errs);await b.close()})();
