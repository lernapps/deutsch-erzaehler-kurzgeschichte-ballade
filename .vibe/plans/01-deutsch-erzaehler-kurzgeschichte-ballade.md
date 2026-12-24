---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 5 }
---

# Plan: deutsch-erzaehler-kurzgeschichte-ballade, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Kinder fragen bei jedem Text: Wer erzählt oder spricht, und von wo aus? Sie unterscheiden Autor, Erzähler und lyrisches Ich und erkennen Kurzgeschichte, Ballade und Motive.

## Key decisions

- Archetyp Explainer, Format 2: Auftrag (lernapps/apps#1497); Erklärseiten mit Übungen.
- Strang `deutsch/texte-medien`, Richtstufe 7-8, nur Deutsch: Auftrag und Regeln des Epics.

## Notes

- Bausteine nach Kapiteln (Karte geprüft, alle sieben noch ohne App): 1 erzaehler-und-autor, fiktionalitaetssignale · 2 erzaehlform · 3 kurzgeschichte · 4 motiv-erkennen · 5 ballade · 6 lyrisches-ich.
- Wiederholungen: fiktion-und-wirklichkeit, handlung-erschliessen, epik-lyrik-dramatik, vers-strophe-reim.
- Modell: Erzähler-Kamera (K-08, noch in keiner App). Weiter K-06, K-07, K-05, K-16.
- Quellen: Auftrag, Regeln und Überblick aus dem Spiegel `docs/konzepte/epic/` (app-templates, Branch konzepte/deutsch), Lernlandkarte https://lernapps.net/apps/map/deutsch.json.
- Texte: gemeinfrei oder selbst geschrieben. Jeder Wortlaut wird vor dem Einbau an einer Quelle geprüft.
- Üben (Muster): zuordnen und sortieren (Kamera, Steckbrief), ordnen (Treppe, Kurve), Stellen markieren (K-16), Erklärung oder Wirkung unter plausiblen Optionen wählen, am Kapitelende offene Aufgabe mit Checkliste und Musterlösung.

Wie die Kinder zum Baustein kommen, und welche Fehlvorstellung die Rückmeldung fängt:

- erzaehler-und-autor: Sätze prüfen mit der Frage „Lebt diese Person in unserer Welt oder in der erzählten?“; Fehler: Autor = Erzähler.
- fiktionalitaetssignale: Signale in Textanfängen finden und Bericht mit Erzählung vergleichen; Fehler: „Könnte passieren, also nicht erfunden“.
- erzaehlform: Kamera verstellen und sehen, was sich ändert; Fehler: „ich“ in wörtlicher Rede macht einen Ich-Erzähler.
- kurzgeschichte: Merkmale an Stellen zeigen, Kurve mit fehlenden Teilen; Fehler: „kurz“ genügt.
- motiv-erkennen: Figuren und Ort wegdenken; Fehler: Thema oder Gegenstand für Motiv halten.
- ballade: Stellen den drei Feldern zuordnen; Fehler: jedes lange Gedicht ist eine Ballade.
- lyrisches-ich: Frage „Steht das im Gedicht?“; Fehler: das Ich ist der Dichter.

Umfang: alles aus dem Auftrag, nur Deutsch. Nicht hier: Erzählverhalten, Erzählzeit, Novelle, Metrum, Gedichtvergleich, Filmkamera (E25, E30, E31).

Geöffnete Quellen: lernapps/apps#1497 und #488 (Spiegel in app-templates, konzepte/deutsch), K-05 bis K-08 und K-16 dort, Lernlandkarte deutsch.json; „Das Brot“: teachsam.de und studyflix (Vergleich zweier Fassungen; teachsam nennt Borchert, Das Gesamtwerk, Rowohlt 1949/2009, S. 320-322).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] (skipped: Die Antworten stehen im Auftrag lernapps/apps#1497, siehe Answers) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [ ] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] (skipped: Alle Themen aus dem Auftrag, unter Answers) Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [ ] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Antwort der Orchestrator-Session zum Checkpoint Recherche: Borchert ist gemeinfrei, such den Wortlaut und gleiche zwei Fassungen ab; K-08 baust du zuerst; Balladen von Goethe und Fontane sind gut. Weiter mit dem Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Aus dem Auftrag lernapps/apps#1497 (kein Interview; der Auftrag ist fertig entworfen, fachliche Fragen beantwortet der Orchestrator):

- Goal: „Ich frage bei jedem Text: Wer erzählt oder spricht hier, und von wo aus?“
- Learners: Deutsch als Muttersprache, Richtstufe 7-8.
- Model and focus: die Deutsch-Explainer aus Welle 1; Erzähler-Kamera als tragendes Modell.
- Hurdles: Autor mit Erzähler oder lyrischem Ich verwechseln; „ich“ in wörtlicher Rede für einen Ich-Erzähler halten.
- Content: aus dem Auftrag; gemeinfreie oder selbst geschriebene Texte.
- Amount: sechs Kapitel mit sieben Bausteinen.
- Languages: nur Deutsch.
- Look and feel: das der Laufzeit.
- Terms: Fachausdrücke wie in den KMK-Bildungsstandards.
- Finding the app: (guess) „Erzähler, Kurzgeschichte, Ballade, lyrisches Ich“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan E22, und ja, du baust K-08. Gut, dass „Das Brot“ der Haupttext ist. Nenn die Quelle mit Ausgabe und Seiten unter dem Text.

### Content method

Seiten (Kapitel/Seite: Baustein):

- wer-erzaehlt/das-brauchst-du (recap fiktion-und-wirklichkeit) · autor-und-erzaehler (erzaehler-und-autor) · signale (fiktionalitaetssignale)
- erzaehlform/ich-oder-er (erzaehlform, Musterseite) · kamera (erzaehlform: Sicht, Abstand, Wirkung)
- kurzgeschichte/das-brauchst-du (recap handlung-erschliessen, epik-lyrik-dramatik) · merkmale · aufbau · das-brot (alle kurzgeschichte)
- motive/motive-erkennen · motive-vergleichen (motiv-erkennen)
- ballade/das-brauchst-du (recap vers-strophe-reim) · merkmale · erlkoenig (ballade)
- lyrisches-ich/wer-spricht · sprechsituation (lyrisches-ich)

Muster je Seite, von leicht zu schwer: Einstiegsfrage, Erklärung mit Beispiel, Gegenbeispiel und typischem Fehler, erkennen, anwenden an neuem Text; am Ende jedes Kapitels eine offene Aufgabe mit Prüfpunkten und Musterlösung.

Komponenten:
- ErzaehlerKamera: neu nach K-08 (bestimmen, waehlen, verschieben); Daten src/data/szenen.yaml. Kein Block zeigt Fassungen.
- Sortieren (Kopie E14): Autor/Erzählstimme/lyrisches Ich, Fiktionssignale. Steckbrief (Kopie E15): Kurzgeschichte/Märchen, Motive, Ballade. Erzaehlkurve (Kopie E11, Zusatz „fehlt“ und Wendepunkt). Handlungstreppe, Figurenkarte (Kopie E14). TextReader, MarkingExercise (Plattform).

Texte: eigene (CC BY 4.0); „Das Brot“ (Borchert); Balladen „Erlkönig“ (Goethe) und „John Maynard“ (Fontane), Wortlaut an Wikisource geprüft; Gedichte gemeinfrei. Die App prüft keine freien Texte.

Weiteres Kapitel: neuer Ordner in src/, in app.yaml und chapter.yaml eintragen, Texte in src/texts/, Karten in src/data/.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite erzaehlform/ich-oder-er mit ErzaehlerKamera (bestimmen, waehlen, verschieben), Sortieren der Fälle mit ich in wörtlicher Rede, Wirkung wählen, offene Aufgabe
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die übrigen Seiten folgen diesem Muster. (Orchestrator) Eine Kleinigkeit: Ersetze im Einstieg „In beiden“ durch eine Fassung 3 mit „ich“ nur in wörtlicher Rede.
- [x] Kapitel 1 Wer erzählt hier: Wiederholung, Autor und Erzähler, Signale (Sortieren, Textpaar)
- [x] Kapitel 2 zweite Seite: Sicht, Abstand und Wirkung mit der Kamera
- [x] Kapitel 3 Kurzgeschichte: Steckbrief, Kurve, Treppe, Das Brot mit Markierübung und offener Aufgabe
- [x] Kapitel 4 Motive: Steckbrief Motive, zwei Geschichten vergleichen
- [x] Kapitel 5 Ballade: Steckbrief, Erlkönig (Figurenkarte, Treppe), John Maynard
- [x] Kapitel 6 Lyrisches Ich: Sortieren, Sprechsituation, offene Aufgabe
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```


### Prüfungen der ganzen App (2026-12-24)

- Lernerprüfung: Lyrik-Karten bezogen sich auf das nächste Gedicht; Innen/Außen und Kamera-Anzeige unklar; Erzählkurve
  verlangte eine feste Folge; Steckbrief-Karten mehrdeutig; Märchen nicht erklärt; Lesetexte ohne Titel. Behoben.
- Fachprüfung: keine klar falsche Aussage; zu absolute Sätze, mehrdeutige Karten, triviale Fragen, Quellenvermerk ohne
  „Rechtschreibung angepasst“. Behoben. Nicht geändert: „Das Brot“ bleibt ein Satz je Zeile (K-16 braucht Zeilen;
  Vermerk „Zeilen dieser App“); Wortlaut „Das Brot“ nur gegen zwei Online-Kopien geprüft, nicht gegen die Druckausgabe.
- Fable-Prüfung: 4 schwere, 9 mittlere Funde. Behoben: Balladen-Übung jetzt mit echten Versen; beide Kamera-Anzeigen;
  Musterlösung Das Brot mit Zeilen; Sortierrunden ohne Oberflächenmuster, mit Fach „kein Signal“; Kamera-Fragen an den
  Balladen und am Brot; Wendepunkt am Brot gefragt; Scherz-Antworten ersetzt; Reihenfolge leicht → schwer.
  Offen gelassen: keine zweite Geschichte für die Erzählkurve (stattdessen Frage zur Einleitung); nicht jede richtige
  Antwort ist kürzer als die Ablenker.
- Nachprüfung (Lerner und Fach) der geänderten Seiten: Ablenker und Karten eindeutiger, Verse mit Umbrüchen,
  Rückmeldung im Steckbrief nennt die Karte. Nicht geändert: Wortlaut „John Maynard“ samt doppelten Anführungszeichen
  und Kommas bleibt wie in der Quelle; beim Motiv-Steckbrief hilft Ausschließen.

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit. Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestätigt; PR #1 gemergt. Stand 2026-12-24: Der
Lauf „Pages“ auf `main` wartet noch, die App ist unter ihrer Adresse noch nicht erreichbar (404). Katalogeintrag offen.
Zwei Aufgaben aus früheren Phasen sind nicht abgehakt (Skill `lernapps-explainer-design` laden, Seiten zuordnen); die
Zuordnung steht unter „Content method“.

### Creator turns after the plan

Zwei, beide über die Orchestrator-Session: Musterseite (Ja, mit einer Änderung am Einstieg) und Veröffentlichen (Ja).

### Where I had to guess

- Name zum Finden der App („Finding the app“).
- „Das Brot“: Wortlaut nur an zwei Online-Kopien verglichen, nicht an der Druckausgabe.
- Die Erzählkurve hat nur eine Geschichte.
