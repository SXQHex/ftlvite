const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>console.log('PE',e.message));await p.route(/fonts\./,r=>r.abort());await p.goto('file://'+process.cwd()+'/test2.html');
console.log(await p.evaluate(()=>{const a=document.querySelector('a[data-route=denetim]');return a?a.outerHTML.slice(0,400):'none'}));await b.close()})();
