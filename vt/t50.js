const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:800},colorScheme:'dark'})).newPage();await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html#o-organizasyonlar');await p.waitForTimeout(500);await p.screenshot({path:'op.png'});await b.close()})();
