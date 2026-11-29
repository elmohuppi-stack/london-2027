# London 2027: Reiseplan und Familien-Reiseführer als Handy-App (PWA)

## 1. Context

Familienreise nach London vom **So 21.03. bis Fr 26.03.2027**, 5 Nächte. Es reisen 2 Erwachsene und 3 Kinder (10, 15 und 18 Jahre).
- **Hotel:** 44 Norfolk Square, London W2 1RT (Paddington). Check-in ab 14:00.
- **Hinflug:** Landung in Gatwick am 21.03. um 07:00. **Rückflug:** Abflug ab Gatwick am 26.03. um 18:00.
- **Interessen:** Technik, Naturwissenschaft, Geschichte und Militär, Unterhaltung ist weniger gefragt.

Grundlage waren zwei KI-Entwürfe (plan1.md und plan2.md, gelöscht am 29.11.2026, in der Git-Historie unter Commit `ee9c21a`). Sie werden zusammengeführt, korrigiert und konkretisiert. Daraus entsteht eine **eigene Handy-Website (PWA)**. Sie soll offline funktionieren, mit Passwort geschützt sein und persönliche Buchungsdaten enthalten. Sie bietet pro Tag eine einfache Übersicht und zusätzlich tiefe Details, vor allem zu den Museen.

**Bereits entschieden:**
- Die App wird eine eigene PWA.
- Tag 1 läuft durchgehend (Variante Plan 2).
- Es gibt ein Abendprogramm mit Vorschlägen passend zu den Interessen.
- Die Buchungsdaten kommen mit in die App.

> Alle Preise und Zeiten haben den **Stand November 2026**. Vor der Reise (ca. Februar 2027) werden sie noch einmal geprüft. In der App steht bei jeder Angabe die Quelle und das Datum der Prüfung.

---

## 2. Prüfung der Vorschläge: Korrekturen

1. **Die UK ETA fehlt komplett.** Sie ist Pflicht für alle 5 Personen (siehe Abschnitt 3).
2. **Der 26.03.2027 ist Karfreitag** (Feiertag in Großbritannien). An Ostern wird häufig an der Gatwick-Strecke gebaut. Deshalb gibt es einen größeren Puffer und Ausweichrouten (siehe Abschnitt 4).
3. **British Museum:** Es öffnet erst um **10:00 Uhr** (nicht 09:30).
4. **Nahverkehr für Kinder:** Die Angabe in Plan 2 ist falsch. Die richtigen Regeln stehen in Abschnitt 5.
5. **Route ab Gatwick:** Besser als Victoria + Circle Line ist **Thameslink bis Farringdon + Elizabeth Line nach Paddington**. Die Strecke ist stufenlos und gut mit Koffern machbar.
6. **Zeitumstellung:** In Großbritannien beginnt die Sommerzeit erst am 28.03. Während der Reise ist es dort **1 Stunde früher als in Deutschland**.
7. **Tag 1 umsortiert** (weiterhin durchgehend): Die Strecke Buckingham Palace → St. James's Park → Horse Guards → Whitehall → Westminster → Trafalgar Square → Covent Garden → Chinatown ist geografisch eine Linie und erspart doppelte Wege.
8. **Changing the Guard:** Der Termin ist unsicher. Laut Household Division findet er am Buckingham Palace sicher Mo, Mi und Fr um 11:00 statt, sonntags ist es unklar. An der Horse Guards Parade ist er täglich (sonntags um 10:00). Wir prüfen den Kalender für März 2027 und planen nicht fest damit.
9. **Bild-URLs aus den Plänen sind unbrauchbar** (temporäre OpenAI-Links). Stattdessen nutzen wir Bilder von Wikimedia Commons mit Quellenangabe, lokal gespeichert für die Offline-Nutzung.
10. **Bleibt unverändert:**
    - die Tagesschwerpunkte
    - die Kombinationen NHM + Science Museum, Tower + HMS Belfast sowie RAF + Camden (Northern Line direkt von Colindale nach Camden Town)
    - das Essenskonzept aus Plan 1 und das Budget von ca. £90–150 pro Tag für Essen

---

## 3. Vor der Reise: Einreise und Checkliste

