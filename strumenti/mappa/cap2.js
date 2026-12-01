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

const hideAll=async()=>{await ev(()=>{document.querySelectorAll('.sheet,.modal').forEach(m=>{m.hidden=true});const m=document.getElementById('mSign');if(m)m.remove()})};
const bt=(sc,t)=>`${sc} >> text="${t}"`;
await shotT('home',async()=>{await hideAll();await ev(()=>setTab('home'))},{tutti:'#hTk',fab:'#hFab',riga:'#homeView .qrow >> nth=0',passi:'#homeView >> text=Primi passi'});
await shotT('clienti',async()=>{await ev(()=>setTab('clienti'))},{nuovo:'#addBtn',scan:'#cScan',riga:'#list .swp >> nth=0'});
await shotT('lead',async()=>{await ev(()=>setTab('lead'))},{nuovo:'#lAdd',riga:'#leadView .swp >> nth=0'});
await shotT('opp',async()=>{await ev(()=>setTab('opp'))},{nuovo:'#oAdd',kan:'#vKan',riga:'#oList .oc >> nth=0'});
await shot('kanban',async()=>{await ev(()=>{setTab('opp');document.getElementById('vKan').click()})},{});
await ev(()=>{document.getElementById('vList').click()});
await shotT('altro',async()=>{await ev(()=>setTab('more'))},{reg:'#moreView .qrow >> nth=0',task:'#moreView .qrow >> nth=1',prod:'#moreView .qrow >> nth=2',stat:'#moreView .qrow >> nth=3',mkt:'#moreView .qrow >> nth=4',set:'#moreView .qrow >> nth=5',aiuto:'#moreView .qrow >> nth=6',info:'#moreView .qrow >> nth=7'});
// cliente
const hd=l=>`#sheet button:has-text("${l}") >> nth=0`;
await shot('cl_riep',async()=>{await ev(()=>{setTab('clienti');openSheet(clients[0])})},{chiama:hd('Chiama'),mail:hd('Email'),wa:hd('WhatsApp'),task:hd('Task'),tab_dati:'#cTabs button >> nth=1',tab_opp:'#cTabs button >> nth=2',tab_task:'#cTabs button >> nth=3',tab_priv:'#cTabs button >> nth=4',tab_storico:'#cTabs button >> nth=5',preferito:'#favBtn'});
await shot('cl_dati',async()=>{await ev(()=>{setPane('dati');document.getElementById('cl_vcf').scrollIntoView({block:'center'})})},{vcf:'#cl_vcf',salva:'#save',del:'#del'});
await shot('cl_priv',async()=>{await ev(()=>{setPane('priv');document.getElementById('p_prep')&&document.getElementById('p_prep').scrollIntoView({block:'center'})})},{prep:'#p_prep',firma:'#sheet >> text=Raccogli consensi e firma'});
await shot('cl_storico',async()=>{await ev(()=>{setPane('comm')})},{call:'#cl_call',reg:'#cl_reg',mail:'#cm_new',wa:'#wa_new'});
await shot('cl_mail',async()=>{await ev(()=>{openCompose(clients[0])})},{apri:'#mc_open',copia:'#mc_copy',condividi:'#mc_share',inviata:'#mc_done'});
await hideAll();await ev(()=>openSheet(clients[0]));
await shot('cl_call',async()=>{await ev(()=>{openCallManual(clients[0],false)})},{});
await hideAll();await ev(()=>openSheet(clients[0]));
await shot('cl_wa',async()=>{await ev(()=>{openWa(clients[0])})},{});
await hideAll();
// lead
await shot('ld_sheet',async()=>{await ev(()=>{setTab('lead');openLead(leads[0])})},{rispondi:'#l_reply',wa:'#l_wa',chiama:'#l_call',conv:'#l_conv',scarta:'#l_scarta'});
await shot('ld_sheet_fondo',async()=>{await ev(()=>{document.getElementById('l_conv').scrollIntoView({block:'center'})})},{conv:'#l_conv',scarta:'#l_scarta',save:'#l_save',vcf:'#l_vcf'});
await shot('ld_conv',async()=>{await ev(()=>{document.getElementById('l_conv').click()})},{});
await hideAll();
// opportunita
await shot('op_sheet',async()=>{await ev(()=>{setTab('opp');const o=opps.find(x=>(x.preventivi||[]).length)||opps[0];window.__o=o;openOpp(o)})},{});
await shot('op_sheet_prod',async()=>{await ev(()=>{document.getElementById('o_addCat').scrollIntoView({block:'center'})})},{cat:'#o_addCat',riga:'#o_addProd',nuovoQ:'#o_addQ',salva:'#oSave'});
await shot('op_pick',async()=>{await ev(()=>{document.getElementById('o_addCat').click()})},{});
await ev(()=>{document.getElementById('mPick').hidden=true});
await shot('op_quote',async()=>{await ev(()=>{const o=window.__o;const q=(o.preventivi||[])[0]||{id:'qd',num:'2026-001',data:ymd(),stato:'bozza',validita:30,righe:(o.prodotti||[]).map(p=>({...p})),cond:'',note:''};if(!(o.preventivi||[]).length)(o.preventivi=o.preventivi||[]).push(q);openQuote(o,q,false)})},{});
await shot('op_quote_fondo',async()=>{await ev(()=>{const e=document.getElementById('qSign');e&&e.scrollIntoView({block:'start'});window.scrollBy(0,0)})},{firma:'#qSign button >> nth=0',link:'#qOnl button >> nth=0',pdf:'#qPdf',mail:'#qSend',wa:'#qWa',salva:'#qSave'});
await hideAll();
// altro
await shot('tk_list',async()=>{await ev(()=>{tkList()})},{});
await shot('tk_new',async()=>{await ev(()=>{document.querySelector('.pls').click()})},{});
await hideAll();
await shot('prod_cat',async()=>{await ev(()=>{setTab('prod')})},{nuovo:'#pAdd',cat:'#prodView >> text=Catalogo',list:'#prodView >> text=Listini',mag:'#prodView >> text=Magazzino'});
await shot('prod_mag',async()=>{await ev(()=>{[...document.querySelectorAll('#prodView button')].find(b=>/Magazzino/.test(b.textContent)).click()})},{});
await shot('prod_new',async()=>{await ev(()=>{document.getElementById('pAdd').click()})},{});
await hideAll();
await shot('stat',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=an]').click()})},{});
await hideAll();await ev(()=>setTab('home'));
await shot('mkt',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=mkt]').click()})},{});
await hideAll();await ev(()=>setTab('home'));
await shot('set',async()=>{await ev(()=>{openSettings()})},{});
await shot('set_fondo',async()=>{await ev(()=>{document.getElementById('mSet').querySelectorAll('.sp,.gt,h2')[6]&&document.getElementById('mSet').querySelectorAll('.sp,.gt,h2')[6].scrollIntoView()})},{});
await hideAll();
await shot('reg',async()=>{await ev(()=>{openReg()})},{});
await hideAll();
await shot('help',async()=>{await ev(()=>{setTab('more');document.querySelector('#appMenu [data-m=help]').click()})},{});
await hideAll();
await shot('info',async()=>{await ev(()=>{document.querySelector('#appMenu [data-m=info]').click()})},{});
await hideAll();
await b.close();fs.writeFileSync(OUT+'/rects.json',JSON.stringify(res));console.log(er)})()
