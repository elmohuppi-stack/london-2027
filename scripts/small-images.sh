#!/usr/bin/env sh
# Erzeugt verkleinerte Bilder (800px, JPEG-Qualität 55) für die Offline-Version in app/images-small/.
# Läuft nur auf macOS (sips). Die Ergebnisse liegen im Repo, damit der Build auf dem
# Linux-Server (Docker) ohne sips auskommt.
set -eu
cd "$(dirname "$0")/../app"
if ! command -v sips >/dev/null 2>&1; then
  echo "[small-images] sips nicht vorhanden – verwende die Bilder aus app/images-small/ im Repo"
  exit 0
fi
mkdir -p images-small
for f in public/images/*.jpg; do
  name=$(basename "$f")
  case "$name" in bm.jpg|sm.jpg) continue ;; esac
  out="images-small/$name"
  if [ ! -f "$out" ] || [ "$f" -nt "$out" ]; then
    sips -Z 800 --setProperty formatOptions 55 "$f" --out "$out" >/dev/null
  fi
done
du -sh images-small
