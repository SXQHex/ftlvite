const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage(),e=[];p.on('pageerror',x=>e.push(x.message));await p.route(/fonts\./,r=>r.abort());
await p.goto('file:///home/claude/work/zipbuild/tasarim-v2/index.html');await p.click('#role-sw [data-role=uye]');
console.log('views',await p.evaluate(()=>[...document.querySelectorAll('.view')].filter(v=>!v.hidden).map(v=>v.dataset.view).join()),e);await b.close()})();
