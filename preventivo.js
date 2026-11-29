/* KRANG CRM - Pagina pubblica di firma del preventivo. Codice e chiave stanno dopo il # (codice.chiave) e non lasciano mai il browser:
   il preventivo arriva cifrato, si decifra qui; la risposta (con la firma) si cifra qui prima dell'invio. */
(()=>{
const API='https://oebneptbsfxbfwafjhjw.supabase.co/functions/v1/quote-sign',$=i=>document.getElementById(i);
const hs=decodeURIComponent((location.hash||'').slice(1)).trim(),[code,kb]=hs.split('.');
const st=$('st');
const say=(t,bad)=>{st.hidden=false;st.className='box'+(bad?' err':'');st.textContent=t};
const add=(p,t,c)=>{const e=document.createElement(p);if(c)e.className=c;e.textContent=t;return e};
const u8=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const b64u=u=>{let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
let KEY=null,D=null;
const eur=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(+n||0);
const fd=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(d||'');return m?m[3]+'/'+m[2]+'/'+m[1]:''};
async function dec(t){const b=u8(t);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},KEY,b.slice(12))))}
async function enc(o){const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},KEY,new TextEncoder().encode(JSON.stringify(o))));const r=new Uint8Array(12+ct.length);r.set(iv);r.set(ct,12);return b64u(r)}
function paint(){const d=$('doc');d.textContent='';
  if(D.logo&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(D.logo)){const im=document.createElement('img');im.src=D.logo;im.alt='';d.append(im)}
  d.append(add('h2',D.az||'Preventivo'),add('div','Preventivo n. '+D.num+' del '+fd(D.data)+(D.val?' · valido fino al '+fd(D.val):''),'m'));
  d.append(add('p','Spett.le '+(D.cli||'Cliente')));if(D.titolo)d.append(add('p',D.titolo));
  (D.righe||[]).forEach(r=>{const l=add('div','','pln'),x=document.createElement('div');x.append(add('b',r.n),add('small',r.q+(r.u?' '+r.u:'')+' × '+eur(r.p)+(+r.s?' − '+r.s+'%':'')+' · IVA '+r.iva+'%'));l.append(x,add('em',eur(r.imp)));d.append(l)});
  const row=(a,b,g)=>{const r=add('div','','ptt'+(g?' g':''));r.append(add('span',a),add('span',b));d.append(r)};
  row('Imponibile',eur(D.net));(D.iv||[]).forEach(x=>row('IVA '+x[0]+'% su '+eur(x[1]),eur(x[2])));row('Totale',eur(D.lordo),1);
  if((D.cond||'').trim())d.append(add('p',D.cond.trim(),'m'));if((D.note||'').trim())d.append(add('p',D.note.trim()))}
async function send(r,msg){
  for(const b of ['sGo','rGo'])$(b).disabled=true;
  try{const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k:code,r:await enc(r)})});
    if(res.status===409){done('Hai già risposto a questo preventivo: il titolare ha ricevuto la tua scelta.');return}
    if(res.status===429){say('Troppi tentativi ravvicinati. Riprova più tardi.',1);$('sGo').disabled=false;$('rGo').disabled=false;return}
    if(!res.ok)throw 0;done(msg)}
  catch(e){say('Non siamo riusciti a inviare la risposta. Riprova.',1);$('sGo').disabled=false;$('rGo').disabled=false}}
