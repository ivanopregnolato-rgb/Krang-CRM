const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},locale:'it-IT'});const p=await c.newPage();
await c.route('https://oebneptbsfxbfwafjhjw.supabase.co/**',r=>{const m=r.request().method();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};if(m==='OPTIONS')return r.fulfill({status:204,headers:H});
 r.fulfill({status:200,contentType:'application/json',headers:H,body:JSON.stringify({az:'Cantina Esempio Srl',ver:'1.0',vfrom:'2025-06-13',state:{},cons:[{k:'mk',label:'Marketing (email, telefono, SMS e WhatsApp)'},{k:'prof',label:'Profilazione commerciale'},{k:'terz',label:'Comunicazione a partner terzi'}],info:'Titolare: Cantina Esempio Srl\n\nFinalità: ti scriviamo per offerte e novità solo se lo scegli tu. Puoi cambiare idea in ogni momento.'})})});
await p.goto('http://localhost:8792/consensi.html#abcdefghijklmnopqrstuvwxyz012345');await p.waitForTimeout(1200);
await p.screenshot({path:'/tmp/man2/shots/consent.png'});await b.close()})();
