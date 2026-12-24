---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch als Muttersprache, Richtstufe 7-8 (nur intern; die App nennt keine Stufe). Orientierung: Lernlandkarte
https://lernapps.net/apps/map/deutsch/ (KMK-Bildungsstandards). Bauauftrag: lernapps/apps#1497, gespiegelt in
`lernapps/app-templates`, Branch `konzepte/deutsch`, `docs/konzepte/epic/`. Strang `deutsch/texte-medien`.

## Competencies

| Kapitel/Seite | Baustein | Ich kann … |
|---|---|---|
| wer-erzaehlt/autor-und-erzaehler | erzaehler-und-autor | zwischen Autorin oder Autor und Erzählstimme unterscheiden |
| wer-erzaehlt/signale | fiktionalitaetssignale | Signale erkennen, dass erzählt und erfunden wird |
| erzaehlform/ich-oder-er, kamera | erzaehlform | Ich- oder Er-/Sie-Erzähler bestimmen und die Wirkung beschreiben |
| kurzgeschichte/merkmale, aufbau, das-brot | kurzgeschichte | Merkmale einer Kurzgeschichte nennen |
| motive/motive-erkennen, motive-vergleichen | motiv-erkennen | ein Motiv erkennen |
| ballade/merkmale, erlkoenig, john-maynard | ballade | Merkmale nennen und Erzählung, Gedicht, Drama verbinden |
| lyrisches-ich/wer-spricht, sprechsituation | lyrisches-ich | lyrisches Ich vom Autor unterscheiden, Sprechsituation beschreiben |

Wiederholungsseiten (`recap`): fiktion-und-wirklichkeit, handlung-erschliessen mit epik-lyrik-dramatik,
vers-strophe-reim.

## Content structure

Kein Rahmen mit Figuren; jede Seite trägt sich über ihre Aufgaben. Seite: Einstiegsaufgabe oder Leitfrage, Erklärung
(Prinzip, Beispiel, Gegenbeispiel, typischer Fehler, Probe), Üben von leicht zu schwer; am Kapitelende eine offene
Aufgabe mit Prüfpunkten und Musterlösung. Modell: Die Kamera. Die Autorin oder der Autor baut sie und steht draußen.
Regler: Form (Ich | Er/Sie), Sicht (innen | außen), Abstand (nah | fern). Reihenfolge im Lernen: erst Form, dann Sicht,
zuletzt Wirkung mit Begründung.

## Terminology

Erzählstimme / Erzählerin oder Erzähler; Autorin oder Autor; Ich-Erzähler; Er-/Sie-Erzähler; Erzählform; Sicht (innen,
außen); Abstand (nah, fern); lyrisches Ich (auch lyrischer Sprecher); Sprechsituation; Wendepunkt; unvermittelter
Anfang; offenes Ende; Motiv; Ballade. Kinder werden mit „du“ angeredet. Nicht hier: Erzählverhalten (auktorial,
personal, neutral), Erzählzeit, Novelle, Metrum (spätere Explainer).

## Exercise patterns

- Kamera (`ErzaehlerKamera`, Daten `src/data/szenen.yaml`): bestimmen, waehlen, verschieben. Fassungen sind
  handgeschrieben; „waehlen“-Fassungen unterscheiden sich in genau einem Regler.
- Sortieren (`Sortieren`, `src/data/sortieren.yaml`): Karten in Fächer, jede Karte mit Leitfrage.
- Steckbrief (`Steckbrief`, `src/data/steckbriefe.yaml`): Textstellen auf Merkmale.
- Erzählkurve, Handlungstreppe, Figurenkarte: Kopien, Daten in `src/data/`.
- Markieren (`MarkingExercise`, Plattform) an Texten in `src/texts/`.
- Runtime-Fragen: die richtige Option steht nicht immer an derselben Stelle; jede Frage gleich viele Optionen.

## Figures

Die Kamera-Zeichnung in der Komponente schmückt nur. Sonst Tabellen; keine fremden Bilder.

## Sources

- Eigene Texte: CC BY 4.0, für diese App geschrieben.
- „Das Brot“, Wolfgang Borchert (1921-1947, seit 2018 gemeinfrei): Wortlaut aus
  http://teachsam.de/deutsch/d_literatur/d_aut/bor/bor_das_brot_txt.htm (Borchert, Das Gesamtwerk, Rowohlt
  1949/2009, S. 320-322), verglichen mit
  https://blog.assets.studyflix.de/wp-content/uploads/2025/01/Das-Brot_Kurzgeschichte-Text.pdf.
- „Erlkönig“ (Goethe, 1782) und „John Maynard“ (Fontane, 1886): Wortlaut an de.wikisource.org geprüft, behutsam in
  heutiger Schreibung.
- Lernlandkarte: https://lernapps.net/apps/map/deutsch.json.

## Adding a chapter or round

1. Ordner in `src/` mit `chapter.yaml` und Seiten, Kapitel in `src/app.yaml` eintragen.
2. Texte nach `src/texts/` (Quelle, Lizenz), Karten und Szenen nach `src/data/`.
3. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`, committen.

## Rules learned from mistakes

- Keine Klassenstufe in Texten der App (Regel des Epics).
