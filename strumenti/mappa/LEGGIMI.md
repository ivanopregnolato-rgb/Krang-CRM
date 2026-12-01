# Mappa dell'app e schermate

Cosa c'è qui
- `cap2.js … cap10.js`: aprono l'app con dati demo (nessun account, nessuna email, Supabase bloccato) e salvano una schermata per ogni pagina in `/tmp/man2/shots`.
- `aggiorna-screen.sh`: li lancia in ordine.
- `gen2.py`: genera gli elementi della lavagna «Mappa KRANG CRM» a partire dalle schermate.

Quando rifarle: a ogni modifica visibile di una pagina e comunque ogni 2-3 mesi.

Procedura
1. `bash strumenti/mappa/aggiorna-screen.sh`
2. Guardare le immagini: se una schermata è cambiata, convertirla in webp e sostituire il file in `guida/` con lo stesso nome (l'Assistente le mostra nelle risposte).
3. Se è cambiata la struttura di una pagina (nuove voci di menu, pulsanti spostati), aggiornare la voce corrispondente nell'elenco `KB` di `assistente.js` (le voci «Dove trovo…» descrivono la mappa) e rigenerare la lavagna con `gen2.py`.
4. Pubblicare come al solito (branch, test, versione).
