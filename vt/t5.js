const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file:///home/claude/work/test2.html');
await p.click('#role-sw [data-role=egt]');await p.click('#sidebar [data-route=egt-hakedis]');await p.waitForTimeout(200);
console.log(await p.locator('#eh-lines tbody tr').count(),await p.locator('#eh-kpi').innerText().then(t=>t.replace(/\n/g,' ')));await b.close()})();
