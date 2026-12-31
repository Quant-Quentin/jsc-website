# Website der Jesus Saves Conference

Testversion für eine neue Konferenz-Info & Anmeldeseite. Gebaut mit [Astro](https://astro.build), das Ergebnis ist reines HTML ohne Server.

## Inhalte ändern

Alles, was sich jedes Jahr ändert, liegt in `src/inhalte/`. Auf GitHub Datei öffnen, Elemente neu schreiben, speichern. 
Nach etwa einer Minute ist die Seite neu gebaut.

| Datei | Inhalt |
| --- | --- |
| `konferenz.json` | Datum, Ort, Jahr, Vers, Kontakt, Social Media, Rechtsseiten, Zustand der Anmeldung |
| `preise.json` | Unterkünfte, Preisstufen mit Stichtagen, Geschwisterrabatt |
| `fragen.json` | Häufige Fragen |
| `teams.json` | Teams auf der Seite „Dienen“ |
| `momente.json` | Bilder der Galerie, die Dateien liegen in `src/assets/momente/`. Die Taube dahinter ist fest |
| `konferenz.json` → `verein`, `bank`, `rechtliches` | Anschrift, Kontodaten und die Links ganz unten. Die Einverständniserklärung liegt als PDF in `public/downloads/` |
| `lineup.json` | Sprecher und Bands mit Namen und Bild. Die Bilder liegen in `src/assets/lineup/`: Sprecher freigestellt mit durchsichtigem Hintergrund (540 x 525), Bands als Plakat (Hochformat 3:4). Eine leere Liste blendet den Block aus |
| `teilen.json` | Dateien zum Herunterladen, sie liegen in `public/teilen/`. Zu jeder PNG gehört eine Vorschau mit der Endung `-klein.webp` |
| `hotels.json` | Hotels in der Nähe |

Der Schalter `zustand` in `konferenz.json` ändert Button und Texte auf der ganzen Seite: `vormerken`, `offen`, `ausgebucht`, `geschlossen` oder `laeuft`.

**Startvideo:** MP4 (höchstens 5 MB, ohne Ton) in `public/` legen und den Dateinamen bei `startvideo` eintragen, die Hochkant-Fassung fürs Handy bei `startvideoHochkant`.

**Beispiele:** Solange `"beispiel": true` in einer Datei steht, zeigt die Seite dort einen Hinweis.

## Testversion und Live-Seite

Mit `"testversion": true` sperrt die Seite Suchmaschinen aus, zeigt oben einen Hinweis und rechnet Preise mit dem festen `testDatum`. Die Anmeldung ist zum Durchklicken, sie speichert und verschickt nichts.

## Design

Schwarzer Grund, Elemente in Weiß und Rot. Farben und Schrift stehen oben in `src/styles/seite.css`. Die Schrift ist [Anybody](https://fonts.google.com/specimen/Anybody) (freie Lizenz OFL).

Die erste Fassung (weiß) ist der Commit `eaf1402` und bleibt unter `/v1/` online.

Der AWAKE-Schriftzug (`src/components/Buchstabe.astro`) gehört nur zur JSC 2026/27 und wird mit dem nächsten Motto getauscht.
