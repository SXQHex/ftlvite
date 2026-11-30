const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await chromium.launch();const g={};
for(const [t,u] of [['o','file:///home/claude/work/ftksaas-tasarim.html'],['n','http://localhost:4181/']]){const p=await (await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'})).newPage();await p.route(/fonts\./,r=>r.abort());await p.goto(u);await p.waitForTimeout(250);await p.evaluate(()=>location.hash='#a-alan');await p.waitForTimeout(350);
 g[t]=await p.evaluate(()=>{const c=document.body.cloneNode(true);c.querySelectorAll('script,style').forEach(s=>s.remove());return c.innerHTML.replace(/\s+/g,' ')})}
const a=g.o,c=g.n;let i=0;while(i<a.length&&a[i]===c[i])i++;console.log(a.length,c.length,i);console.log('O:',a.slice(i-100,i+150));console.log('N:',c.slice(i-100,i+150));await b.close()})();
