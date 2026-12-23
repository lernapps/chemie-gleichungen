# Stand: chemie-gleichungen (lernapps/apps#421)

Vorgaben: Branch `origin/vorgaben`, `git show origin/vorgaben:konzepte/epic/regeln.md` (gilt vor allem anderen),
`konzepte/C-0x-*.md`, `konzepte/daten/`, `konzepte/mockups/`, `konzepte/epic/issues/421.md`.
Arbeitsbranch `work`, nie `main`. Prozessplan des Werkzeugs: `.vibe/plans/01-chemie-gleichungen.md` (`AGENTS.md`).
Die Haltepunkte Recherche und Plan samt Inhaltsmethode sind **genehmigt**: Orchestrator-Session im Auftrag des
Menschen (regeln.md, Nachtrag 1; Stand a929c2d). Recherche, Seitenliste und Inhaltsmethode stehen im Prozessplan, die
Regeln für den Inhalt in `.agents/skills/app-content/SKILL.md`.

## Auflagen
- (a) Keine eigene Übungskomponente; geübt wird mit Blöcken (`generated`, eine gesuchte Zahl).
- (b) Kein Veröffentlichen, kein Push auf `main`, kein Listing (regeln.md §6). Der PR `work` → `main` bleibt.
- (c) Päckchen-Sicht der Atom-Bilanz: auf `mol/massen-berechnen`.
- (d) Vor dem PR zwei Schlussprüfungen, je ein neuer Agent: Kind der Zielstufe (de, en); Chemie, Sicherheit, Bildrechte.
  Stoffwerte, GESTIS, Lehrpläne belegen oder im PR „ungeprüft“ nennen. Offen: Lehrpläne, `daten/stoffe.yaml` (noch
  nicht genutzt), Beschlagen des Glases (nicht wörtlich belegt), Sicherheit zu Magnesium.

## Fertig
- Gerüst, LICENSE, Deutsch und Englisch; `strand` und `competencies` gesetzt.
- Kapitel `reaktionen`: `das-brauchst-du`, `reaktionsgleichungen` (Musterseite), `ausgleichen`, `aufstellen`. Daten
  `src/data/`, naive Löser und 67-Seeds-Test in `test/`. `lernapps check` ohne Fehler; bei 360 px angesehen.
- Lerner-Check der Musterseite (A1–A3, B1–B6, meiste C) eingearbeitet; nicht erneut durch einen Lerner geprüft.
- C-04 `AtomBilanzAnzeige` geändert: je Stoff ein Kästchen, Zahl vor der Formel, Knöpfe darunter, SSR-Tests.
  **Commit 399dcd6**: andere Repos holen die drei Dateien von dort neu.
- C-02 `VersuchAnzeige` kopiert (vorgaben 1932845): Knallgasprobe auf `reaktionsgleichungen`.

## Offen (laut Issue)
- Kapitel 2 „Mit dem Mol rechnen“: `stoffmenge-und-molare-masse`, `stoechiometrische-berechnung`. Dazu eine Päckchen-Sicht
  der Atom-Bilanz (noch nicht gebaut, auf `massen-berechnen`), C-03 auf `molare-masse`, die Waage aus C-02.
- Lerner-Check aller Seiten, Fachprüfung, PR `work` → `main`. Kein Katalogeintrag (regeln.md §6).
- Hinweise des Checks (kein Fehler): je nur 3 Aufgaben auf `ausgleichen` und `aufstellen`, Musterseite textreich.

## Fehlt in den Komponenten
- C-02 hat keine Schale und keine Tropfen: Magnesium auf `aufstellen` steht als Text (nicht nachgebaut); auf der
  Musterseite nennt nur der Satz die Tropfen.

## Funde an der Vorlage (für den PR)
- `generated`-Aufgaben haben bei unbekannter falscher Antwort nur „Lies dazu noch einmal …“ (kein `hint`-Rückfall).
  Abgemildert: Prüfhinweis im Aufgabentext und Rückmeldungen für nahe Zahlen.

## Seitenliste (Details und Bausteine: Prozessplan, „Seiten“)
- Kapitel `reaktionen`: `das-brauchst-du`, `reaktionsgleichungen` (Musterseite), `ausgleichen`, `aufstellen`.
- Kapitel `mol`: `das-brauchst-du`, `stoffmenge`, `molare-masse`, `massen-berechnen`.

## Offene Stellen für fremde Komponenten
C-02: `stoffmenge`, Waage in `massen-berechnen`; C-03: `molare-masse` (mit Herkunft und Commit kopieren; vorher neu holen,
#420 bessert die schmale Anzeige nach). C-01: keine Stelle geplant.

## C-04 verwenden (auch in anderen Repos)
Die drei Dateien nach `src/components/` kopieren, Herkunft und Commit im Dateikopf nennen. Importiert nur `vue`.
Aufruf samt allen Texten (`texte`) und `nojs`: `src/reaktionen/reaktionsgleichungen.yaml`.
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