function done(t){st.hidden=true;['act','fs','fr'].forEach(i=>$(i).hidden=true);const o=$('ok');o.hidden=false;o.textContent=t}
/* firma: tratti in unità logiche (400 di larghezza), stesso formato dell'app */
function sign(){const cv=$('cv'),g=cv.getContext('2d');let S=[],cur=null,sc=1,dpr=Math.min(2,window.devicePixelRatio||1);
  const ink=()=>{g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);const k=sc*dpr;g.strokeStyle='#111';g.lineWidth=2.6*k;g.lineCap='round';g.lineJoin='round';S.forEach(s=>{g.beginPath();g.moveTo(s[0][0]*k,s[0][1]*k);if(s.length===1)g.lineTo(s[0][0]*k+.1,s[0][1]*k);for(let i=1;i<s.length;i++)g.lineTo(s[i][0]*k,s[i][1]*k);g.stroke()})};
  const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;sc=r.width/400;cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);ink()};
  const pt=e=>{const r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)/sc*2)/2,Math.round((e.clientY-r.top)/sc*2)/2]};
  const len=()=>S.reduce((n,s)=>n+s.length,0),upd=()=>{$('sGo').disabled=len()<12||!$('sn').value.trim()};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}cur=[pt(e)];S.push(cur);ink()};
  cv.onpointermove=e=>{if(!cur)return;e.preventDefault();const p=pt(e),l=cur[cur.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])<1.2)return;cur.push(p);ink()};
  const up=()=>{cur=null;upd()};cv.onpointerup=up;cv.onpointercancel=up;
  $('sn').addEventListener('input',upd);$('sCl').onclick=()=>{S=[];ink();upd()};
  try{new ResizeObserver(fit).observe(cv)}catch(e){addEventListener('resize',fit)}
  $('sGo').onclick=()=>{const nome=$('sn').value.trim().slice(0,80),P=10;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;S.forEach(s=>s.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}));
    const s=S.filter(a=>a.length).map(a=>a.map(p=>[Math.round((p[0]-x0+P)*2)/2,Math.round((p[1]-y0+P)*2)/2]));
    send({d:'ok',nome,ts:new Date().toISOString(),hx:D.hx||'',f:{s,w:Math.round(x1-x0+2*P),h:Math.round(y1-y0+2*P)}},'Grazie, abbiamo inviato la tua firma. Il titolare confermerà l’accettazione del preventivo.')};
  return fit}
async function init(){
  if(!/^[A-Za-z0-9_-]{20,64}$/.test(code||'')||!/^[A-Za-z0-9_-]{43}$/.test(kb||'')){say('Questo link non è valido. Apri il link completo che hai ricevuto.',1);return}
  let j;
  try{const r=await fetch(API+'?k='+encodeURIComponent(code));if(r.status===404){say('Questo link non è valido o è stato annullato dal titolare.',1);return}if(r.status===410){say('Questo link è scaduto. Chiedi al titolare di inviartene uno nuovo.',1);return}if(!r.ok)throw 0;j=await r.json()}
  catch(e){say('Il servizio non risponde. Riprova tra qualche minuto.',1);return}
  try{KEY=await crypto.subtle.importKey('raw',u8(kb),'AES-GCM',false,['encrypt','decrypt']);D=await dec(j.doc)}
  catch(e){say('Impossibile aprire il preventivo: il link è incompleto o danneggiato.',1);return}
  document.title='Preventivo n. '+D.num+(D.az?' · '+D.az:'');$('t').textContent='Preventivo n. '+D.num;$('az').textContent=D.az?D.az+' ti ha inviato un preventivo.':'';
  paint();st.hidden=true;$('app').hidden=false;
  if(j.done){done('Hai già risposto a questo preventivo: il titolare ha ricevuto la tua scelta.');return}
  if(D.val&&D.val<new Date().toISOString().slice(0,10)){$('act').hidden=true;say('Questo preventivo è scaduto il '+fd(D.val)+'. Chiedi al titolare di aggiornarlo.',1);return}
  const fit=sign();$('sn').value=D.sn||D.cli||'';
  $('bOk').onclick=()=>{$('act').hidden=true;$('fs').hidden=false;fit();$('sn').focus()};
  $('sBk').onclick=()=>{$('fs').hidden=true;$('act').hidden=false};
  $('bNo').onclick=()=>{$('act').hidden=true;$('fr').hidden=false;$('rm').focus()};
  $('rBk').onclick=()=>{$('fr').hidden=true;$('act').hidden=false};
  $('rGo').onclick=()=>send({d:'no',nome:(D.cli||'').slice(0,80),motivo:$('rm').value.trim().slice(0,500),ts:new Date().toISOString(),hx:D.hx||''},'Abbiamo registrato il tuo rifiuto. Grazie per la risposta.')}
init()})();
