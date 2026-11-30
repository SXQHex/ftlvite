const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const {PNG}=require('pngjs'),pm=require('pixelmatch');
const ORIG='file:///home/claude/work/ftksaas-tasarim.html',NEW='http://localhost:4181/';
const views=require('fs').readFileSync('/home/claude/ftk-vite/analyze/views.txt','utf8').trim().split('\n');
const theme=process.argv[2]||'light',W=+process.argv[3]||1280;
(async()=>{const b=await chromium.launch();const res=[];const errs={o:[],n:[]};
async function mk(url,tag){const c=await b.newContext({viewport:{width:W,height:900},colorScheme:theme,reducedMotion:'reduce'});const p=await c.newPage();
 await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
 p.on('pageerror',e=>errs[tag].push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_FAILED|net::/.test(m.text()))errs[tag].push('CE '+m.text().slice(0,120))});
 return p}
for(const v of views){
 const out={};
 for(const [tag,url] of [['o',ORIG],['n',NEW]]){
  const p=await mk(url,tag);await p.goto(url);await p.waitForTimeout(250);
  if(v.startsWith('egt-')){await p.click('#role-sw [data-role=egt]').catch(()=>{});await p.waitForTimeout(150)}
  await p.evaluate(h=>{location.hash='#'+h},v);await p.waitForTimeout(350);
  out[tag]={png:await p.screenshot(),dom:await p.evaluate(()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script,style').forEach(x=>x.remove());const t=c.innerHTML.replace(/\s+/g,' ').trim();return t.length+':'+t.split('').reduce((h,ch)=>(h*31+ch.charCodeAt(0))|0,7)}),txt:await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,4000))};
  await p.context().close();
 }
 const a=PNG.sync.read(out.o.png),c=PNG.sync.read(out.n.png);const d=pm(a.data,c.data,null,a.width,a.height,{threshold:0});
 res.push([v,d,out.o.dom===out.n.dom,out.o.txt===out.n.txt]);
}
await b.close();
const bad=res.filter(r=>r[1]>0||!r[2]||!r[3]);
console.log(theme,W,'views',res.length,'| pixel-diff views',res.filter(r=>r[1]>0).length,'| dom-len-diff',res.filter(r=>!r[2]).length,'| text-diff',res.filter(r=>!r[3]).length);
bad.forEach(r=>console.log(' ',r.join(' ')));
console.log('errors orig',[...new Set(errs.o)].slice(0,5),'new',[...new Set(errs.n)].slice(0,5));
})();
