#!/bin/bash
# Rifà le schermate reali dell'app (dati demo, nessun account, Supabase bloccato) in /tmp/man2/shots.
# Uso: bash strumenti/mappa/aggiorna-screen.sh   (dalla radice del repository)
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
mkdir -p /tmp/man2/shots
cp "$ROOT"/strumenti/mappa/cap*.js /tmp/man2/
(cd "$ROOT" && setsid nohup python3 -m http.server 8792 </dev/null >/dev/null 2>&1 &)
sleep 1
cd /tmp/man2
for n in 2 3 4 5 6 7 8 9 10; do echo "cap$n"; node cap$n.js; done
echo "Fatto: $(ls /tmp/man2/shots | wc -l) file in /tmp/man2/shots"