### UK ETA (Electronic Travel Authorisation)
- **Pflicht für jede Person**, auch für Kinder. Jede Person braucht einen eigenen Antrag.
- **Kosten:** **£20 pro Person** (seit 08.04.2026), für die Familie also **£100**.
- **Antrag** über die offizielle App **„UK ETA“** (iOS/Android): Reisepass scannen und ein Foto aufnehmen. Eltern können den Antrag für ihre Kinder stellen.
- **Bearbeitung:** meist wenige Minuten, offiziell sollte man aber **mindestens 3 Werktage** einplanen. Empfehlung: **Januar/Februar 2027**. Die ETA gilt 2 Jahre bzw. bis der Pass abläuft.
- ⚠️ **Nur über gov.uk oder die offizielle App beantragen.** Drittanbieter-Seiten verlangen ein Vielfaches.
- Die ETA ist an den Reisepass gebunden. Mit **Reisepass** reisen, nicht mit Personalausweis (der Ausweis ist für EU-Bürger nur in Sonderfällen erlaubt).
- **E-Gates bei der Einreise:** mit ETA in der Regel nutzbar, Kinder ab 10 Jahren in Begleitung eines Erwachsenen. Das spart Zeit in der Schlange.

### Checkliste mit Fristen (wird in der App abhakbar)
| Wann | Was |
|---|---|
| **Sofort** | **Ceremony of the Keys**: Tickets sind oft Monate im Voraus weg. Verfügbarkeit für den 23./24.03. prüfen |
| Dez–Jan | Ablaufdatum aller Reisepässe prüfen |
| Jan–Feb | UK ETA für alle 5 (App) |
| Jan–Feb | Tower of London und HMS Belfast online buchen (Zeitfenster, Online-Rabatt) |
| Feb | Visitor Oyster Card für den 15-Jährigen bestellen (TfL Visitor Shop) |
| Feb | Beim Hotel bestätigen lassen: Gepäckaufbewahrung am 21.03. ab ca. 09:30 und am 26.03. bis ca. 14:00 sowie Frühstückszeiten |
| Feb | Roaming-Konditionen der Handyverträge prüfen (siehe Abschnitt 6) |
| 2–3 Wochen vorher | Kostenlose Zeitfenster buchen: Natural History Museum, Science Museum, British Museum, ggf. Sky Garden |
| 1–2 Wochen vorher | **Bauarbeiten an Ostern** auf der Gatwick-Strecke prüfen (National Rail „Engineering works“) |
| Vor Abflug | Google-Maps-Offlinekarte „London“ laden, Citymapper und die App auf den Android-Handys installieren, Google Pay (Google Wallet) einrichten, Infoblatt für Nokia-Nutzer ausdrucken |

---

## 4. Flughafen ↔ Hotel

### Hinweg So 21.03. (Gatwick → Hotel)
| Zeit | Schritt |
|---|---|
| 07:00 | Landung Gatwick. Je nach Terminal: Thameslink fährt am **South Terminal** ab, vom North Terminal gibt es einen kostenlosen Shuttle-Zug (ca. 2 Min.) |
| ~07:15–08:00 | Passkontrolle (E-Gates) und Gepäck |
| ~08:15 | **Thameslink Richtung „Bedford / Cambridge / Peterborough“** bis **Farringdon** (ca. 45 Min., alle 15 Min.). Im Zug auf Gatwick-Express-Züge achten: Die fahren nur nach Victoria |
| ~09:05 | Farringdon: Umsteigen in die **Elizabeth Line Richtung „Reading / Heathrow“** bis **Paddington** (3 Stationen, ca. 10 Min.) |
| ~09:20 | Paddington: Ausgang Praed Street, **ca. 6–8 Min. zu Fuß** zum Norfolk Square |
| ~09:30 | Gepäck im Hotel abgeben, dann geht das Tagesprogramm los |

**Plan B:** Southern oder Gatwick Express nach **Victoria**, dann **Circle/District Line** bis Paddington (ca. 20 Min.) oder Taxi (ca. £20–30). Ein **Taxi direkt ab Gatwick** (Vorbestellung, Großraumwagen für 5 Personen mit Gepäck) kostet ca. £100–130 und dauert 75–100 Min. Das lohnt sich nur bei Streik oder Bauarbeiten.

### Rückweg Fr 26.03. (Hotel → Gatwick, Karfreitag)
| Zeit | Schritt |
|---|---|
| 13:30–13:45 | Gepäck im Hotel abholen |
| ~14:00 | Paddington → **Elizabeth Line Richtung „Abbey Wood / Shenfield“** bis **Farringdon** |
| ~14:15 | **Thameslink Richtung „Gatwick Airport / Brighton / Horsham“** bis **Gatwick Airport** (ca. 45 Min.) |
| ~15:15 | Ankunft Gatwick, Check-in und Sicherheitskontrolle. **Spätestens 15:30 am Terminal**, Abflug 18:00 |

