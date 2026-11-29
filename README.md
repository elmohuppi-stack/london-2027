# London 2027 – Familien-Reiseführer

Handy-Web-App für unsere London-Reise vom 21. bis 26.03.2027. Den Reiseplan findest du in [REISEPLAN.md](REISEPLAN.md).

Es gibt **zwei Versionen**:

| Version | Ordner nach dem Build | Wofür |
|---|---|---|
| **Server-Version** (PWA) | `app/dist/` | Liegt auf dem eigenen Webserver. Nach dem ersten Öffnen läuft sie offline, Updates kommen automatisch. |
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

**Private Daten** (Flüge, Hotel, Buchungscodes, Telefonnummern) stehen in `app/private/private.json`. Diese Datei kommt nicht ins Git und wird beim Build verschlüsselt (AES-256-GCM, PBKDF2) nach `public/private.enc.json` geschrieben. In der App entsperrst du sie unter **Infos → Buchungen** mit dem Familien-Passwort.

## Auf den eigenen Server laden

Voraussetzungen:
- **HTTPS ist Pflicht.** Ohne HTTPS funktionieren weder die Offline-Funktion (Service Worker) noch die Entschlüsselung.
- Die App kann in einem Unterordner liegen, z. B. `https://example.com/london/`.

```bash
cp scripts/deploy.env.example scripts/deploy.env   # DEPLOY_TARGET eintragen
./scripts/deploy.sh                                # baut und lädt per rsync hoch
```

- **Apache:** `.htaccess` wird mitgeliefert (Cache-Regeln, noindex; braucht mod_headers).
- **nginx:** Diese Regeln in den Server-Block eintragen:

```nginx
location ~* (sw\.js|index\.html|manifest\.webmanifest|private\.enc\.json)$ { add_header Cache-Control "no-cache"; }
add_header X-Robots-Tag "noindex, nofollow";
types { application/manifest+json webmanifest; }
```

## Auf den Handys

- **Android (Chrome):** Seite öffnen, dann Menü ⋮ → „Zum Startbildschirm hinzufügen“. Danach läuft die App offline.
- **Offline-Datei auf Android:** Die Datei herunterladen und im Dateimanager mit Chrome öffnen.
- **Altes iPad:** Die Server-Version in Safari öffnen und über Teilen → „Zum Home-Bildschirm“ hinzufügen.
- **Nokia-Handys:** In der App unter **Infos → Über die App → alle Tagesblätter drucken** die Blätter ausdrucken.

## Testen

Mit dem URL-Parameter `#/heute?sim=2027-03-22T09:05` simulierst du Tag und Uhrzeit.
