import json,os,shutil
B={'login':'be16cfdde4f2198978e4b397938b00df','home':'e06e0e634d4a4f65231159aac73a0745','tk_list':'f95a6730f1e48efc4fa9906cb40a91fa','tk_new':'8b93eb2b6b246cbdedbe7c39d9713ffa','clienti':'8ec61bff0852f51866d2343e8229301b','cl_riep':'d6c09063cdcf97cb44b24bb93cb3f320','cl_dati':'c18c1371a25fe0d2507253c62b8c6755','cl_priv':'3113a5d6b2445db07049dc5eecae8587','cl_storico':'9715b7ec05e21a889aaeff4b860ee832','cl_mail':'ebf5942488554664562e9f99aa8f0355','cl_call':'ce20ac8ebb0ec0549c780b39a942a231','lead':'20b30114e1b83889861dd5873a963c3b','ld_conv':'81b8fd36818e55271ddaaa764f226a90','opp':'fb47471536ed3a1c9518ba1ffade6900','kanban':'09084455cc748a110b28068fa3d70115','op_sheet':'6ea87f2fd75e4b085fe1a79b013d9ee2','op_sheet_prod':'4e76e844744d56c65f5b067bd38daf64','op_pick':'219f983a1f4e00572511309ab9ffb88e','op_quote':'f3f2d303521eadfc7887579e6ff423b2','op_quote_fondo':'662b078d8a51e351489908d2aa870eeb','altro':'fb837cb8ad97f9aaa9dbc172a985d51b','prod_cat':'f7a6e8c421b2855f9acffd1005c76249','prod_mag':'c1d9828db27a55255d7e9aea29084f6d','prod_new':'fc48ca50d689858ec1e02fbee16b091b','stat':'f678bafedf393085a55a5dec10247753','mkt':'8986773db37546b2251e0031c4c873f3','set':'3f9133005679067aa3a0f6ade4f448a6','reg':'fe04468eee05c60e6780c2ac4840ea51','help':'ecf932941fa450728f035f558d959647','info':'0035413230fc32461844eabc0078607e','ld_sheet_fondo':'702d26ce443d7022f20d21f1f35a699d'}
B.update({'cl_wa':'d1bff9caa1f72676c8c12bdc6eb0c1ae','cl_new':'c7b3d2d2c5939e749382561177beb97e','ld_new':'f39abf485ee5336ad39c00dbc6a6159a','op_new':'dfd97b7a404aaee7140f79553807727b','cl_tab_opp':'7df09fea702e694c9f18f2381d92f2fc','cl_tab_task':'e44400dcd124fb73d2920e6c83fe1b73','sign_dev':'54b86ccd9974aff3ad4a0541442c727c','prod_lst':'7489ce2166fa8f9be1b30a927e14989f','prod_mov':'e9d5f654f729daa0534fb8c91012b380','stat_eng':'ba9aae5525c22c520b3529246d344295','mkt_camp':'3b3fffc123d7014a2f5b353722240854','help_ass':'5e4f25e778c6a0c2385379479d301fcf','set_az':'6d5da8807807f745027192bcb3517b0f','set_tm':'357ffafa972b2c4676af645b6cd848e6','set_ac':'9e4391abba6a386b8f9f42606b10d8b2','set_em':'8d7394d1c38d6db1151c931de6b440dc','set_al':'a48c898a63d38a71fe704959b66ac47f','set_pv':'8ba2e075ce31a33137c14a0290e8e620','set_vc':'7a9f4d48c40f08e8fb5b0ebaad7b441d','set_fondo2':'81d77f5b9ead67f316b5a032a31e339a','qs1':'c35387088332c1620e96654a2a012a17','qs2':'616080d01361a3bb12cc4f0343c48be5'})
R=json.load(open('/tmp/man2/shots/rects.json'))
R['cl_storico']={'wa':dict(x=200,y=366,w=174,h=44),'mail':dict(x=16,y=366,w=174,h=44),'call':dict(x=243,y=302,w=52,h=44)}
R['cl_riep']['tab_priv']=dict(x=368,y=185,w=22,h=46)
R['clienti']['fab']=dict(x=320,y=712,w=54,h=54)
a=R['altro'];R['altro']=dict(a,task=a['reg'],prod=a['task'],stat=a['prod'],mkt=a['stat'],reg=a['mkt'])
R['stat']={'eng':dict(x=262,y=136,w=107,h=44)};R['mkt']={'camp':dict(x=265,y=99,w=104,h=44)};R['help']={'ass':dict(x=41,y=466,w=308,h=63)}
R['prod_mag']={'mov':dict(x=99,y=495,w=44,h=40)}
R['set']={'az':dict(x=17,y=102,w=356,h=64),'tm':dict(x=17,y=166,w=356,h=64),'ac':dict(x=17,y=230,w=356,h=64),'asp':dict(x=17,y=359,w=356,h=62)}
R['set_fondo2']={'em':dict(x=17,y=56,w=356,h=64),'al':dict(x=17,y=184,w=356,h=63),'pv':dict(x=17,y=524,w=356,h=64),'vc':dict(x=17,y=588,w=356,h=64)}
R['tk_list']={};R['tk_new']={}
S=2/3;W=260;H=562;PITCH=1100;X=480
EL=[];n=[0]
def nid():n[0]+=1;return 'e%d'%n[0]
def add(d):i=nid();EL.append((i,d));return i
IMG={}  # screen id -> (id,x,y)
OV={}
rows=[ # title, [(sid,img,col, caption title, desc, arrows[(rect,child,label)], notes[(rect,label)])]
]
def R_(y,title,items):rows.append((y,title,items))
# arrows target by screen id
R_(0,'Accesso e Home',[
 ('login','login',0,'Accesso','Entri con email e password. I dati restano cifrati: li legge solo chi ha la password.',[('accedi','home','Accedi')],[('crea','Crea account'),('dimenticata','Password dimenticata')]),
 ('home','home',1,'Home','Cosa fare oggi: scadenze, task, lead da valutare e numeri delle vendite. In basso la barra: Home, Clienti, Lead, Opportunità, Altro.',[('tutti','tk_list','Tutti i task'),('fab','tk_new','+ Nuovo')],[('riga','Tocca una riga: apre la scheda collegata'),('passi','Primi passi: guida di avvio')]),
 ('tk_list','tk_list',2,'Task','Elenco dei task aperti e svolti. Il + crea un nuovo task.',[],[]),
 ('tk_new','tk_new',3,'Nuovo task','Cosa fare, scadenza, ora, nota e cliente collegato. Salva e compare in Home.',[],[]),
])
R_(1,'Clienti',[
 ('clienti','clienti',0,'Clienti','Rubrica con filtri e ricerca. Scorri una riga a sinistra per chiamare, a destra per scrivere.',[('riga','cl_riep','Apri la scheda'),('fab','cl_new','+ Nuovo cliente')],[('scan','Scansiona biglietto da visita')]),
 ('cl_riep','cl_riep',1,'Scheda cliente · Riepilogo','Contatti rapidi, prossimo passo, task e opportunità aperte. Le schede si scorrono.',[('tab_dati','cl_dati','Dati'),('tab_priv','cl_priv','Privacy'),('tab_priv','cl_storico','Storico'),('tab_opp','cl_tab_opp','Opportunità'),('tab_task','cl_tab_task','Task')],[('mail','Email'),('task','Nuovo task'),('preferito','Preferito')]),
 ('cl_dati','cl_dati',2,'Dati','Anagrafica modificabile. In fondo: salva nella rubrica del telefono (vCard) ed elimina cliente.',[],[('vcf','Salva nella rubrica del telefono'),('del','Elimina cliente')]),
 ('cl_priv','cl_priv',3,'Privacy','Informativa e consensi (GDPR): reinvio, firma sul dispositivo, richiesta di anonimizzazione.',[],[('prep','Reinvia informativa'),('firma','Raccogli consensi e firma')]),
 ('cl_storico','cl_storico',4,'Storico','Cronologia di chiamate, email e WhatsApp con il cliente; da qui puoi scrivere o registrare.',[('mail','cl_mail','Email'),('call','cl_call','Chiamata'),('wa','cl_wa','WhatsApp')],[]),
 ('cl_mail','cl_mail',5,'Email','Testo pronto (ringraziamento, preventivo, seguito): si apre nell’app posta o si copia.',[],[('apri','Apri posta'),('copia','Copia'),('inviata','Segna come inviata')]),
 ('cl_call','cl_call',6,'Registra chiamata','Esito, durata e note; si può fissare il richiamo.',[],[]),
])
R_(3,'Lead',[
 ('lead','lead',0,'Lead','Richieste da valutare (modulo web, email, manuali).',[('riga','ld_sheet_fondo','Apri il lead'),('nuovo','ld_new','+ Nuovo lead')],[]),
 ('ld_sheet_fondo','ld_sheet_fondo',1,'Scheda lead','Dati del contatto e azioni: converti, salva in rubrica o scarta.',[('conv','ld_conv','Converti in prospect')],[('vcf','Salva nella rubrica del telefono'),('scarta','Scarta lead')]),
 ('ld_conv','ld_conv',2,'Conversione','Scegli persona fisica o azienda: il lead diventa cliente prospect.',[],[]),
 ('ld_new','ld_new',3,'Nuovo lead','Incolla l’email o il messaggio del form: nome, email e richiesta vengono ricavati da soli; oppure inserisci a mano.',[],[]),
])
R_(4,'Opportunità e preventivi',[
 ('opp','opp',0,'Opportunità','Trattative aperte con valore e probabilità; vista elenco o kanban.',[('riga','op_sheet','Apri'),('kan','kanban','Vista kanban'),('nuovo','op_new','+ Nuova opportunità')],[]),
 ('op_sheet','op_sheet',1,'Scheda opportunità','Titolo, cliente, fase, valore, probabilità e chiusura prevista.',[],[]),
 ('op_sheet_prod','op_sheet_prod',2,'Prodotti e preventivi','Righe prodotto con prezzo, sconto e margine; da qui nasce il preventivo.',[('cat','op_pick','Dal catalogo'),('nuovoQ','op_quote','Nuovo preventivo')],[('riga','Riga libera')]),
 ('op_pick','op_pick',3,'Catalogo','Cerca e tocca un prodotto: entra con il prezzo di listino.',[],[]),
 ('op_quote','op_quote',4,'Preventivo','Righe, IVA, totali, validità e stato (bozza, inviato, accettato, rifiutato).',[],[]),
 ('op_quote_fondo','op_quote_fondo',5,'Accettazione e invio','Firma ora sul dispositivo, link per firma a distanza, oppure PDF/email senza firma.',[('firma','sign_dev','Firma ora (cliente presente)'),('link','qs1','Link per firma a distanza')],[('pdf','PDF senza firma'),('mail','Email senza firma')]),
 ('kanban','kanban',6,'Kanban','Colonne per fase: sposti le trattative da una fase all’altra.',[],[]),
])
R_(6,'Altro (menu)',[
 ('altro','altro',0,'Altro','Menu delle sezioni secondarie.',[('task','tk_list2','Task'),('stat','stat','Statistiche'),('mkt','mkt','Marketing'),('reg','reg','Registro'),('set','set','Impostazioni'),('aiuto','help','Aiuto'),('info','info','Info'),('prod','prod_cat','Prodotti')],[]),
 ('tk_list2','tk_list',1,'Task','Come in Home: elenco e nuovo task.',[],[]),
 ('stat','stat',2,'Statistiche (beta)','Funnel lead → cliente, opportunità e vendite; scheda Engagement.',[('eng','stat_eng','Engagement')],[]),
 ('mkt','mkt',3,'Marketing (beta)','Segmenti pronti e campagne verso gruppi di clienti con consenso.',[('camp','mkt_camp','Campagne')],[]),
 ('reg','reg',4,'Registro attività','Chi ha fatto cosa e quando, con filtri per tipo e periodo.',[],[]),
 ('set','set',5,'Impostazioni','Azienda, collaboratori, account, notifiche, rubrica (import/export), email, aspetto.',[('az','set_az','Profilo azienda'),('tm','set_tm','Collaboratori'),('ac','set_ac','Account'),('asp','set_fondo2','Altre voci (scorri)')],[]),
 ('help','help',6,'Aiuto e primi passi','Guida, primi passi e assistente.',[('ass','help_ass','Assistente')],[]),
 ('info','info',7,'Info','Versione, novità, privacy e termini.',[],[]),
])
R_(9,'Prodotti',[
 ('prod_cat','prod_cat',1,'Prodotti · Catalogo','Catalogo, listini e magazzino. Il + crea un prodotto.',[('mag','prod_mag','Magazzino'),('nuovo','prod_new','+ Nuovo prodotto'),('list','prod_lst','Listini')],[]),
 ('prod_mag','prod_mag',2,'Magazzino','Giacenze, movimenti di carico e scarico, soglia scorta.',[('mov','prod_mov','Carico / Scarico')],[]),
 ('prod_new','prod_new',3,'Nuovo prodotto','Codice, nome, categoria, prezzo, IVA, costo e margine.',[],[]),
 ('prod_lst','prod_lst',4,'Listini','Listini per paese o cliente con sconto sul prezzo base; soglia di approvazione sconti.',[],[]),
 ('prod_mov','prod_mov',5,'Carico / Scarico','Quantità e nota: aggiorna la giacenza e lascia traccia nel registro.',[],[]),
])
R_(2,'Clienti · altre schermate',[
 ('cl_new','cl_new',1,'Nuovo cliente','Persona o azienda: anagrafica, contatti, indirizzo e note.',[],[]),
 ('cl_tab_opp','cl_tab_opp',2,'Cliente · Opportunità','Trattative collegate al cliente.',[],[]),
 ('cl_tab_task','cl_tab_task',3,'Cliente · Task','Cose da fare legate al cliente.',[],[]),
 ('cl_wa','cl_wa',4,'WhatsApp','Messaggi rapidi pronti; si apre WhatsApp e il messaggio resta registrato.',[],[]),
])
R_(5,'Opportunità · firma e link',[
 ('op_new','op_new',1,'Nuova opportunità','Titolo, cliente, fase, valore e tempi; poi si aggiungono prodotti e preventivo.',[],[]),
 ('sign_dev','sign_dev',5,'Firma sul dispositivo','Il cliente firma con il dito: il preventivo passa ad accettato.',[],[]),
 ('qs1','qs1',6,'Pagina pubblica del preventivo','Il cliente apre il link, legge il preventivo e sceglie se accettare o rifiutare.',[('__scroll__','qs2','Il cliente firma e invia')],[]),
 ('qs2','qs2',7,'Firma del cliente','Firma e nome: la risposta torna nell’app, cifrata.',[],[]),
])
R_(7,'Altro · dettagli',[
 ('stat_eng','stat_eng',2,'Statistiche · Engagement','Contatti con i clienti, messaggi e consensi.',[],[]),
 ('mkt_camp','mkt_camp',3,'Marketing · Campagne','Campagne attive e chiuse; Nuova campagna crea l’invio a un segmento.',[],[]),
 ('help_ass','help_ass',6,'Assistente','Domande in italiano sull’uso dell’app, con risposte dal manuale.',[],[]),
])
R_(8,'Impostazioni',[
 ('set_az','set_az',1,'Profilo azienda','Logo, nome, P.IVA, sede, contatti: compaiono su preventivi e documenti.',[],[]),
 ('set_tm','set_tm',2,'Collaboratori','Invita chi lavora con te e scegli cosa vede.',[],[]),
 ('set_ac','set_ac',3,'Account','Sincronizzazione cifrata, accessi recenti, esci e cancella account.',[],[]),
 ('set_fondo2','set_fondo2',4,'Impostazioni · altre voci','Email, WhatsApp, allegati, preventivi, lead, privacy, rubrica, duplicati, backup.',[('em','set_em','Email'),('al','set_al','Allegati'),('pv','set_pv','Privacy'),('vc','set_vc','Rubrica')],[]),
 ('set_em','set_em',5,'Email','Mittente, firma e indirizzo di contatto.',[],[]),
 ('set_al','set_al',6,'Allegati e brochure','Listino prezzi e brochure da allegare alle risposte.',[],[]),
 ('set_pv','set_pv',7,'Privacy e conservazione','Informativa, tempi di conservazione e revisione dei dati.',[],[]),
 ('set_vc','set_vc',8,'Rubrica: importa ed esporta','Importa contatti da file vCard o esportali per la rubrica del telefono.',[],[]),
])
# title
add(dict(type='text',x=0,y=-330,text='KRANG CRM · mappa dell’app',size='title'))
add(dict(type='text',x=0,y=-250,text='Ogni schermata reale; le frecce partono dal tasto che la apre.',size='large'))
add(dict(type='shape',kind='rounded',x=0,y=-190,w=26,h=18,color='white',hollow=True,stroke='terracotta',text=''))
add(dict(type='text',x=40,y=-192,text='Tasto che apre un’altra schermata (freccia)',size='body'))
add(dict(type='shape',kind='rounded',x=520,y=-190,w=26,h=18,color='white',hollow=True,stroke='blue',text=''))
add(dict(type='text',x=560,y=-192,text='Altro tasto spiegato sotto la schermata',size='body'))
cont=[]
# first pass: place images
pos={}
for y,title,items in rows:
    ry=y*PITCH//1000*1 if False else y*PITCH
    ncol=max(c for _,_,c,*_ in items)+1
    cid=add(dict(type='container',x=-40,y=ry-190,w=ncol*X+W-0+40-0+(0),h=1010,text=title))
    for sid,img,c,*_ in items:
        pos[sid]=(c*X,ry,img)
