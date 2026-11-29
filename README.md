# London 2027 – Familien-Reiseführer

Handy-Web-App für unsere London-Reise vom 21. bis 26.03.2027. Den Reiseplan findest du in [REISEPLAN.md](REISEPLAN.md).

Es gibt **zwei Versionen**:

| Version | Ordner nach dem Build | Wofür |
|---|---|---|
| **Server-Version** (PWA) | `app/dist/` → https://london.elmarhepp.de | Liegt auf dem eigenen Webserver. Nach dem ersten Öffnen läuft sie offline, Updates kommen automatisch. |
| **Offline-Version** | `releases/london-2027-offline.html` | Eine einzige HTML-Datei mit allen Bildern. Zum Weitergeben per Messenger, USB oder E-Mail, kein Server nötig. |

## Bauen

```bash
cd app
npm install
FAMILY_PASSWORD='unser-passwort' npm run build    # baut beide Versionen
npm run dev                                        # Entwicklungsserver (http://localhost:5173)
```

Statt `FAMILY_PASSWORD` kannst du das Passwort auch in die Datei `app/private/.password` schreiben. Ohne Passwort wird das Test-Passwort `london2027` verwendet.

## Inhalte ändern

Alle Inhalte liegen als Daten unter `app/data/`. Für Änderungen musst du keinen Code anfassen.

- `days.json`: die 6 Tagespläne (Zeiten, Wege, Texte, Plan B, Treffpunkte)
- `museums/*.json`: Museumsführer
- `places.json`, `restaurants.json`, `options.json`: Orte, Essen, Zusatzprogramm
- `info/*.md`: Info-Seiten (Verkehr, Einreise, Handy, Notfall, Packliste)
- `checklist.json`, `budget.json`
- `images.json` + `public/images/`: Bilder (Wikimedia Commons) mit Bildnachweis

**Karten:** Ändern sich Orte (Koordinaten in `places.json`, `restaurants.json`, `options.json` oder die Orte eines Tages in `days.json`), die Offline-Kartenbilder neu erzeugen und mit committen:

```sh
cd scripts/maps && npm install   # einmalig (sharp, MapLibre Native)
cd ../../app && npm run maps     # schreibt app/maps/*.jpg und app/maps/manifest.json
```

Die Bilder kommen von OpenFreeMap (Stile „positron“ und „dark“) und werden lokal gerendert. Online zeigt die App dieselben Stile interaktiv mit MapLibre GL. Geräte ohne WebGL2 (z. B. altes iPad) und die Offline-Datei zeigen immer die Bilder.

**Private Daten** (Flüge, Hotel, Buchungscodes, Telefonnummern) stehen in `app/private/private.json`. Diese Datei kommt nicht ins Git und wird beim Build verschlüsselt (AES-256-GCM, PBKDF2) nach `public/private.enc.json` geschrieben. In der App entsperrst du sie unter **Infos → Buchungen** mit dem Familien-Passwort.

## Deployment auf nuernberg-16gb (london.elmarhepp.de)

Das Deployment folgt den Regeln aus dem Repo `platform` (NEUE-APP.md, ARCHITEKTUR.md):

- Statisches Frontend als **nginx-Container**, gebaut auf dem Server aus Git, wie bei sari
- Slug `london`, Verzeichnis `/var/www/london`, Container `london-web`
- Port `127.0.0.1:3131` (Block 3131/3132, vor der Vergabe gegen `sites-available` prüfen)
- `mem_limit: 128m`, Healthcheck, `restart: unless-stopped`, kein `apps-net` (keine Datenbank)
- Impressum per absolutem Link auf elmarhepp.de, eigene kurze Datenschutzseite (`#/infos/datenschutz`)
- **Ablaufdatum:** Nach der Reise (ca. Mai 2027) abschalten oder als statisches Archiv behalten. Das ist die Antwort auf die Abschaltfrage.

### Erstes Deployment (Ablauf nach platform/NEUE-APP.md 4)

```sh
# 0. Portblock gegen sites-available prüfen (3131 muss fehlen)
ssh elmarhepp 'grep -rh proxy_pass /etc/nginx/sites-available/ | sort -u'

# 1. Verzeichnis und Code – öffentliches Repo per HTTPS, wie alle Apps
ssh elmarhepp 'git clone https://github.com/elmohuppi-stack/london-2027.git /var/www/london'

# 2. Private Daten, untrackt, Mode 600 (entspricht der .env anderer Apps)
ssh elmarhepp 'mkdir -p /var/www/london/app/private && chmod 700 /var/www/london/app/private'
scp app/private/private.json elmarhepp:/var/www/london/app/private/private.json
ssh elmarhepp 'umask 077 && cat > /var/www/london/app/private/.password'   # Passwort eintippen, Strg-D
ssh elmarhepp 'chmod 600 /var/www/london/app/private/*'

# 3. Stack bauen und starten
./deploy.sh main elmarhepp
ssh elmarhepp 'docker ps --filter name=london --format "{{.Names}}\t{{.Status}}"'

# 4. nginx-Vhost, Symlink, testen
scp deploy/nginx-host-london.conf elmarhepp:/etc/nginx/sites-available/london.conf
ssh elmarhepp 'ln -s /etc/nginx/sites-available/london.conf /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx'

# 5. Zertifikat
ssh elmarhepp 'certbot --nginx -d london.elmarhepp.de'

# 6. Verifikation
curl -I https://london.elmarhepp.de/
ssh elmarhepp 'free -h; docker ps --format "{{.Names}}\t{{.Status}}" | sort'
```

Ein DNS-Eintrag ist nicht nötig, weil die Wildcard `*.elmarhepp.de` schon auf den Server zeigt.

### Updates

```sh
./deploy.sh main elmarhepp
```

Das Skript prüft vorher, dass `/var/www/london` ein Git-Checkout ist und dass `origin` auf `london-2027` zeigt. Dann macht es auf dem Server `git fetch` → `checkout` → `pull` → `docker compose up -d --build`. Geänderte Buchungsdaten: `private.json` per `scp` neu hochladen und `./deploy.sh` erneut ausführen.

### Nach dem Livegang im Repo `platform` nachtragen

- DEPLOYMENT.md: Zeile in der Übersicht und Abschnitt „london – manuell, git auf dem Server“
- ARCHITEKTUR.md 5: Portblock 3131/3132 → london

## Auf den Handys

- **Android (Chrome):** Seite öffnen, dann Menü ⋮ → „Zum Startbildschirm hinzufügen“. Danach läuft die App offline.
- **Offline-Datei auf Android:** Die Datei herunterladen und im Dateimanager mit Chrome öffnen.
- **Altes iPad:** https://london.elmarhepp.de in Safari öffnen und über Teilen → „Zum Home-Bildschirm“ hinzufügen.
- **Nokia-Handys:** In der App unter **Infos → Über die App → alle Tagesblätter drucken** die Blätter ausdrucken.

## Testen

Mit dem URL-Parameter `#/heute?sim=2027-03-22T09:05` simulierst du Tag und Uhrzeit.
