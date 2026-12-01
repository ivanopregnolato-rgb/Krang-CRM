const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,locale:'it-IT'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await c.route('https://oebneptbsfxbfwafjhjw.supabase.co/**',r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{}'}));
await p.addInitScript(()=>{try{localStorage.setItem('crm-settings-v1',JSON.stringify({welcomeSeen:true,cfgDone:true,azienda:'Cantina Esempio Srl',nome:'Ivano'}))}catch(e){}});
await p.goto('http://localhost:8792/');await p.waitForTimeout(900);
await p.evaluate(()=>{document.getElementById('authScr')&&(document.getElementById('authScr').hidden=true);document.documentElement.classList.remove('noauth');document.getElementById('st_exAdd').click()});
await p.waitForTimeout(600);
const info=await p.evaluate(()=>({c:clients.length,o:opps.length,l:leads.length,t:tasks.length,p:(typeof prods!=='undefined'?prods.length:-1),tab:typeof tab!=='undefined'?tab:'?'}));console.log(info,er);
await p.screenshot({path:'/tmp/man2/shots/x_home.png'});
await b.close()})()