# images
ids={}
for y,title,items in rows:
    for sid,img,c,ct,desc,arrs,notes in items:
        x,ry,_=pos[sid]
        ids[sid]=add(dict(type='image',x=x,y=ry,w=W,h=H,src='/_blob/'+B[img]))
# overlays and captions
trunk_used={}
for y,title,items in rows:
    ry=y*PITCH
    for sid,img,c,ct,desc,arrs,notes in items:
        x=c*X
        rk=R[img] if img in R else {}
        lines=['**'+ct+'**',desc]
        k=0
        for rect,label in notes:
            r=rk.get(rect)
            if not r:continue
            k+=1
            ox,oy,ow,oh=x+r['x']*S,ry+r['y']*S,max(r['w']*S,14),max(r['h']*S,14)
            add(dict(type='shape',kind='rounded',x=int(ox),y=int(oy),w=int(ow),h=int(oh),color='white',hollow=True,stroke='blue',text=''))
            add(dict(type='text',x=int(ox)-14,y=int(oy)-8,text='**%d**'%k,size='small',color='blue'))
            lines.append('%d. %s'%(k,label))
        for j,(rect,child,label) in enumerate(arrs):
            if rect=='__scroll__':
                add(dict(type='arrow',**{'from':ids[sid],'to':ids[child]},fromSide='right',toSide='left',label=label));continue
            r=rk.get(rect)
            ox,oy,ow,oh=x+r['x']*S,ry+r['y']*S,max(r['w']*S,14),max(r['h']*S,14)
            key=(sid,rect)
            if key not in OV:
                OV[key]=add(dict(type='shape',kind='rounded',x=int(ox),y=int(oy),w=int(ow),h=int(oh),color='white',hollow=True,stroke='terracotta',text=''))
            cx=ox+ow/2
            cxp,cyp,_=pos[child]
            t=x+W+20+10*(j+1)
            dx=int(t-(cx))
            if cyp==ry and cxp==x+X:
                # adjacent child, enters left side
                if len(arrs)==1 or True:
                    d=dict(type='arrow',**{'from':OV[key],'to':ids[child]},fromSide='right',toSide='left',bends=['h',dx],label=label)
            else:
                chy=-(H/2)-40-12*j-(0 if cyp==ry else 0)
                if cyp!=ry: chy=-(H/2)-40-12*j
                d=dict(type='arrow',**{'from':OV[key],'to':ids[child]},fromSide='right',toSide='top',bends=['h',dx,int(chy)],label=label)
            add(d)
        # adjacent child arrow gets label too; caption
        add(dict(type='text',x=x,y=ry+H+22,text='\n'.join(lines),size='small',wrap=W))
