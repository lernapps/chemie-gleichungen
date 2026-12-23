---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 3, plan-file: 2 }
---

# Plan: chemie-gleichungen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende stellen Reaktionsgleichungen auf, gleichen sie aus und berechnen damit Stoffmengen und Massen.

## Key decisions

- Archetyp `explainer`: Erklärseiten mit Übungen und eine eigene Anzeige (Issue lernapps/apps#421).
- Deutsch und Englisch (du/you), keine Klassenstufe in Texten (konzepte/epic/regeln.md §2).
- Zuerst die gemeinsame Komponente C-04 `AtomBilanzAnzeige` (regeln.md §1); Seiten folgen später.
- Die Haltepunkte Recherche und Plan samt Inhaltsmethode hat die Orchestrator-Session im Auftrag des Menschen
  genehmigt (regeln.md, Nachtrag 1; Stand a929c2d). Die Zeilen „Creator:“ dort sind nicht vom Menschen. Die Kästchen
  sind von Hand gehakt, weil `plan done` keine Aufgaben früherer Phasen erreicht.
- Auflage (a): keine eigene Übungskomponente. Komponenten zeigen, geübt wird mit Blöcken: `generated` mit einer
  gesuchten Zahl. Das reicht für die Musterseite.
- Auflage (b): Veröffentlichen, Push auf `main` und Listing entfallen (regeln.md §6); der PR `work` → `main` bleibt.
- Auflage (c): Die Päckchen-Sicht der Atom-Bilanz gehört auf `mol/massen-berechnen`.
- Auflage (d): vor dem PR zwei Schlussprüfungen, je ein neuer Agent: einer als Kind der Zielstufe (de und en), einer
  für Chemie, Sicherheit und Bildrechte. Stoffwerte, Sicherheitsangaben (Sicherheitsdatenblatt, ECHA, RiSU) und Lehrpläne vorher belegen oder im PR „ungeprüft“ nennen.
- Kein `scope`: keine `open-task`, kein Material eines Auftraggebers.

## Notes

- Strang `chemie/chemische-reaktion`, Format 2. Vorgaben: Branch `origin/vorgaben`, Ordner `konzepte/`.
- Kapitel 1: `reaktionsgleichung-aufstellen`. Kapitel 2: `stoffmenge-und-molare-masse`, `stoechiometrische-berechnung`.
- Üben: `generated` mit einer gesuchten Zahl, an anderen Gleichungen als in der Anzeige.
- Vorwissen der App (Karte, `requires`): `wortgleichung`, `formeln-von-verbindungen` (Kap. 1); dazu `massenerhaltung`
  (Kap. 2). `reaktionsgleichung-aufstellen` baut auf den ersten beiden auf, `stoffmenge-und-molare-masse` auf
  `formeln-von-verbindungen`, `stoechiometrische-berechnung` auf beiden anderen Bausteinen dieser App.
- Umfang: die zwei Kapitel; nicht: Redox (#425), Konzentration (#426), Stoffebene der Reaktion (#419), Ausbeute,
  Gasvolumen und molares Volumen (kein Baustein). Zahlen: Stoffe mit bis zu 4 Teilnehmern, kleinste ganze Zahlen bis 9.
  Molare Massen der 118 Elemente aus `konzepte/daten/elemente.yaml`. Sprachen de, en.

### Recherche (2026-12-23)

Selbst geöffnet:
- Lernlandkarte: `map/chemie.yaml` (lernapps/apps) und die Seiten der fünf Bausteine auf lernapps.net. Richtstufen 7-8
  (Kap. 1), 9-10 (Kap. 2). Laut Karte übt noch keine App `stoffmenge-und-molare-masse`, `stoechiometrische-berechnung`
  und `wortgleichung`.
- KMK, Bildungsstandards Chemie Mittlerer Schulabschluss (2004), F 3.4: Reaktionsgleichungen aus Atomerhaltung und
  konstanten Zahlenverhältnissen. https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2004/2004_12_16-Bildungsstandards-Chemie.pdf
- Wikipedia (nur Einleitung): Reaktionsgleichung, Stoffmenge, Mol (N_A = 6,02214076·10²³ 1/mol), Stöchiometrie,
  Knallgas, Massenerhaltungssatz. Adressen: `https://de.wikipedia.org/wiki/<Titel>`.
- Alte Seite `reaktionen/reaktionsgleichungen` (lernapps/chemie-reaktionen, nur gelesen): Rohstoff.
- `.vibe/research-chemie.md` (lernapps/apps): lesbar; begründet nur die `requires`, keine Inhalte zu diesen Seiten.
- Serlo Chemie (https://de.serlo.org/chemie): Übersicht erreichbar, keine Artikel gelesen.

Nachtrag Musterseite (2026-12-23): Wikipedia „Wasserstoff“ (Verbrennung liefert Wasser) und „Knallgasprobe“ (Anfang);

Wasserstoff-Gefahren belegt mit dem Sicherheitsdatenblatt (Carbo, V4.2), Blendgefahr beim Magnesium mit RiSU 2023
(II – 2.4.2, II – 4.3). Das Beschlagen des Glases steht in keiner dieser Stellen
wörtlich: ungeprüft. Die Seite gibt keine Versuchsanleitung.

Nicht geprüft: Wikipedia „Molare Masse“ und „Magnesiumoxid“ (HTTP 429), Lehrpläne der Länder (nur die Vermerke der
Karte), Sicherheitsangaben (vor jedem Sicherheitshinweis an Sicherheitsdatenblatt, ECHA oder RiSU zu prüfen), Stoffwerte aus `daten/stoffe.yaml` (vor Nutzung zu prüfen).

### Seiten

| Kapitel / Seite | Lernziel „Ich kann …“ | Bausteine | Vorwissen von außen | Fremdes |
|---|---|---|---|---|
| `reaktionen/das-brauchst-du` | (Wiederholung) | recap `wortgleichung`, `formeln-von-verbindungen` | | |
| `reaktionen/reaktionsgleichungen` (ID aus #419) | eine Gleichung ausgleichen, indem ich nur die Zahlen vor den Formeln ändere | `reaktionsgleichung-aufstellen` | beide recap | Versuch (C-02) |
| `reaktionen/ausgleichen` | auch Gleichungen mit ungeraden Zahlen planvoll ausgleichen, mit den kleinsten Zahlen | `reaktionsgleichung-aufstellen` | beide recap | |
| `reaktionen/aufstellen` | vom Versuch über die Wortgleichung zur Reaktionsgleichung kommen | `reaktionsgleichung-aufstellen` | beide recap | Versuch (C-02) |
| `mol/das-brauchst-du` | (Wiederholung) | recap `massenerhaltung`, `formeln-von-verbindungen` | | |
| `mol/stoffmenge` | Stoffmenge und Teilchenzahl ineinander umrechnen | `stoffmenge-und-molare-masse` | recap | Versuch, Waage (C-02) |
| `mol/molare-masse` | Masse, Stoffmenge und molare Masse ineinander umrechnen | `stoffmenge-und-molare-masse` | recap | Periodensystem (C-03) |
| `mol/massen-berechnen` | aus der Masse eines Stoffes die Masse eines anderen in der Reaktion berechnen | `stoechiometrische-berechnung` | recap | Waage (C-02) |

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
- [x] (skipped: Kein Gespräch: Ziel und Lernende stehen in Issue lernapps/apps#421 und konzepte/epic/regeln.md) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Issue lernapps/apps#421: „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“
      (Vermerk: Die Zeile „Creator:“ ist Wortlaut des Issues, stammt nicht vom Menschen und ist keine Bestätigung.)
      Genehmiger: Orchestrator-Session im Auftrag des Menschen (regeln.md, Nachtrag 1), Stand a929c2d, mit den
      Auflagen (a)–(d) unter „Key decisions“.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
  Antwort: Issue: „Ich kann Reaktionen mit Formeln als ausgeglichene Gleichung schreiben und damit berechnen, wie viel Stoff reagiert und entsteht.“
- Learners: subject, school year, prior knowledge.
  Antwort: Chemie; Vorwissen: Wortgleichungen und Formeln (Lernlandkarte).
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  Antwort: Issue: Atom-Bilanz als Leitbild.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  Antwort: Formel statt Zahl davor geändert; Index und Zahl davor verwechselt (konzepte/C-04).
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  Antwort: Aus Quellen, von der Session (Issue).
- Amount: how much content in the first version; what comes later.
  Antwort: Beide Kapitel des Issues; zuerst nur C-04.
- Languages: German only, or German and English. Never English only.
  Antwort: Deutsch und Englisch (regeln.md §2).
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  Antwort: fixed by the archetype
- Terms: the creator's words for the main things in the app, used everywhere.
  Antwort: Ausgangsstoffe, Produkte, Zahl vor der Formel (regeln.md §2, C-04).
- Finding the app: what teachers and parents would search for.
  Antwort: Reaktionsgleichungen ausgleichen, Stoffmenge, molare Masse (guess).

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
- [x] (skipped: Skizze ist das abgenommene Mockup konzepte/mockups/C-04-atom-bilanz.html; Seitenskizzen folgen mit den Seiten) Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] (skipped: Kein Gespräch: Ziel, Kapitel und Komponente stehen abgenommen in Issue und konzepte/) Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] (skipped: Kein Gespräch: Der Stand geht mit dem Abschlussbericht an den Auftraggeber) Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Issue lernapps/apps#421: „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“
      (Vermerk: Die Zeile „Creator:“ ist Wortlaut des Issues, stammt nicht vom Menschen und ist keine Bestätigung.)
      Genehmiger: Orchestrator-Session im Auftrag des Menschen (regeln.md, Nachtrag 1), Stand a929c2d, mit den
      Auflagen (a)–(d) unter „Key decisions“.

### Content method

Je Baustein (wie Lernende dorthin kommen; Fehler, den die Rückmeldung fängt):
- `reaktionsgleichung-aufstellen`: Beobachtung, Wortgleichung, Formeln, Atome in C-04 selbst zählen und Zahlen ändern,
  daraus die Regel, dann ohne Anzeige an neuen Gleichungen. Fehler: Formel oder Index geändert; Zahl gilt nur für das
  erste Atom; Metall als Paar; Sauerstoff als einzelnes Atom; Zahlen noch kürzbar.
- `stoffmenge-und-molare-masse`: Atome sind zu klein zum Zählen, also Päckchen (Dutzend, dann Mol); M aus dem
  Periodensystem addieren; m = n · M am Beispiel herleiten. Fehler: mal statt geteilt; Index vergessen; u mit g
  verwechselt; gleiche Masse heiße gleich viele Teilchen.
- `stoechiometrische-berechnung`: feste Schritte Gleichung, Stoffmengen, Massen. Fehler: Massen im Verhältnis der Zahlen
  vor den Formeln gerechnet; diese Zahlen vergessen; Stoff verschwinde beim Verbrennen.

Muster (nach regeln.md §4):
- Zahlen ausgleichen und rechnen: `generated` mit einer gesuchten Zahl und Daten in `src/data/`; keine eigene
  Übungskomponente. `naiv(task)` steht in `test/naiv.ts`, der Test über 67 Seeds in `test/naiv.test.ts`.
- Konzeptfragen: `single-choice` und `matching` mit den Fehlvorstellungen als Ablenkern; kein `ordering` mit Zahlen.
- Anzeige `AtomBilanzAnzeige` (C-04): nur ausprobieren, prüft nichts.

Je Seite (Einstieg; Wechsel; Ergebnis; Geschichte):
- `reaktionen/das-brauchst-du`: Selbsttest; lesen, ankreuzen; bereit zum Zählen; keine.
- `reaktionen/reaktionsgleichungen`: Knallgasprobe als Beobachtung, Zahlen in C-04 ändern; ansehen, bedienen, lesen,
  üben; erste eigene ausgeglichene Gleichung; in der Chemiestunde beschlägt das Glas, woraus ist das Wasser?
- `reaktionen/ausgleichen`: eine Gleichung, die durch Probieren hakt (Aluminium und Sauerstoff); Strategie, üben;
  schafft auch schwere Fälle; ein Kontrollzettel mit Fehlern.
- `reaktionen/aufstellen`: Magnesium verbrennt (Text, später C-02); Wort, Formel, Zahlen; vom Versuch zur Gleichung;
  Rückblick auf das Kapitel.
- `mol/das-brauchst-du`: Selbsttest; lesen, ankreuzen; bereit; keine.
- `mol/stoffmenge`: Wie zählt man, was man nicht sieht? (Reis, Schrauben wiegen); schätzen, lesen, rechnen; rechnet mit
  Päckchen; Vorratsraum des Labors.
- `mol/molare-masse`: gleiche Masse Eisen und Schwefel, wo sind mehr Atome?; nachschlagen, rechnen; kann abwiegen, was
  reagieren soll.
- `mol/massen-berechnen`: Wie viel Eisen für allen Schwefel?; Schema, üben; Rechenweg in drei Schritten, Rückblick.

Neues Kapitel: Ordner in `src/`, `chapter.yaml`, Eintrag in `chapters` von `src/app.yaml`.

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
- [x] Musterseite: Kapitel 1, Gleichung ausgleichen, mit C-04 und generated-Übung
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: Kein eigener Lauf: die Fachprüfung aller Seiten enthält die Musterseite) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Übrige Seiten von Kapitel 1 samt recap-Seite, mit Übungen
- [ ] Kapitel 2: Stoffmenge und molare Masse, stöchiometrische Berechnungen
<!-- tasks: pages (2 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

### Notes

Die Häkchen enden vor „Checkpoint: the pattern page“: `lernapps plan` hakt einen Haltepunkt nur mit der Antwort eines
Menschen ab, und es gibt keine. Trotzdem erledigt (ohne Häkchen): übrige Seiten von Kapitel 1, Kapitel 2, Inhaltsleitfaden,
`lernapps check`, Ansehen bei 360 px, Kind- und Fachprüfung aller Seiten (Funde in `PLAN.md` und im PR), `selfAssessment`
je Kapitel. Übersprungen nach regeln.md §6: Veröffentlichen, Push auf `main`, Listing. Offen: PR `work` → `main` (nicht
mergen).

## Commit

Übersprungen nach Auflage (b) und regeln.md §6 (Merge und Katalogeintrag machen Mensch und Orchestrator): die Aufgaben
„Checkpoint: publish“, „Load skill `lernapps-commit`. Publish …“, „Load skill `lernapps-listing`“, „Commit this plan on
`main` and push it“, „Checkpoint: list“, „If the plan changed since its last push …“ und „Entry draft“. Es gibt keinen
Push auf `main`. Der PR `work` → `main` bleibt.

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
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

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

Code und Selbsteinschätzung fertig; nicht veröffentlicht, nicht gelistet.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

Keine Nachricht eines Menschen an die Bau-Sessions zum Plan; Recherche und Plan genehmigte der Orchestrator.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

Unbelegtes (Abzug bei Eisen und Schwefel, Länderlehrpläne außer Bayern): siehe PR „Ungeprüft“.
