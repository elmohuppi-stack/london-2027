# Daten-Schemas für die London-2027-App

Alle Texte auf **Deutsch**, kurz, konkret, familienfreundlich (Kinder 10, 15, 18; Interessen: Technik, Naturwissenschaft, Geschichte, Militär). Keine erfundenen Fakten: alles mit Quelle belegen; Unsicheres als „(prüfen)“ markieren. Stand-Datum: `2026-11-29`. Reisedaten: So 21.03.–Fr 26.03.2027 (Fr = Karfreitag, Bank Holiday).

## Museumsführer: `app/data/museums/<id>.json`

```json
{
  "id": "nhm",
  "name": "Natural History Museum",
  "tagline": "Dinosaurier, Blauwal und die Kräfte der Erde",
  "day": "2027-03-22",
  "plannedTime": "10:00–13:00",
  "address": "Cromwell Road, London SW7 5BD",
  "lat": 51.4967, "lng": -0.1764,
  "station": "South Kensington (Circle, District, Piccadilly) – 5 Min. durch den Fußgängertunnel",
  "hours": "täglich 10:00–17:50, letzter Einlass 17:30",
  "price": "Dauerausstellungen kostenlos; Sonderausstellungen kostenpflichtig",
  "priceFamily": "£0 (bzw. Summe für 2 Erw. + 18 J. als Erw. + Kinder 15 und 10, falls kostenpflichtig, mit Online-Preis)",
  "booking": { "text": "Kostenloses Zeitfenster online reservieren empfohlen", "url": "https://..." },
  "website": "https://...",
  "floorplanUrl": "https://... (offizieller Lageplan, PDF oder Seite)",
  "duration": "3 Std. eingeplant (Museum empfiehlt …)",
  "intro": "2–4 Sätze: Was ist das, warum lohnt es sich für uns.",
  "mustSee": [
    { "title": "Hintze Hall · Blauwal „Hope“", "where": "Erdgeschoss, Hintze Hall", "minutes": 10, "interest": "natur", "text": "2–3 Sätze mit konkreten Fakten." }
  ],
  "moreTime": [
    { "title": "…", "where": "…", "interest": "technik", "text": "…" }
  ],
  "ages": { "10": "…", "15": "…", "18": "…" },
  "practical": [
    { "label": "Eingänge", "text": "…" },
    { "label": "Garderobe", "text": "…" },
    { "label": "Essen", "text": "…" },
    { "label": "Toiletten", "text": "…" },
    { "label": "Schlangen/Tipp", "text": "…" },
    { "label": "Fotos", "text": "…" }
  ],
  "quiz": [ { "q": "…?", "options": ["…","…","…"], "answer": 1, "explain": "…" } ],
  "funFacts": ["…"],
  "sensitive": "optional: Hinweis auf belastende Inhalte (z. B. Holocaust-Galerie, Altersempfehlung)",
  "sources": [ { "title": "…", "url": "https://..." } ],
  "checked": "2026-11-29"
}
```

- `interest` ∈ `natur` | `technik` | `militaer` | `geschichte`
- `mustSee`: 4–6 Stationen in sinnvoller Laufreihenfolge, zusammen ca. 90 Min.
- `moreTime`: 4–8 weitere Stationen.
- `quiz`: 3–5 Fragen, `answer` = Index (0-basiert).
- `funFacts`: 3–5.

## Orte: `app/data/places.json`

```json
[ { "id": "tower", "name": "Tower of London", "lat": 51.5081, "lng": -0.0759, "type": "sight|museum|food|transport|hotel|option", "days": ["2027-03-23"], "address": "…", "station": "…", "note": "kurz" } ]
```

## Restaurants: `app/data/restaurants.json`

```json
[ { "id": "beijing-dumpling", "name": "Beijing Dumpling", "day": "2027-03-21", "meal": "abend|mittag|fruehstueck|snack", "area": "Chinatown", "address": "23 Lisle St, London WC2H 7BA", "lat": 0, "lng": 0, "price": "£", "pricePP": "£10–15", "cuisine": "Chinesisch, Dumplings", "text": "1–2 Sätze, warum für uns", "tips": "z. B. Reservierung, Öffnungszeiten (prüfen)", "url": "https://...", "checked": "2026-11-29" } ]
```

## Optionen (Zusatzprogramm): `app/data/options.json`

```json
[ { "id": "churchill", "name": "Churchill War Rooms", "category": "tag|abend|tauschtag", "fitsDay": "2027-03-21", "interest": "militaer", "lat": 0, "lng": 0, "address": "…", "station": "…", "hours": "…", "price": "… (Familie ca. £…)", "booking": { "text": "…", "url": "…" }, "duration": "ca. 1,5 Std.", "text": "3–5 Sätze: was erwartet uns, warum passt es", "tips": "…", "sources": [ { "title": "…", "url": "…" } ], "checked": "2026-11-29" } ]
```

## Bilder: `app/public/images/<key>.jpg` + `app/data/images.json`

```json
{ "nhm": { "file": "nhm.jpg", "title": "Commons-Dateiname", "author": "…", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:…", "alt": "deutsche Bildbeschreibung" } }
```
