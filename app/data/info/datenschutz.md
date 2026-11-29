# Datenschutz

> Die allgemeinen Angaben (verantwortliche Stelle mit Name und Kontakt, Server-Logs und ihre Speicherdauer, Hosting, verschlüsselte Übertragung, deine Rechte) stehen in der **zentralen Datenschutzerklärung** unter [elmarhepp.de/datenschutz](https://elmarhepp.de/datenschutz). Diese Seite ergänzt nur, was diese App zusätzlich tut.

## Was diese App nicht tut

- Es gibt **keine Konten** und keine Anmeldung.
- Es werden **keine Eingaben an den Server** geschickt.
- Es gibt **keine Reichweitenmessung**, kein Tracking und keine Cookies.
- Die Bilder kommen vom eigenen Server (Quelle: Wikimedia Commons). Beim Anzeigen wird keine Verbindung zu Wikimedia aufgebaut.

## Speicher auf deinem Gerät

Die App legt im Browser (localStorage) nur ab, was für ihre Funktion nötig ist:

| Schlüssel | Inhalt | Zweck |
|---|---|---|
| `ldn27:checklist` | welche Punkte der Checkliste abgehakt sind | Fortschritt der Reisevorbereitung |
| `theme` | gewähltes Farbschema (Hell oder Dunkel); fehlt bei „Auto“ | Farbschema beim nächsten Öffnen beibehalten |
| `ldn27:key` | ein aus dem Familien-Passwort abgeleiteter Schlüssel, **nicht** das Passwort selbst – nur wenn „Auf diesem Gerät merken“ gewählt ist | Buchungsdaten ohne erneute Passworteingabe öffnen |

Dazu speichert der Browser die App-Dateien in einem Offline-Speicher (Service Worker), damit sie ohne Internet funktioniert. Alles bleibt auf deinem Gerät. Löschen kannst du es über **Infos → Buchungen → Sperren** oder indem du die Websitedaten im Browser löschst.

## Karte (OpenFreeMap)

Ohne Internet zeigt die App fertige Kartenbilder, die mit der App ausgeliefert werden. Dabei wird nichts nachgeladen.

Öffnest du die Karte mit Internetverbindung, lädt dein Browser Kartenstil, Kartenkacheln und Schriften direkt von **tiles.openfreemap.org**. Betreiber ist die Hyperknot Software Kft. in Ungarn (EU). Dabei werden technisch bedingt deine **IP-Adresse**, Datum und Uhrzeit sowie Browserangaben übertragen. Nach eigenen Angaben setzt OpenFreeMap keine Cookies, speichert in den Zugriffsprotokollen keine IP-Adressen und löscht Fehlerprotokolle, die IP-Adressen enthalten können, nach 7 Tagen. Rechtsgrundlage ist unser berechtigtes Interesse an einer brauchbaren Kartendarstellung (Art. 6 Abs. 1 lit. f DSGVO). Siehe die [Datenschutzerklärung von OpenFreeMap](https://openfreemap.org/privacy). Die Kartendaten stammen von OpenStreetMap.

## Standort

Auf der Karte kann der Browser fragen, ob er deinen Standort anzeigen darf. Erlaubst du das, wird der Standort **nur auf deinem Gerät** als blauer Punkt angezeigt und **nicht übertragen**.

## Links zu anderen Diensten

Die Buttons „Google Maps“ und „Citymapper“ sowie die Links zu Museen und Buchungsseiten öffnen fremde Websites erst, wenn du sie antippst. Dort gelten deren Datenschutzbestimmungen.

## Impressum

[elmarhepp.de/impressum](https://elmarhepp.de/impressum)
