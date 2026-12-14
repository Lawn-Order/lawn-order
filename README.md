# Lawn & Order

Statische Website von Martin zur Rasenpflege im Hochsauerland. GitHub Pages verwendet den Stamm von `main`. Änderungen auf einem separaten Branch prüfen. Erst nach Freigabe der Vorschau zusammenführen.

## Lokal ansehen

Im Projektordner `python3 -m http.server 3000 --bind 127.0.0.1` ausführen und [die Startseite](http://127.0.0.1:3000/) öffnen. Kein Build nötig.

- Der vollständige Inhalt und die Sprungziele stehen im HTML. Die Fotokacheln in `index.html` und `rasenprobleme-erkennen.html` sind Links. `assets/check.js` ergänzt über `data-symptom` die Rückfragen und Hinweise. Beim Ändern der Artikel auch die Ziele im Check und im Suchindex prüfen.
- `assets/garten.js` steuert Navigation, lokale Suche, Bildvergleich, Video und Schnitthöhe. Der Rechner rundet zwei Drittel der Halmlänge auf den nächsten halben Zentimeter auf und berücksichtigt die Untergrenze von 3,5 cm für eingewachsenen Gebrauchsrasen. Standort, Hitze und Trockenheit können einen höheren Schnitt erfordern.
- Eingaben bleiben im Browser. Cloudflare Web Analytics ist wie bisher in den HTML-Dateien eingebunden. Die Werbung mit Provisionshinweis und Kopierfunktion steht separat unter `#empfehlung`.
- Die gemeinsamen Stile stehen in `style.css`, Ergänzungen in `assets/home.css` und `assets/ratgeber.css`. Alle sieben Ratgeber, beide Rechtstexte und die Startseite haben eine statische Kopfzeile.

## Quellen

| Medien im Verzeichnis `assets` | Herkunft und Nutzung |
| --- | --- |
| `juni-garten.webp`, `winter.webp` | Martin / Lawn & Order, eigene Aufnahmen. Unterschiedliche Ausschnitte derselben Gartenseite. Die Nahaufnahme im Winter und der weitere Juniblick belegen keinen Behandlungserfolg. |
| `rasen-bogen.mp4`, `rasen-bogen.webp` | Martin / Lawn & Order, stummer Drohnenbogen und Standbild. Der Clip wird erst beim Abspielen geladen. |
| `schadbild-hexenring.webp`, `schadbild-rotspitzigkeit.webp` | Martin / Lawn & Order, eigene Beispiele aus dem bisherigen Ratgeber. |
| `schadbild-moos.webp` | [Mos in gazon (Moss in lawn)](https://commons.wikimedia.org/wiki/File:Mos_in_gazon_(Moss_in_lawn).jpg), Rasbak, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.de). |
| `schadbild-duengerschaden.webp` | [Scorching-by-fertilizer](https://commons.wikimedia.org/wiki/File:Scorching-by-fertilizer.JPG), Sten Porse, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.de). |
| Nachsaat, Düngerstreuer, Mähermesser, Lüften und Raureif | Bisherige Praxisbilder und Videos von Lawn & Order in den Ratgebern. |

Beide Commons-Bilder wurden bereits für die bisherige Website zugeschnitten, verkleinert und als WebP gespeichert. Die bearbeiteten Fassungen bleiben unter CC BY-SA 3.0. Auf der Startseite und im Ratgeber stehen die Nachweise direkt bei den Beispielen. Das Düngerbild zeigt einen Fleck, das Ringbild einen grünen Bogen. Die Ursachen anderer Verfärbungen sind im Einzelfall zu prüfen.

Für den Rasen-Check wurden weder neue Schadbilder noch KI-Illustrationen eingefügt. Alle Fotos und Videos stammen aus dem Bestand von `72e43565aaba00769cbdfb1eff0136e4dfaa8033`. Der Bildausschnitt passt sich über CSS an. Nur optimierte Medien ohne Ortsdaten ablegen. Das Grassignet und die Bedienzeichen sind einfache SVG-Grafiken.

Lokal eingebundene lateinische WOFF2-Dateien von [DM Sans](https://fontsource.org/fonts/dm-sans) und [Fraunces](https://fontsource.org/fonts/fraunces) aus den Fontsource-Paketen `@fontsource-variable/dm-sans` 5.3.1 und `@fontsource-variable/fraunces` 5.3.2. Die Urheberhinweise und SIL Open Font Licenses liegen in `assets/fonts`.

## Kurzer Funktionstest

1. „Ein Problem erkennen“ → „Ringe im Rasen“ → „Ein brauner Ring oder Bogen“. Wasserprobe und Link zu `#hexenringe` prüfen.
2. „Braune Streifen“ → „Kurz nach dem Düngen“. Streubahnen, Hinweise zum Aufnehmen loser Körner und Link zu `#duengerschaden` prüfen.
3. Eine unklare Antwort wählen, zurückgehen, die Auswahl ändern und mit Escape schließen. Prüfen, ob der Fokus zur Kachel zurückkehrt.
4. Regler mit Pfeiltasten bedienen, Video starten und schließen. Bei 6 cm Gras sollten mindestens 4 cm stehen bleiben. Rabattcode kopieren und den Rückmeldetext prüfen.
5. Ohne JavaScript die Fotolinks und Ratgeber durchgehen. Bestehende URLs, Sprungmarken, Canonicals, Sitemap, Google-Bestätigung und Analytics beim Überarbeiten beibehalten.
