#!/usr/bin/env bash
# Erzeugt verkleinerte Bilder (800px, JPEG-Qualität 55) für die Offline-Version in app/images-small/
set -euo pipefail
cd "$(dirname "$0")/../app"
mkdir -p images-small
for f in public/images/*.jpg; do
  out="images-small/$(basename "$f")"
  if [ ! -f "$out" ] || [ "$f" -nt "$out" ]; then
    sips -Z 800 --setProperty formatOptions 55 "$f" --out "$out" >/dev/null
  fi
done
du -sh images-small
