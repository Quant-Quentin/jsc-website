# Website der Jesus Saves Conference

Testversion der neuen Seite. Gebaut mit [Astro](https://astro.build), das Ergebnis ist reines HTML ohne Server.

## Inhalte ändern

Alles, was sich jedes Jahr ändert, liegt in `src/inhalte/`. Auf GitHub Datei öffnen, Stift anklicken, ändern, speichern. Nach etwa einer Minute ist die Seite neu gebaut.

| Datei | Inhalt |
| --- | --- |
| `konferenz.json` | Datum, Ort, Jahr, Vers, Kontakt, Social Media, Rechtsseiten, Zustand der Anmeldung |
| `preise.json` | Unterkünfte, Preisstufen mit Stichtagen, Geschwisterrabatt |
| `fragen.json` | Häufige Fragen |
| `teams.json` | Teams auf der Seite „Dienen“ |
| `momente.json` | Bilder der Galerie, die Dateien liegen in `src/assets/` |
| `programm.json` | Große Tafeln „Das erwartet dich“, die fünf Tage und „Gut zu wissen“ auf der Startseite |
| `sprecher.json` | Sprecher und Bands als `{ "name": "…", "rolle": "…" }`. Der Block erscheint, sobald etwas drinsteht |
| `teilen.json` | Dateien zum Herunterladen, sie liegen in `public/teilen/`. Zu jeder PNG gehört eine Vorschau mit der Endung `-klein.webp` |
| `hotels.json` | Hotels in der Nähe |

Der Schalter `zustand` in `konferenz.json` ändert Button und Texte auf der ganzen Seite: `vormerken`, `offen`, `ausgebucht`, `geschlossen` oder `laeuft`.

**Startvideo:** MP4 (höchstens 5 MB, ohne Ton) in `public/` legen und den Dateinamen bei `startvideo` eintragen, die Hochkant-Fassung fürs Handy bei `startvideoHochkant`.

**Beispiele:** Solange `"beispiel": true` in einer Datei steht, zeigt die Seite dort einen Hinweis.

## Testversion und Live-Seite

Mit `"testversion": true` sperrt die Seite Suchmaschinen aus, zeigt oben einen Hinweis und rechnet Preise mit dem festen `testDatum`. Die Anmeldung ist zum Durchklicken, sie speichert und verschickt nichts.

Für den Livegang: `testversion` auf `false`, beim Hoster `SITE_URL=https://silvester-anmeldung.de` und `BASE_PATH=/` setzen. Vorher muss die Anmeldung an Datenbank und E-Mail angebunden sein.

## Entwickeln

```bash
npm install
npm run dev      # Vorschau unter http://localhost:4321/jsc-website/
npm test         # prüft die Preisberechnung
npm run build
```

Jeder Stand auf `main` wird automatisch auf GitHub Pages veröffentlicht. Keine echten Anmeldedaten in dieses Repository legen.

## Design

Schwarzer Grund, Elemente in Weiß und Rot. Farben und Schrift stehen oben in `src/styles/seite.css`. Die Schrift ist [Anybody](https://fonts.google.com/specimen/Anybody) (freie Lizenz OFL). Die Design-Guideline 2026 sieht Bebas Neue vor, die Abweichung ist gewollt.

Die erste Fassung (weiß, mit Bebas Neue) ist der Commit `eaf1402` und bleibt unter `/v1/` online.

Der AWAKE-Schriftzug (`src/components/Buchstabe.astro`) gehört nur zur JSC 2026/27 und wird mit dem nächsten Motto getauscht.