# scroll arrows (image to image)
for a,b,l in [('op_sheet','op_sheet_prod','Scorri in basso'),('op_quote','op_quote_fondo','Scorri in basso')]:
    add(dict(type='arrow',**{'from':ids[a],'to':ids[b]},fromSide='right',toSide='left',label=l))
EL=[(i,d) for i,d in EL]

# ======== pass 2: guida, assistente, impostazioni, pagine pubbliche
B.update({'cfg1':'a7ec6157cf5b194fa71f7b06ea77bd5c','cfg2':'a21eeace65cf82f901db896d97e9657b','cfg3':'5f7bbb8181ea126a2a98d8430fbb862c','wel':'391d125d492bcd23632486ec10c33bd4','ass1':'3f96b168abbc946853a9f61604756d35','set_us':'d40fdf6d412dce2c1acbbd9dc7c72fb4','set_tp':'85dc860377a5ed99256fe5278c499422','set_wa':'f3f3b31abf130af6e2ea9739c8f71b2f','set_pr':'6932a4492eee225855bfeb4cf9cef162','set_ld':'5b2d8a0f540aae1f63a35775b40eaa58','set_in':'6391c5a1ec28b39d4ee41b79482dbe0f','set_lg':'f0b5059126cf0e7018f22a8cef2d31de','set_sc':'571a16602ae8c747522db88b4d40410f','set_dp':'4e610aa182f6bf7cab25d5fdd1d03e4f','set_bk':'6797e4878a3e2ce59c8d701fbc038f3e','scan':'33458928bd8b0e44a2163605ae2092b8','consent':'38e6e52ccb0bbc7006107c4d6d1df7c0','set_nt':'01f8b582f4ff15f78817a1c3ac5c6d07'})
R['help']=dict(R['help'],cfg=dict(x=41,y=320,w=308,h=82),wel=dict(x=41,y=402,w=308,h=64))
R['help_ass']={'inp':dict(x=12,y=788,w=312,h=44)}
R['set']=dict(R['set'],us=dict(x=17,y=294,w=356,h=64),inn=dict(x=17,y=463,w=356,h=64),lg=dict(x=17,y=528,w=356,h=63),nt=dict(x=17,y=634,w=356,h=63),more=dict(x=17,y=740,w=356,h=64))
R['set_fondo2']=dict(R['set_fondo2'],wa=dict(x=17,y=120,w=356,h=64),pr=dict(x=17,y=290,w=356,h=64),ld=dict(x=17,y=354,w=356,h=63),sc=dict(x=17,y=460,w=356,h=64),dp=dict(x=17,y=653,w=356,h=64),bk=dict(x=17,y=717,w=356,h=63))
R['cfg1']={'avanti':dict(x=20,y=697,w=350,h=44),'skip':dict(x=126,y=800,w=138,h=32),'x':dict(x=327,y=14,w=43,h=36)}
R['cfg2']={'avanti':dict(x=172,y=697,w=198,h=44)}
R['ass1']={'vai':dict(x=27,y=674,w=293,h=44)}
def newrow(yi,title,items):
    ry=yi*PITCH;ncol=max(c for _,_,c,*_ in items)+1
    add(dict(type='container',x=-40,y=ry-190,w=ncol*X+W+40,h=1010,text=title))
    for sid,img,c,ct,desc,notes in items:pos[sid]=(c*X,ry,img)
    for sid,img,c,ct,desc,notes in items:
        x,ry,_=pos[sid];ids[sid]=add(dict(type='image',x=x,y=ry,w=W,h=H,src='/_blob/'+B[img]))
    for sid,img,c,ct,desc,notes in items:
        x,ry,_=pos[sid];rk=R.get(img,{});lines=['**'+ct+'**',desc];k=0
        for rect,label in notes:
            r=rk.get(rect)
            if not r:continue
            k+=1;ox,oy,ow,oh=x+r['x']*S,ry+r['y']*S,max(r['w']*S,14),max(r['h']*S,14)
            add(dict(type='shape',kind='rounded',x=int(ox),y=int(oy),w=int(ow),h=int(oh),color='white',hollow=True,stroke='blue',text=''))
            add(dict(type='text',x=int(ox)-14,y=int(oy)-8,text='**%d**'%k,size='small',color='blue'))
            lines.append('%d. %s'%(k,label))
        add(dict(type='text',x=x,y=ry+H+22,text='\n'.join(lines),size='small',wrap=W))
