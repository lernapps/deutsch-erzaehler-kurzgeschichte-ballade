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
(Prinzip, Beispiel oder Tabelle, typischer Fehler, Probe), Üben von leicht zu schwer; am Kapitelende eine offene Aufgabe
mit Prüfpunkten und Musterlösung. Modell: Die Kamera. Die Autorin oder der Autor baut sie und steht draußen. Regler:
Form (Ich | Er/Sie), Sicht (innen | außen), Abstand (nah | fern). Reihenfolge im Lernen: erst Form, dann Sicht, zuletzt
Wirkung mit Begründung. Kapitel in `src/app.yaml`: wer-erzaehlt, erzaehlform, kurzgeschichte, motive, ballade,
lyrisches-ich. Wiederholungsseiten haben keine Aufgabe.

## Terminology

Erzählstimme / Erzählerin oder Erzähler; Autorin oder Autor; Ich-Erzähler; Er-/Sie-Erzähler; Erzählform; Sicht (innen,
außen); Abstand (nah, fern); lyrisches Ich (auch lyrischer Sprecher); Sprechsituation; Wendepunkt; unvermittelter
Anfang; offenes Ende; Motiv; Ballade. Kinder werden mit „du“ angeredet. Nicht hier: Erzählverhalten (auktorial,
personal, neutral), Erzählzeit, Novelle, Metrum (spätere Explainer).

## Exercise patterns

- `ErzaehlerKamera` (bestimmen, waehlen; Daten `regler`, `szenen`) und `ErzaehlerKameraAnzeige` (verschieben, zeigt
  geänderte Wörter unterstrichen). Fassungen sind handgeschrieben; „waehlen“-Fassungen unterscheiden sich in genau einem
  Regler. Die Szene „bus“ gehört der Anzeige und kommt in den Übungen nicht vor.
- `Sortieren` (`sortieren.yaml`, Runden form, autor, signale, sprecher, lyrisch): jede Karte mit Leitfrage, Grenzfälle.
- `Steckbrief` (`steckbriefe.yaml`, `steckbrief-karten.yaml`): kurzgeschichte, maerchen, motive (die Ballade übt mit Sortieren `ballade`: echte Verse aus den beiden Balladen). Merkmal-ids
  über Apps gleich.
- `Erzaehlkurve` (`erzaehlkurven.yaml`), erweitert um „fehlt“ (`zonenFehlen`, `fehltGrund`); die Höhepunkt-Zone heißt in
  der Kurzgeschichte „Wendepunkt“ (nur Beschriftung).
- `Handlungstreppe` (`handlungen.yaml`, je Aufgabe `auswahl`), `Figurenkarte` (`figuren.yaml`).
- `TextReader` und `MarkingExercise` (Plattform, K-16) an Texten in `src/texts/`.
- Runtime-Fragen: die richtige Option steht nicht immer an derselben Stelle; jede Frage gleich viele Optionen. Beispiele
  einer Seite oder ihrer Fragen dürfen keine spätere Übung verraten.

## Figures

Die Kamera-Zeichnung in der Komponente schmückt nur. Sonst Tabellen; keine fremden Bilder.

## Sources

- Eigene Texte: CC BY 4.0, für diese App geschrieben.
- Gemeinfreie Texte in `src/texts/`, Quelle und Ausgabe im Front Matter: „Das Brot“ (Borchert), „Erlkönig“,
  „Wandrers Nachtlied“ (Goethe), „John Maynard“ (Fontane), „Der römische Brunnen“ (C. F. Meyer). Schreibung behutsam
  heutig, ohne Wörter zu ändern. „Das Brot“: teachsam.de, verglichen mit studyflix; übrige: de.wikisource.org.
- Lernlandkarte: https://lernapps.net/apps/map/deutsch.json.

## Adding a chapter or round

1. Ordner in `src/` mit `chapter.yaml` und Seiten, Kapitel in `src/app.yaml` eintragen.
2. Texte nach `src/texts/` (Front Matter: title, author, year, source, licence), Karten und Szenen nach `src/data/`.
   Neue Runden in `sortieren.yaml` mit eigener id, neue Geschichten mit `auswahl` auf der Seite.
3. `examples` der Übungen sind an Startwert 1 gebunden: nach jeder Datenänderung neu berechnen.
4. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`, committen.

## Rules learned from mistakes

- Keine Klassenstufe in Texten der App (Regel des Epics).
- Auswahl nie mit „✓“ markieren, sondern mit Rahmen und ➜.
- Keine verschachtelten „ “ in zitierten Karten: innen ‚ ‘.
- Beispiele aus Übungen nicht in Fragen oder Erklärungen vorwegnehmen.

Selbsteinschätzung: jedes Kapitel hat in `chapter.yaml` ein `selfAssessment`. Bei neuen Seiten 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
