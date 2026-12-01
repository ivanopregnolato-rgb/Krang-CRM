const {chromium}=require('playwright');const fs=require('fs');
const OUT='/tmp/man2/shots';
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,locale:'it-IT'});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await c.route('https://oebneptbsfxbfwafjhjw.supabase.co/**',r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{}'}));
await p.addInitScript(()=>{try{localStorage.setItem('crm-settings-v1',JSON.stringify({welcomeSeen:true,cfgDone:true,azienda:'Cantina Esempio Srl',nome:'Ivano'}))}catch(e){}});
const res={};
const W=ms=>p.waitForTimeout(ms);
const ev=(f,a)=>p.evaluate(f,a);
async function rect(sel){try{const l=p.locator(sel).first();const bb=await l.boundingBox({timeout:600});return bb?{x:Math.round(bb.x),y:Math.round(bb.y),w:Math.round(bb.width),h:Math.round(bb.height)}:null}catch(e){return null}}
async function shot(name,setup,btns){try{await setup()}catch(e){console.log('setup fail',name,e.message.slice(0,100))}
 await ev(()=>{document.querySelectorAll('.toast,#toast').forEach(t=>{t.style.display='none'})});await W(350);
 await p.screenshot({path:`${OUT}/${name}.png`});const r={};for(const [k,s] of Object.entries(btns||{})){r[k]=await rect(s)}res[name]=r;console.log(name,JSON.stringify(r).slice(0,200))}
const closeAll=async()=>{await ev(()=>{['sheet','lSheet','oSheet','qSheet','pSheet','mSet','rvSheet','regSh','tkSh'].forEach(i=>{const e=document.getElementById(i);if(e)e.hidden=true});document.querySelectorAll('.modal').forEach(m=>m.hidden=true);document.querySelectorAll('.sheet').forEach(m=>m.hidden=true)})};
await p.goto('http://localhost:8792/');await W(900);
await ev(()=>{document.getElementById('authScr')&&(document.getElementById('authScr').hidden=true);document.documentElement.classList.remove('noauth');document.getElementById('st_exAdd').click()});await W(500);
await ev(()=>{window.toast=()=>{}});


const hideAll=async()=>{await ev(()=>{document.querySelectorAll('.sheet,.modal').forEach(m=>{m.hidden=true})})};
await ev(()=>openCfg());await W(800);
for(let k=1;k<=7;k++){await p.screenshot({path:OUT+`/cfg${k}.png`});
 const t=await ev(()=>{const s=document.querySelector('.cfg-top small');return s?s.textContent:''});console.log('cfg',k,t,JSON.stringify({next:await rect('#cfgNext'),skip:await rect('.cfg-skip'),x:await rect('.cfg-x')}));
 await ev(()=>{const b=document.querySelector('.cfg-skip');if(b&&b.offsetParent)b.click();else document.getElementById('cfgNext').click()});await W(500)}
await hideAll();await ev(()=>{const r=document.getElementById('cfgRoot')||document.querySelector('.cfg');if(r)r.remove();document.querySelectorAll('[class^=cfg]').forEach(e=>{if(e.parentNode===document.body)e.remove()})});
await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=help]').click()});await W(300);
await ev(()=>{[...document.querySelectorAll('button.shr')].find(b=>/Assistente/.test(b.textContent)).click()});await W(500);
await shot('ass0',async()=>{},{input:'#aq, .ains input, textarea, input[type=text]'});
const inp=await ev(()=>{const m=document.querySelector('.modal:not([hidden]) input, .modal:not([hidden]) textarea');return m?m.id||m.tagName:''});console.log('inp',inp);
await p.fill('.modal:not([hidden]) input[type=text], .modal:not([hidden]) textarea, .modal:not([hidden]) input:not([type])','Come faccio firmare un preventivo?').catch(e=>console.log('fill',e.message.slice(0,80)));
await p.keyboard.press('Enter');await W(900);
await shot('ass1',async()=>{},{});
console.log(await ev(()=>[...document.querySelectorAll('.modal:not([hidden]) button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return b.textContent.trim().slice(0,20)+'|'+[r.x,r.y,r.width,r.height].map(Math.round)})));
await hideAll();
await ev(()=>openSettings());await W(300);
for(const k of ['us','tp','wa','pr','ld','in','lg','sc','dp','bk']){await shot('set_'+k,async()=>{await ev(k=>{setSp(k)},k)},{})}
await hideAll();
await shot('scan',async()=>{await ev(()=>{document.getElementById('mScan').hidden=false})},{});
await hideAll();
fs.writeFileSync(OUT+'/rects8.json',JSON.stringify(res));

await b.close();console.log(er)})();