def arr(sid,rect,child,label,j):
    x,ry,img=pos[sid];r=R[img][rect]
    ox,oy,ow,oh=x+r['x']*S,ry+r['y']*S,max(r['w']*S,14),max(r['h']*S,14)
    key=(sid,rect)
    if key not in OV:OV[key]=add(dict(type='shape',kind='rounded',x=int(ox-2),y=int(oy-2),w=int(ow+4),h=int(oh+4),color='white',hollow=True,stroke='terracotta',text=''))
    cx=ox+ow/2;cxp,cyp,_=pos[child];t=x+W+20+10*(j+1);dx=int(t-cx)
    if cyp==ry and cxp==x+X:d=dict(type='arrow',**{'from':OV[key],'to':ids[child]},fromSide='right',toSide='left',bends=['h',dx],label=label)
    else:d=dict(type='arrow',**{'from':OV[key],'to':ids[child]},fromSide='right',toSide='top',bends=['h',dx,int(-(H/2)-40-12*j)],label=label)
    add(d)
newrow(10,'Impostazioni · altre schermate',[
 ('set_us','set_us',1,'Utilizzo','Spazio usato e disponibile dei tuoi dati.',[]),
 ('set_tp','set_tp',2,'Aspetto','Disposizione (classica o nuova) e colori dell’app.',[]),
 ('set_in','set_in',3,'Installa l’app','Come aggiungere KRANG alla schermata Home del telefono.',[]),
 ('set_lg','set_lg',4,'Termini e informativa dell’app','Condizioni d’uso e informativa privacy dell’app.',[]),
 ('set_nt','set_nt',5,'Notifiche push','Attiva gli avvisi sul dispositivo (su iPhone serve l’app installata).',[]),
 ('set_wa','set_wa',6,'WhatsApp','Prefisso paese, messaggi rapidi e informativa nei messaggi ai lead.',[]),
 ('set_pr','set_pr',7,'Preventivi','Validità predefinita e condizioni che compaiono nel preventivo.',[]),
 ('set_ld','set_ld',8,'Lead','Pulizia automatica, informativa nelle risposte e fonti esterne (chiave API).',[]),
])
newrow(11,'Impostazioni · sicurezza e dati',[
 ('set_sc','set_sc',1,'Accesso e sicurezza','Blocco con biometria e PIN di emergenza.',[]),
 ('set_dp','set_dp',2,'Anagrafiche duplicate','Trova e unisci le schede doppie.',[]),
 ('set_bk','set_bk',3,'Backup, accessi ed esempi','Esporta e importa i dati; carica o rimuovi i dati di esempio.',[]),
])
newrow(12,'Aiuto · guida passo passo',[
 ('wel','wel',2,'Primi passi','Elenco dei passi per cominciare, con avanzamento (es. 2 di 4).',[]),
 ('cfg1','cfg1',3,'Configurazione guidata · 1','Passo 1 di 6: installazione dell’app.',[('skip','Salta questo passo'),('x','Esci dalla guida')]),
 ('cfg2','cfg2',4,'Configurazione guidata · 2','Passo 2: cifratura dei dati. Seguono azienda, privacy, biometria e notifiche.',[]),
 ('cfg3','cfg3',5,'Configurazione guidata · 3','Passo 3: la tua azienda (nome, P.IVA, sede, email di contatto).',[]),
])
# schermate che si aggiungono a righe esistenti
for sid,img,c,rowi,ct,desc,notes in [('scan','scan',5,2,'Scansione biglietto da visita','Legge il biglietto con la fotocamera e precompila la scheda.',[]),('consent','consent',6,2,'Pagina pubblica dei consensi','Il cliente sceglie i consensi facoltativi dal link ricevuto.',[]),('ass1','ass1',7,7,'Assistente · risposta','Risposta con i passaggi e il tasto per andare alla schermata giusta.',[('vai','Vai a…: apre la schermata indicata')])]:
    x=c*X;ry=rowi*PITCH;pos[sid]=(x,ry,img);ids[sid]=add(dict(type='image',x=x,y=ry,w=W,h=H,src='/_blob/'+B[img]))
    rk=R.get(img,{});lines=['**'+ct+'**',desc];k=0
    for rect,label in notes:
        r=rk[rect];k+=1;ox,oy,ow,oh=x+r['x']*S,ry+r['y']*S,r['w']*S,r['h']*S
        add(dict(type='shape',kind='rounded',x=int(ox),y=int(oy),w=int(ow),h=int(oh),color='white',hollow=True,stroke='blue',text=''))
        add(dict(type='text',x=int(ox)-14,y=int(oy)-8,text='**%d**'%k,size='small',color='blue'))
        lines.append('%d. %s'%(k,label))
    add(dict(type='text',x=x,y=ry+H+22,text='\n'.join(lines),size='small',wrap=W))