**Wegen Karfreitag:** Fahren an diesem Tag wegen Bauarbeiten Ersatzbusse, startet die ganze Rückfahrt **1 Stunde früher**: Das British Museum wird dann gekürzt (Abschnitt 8, Fr), Taxi als Reserve. Die App zeigt beide Varianten.

### Tickets für die Gatwick-Züge (National Rail, keine TfL-Regeln!)
| Person | Ticket | ca. Preis einfach |
|---|---|---|
| 2 Erwachsene + 18-Jähriger | **Kontaktlos** (eigene Bankkarte/Handy, Off-Peak; sonntagmorgens und am Feiertag gilt immer Off-Peak) | ca. £10.70 pro Person (Zone 1 ↔ Gatwick, 2026) |
| 15-Jähriger | Hinweg: **Kinderticket** (Thameslink-App oder Automat, „Gatwick Airport → London Paddington“). Rückweg: Visitor Oyster mit Young-Visitor-Rabatt (Abschnitt 5) | ca. £5–8 |
| 10-Jähriger | **Kinderticket** bis Farringdon (ab dort ist die Elizabeth Line für ihn kostenlos) | ca. £5–8 |

**Summe Hin und Rück für die Familie: ca. £85–100.** Ob eine **Family & Friends Railcard** oder **GroupSave** (3 Erwachsene, Papiertickets) günstiger ist, wird vor der Reise durchgerechnet. Bei nur zwei Fahrten lohnt es sich vermutlich kaum.

---

## 5. Nahverkehr in London: Wer braucht welches Ticket?

Grundsatz: Es gibt **keine Papier-Tickets**. Jede Person hält beim Ein- und Aussteigen **ihre eigene Karte bzw. ihr eigenes Handy** an das gelbe Lesegerät. Tageslimits (Caps) sorgen automatisch für den günstigsten Preis.

| Person | Zahlungsmittel | Tageslimit Zone 1–2 (2026) |
|---|---|---|
| Elternteil 1 | eigene Kreditkarte oder Google Pay (Android) | £8.90 |
| Elternteil 2 | **eigene**, andere Karte bzw. anderes Handy | £8.90 |
| 18-Jähriger | eigene Karte/Handy (z. B. Debit-Visa oder Mastercard). **Falls er keine hat: Visitor Oyster Card** | £8.90 |
| 15-Jähriger | **Visitor Oyster Card mit „Young Visitor“-Rabatt**: am Schalter einer besetzten U-Bahn-Station (z. B. Paddington) freischalten lassen, das Kind muss dabei sein und den Pass mitbringen. Gilt 14 Tage und gibt 50 % auf alle Fahrten und Caps. Mit Kontaktlos-Zahlung gibt es diesen Rabatt **nicht** | ca. £4.45 |
| 10-Jähriger | **braucht nichts**: Unter 11 Jahren fährt er mit einem zahlenden Erwachsenen kostenlos (U-Bahn, Bus, Elizabeth Line, DLR, Overground). Durch die Schranke: an der breiten Gepäckschranke gemeinsam mit einem Elternteil oder ein Mitarbeiter öffnet | £0 |

**Wichtig:**
- **Kartenkonflikt (card clash):** Nicht den ganzen Geldbeutel an den Leser halten, immer nur eine Karte.
- **Google Pay:** NFC einschalten. Kleinbeträge gehen meist ohne Entsperren, den Akku trotzdem nie ganz leer werden lassen, denn auch beim Aussteigen muss man scannen.
- **Mit einem alten Nokia-Handy** zahlt man nicht über das Handy, sondern mit einer eigenen kontaktlosen Bankkarte oder einer Visitor Oyster Card.
- Jede Fahrt **ein- und aus-checken**, sonst wird der Höchstpreis berechnet.
- Die Visitor Oyster kostet **ca. £7 einmalig**. Guthaben lädt man am Automaten auf.
- Mittwoch (RAF Museum in Colindale, Zone 4) ist teurer: Zonen 1–4, £12.80 für Erwachsene (Young Visitor £6.40).
- Busse kosten pro Fahrt £1.85 (seit 01.11.2026) und zählen zum Tageslimit. Tipp: Oben vorne im Doppeldeckerbus sitzen ist die günstigste Stadtrundfahrt.

**Nahverkehrsbudget für die Familie (ohne Gatwick):** etwa £30–40 pro Tag, für die ganze Reise **ca. £170–200**. Optional kommt das Uber Boat dazu (ca. £8–11 pro Erwachsenem pro Fahrt).

