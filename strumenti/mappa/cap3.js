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

const hideAll=async()=>{await ev(()=>{document.querySelectorAll('.sheet,.modal').forEach(m=>{m.hidden=true});const m=document.getElementById('mSign');if(m)m.remove()})};
const tb=async(sel,n)=>{const o={};const bs=p.locator(sel);for(let i=0;i<n;i++){try{const bb=await bs.nth(i).boundingBox({timeout:400});o['b'+i]=bb&&{x:Math.round(bb.x),y:Math.round(bb.y),w:Math.round(bb.width),h:Math.round(bb.height)}}catch(e){}}return o};
await ev(()=>{clients[0].telefono='+39 333 1234567';clients[0].email='laura@example.com'});
await shot('cl_wa',async()=>{await ev(()=>{setTab('clienti');openSheet(clients[0]);openWa(clients[0])})},{});
await hideAll();
await shot('cl_new',async()=>{await ev(()=>{setTab('clienti');openSheet(null)})},{});
await hideAll();
await shot('ld_new',async()=>{await ev(()=>{setTab('lead');openLead(null)})},{});
await hideAll();
await shot('op_new',async()=>{await ev(()=>{setTab('opp');openOpp(null)})},{});
await hideAll();
await shot('cl_tab_opp',async()=>{await ev(()=>{setTab('clienti');openSheet(clients[0]);setPane('op')})},{});
await shot('cl_tab_task',async()=>{await ev(()=>{setPane('tk')})},{});
await hideAll();
await shot('sign_dev',async()=>{await ev(()=>{setTab('opp');const o=opps.find(x=>(x.prodotti||[]).length)||opps[0];window.__o=o;openOpp(o);openSignFor(o)})},{});
await hideAll();
await shot('prod_lst',async()=>{await ev(()=>{setTab('prod');[...document.querySelectorAll('#prodView button')].find(b=>/Listini/.test(b.textContent)).click()})},{});
await shot('prod_mov',async()=>{await ev(()=>{setTab('prod');[...document.querySelectorAll('#prodView button')].find(b=>/Magazzino/.test(b.textContent)).click();pEd=prods[0];openMov('carico')})},{});
await hideAll();
await shot('stat_eng',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=an]')?document.querySelector('#appMenu [data-m=an]').click():0});await ev(()=>{[...document.querySelectorAll('button')].find(b=>/^Engagement/.test(b.textContent.trim())).click()})},{});
await hideAll();await ev(()=>setTab('home'));
await shot('mkt_camp',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=mkt]').click()});await ev(()=>{[...document.querySelectorAll('button')].find(b=>/^Campagne/.test(b.textContent.trim())).click()})},{});
await hideAll();await ev(()=>setTab('home'));
await shot('help_ass',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=help]').click()});await ev(()=>{[...document.querySelectorAll('button,.qrow')].find(b=>/Assistente/.test(b.textContent)).click()})},{});
await hideAll();await ev(()=>setTab('home'));
await ev(()=>openSettings());await W(300);
res.hub=await tb('#stHub button',14);console.log('hub',JSON.stringify(res.hub));
console.log(await ev(()=>[...document.querySelectorAll('#stHub button')].map(b=>b.textContent.trim().slice(0,22))));
for(const k of ['az','tm','ac','nt','vc','em','al','pv']){await shot('set_'+k,async()=>{await ev(k=>{setSp(k)},k)},{})}
fs.writeFileSync(OUT+'/rects3.json',JSON.stringify(res));

await b.close();console.log(er)})();
