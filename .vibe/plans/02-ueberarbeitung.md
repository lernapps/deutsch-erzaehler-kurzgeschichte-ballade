---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Jede Seite sagt, wozu sie da ist, führt von einem Fund zu einer Erklärung und endet in Üben, das begründen und anwenden verlangt. Jede offene Aufgabe ist an Material und Adressat prüfbar (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/02-…`: so verlangt es der Auftrag der Orchestrator-Session.
- Keine neuen Bausteine, Kapitel oder Komponenten; Seitenadressen und Übungs-ids bleiben, wo die Übung bleibt.
- Der offene Updater-PR #3 bleibt liegen (Auftrag); das Tooling wird in diesem Increment nicht angehoben.

## Notes

Recherche: Nachtrag 7 (Regeln im Spiegel app-templates, konzepte/deutsch), Bauauftrag #1497 ebendort, Vorbild Kapitel
„Wandel“ (deutsch-sprache-und-wirkung, Branch work), alle 17 Seiten dieser App im Quelltext.

Bestand: Kein erster Absatz knüpft an oder nennt ein Wozu aus dem Leben. Signale, Ich oder er, Kamera, Ballade sagen
Inhalt doppelt (Tabelle/Liste, Probe-Box, Fehler-Box). Motive: Reise und Heimkehr überlappen, ohne dass die Seite das
klärt. Keine offene Aufgabe hat einen Adressaten; die Checklisten nennen Form. Die Karte `kg-ende` verrät ihr Merkmal
mit „So endet der Text“ kaum vermeidbar (Merkmal „Anfang und Schluss“), wird aber neutraler gefasst.

Didaktik je Seite: Anschluss und Wozu, Fund, eine Erklärung als Fließtext mit höchstens einem Merksatz, Üben mit
Begründung, offene Aufgabe mit Adressat, abgedrucktem Material, inhaltlicher Checkliste und Musterlösung.

Keine neuen Fakten und Quellen nötig: alle neuen Texte sind ausgedacht.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] (skipped: Umfang und Zielgruppe stehen im Auftrag und in Nachtrag 7) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: (Orchestrator-Session) Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neuen Komponenten oder Übungsformen) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: (Orchestrator-Session) Ja zu Recherche und Plan.

### Content method

- Muster je Inhaltsseite: erster Absatz (Anschluss, Wozu), Fund, Erklärung als Fließtext mit höchstens einem Merksatz,
  Üben mit Begründung; offene Aufgabe mit Adressat, abgedrucktem Material, Inhalts-Checkliste und Musterlösung.
- Keine neuen Komponenten; die vorhandenen Übungen bleiben, Probe-, Fehlerboxen und doppelte Tabellen gehen im
  Fließtext auf. Voraussetzungen und Wiederholungsseiten unverändert.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Auftrag: Updater-PR #3 bleibt liegen; das Tooling hebt der Updater an) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel Wer erzählt hier: Wiederholung, autor-und-erzaehler, signale nach Nachtrag 7
- [x] Kapitel Erzählform: ich-oder-er, kamera
- [x] Kapitel Kurzgeschichte: Wiederholung, merkmale, aufbau, das-brot
- [x] Kapitel Motive: motive-erkennen, motive-vergleichen
- [x] Kapitel Ballade: Wiederholung, merkmale, erlkoenig, john-maynard
- [x] Kapitel Lyrisches Ich: wer-spricht, sprechsituation
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: (Orchestrator-Session) Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: (Orchestrator-Session, mit den Worten des Creators) guck Dir die PRs an und merge, wenn es für Dich schlüssig ist. Gemergt (PR #4).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert: Klassenstufen und Zusammenfassung wie zuvor) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Nie auf main pushen (Auftrag): Plan kommt über einen kleinen PR) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit: veröffentlicht. Checkpoints Recherche, Plan und Veröffentlichung bestätigt (durch die Orchestrator-Session).
PR #4 von ihr gemergt, Lauf „Pages“ erfolgreich, neue Inhalte unter der veröffentlichten Adresse gesehen.

### Creator turns after the plan

0 direkte Nachrichten des Creators; zwei der Orchestrator-Session: Freigabe von Recherche und Plan, Merge mit Bitte um
diesen Nachtrag.

### Where I had to guess

- Branchname und Zuständigkeit für den Merge: nach Auftrag statt nach Planvorlage.
- Doppelte Anführungszeichen in „John Maynard“: wie in der Quelle belassen und auf der Seite benannt.
- „Das Brot“, „Iss doch man eine mehr“: nur gegen Online-Fassungen geprüft.