---

## 6. Handys, Internet, Strom, Geld

- **Roaming (Stand Nov. 2026):**
  - **Telekom und Vodafone** behandeln Großbritannien „vorerst“ weiter wie die EU. Es gilt also das normale Datenvolumen.
  - **O2** sagt dies nur **bis 31.12.2026** zu. Für März 2027 ist das offen.
  - Gilt auch für Discounter, je nachdem in welchem Netz sie laufen (z. B. congstar = Telekom, Aldi Talk = O2).
  - **Im Februar 2027 die Tarifbedingungen für jedes Familienhandy prüfen.**
- **Plan B:** eine **eSIM für Großbritannien** (z. B. Airalo, Saily, Holafly; ca. €5–15 für 5–10 GB pro Person). Vor der Abreise in Deutschland installieren und erst in London aktivieren.
- **Offline-Absicherung:** Die App funktioniert ohne Netz. Dazu die Google-Maps-Offlinekarte und die Tickets in Wallet bzw. als Screenshot speichern. In vielen U-Bahn-Stationen und in den Museen gibt es WLAN.
- **Telefonieren:** Die Notrufnummer ist **999** (112 funktioniert auch).
- **Strom:** Für Großbritannien braucht man **Adapter Typ G**, mindestens 3 Stück oder eine Mehrfachsteckdose plus einen Adapter. Powerbanks für die langen Tage mitnehmen.
- **Geld:** Fast alles lässt sich kontaktlos bezahlen, Bargeld braucht man kaum (evtl. £20–40 für Marktstände). Eine **Kreditkarte ohne Auslandseinsatzgebühr** verwenden und immer **in GBP abrechnen lassen** (nicht in EUR, sonst ist der Kurs schlechter). Trinkgeld im Restaurant: ca. 10–12,5 %, wird oft schon als „service charge“ auf die Rechnung gesetzt.

---

## 7. Grober Plan

| Tag | Thema | Vormittag | Nachmittag | Abend |
|---|---|---|---|---|
| **So 21.03.** | Ankunft und Klassiker | Gatwick → Hotel (Gepäck), Buckingham Palace, St. James's Park | Horse Guards, Whitehall, Westminster/Big Ben, Trafalgar Square, Covent Garden | Früh essen in Chinatown, Check-in |
| **Mo 22.03.** | Natur und Wissenschaft | Natural History Museum | Science Museum | Essen in Paddington |
| **Di 23.03.** | Mittelalter und Marine | Tower of London | Tower Bridge (+ Exhibition), HMS Belfast | Themse-Boot in der Dämmerung **oder** Ceremony of the Keys |
| **Mi 24.03.** | Luftfahrt | RAF Museum Hendon | Camden Market | Streetfood in Camden |
| **Do 25.03.** | Militärgeschichte | Imperial War Museum | South Bank, London Eye (optional), Millennium Bridge | Essen in Waterloo, optional Sky Garden |
| **Fr 26.03.** | Abreise (Karfreitag) | Check-out, British Museum 10:00–12:30 | 14:00 Abfahrt nach Gatwick, 18:00 Abflug | – |

---

## 8. Detaillierter Plan Tag für Tag

Die Öffnungszeiten werden in der Recherche-Phase für März 2027 verifiziert. Die Fahrzeiten sind Schätzungen inklusive Fußwegen.

