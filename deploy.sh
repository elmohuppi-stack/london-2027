#!/bin/bash
set -euo pipefail

# Deploy london (Reiseführer London 2027) – nach dem Muster von prowiki/deploy.sh.
#
# Voraussetzungen auf dem Server (siehe platform/NEUE-APP.md 4):
#   - /var/www/london ist ein Git-Checkout dieses Repos
#   - app/private/private.json und app/private/.password liegen dort mit Mode 600
#     (fehlen sie, baut die App ohne Buchungsdaten)
#   - nginx-Vhost in sites-available UND Symlink in sites-enabled
#   - Portblock 3131/3132 ist vergeben
#
# Statisches Frontend: keine Datenbank, kein apps-net.

APP_SLUG="${APP_SLUG:-london}"
REMOTE_DIR="/var/www/${APP_SLUG}"
REPO_MATCH="london-2027"

if [[ "${1:-}" == *"@"* ]]; then
  HOST="$1"
  BRANCH="${2:-main}"
else
  BRANCH="${1:-main}"
  HOST="${2:-${DEPLOY_HOST:-}}"
fi

if [ -z "${HOST:-}" ]; then
  cat <<'USAGE'
Usage: ./deploy.sh [branch] [host]

  ./deploy.sh main elmarhepp
  DEPLOY_HOST=elmarhepp ./deploy.sh
USAGE
  exit 1
fi

echo "🚀 london → $HOST:$REMOTE_DIR (Branch: $BRANCH)"

# Ins falsche Verzeichnis deployen verhindern (Lehre aus der knora-Fassung).
ssh "$HOST" "test -d '$REMOTE_DIR/.git'" || {
  echo "❌ $REMOTE_DIR ist kein Git-Checkout — Abbruch." >&2
  exit 1
}

REMOTE_ORIGIN=$(ssh "$HOST" "git -C '$REMOTE_DIR' remote get-url origin")
case "$REMOTE_ORIGIN" in
  *"$REPO_MATCH"*) ;;
  *)
    echo "❌ $REMOTE_DIR zeigt auf '$REMOTE_ORIGIN', nicht auf $REPO_MATCH — Abbruch." >&2
    exit 1
    ;;
esac

ssh "$HOST" "
  set -e
  cd '$REMOTE_DIR'
  git fetch origin
  git checkout '$BRANCH'
  git pull origin '$BRANCH'
  if grep -qE 'image: (pgvector|postgres)' docker-compose.yml; then
    echo '❌ docker-compose.yml enthält einen eigenen Postgres-Service — Abbruch.' >&2
    exit 1
  fi
  [ -f app/private/private.json ] || echo '⚠️  app/private/private.json fehlt – Build ohne Buchungsdaten'
  [ -f app/private/.password ] || echo '⚠️  app/private/.password fehlt – Test-Passwort würde verwendet'
  docker compose up -d --build
"

echo "✅ Deployt. Prüfen:"
echo "   ssh $HOST 'docker ps --filter name=london --format \"{{.Names}}\t{{.Status}}\"'"
echo "   curl -I https://${APP_SLUG}.elmarhepp.de/"