# patch container widths
for i,d in EL:
    if d['type']=='container' and d['text']=='Clienti · altre schermate':d['w']=7*X+W-X+40
    if d['type']=='container' and d['text']=='Altro · dettagli':d['w']=8*X+W+40-X+X-0 if False else 8*X+W+40
# asp arrow -> set_tp
for i,d in EL:
    if d['type']=='arrow' and d.get('from')==OV[('set','asp')] and d.get('to')==ids['set_fondo2']:d['to']=ids['set_tp'];d['label']='Aspetto'
arr('set','nt','set_nt','Notifiche push',4);arr('set','us','set_us','Utilizzo',5);arr('set','inn','set_in','Installa l’app',6);arr('set','lg','set_lg','Termini',7);arr('set','more','set_fondo2','Altre voci (scorri)',8)
arr('set_fondo2','wa','set_wa','WhatsApp',4);arr('set_fondo2','pr','set_pr','Preventivi',5);arr('set_fondo2','ld','set_ld','Lead',6);arr('set_fondo2','sc','set_sc','Accesso e sicurezza',7);arr('set_fondo2','dp','set_dp','Duplicate',8);arr('set_fondo2','bk','set_bk','Backup',9)
arr('help','wel','wel','Primi passi',1);arr('help','cfg','cfg1','Configurazione guidata',2)
arr('help_ass','inp','ass1','Scrivi una domanda',0)
arr('clienti','scan','scan','Scansiona biglietto',2);arr('cl_priv','prep','consent','Link inviato al cliente',0)
arr('cfg1','avanti','cfg2','Avanti',0);arr('cfg2','avanti','cfg3','Avanti',0)

shutil.rmtree('/home/claude/nb',ignore_errors=True);os.makedirs('/home/claude/nb')
for i,d in EL:json.dump(d,open('/home/claude/nb/%s.json'%i,'w'),ensure_ascii=False)
rank={'container':0,'image':1,'shape':2,'arrow':3,'text':4}
order=[i for i,d in sorted(EL,key=lambda t:(rank[t[1]['type']],int(t[0][1:])))]
json.dump({'v':1,'title':'Mappa KRANG CRM','order':order},open('/home/claude/nb/meta.json','w'))
ws=[]
for i,d in EL:
    w={'op':'set','collection':'elements','doc_id':i,'file_path':'/home/claude/nb/%s.json'%i}
    if int(i[1:])<=91:w['if_version']=1
    ws.append(w)
for k in range(0,len(ws),50):json.dump(ws[k:k+50],open('/home/claude/nb/b%d.json'%(k//50),'w'),separators=(',',':'))

print(len(EL))