### So 21.03.: Ankunft und klassisches London (durchgehend)
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:00–09:30 | Gatwick → Hotel | siehe Abschnitt 4 |
| 09:30–09:50 | Gepäck abgeben, kurz frisch machen, Frühstück zum Mitnehmen (Café oder Pret an der Paddington Station) | Frühstück im Hotel ist am Ankunftstag meist nicht inklusive |
| 09:50–10:20 | Fahrt zum Buckingham Palace | Elizabeth Line bis **Bond Street**, Jubilee Line bis **Green Park**, dann 5 Min. durch den Green Park |
| 10:20–11:45 | **Buckingham Palace** von außen, Victoria Memorial. Falls am Sonntag Changing the Guard stattfindet: 11:00 Uhr, ab 10:30 einen Platz am Zaun oder am Memorial sichern | sonst die Wachablösung beobachten |
| 11:45–12:30 | **St. James's Park**: Pelikane, Blick von der Blue Bridge auf das Palace und Whitehall | |
| 12:30–13:15 | Mittagsimbiss (Kiosk im Park oder Pret/Meal Deal Richtung Whitehall) | |
| 13:15–13:45 | **Horse Guards Parade** und berittene Wachen in **Whitehall**, Downing Street (Tor), Cenotaph | Option: **Churchill War Rooms** (ca. 1,5 Std., kostenpflichtig, vorab buchen). Dann entfällt Covent Garden |
| 13:45–14:45 | **Westminster**: Big Ben, Parlament, Westminster Abbey von außen, Spaziergang über die **Westminster Bridge** und zurück (Fotostopp London Eye) | |
| 14:45–15:15 | Whitehall hoch zum **Trafalgar Square** (Nelson's Column, Löwen) | Option: kurz in die National Gallery (kostenlos) |
| 15:15–17:00 | **Covent Garden**: Straßenkünstler, Markthalle. Option: **London Transport Museum** (Technik, kostenpflichtig, ca. 1,5 Std.) | |
| 17:00–18:30 | **Abendessen in Chinatown**: Beijing Dumpling (23 Lisle St) oder Wong Kei (41–43 Wardour St), mehrere Gerichte zum Teilen | 5 Min. zu Fuß von Covent Garden |
| 18:30–19:15 | Zurück zum Hotel, Check-in | Bakerloo Line von **Piccadilly Circus** direkt bis **Paddington** (ca. 12 Min.) |

### Mo 22.03.: Natural History Museum und Science Museum
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:30–08:30 | Frühstück im Hotel | |
| 09:15–09:45 | Fahrt nach South Kensington | **Circle/District Line** ab Paddington (Praed-Street-Seite) direkt bis **South Kensington** (ca. 15 Min.), dann durch den **Fußgängertunnel** zu den Museen |
| 09:45 | Am NHM anstellen, **Eingang Cromwell Road** (Hintze Hall) oder der oft kürzere Eingang **Exhibition Road** | Kostenloses Zeitfenster vorab gebucht |
| 10:00–13:00 | **Natural History Museum**: Blauwal (Hintze Hall), Dinosaurier mit T-Rex, Vulkane und Erdbeben (Rote Zone mit Erdbeben-Simulator), Säugetiere, Mineralien und Meteoriten | Details im Museumsführer der App |
| 13:00–14:00 | Mittag: Museumscafé oder Pret, Chopstix bzw. ein Meal Deal an der Thurloe Street / Exhibition Road | |
| 14:00–17:30 | **Science Museum**: Exploring Space (Apollo-10-Kapsel), Making the Modern World (Dampfmaschinen, Lokomotiven), Flight-Galerie, Information Age. Optional **Wonderlab** (kostenpflichtig, interaktiv; eher für den 10-Jährigen) | Letzter Einlass ca. 17:15 |
| 17:30–18:00 | Zurück nach Paddington | Circle/District Line |
| 18:30 | Abendessen: It's All Greek To Me (101 Praed St), Satay House oder wagamama Paddington (Hayat gestrichen: Hygienebewertung 1/5) | jeweils ca. 5 Min. vom Hotel |

### Di 23.03.: Tower of London, Tower Bridge und HMS Belfast
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:15–08:00 | Frühstück | |
| 08:15–08:50 | Fahrt zum Tower | **Circle Line** ab Paddington (H&C/Circle-Bahnsteige) direkt bis **Tower Hill** (ca. 35 Min.) |
| 09:00–12:30 | **Tower of London** (öffnet dienstags um 09:00): **zuerst zu den Kronjuwelen**, bevor die Schlange lang wird. Danach die kostenlose **Beefeater-Führung** (ca. 45 Min.), der White Tower mit den Rüstungen, Bloody Tower, Raben und Mauergang | Ticket vorab gebucht |
| 12:30–13:30 | Mittag: Imbiss in St Katharine Docks oder Picknick | |
| 13:30–14:15 | **Tower Bridge** zu Fuß überqueren. Option: **Tower Bridge Exhibition** (Glasboden, **viktorianische Dampfmaschinen**, ca. 1 Std.) | |
| 14:15–16:45 | **HMS Belfast**: Brücke, Geschütztürme, Maschinenräume, Mannschaftsquartiere | Am Südufer, ca. 10 Min. zu Fuß. Ticket vorab gebucht |
| **Abend Variante A** | 17:00–18:15 Spaziergang an der Themse, Abendessen in der Nähe von London Bridge. Dann **Uber Boat** ab **Tower Pier** oder London Bridge City Pier nach **Westminster** in der Dämmerung (Sonnenuntergang ca. 18:15). Zurück mit Bakerloo (Embankment → Paddington) | Boot mit Kontaktlos/Oyster bezahlbar |
| **Abend Variante B** | **Ceremony of the Keys** (Einlass ca. 21:30, Ende ca. 22:05). Vorher Abendessen und Pause in der Nähe, Rückkehr ins Hotel ca. 23:00 | Nur mit vorab gebuchtem Ticket |

### Mi 24.03.: RAF Museum und Camden
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:30–08:30 | Frühstück | |
| 08:45–09:50 | Fahrt nach Hendon | Elizabeth Line bis **Tottenham Court Road** (ca. 5 Min.), dann **Northern Line, Edgware-Zweig**, bis **Colindale** (ca. 30 Min.), dann ca. 10 Min. zu Fuß. Auf den richtigen Zweig achten: „Edgware“, **nicht** „High Barnet“ |
| 10:00–14:00 | **RAF Museum London** (kostenlos): Spitfire, Hurricane, Lancaster-Bomber, Vulcan, Battle-of-Britain-Halle, Hangars aus dem Ersten Weltkrieg, Cockpits zum Reinsetzen | Mittag im Museumscafé ca. 12:30 |
| 14:00–14:40 | Fahrt nach Camden | **Northern Line ab Colindale direkt** bis **Camden Town** (ca. 20 Min.) |
| 14:45–17:30 | **Camden Market** (Stables Market, Camden Lock, Kanal), **Camden Lock**-Schleuse am Regent's Canal | |
| 17:30–19:00 | **Streetfood-Abendessen** am Camden Market: jeder sucht sich etwas aus (ca. £8–14 pro Person) | |
| 19:15–19:45 | Zurück | Northern Line bis Euston bzw. Warren Street, weiter mit der Circle/H&C Line ab **King's Cross St Pancras** nach Paddington. Alternativ **Bus 27** direkt von Camden Town nach Paddington (ca. 30 Min.) |

### Do 25.03.: Imperial War Museum und South Bank
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:30–08:45 | Frühstück, ruhiger Start | |
| 09:20–09:50 | Fahrt zum IWM | **Bakerloo Line direkt** ab Paddington bis **Lambeth North** (ca. 15 Min.), dann 5 Min. zu Fuß |
| 10:00–13:30 | **Imperial War Museum** (kostenlos): Atrium mit Spitfire, V2-Rakete und T-34-Panzer, Galerien zum Ersten und Zweiten Weltkrieg, Holocaust-Galerien (**ab ca. 14 Jahren empfohlen**, für den 10-Jährigen gibt es eine Alternative) | |
| 13:30–14:15 | Mittag: **Lower Marsh** (Streetfood-Markt mittags, werktags) bei Waterloo | 10 Min. zu Fuß |
| 14:15–17:30 | **South Bank**-Spaziergang: Westminster Bridge mit Blick auf Big Ben, **London Eye** (optional, ca. 30 Min. Fahrt, vorab buchen), Jubilee Gardens, Southbank Centre, Gabriel's Wharf, Tate Modern, **Millennium Bridge** mit Blick auf St Paul's | Der Spaziergang lässt sich jederzeit abkürzen |
| 17:30–19:00 | Abendessen an der South Bank oder in Waterloo (günstige Ketten wie Pizza Pilgrims oder Wahaca, wird recherchiert) | |
| **Abend optional** | **Sky Garden** (kostenlos, Zeitfenster vorab buchen): Blick auf die beleuchtete City | |
| Rückweg | **Bakerloo Line ab Waterloo direkt** nach Paddington | |

### Fr 26.03.: British Museum und Heimreise (Karfreitag)
| Zeit | Programm | Weg / Hinweis |
|---|---|---|
| 07:30–08:30 | Frühstück, fertig packen | |
| 09:00 | **Check-out**, Gepäck im Hotel lassen | |
| 09:20–09:45 | Fahrt zum British Museum | Elizabeth Line bis **Tottenham Court Road** (ca. 5 Min.), dann 8 Min. zu Fuß |
| 10:00–12:30 | **British Museum** (öffnet um 10:00): Great Court, **Stein von Rosette** (Raum 4), ägyptische Mumien (Räume 62–63), Assyrische Reliefs mit Lamassu, Parthenon-Skulpturen, Sutton Hoo | Kostenloses Zeitfenster vorab gebucht. **Bei Bauarbeiten-Variante nur bis 11:30** |
| 12:30–13:15 | Mittag in Bloomsbury (Pret oder Museumscafé) | |
| 13:15–13:45 | Zurück zum Hotel | Elizabeth Line |
| 13:45 | Gepäck holen | |
| 14:00–15:15 | Hotel → Gatwick | siehe Abschnitt 4 |
| 15:15–18:00 | Check-in, Sicherheitskontrolle, Abflug 18:00 | |

---

## 9. Zusätzliche Optionen (Technik, Wissenschaft, Geschichte, Militär)

Diese Optionen stehen in der App als **Tausch- oder Regen-Optionen** bei den passenden Tagen:
- **Tag 1:** Churchill War Rooms (originaler Kriegsbunker), London Transport Museum, Household Cavalry Museum
- **Dienstag:** Tower Bridge Exhibition (Dampfmaschinen), Ceremony of the Keys
- **Abende:** Themse-Boot in der Dämmerung, Sky Garden (kostenlos nur werktags bis 18 Uhr, unter 16 J. danach kein Einlass), Spaziergang am Abend über Westminster und South Bank
- **Ganzer Tausch-Tag:** **Greenwich**: Cutty Sark und National Maritime Museum. ⚠️ Das Royal Observatory ist seit 02.11.2026 bis voraussichtlich Sommer 2027 geschlossen. Hinweg per Uber Boat, zurück mit der DLR.
- **Weitere:** Postal Museum mit **Mail Rail** (unterirdische Postbahn), **National Army Museum** (kostenlos), Battersea Power Station mit Lift 109, Brunel Museum (Thames Tunnel)

---

## 10. Die App: Anforderungen

### Inhalte und Bereiche
1. **„Heute“**: erkennt automatisch das Datum. Vor der Reise zeigt sie einen Countdown und die Checkliste, während der Reise den nächsten Programmpunkt mit Weg, Essen und Wetter (nur online).
2. **Tage 1–6**: Zeitleiste wie in Abschnitt 8. Jeder Punkt lässt sich aufklappen: Wegbeschreibung (Linie, Richtung, Station, Dauer), Karte, Bild, Tipps, „Was die Kinder erwartet“, Plan B. Buttons öffnen die Route in Google Maps oder Citymapper.
3. **Museumsführer** (NHM, Science Museum, Tower, Tower Bridge, HMS Belfast, RAF, IWM, British Museum, dazu die Optionen):
   - Öffnungszeiten, Eingänge und Buchung
   - Route „Must-see in 90 Minuten“ mit Galerie bzw. Raum und Stockwerk
   - Highlights mit Bild und Hintergrund, nach Interessen sortiert (🦖 🚀 ⚔️ 🏛️)
   - Hinweise für jedes Alter sowie Café, Toiletten und Garderobe
   - Quizfragen für die Kinder
   - Link zum offiziellen Lageplan
4. **Karte**: alle Orte, nach Tag filterbar.
5. **Essen**: alle Restaurants und Imbisse pro Tag, Meal-Deal-Tipps, Budget.
6. **Anreise und Verkehr**: Abschnitte 4 und 5 als übersichtliche Karten, Ticket-Übersicht pro Familienmitglied.
7. **Infos**: ETA, Handy und Internet, Strom, Geld, Notfall (999, deutsche Botschaft, nächstes Krankenhaus: St Mary's Hospital Paddington), Wetter im März, Packliste, englische Sätze.
8. **Buchungen (geschützt)**: Flüge, Hotel, Ticketcodes, Links zu Wallet-Tickets, die abhakbare Checkliste aus Abschnitt 3.
9. **Budget**: geplante Kosten pro Tag und gesamt, in £ und €.

### Technik
- **Vite + Vanilla TypeScript**, Single-Page-App mit Hash-Routing, mobile-first CSS mit Dark Mode. Keine schwere Framework-Abhängigkeit.
- **Inhalte als Daten** unter `app/data/` (`days.json`, `places.json`, `restaurants.json`, `transport.json`, `info.json`, `bookings.json`, `museums/*.md`). Änderungen gehen so ohne Code.
- **Offline:** `vite-plugin-pwa` (Workbox) lädt alle Seiten, Daten, Bilder und statischen Karten vorab. Ein Manifest ermöglicht „Zum Home-Bildschirm“ auf iOS und Android.
- **Karten:** MapLibre GL mit OpenFreeMap (OpenStreetMap-Daten), solange Netz da ist. **Vorgerenderte statische Tageskarten** als Offline-Fallback, dazu Deep-Links zu Google Maps und Citymapper.
- **Bilder:** Wikimedia Commons, verkleinert und als WebP gespeichert, mit einer Credits-Seite.
- **Zwei Versionen** (Entscheidung vom 29.11.2026):
  1. **Server-Version:** PWA auf dem eigenen Webserver (HTTPS nötig). Läuft nach dem ersten Öffnen offline, Updates kommen automatisch. Läuft als nginx-Container auf nuernberg-16gb unter **london.elmarhepp.de**, gebaut aus Git auf dem Server (Regeln aus dem Repo `platform`, siehe README).
  2. **Offline-Version:** eine einzige HTML-Datei mit allen Bildern (`releases/london-2027-offline.html`, vite-plugin-singlefile). Läuft ohne Server, zum Weitergeben per Messenger oder USB.
- **Schutz:** Private Daten (Buchungen, Telefonnummern) werden beim Build verschlüsselt (AES-GCM, PBKDF2) und in der App mit dem Familien-Passwort entsperrt. Der Reiseführer selbst ist offen, aber mit `noindex` und robots.txt vor Suchmaschinen geschützt.

### Struktur
```
london-2027/
  app/
    index.html, vite.config.ts, package.json
    src/ main.ts, router.ts, styles.css, views/{today,day,museum,map,food,transport,info,bookings,budget}.ts
    data/ days.json, places.json, restaurants.json, transport.json, info.json, bookings.json, museums/*.md
    public/ images/, maps/, icons/, manifest.webmanifest
  scripts/ fetch-images.ts, render-static-maps.ts, encrypt.ts
```

---

### Geräte der Familie
- **Android-Handys:** die Hauptgeräte. Hier wird die App installiert (Chrome → „Zum Startbildschirm hinzufügen“). Dafür wird optimiert und getestet.
- **Alte Nokia-Handys** (Tastenhandys): Darauf läuft keine App. Für sie gibt es einen **druckbaren Tagesplan** (A6-Faltblatt bzw. PDF mit Tagesübersicht, Hoteladresse, Notfallnummern und Treffpunkt bei Verlust). Dazu kommt eine **Notfall-SMS-Vorlage**.
- **Altes iPad im Hotel:** Darauf läuft der ältere Safari. Deshalb wird konservatives JavaScript und CSS verwendet (Build-Ziel ältere Browser, @vitejs/plugin-legacy), und die App wird im Tablet-Querformat getestet. Am Abend lässt sich der nächste Tag dort gemeinsam auf dem großen Bildschirm planen.
- **Druckansicht:** Jede Tagesseite hat eine Druckansicht (`@media print`).

## 11. Umsetzung in Phasen

1. **Recherche und Verifizierung** mit parallelen Agents:
   - Museen: Zeiten, Preise für die Familie, Galerien, Stockwerke
   - Verkehr: Fahrpreise, Bauarbeiten an Ostern, Strecken
   - Restaurants, Zusatzoptionen, Changing the Guard und Ceremony of the Keys
2. **Inhalte**: Die Abschnitte 3–9 werden in strukturierte Daten übertragen und die Museumsführer geschrieben.
3. **App-Gerüst**: Vite, Routing, Views, PWA.
4. **Karten und Bilder**: Koordinaten erfassen, statische Karten rendern, Bilder laden.
5. **Deployment**: Docker-Container auf nuernberg-16gb (git pull + docker compose), dazu die Offline-Datei bauen.
6. **Test mit euch** auf den Handys, Buchungsdaten eintragen, im Februar 2027 die Fakten aktualisieren.

## 12. Was wir von euch brauchen
- Flugnummern und Terminal, Hotelname und Buchungsbestätigung
- **Entscheidung zur Ceremony of the Keys (dringend)**, zum Themse-Boot und zum Sky Garden
- Tag 1: Churchill War Rooms oder London Transport Museum statt Covent Garden?
- Handyanbieter jedes Familienmitglieds (Roaming)
- Ob der 18-Jährige eine eigene Kontaktlos-Karte hat
- Ein Familien-Passwort und die privaten Daten auf dem Server (`app/private/`, Mode 600)

## 13. Verifizierung
- `npm run build` und `npm run preview`, dann im Chrome DevTools-Gerätemodus alle Ansichten prüfen.
- **Offline-Test** (DevTools „Offline“ einschalten und neu laden): Alle Tage, Museen, Bilder und statischen Karten müssen funktionieren.
- Lighthouse-PWA- und Performance-Check.
- Auf echten iPhones und Android-Handys testen: Seite zum Home-Bildschirm hinzufügen, im Flugmodus öffnen und das Passwort prüfen.
- Datenprüfung: Jede Zeit- und Preisangabe hat Quelle und Datum. Die „Heute“-Ansicht wird mit simulierten Daten (20.–27.03.) getestet.
