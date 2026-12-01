# KRANG CRM: regole di lavoro

Flusso: branch di funzione, commit e push, breve descrizione in italiano e domanda «Pubblico la X?». Solo dopo il «Sì» si fa il merge su `main`, si controlla che il sito carichi la nuova versione (`app.js?v=`) e si pubblica.
Migrazioni del database e funzioni Edge solo al momento della pubblicazione. I test non creano account veri e non inviano email (Supabase bloccato).

## Manuali e mappa: si aggiornano a ogni major release
Major release = cambia il numero centrale della versione (1.80.x diventa 1.81.0). Le versioni intermedie (x.y.1, x.y.2…) non aggiornano né manuali né mappa.
A ogni major release:
1. **Manuale di gestione** (https://claude.ai/artifact/7TpURySNmm9HQr9Zi5XBUJ) e **Manuale funzionale** (https://claude.ai/artifact/HmMdYYaYyHyjPcrVrAswCG): aggiungere in fondo all'elenco novità una voce per ogni versione uscita dall'ultimo aggiornamento (tecnica nel primo, per chi usa l'app nel secondo).
2. **Mappa dell'app**: rifare gli screenshot con `strumenti/mappa/aggiorna-screen.sh`, sostituire i `.webp` cambiati in `guida/`, aggiornare le voci «Dove trovo…» in `assistente.js` e la lavagna «Mappa KRANG CRM» (https://claude.ai/artifact/XhmHkHuMdSP7gXTaprnbxp) con `strumenti/mappa/gen2.py`.
Ultimo aggiornamento di manuali: versione 1.80.7 (dic 2026). Ultima mappa: 1.80.4.
