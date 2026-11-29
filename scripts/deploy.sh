#!/usr/bin/env bash
# Lädt die Server-Version (app/dist) per rsync auf den eigenen Webserver.
# Konfiguration in scripts/deploy.env (nicht im Git):
#   DEPLOY_TARGET="user@server.example.com:/var/www/london/"
#   DEPLOY_SSH_PORT=22            (optional)
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f scripts/deploy.env ] && source scripts/deploy.env
: "${DEPLOY_TARGET:?DEPLOY_TARGET fehlt – in scripts/deploy.env setzen}"
PORT="${DEPLOY_SSH_PORT:-22}"
( cd app && npm run build )
rsync -avz --delete -e "ssh -p $PORT" app/dist/ "$DEPLOY_TARGET"
echo "Fertig. Offline-Datei zusätzlich unter releases/london-2027-offline.html"
