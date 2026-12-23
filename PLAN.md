# Stand: chemie-gleichungen (lernapps/apps#421)

Vorgaben: Branch `origin/vorgaben`, `git show origin/vorgaben:konzepte/epic/regeln.md` (gilt vor allem anderen),
`konzepte/C-0x-*.md`, `konzepte/daten/`, `konzepte/mockups/`, `konzepte/epic/issues/421.md`.
Arbeitsbranch `work`, nie `main`. Prozessplan des Werkzeugs: `.vibe/plans/01-chemie-gleichungen.md` (`AGENTS.md`).
Die Haltepunkte Recherche und Plan samt Inhaltsmethode sind **offen: wartet auf Orchestrator** (regeln.md, Nachtrag 1).
Bis zur Antwort keine Seiten bauen. Recherche, Seitenliste und Inhaltsmethode stehen im Prozessplan, die Regeln für den
Inhalt in `.agents/skills/app-content/SKILL.md`.

## Fertig
- Gerüst (`lernapps init`, `create --archetype explainer`, `update`), LICENSE, Deutsch und Englisch.
- C-04 `AtomBilanzAnzeige`: `src/components/AtomBilanzAnzeige.{vue,ts,test.ts}`.
- Probeseite `src/demo/atom-bilanz.yaml` (Beispielaufruf; fliegt mit dem ersten echten Kapitel raus).

## Offen (laut Issue)
- `src/app.yaml`: `strand: none` → `chemie/chemische-reaktion`; dann nennt jede Seite ihre `competencies`.
- Kapitel 1 „Atome zählen: Reaktionsgleichungen“: `recap` (`wortgleichung`, `formeln-von-verbindungen`), Seiten zu
  `reaktionsgleichung-aufstellen`. Aus `chemie-reaktionen` kommt die Seite `reaktionen/reaktionsgleichungen` (IDs behalten).
- Kapitel 2 „Mit dem Mol rechnen“: `stoffmenge-und-molare-masse`, `stoechiometrische-berechnung`. Dazu eine Päckchen-Sicht
  der Atom-Bilanz (noch nicht gebaut) und die Waage aus C-02 (#418/#419, nicht nachbauen).
- C-01 (#418/#420), C-02 (#418), C-03 (#420): fremd. Stelle offen lassen, hier notieren.
- Musterseite, Prüfungen durch frische Agenten, PR `work` → `main`. Kein Katalogeintrag (regeln.md §6).

## Seitenliste (Details und Bausteine: Prozessplan, „Seiten“)
- Kapitel `reaktionen`: `das-brauchst-du`, `reaktionsgleichungen` (Musterseite), `ausgleichen`, `aufstellen`.
- Kapitel `mol`: `das-brauchst-du`, `stoffmenge`, `molare-masse`, `massen-berechnen`.

## Offene Stellen für fremde Komponenten
C-02 Versuch: `reaktionsgleichungen`, `aufstellen`, `stoffmenge`, Waage in `massen-berechnen`; C-03: `molare-masse`.
Bis dahin steht die Beobachtung als Text.

## C-04 verwenden (auch in anderen Repos)
Die drei Dateien nach `src/components/` kopieren, Herkunft und Commit im Dateikopf nennen. Importiert nur `vue`.
Aufruf samt allen Texten (`texte`) und `nojs`: `src/demo/atom-bilanz.yaml`.
- `formel` und `symbol` sind für den Build Lerntexte: bei zwei Sprachen `{ de: H2, en: H2 }`.
- `formel`: Ziffern werden Index, `^2-` wird Ladung. `start`: links zuerst. Zahlen 1 bis 6.
- `fest: true`: keine Knöpfe, die Zahl 1 entfällt, Zahlen über 6 erlaubt.
- Kugelfarben stehen in der `.ts` (Kopie von `elementfarben.yaml`); unbekanntes Symbol wird grau.

## Seite bauen und prüfen
1. Skills lesen (in diesem Repo, aus `@lernapps/tooling`): `.agents/skills/lernapps-explainer/SKILL.md` (+ `references/`),
   `lernapps-explainer-design/`, `lernapps-app/`, `lernapps-cli/`, `lernapps-content-questions/`, `lernapps-learner-check/`.
2. `src/<kapitel>/chapter.yaml`, `<seite>.yaml`; Kapitel in `src/app.yaml` eintragen. Jede Seite braucht eine Aufgabe.
3. `npx vp check --fix && npx vp build`, dann `npx --no -- lernapps check` (Hooks prüfen auch beim Commit und Push).
4. Ansehen: `npx --no -- lernapps screenshots --desktop` (Ordner `screenshots/`, nicht committen) oder
   `npx vp preview` und Playwright bei 360 px, hell und dunkel.

Frische Maschine: `npm install`. Vor `npm install` kommt das Werkzeug per `npx @lernapps/tooling` aus npm.
