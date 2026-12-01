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
// login
const p0=await c.newPage();await p0.route('https://oebneptbsfxbfwafjhjw.supabase.co/**',r=>r.fulfill({status:404,body:'{}'}));await p0.goto('http://localhost:8792/');await p0.waitForTimeout(900);
await p0.evaluate(()=>{document.getElementById('authScr')&&(document.getElementById('authScr').hidden=false);document.documentElement.classList.add('noauth')});await p0.waitForTimeout(300);await p0.screenshot({path:OUT+'/login.png'});
const r0={};for(const [k,s] of Object.entries({accedi:'#au_go',crea:'#au_sw',dimenticata:'#au_fg'})){try{const bb=await p0.locator(s).first().boundingBox({timeout:500});r0[k]=bb&&{x:Math.round(bb.x),y:Math.round(bb.y),w:Math.round(bb.width),h:Math.round(bb.height)}}catch(e){}}res.login=r0;await p0.close();
await p.goto('http://localhost:8792/');await W(900);
await ev(()=>{document.getElementById('authScr')&&(document.getElementById('authScr').hidden=true);document.documentElement.classList.remove('noauth');document.getElementById('st_exAdd').click()});await W(500);
await ev(()=>{window.toast=()=>{}});
const TAB=i=>`#tabs >> nth=0`;
const tabs=async()=>{const o={};const bs=p.locator('#tabs button');for(let i=0;i<5;i++){try{const bb=await bs.nth(i).boundingBox({timeout:500});o['tab'+i]=bb&&{x:Math.round(bb.x),y:Math.round(bb.y),w:Math.round(bb.width),h:Math.round(bb.height)}}catch(e){}}return o};
async function shotT(name,setup,btns){await shot(name,setup,btns);Object.assign(res[name],await tabs())}
await shotT('home',async()=>{await ev(()=>setTab('home'))},{tutti:'#hTk',fab:'#hFab',riga:'#homeView .qrow >> nth=0'});
await shotT('clienti',async()=>{await ev(()=>setTab('clienti'))},{nuovo:'#addBtn',scan:'#cScan',riga:'#list .card >> nth=0'});
await shotT('lead',async()=>{await ev(()=>setTab('lead'))},{nuovo:'#lAdd',riga:'#leadView .card >> nth=0'});
await shotT('opp',async()=>{await ev(()=>setTab('opp'))},{nuovo:'#oAdd',kan:'#vKan',riga:'#oList .card >> nth=0'});
await shot('kanban',async()=>{await ev(()=>{setTab('opp');document.getElementById('vKan').click()})},{});
await ev(()=>{document.getElementById('vList').click()});
await shotT('altro',async()=>{await ev(()=>setTab('altro'))},{reg:'#moreView .qrow >> nth=0',task:'#moreView .qrow >> nth=1',prod:'#moreView .qrow >> nth=2',stat:'#moreView .qrow >> nth=3',mkt:'#moreView .qrow >> nth=4',set:'#moreView .qrow >> nth=5',aiuto:'#moreView .qrow >> nth=6',info:'#moreView .qrow >> nth=7'});
// cliente
await shot('cl_riep',async()=>{await ev(()=>{setTab('clienti');openSheet(clients[0])})},{chiama:'#acts a >> nth=0',mail:'#acts a >> nth=1',wa:'#acts a >> nth=2',tab_dati:'#cTabs button >> nth=1',tab_opp:'#cTabs button >> nth=2',tab_task:'#cTabs button >> nth=3',tab_priv:'#cTabs button >> nth=4',tab_storico:'#cTabs button >> nth=5'});
await shot('cl_dati',async()=>{await ev(()=>setPane('dati'))},{vcf:'#cl_vcf',salva:'#save',del:'#del'});
await ev(()=>{document.getElementById('cl_vcf').scrollIntoView({block:'center'})});await shot('cl_dati_fondo',async()=>{await ev(()=>{document.getElementById('cl_vcf').scrollIntoView({block:'center'})})},{vcf:'#cl_vcf',salva:'#save',del:'#del'});
await shot('cl_priv',async()=>{await ev(()=>{setPane('priv')})},{prep:'#p_prep',wa:'#p_wa',show:'#p_show'});
await shot('cl_storico',async()=>{await ev(()=>{setPane('stor')})},{});
await b.close();fs.writeFileSync(OUT+'/rects.json',JSON.stringify(res));console.log(er)})()
