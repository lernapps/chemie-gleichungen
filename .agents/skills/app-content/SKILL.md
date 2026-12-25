---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Vorgaben in Kurzform (regeln.md §2–5 des Epics; voll: `git show origin/vorgaben:konzepte/epic/regeln.md`, gilt vor allem).
Seitenliste, Lernziele, Quellenstand: `.vibe/plans/01-chemie-gleichungen.md`, Stand: `PLAN.md`.

## Curriculum

Lernlandkarte Chemie, Strang `chemie/chemische-reaktion`; Orientierung: KMK-Bildungsstandards Chemie (MSA, Fassung 2024),
S 3.2 und Inhaltsbereich „Chemische Reaktion“.
Keine Klassenstufe in Titel, Beschreibung, Texten oder README.

## Competencies

- `reaktionsgleichung-aufstellen`: „Ich kann eine einfache Reaktionsgleichung aufstellen, bei der auf beiden Seiten gleich
  viele Atome stehen.“ Seiten `reaktionen/{reaktionsgleichungen,ausgleichen,aufstellen}`.
- `stoffmenge-und-molare-masse`: „Ich kann die Stoffmenge und die molare Masse eines Stoffes nutzen, um Teilchenzahl und
  Masse ineinander umzurechnen.“ Seiten `mol/{stoffmenge,molare-masse}`.
- `stoechiometrische-berechnung`: „Ich kann mit einer Reaktionsgleichung berechnen, wie viel Masse eines Stoffes mit einer
  bestimmten Masse eines anderen reagiert.“ Seite `mol/massen-berechnen`.
- Päckchen-Sicht der Atom-Bilanz: auf `mol/massen-berechnen`.
- Nur wiederholt (`recap`, Seite `das-brauchst-du` je Kapitel): `wortgleichung`, `formeln-von-verbindungen`, `massenerhaltung`.

## Content structure

- Abschnitte je Seite (IDs): `beobachtung` (Versuch als Text, später C-02), `modell`, `regel`, `uebung`. Titel sagen, was
  der Abschnitt hier tut.
- Beobachten vor Erklären: jedes Kapitel beginnt mit einem Versuch. Erst handeln, dann die Erklärung.
- Jedes Bild trägt die Marke Stoff, Teilchen oder Formel; die Ebene wechselt nie stillschweigend („Kupfer ist rot“ gilt
  nicht für das Atom).
- Jede Komponente bekommt beim ersten Einsatz eine kleine Geschichte, dann: Das siehst du, das bedienst du. Nichts
  Ungenutztes. Fremde Komponenten (C-01, C-02, C-03) nicht nachbauen: Stelle offen lassen, in `PLAN.md` notieren.
- `recap`-Seite: kurz, `self-test`, höchstens zwei Aufgaben, nennt jeden Baustein beim Namen.
- Kein `scope`, keine `open-task`.
- Kapitel `mol`: Daten in `src/data/mol-*.yaml`; Atommassen zuerst auf eine Nachkommastelle runden, 6,02 · 10²³ je mol;
  Übungen gestuft (erst ein Schritt, dann der ganze Weg), jede Zahlenaufgabe mit `unit` und Prüfsatz.

- Einstiege holen ab (regeln.md Nachtrag 4; `git show origin/vorgaben:konzepte/epic/einstieg.md`), de und en: Welt →
  Rolle → Ding → Frage, jeder Satz baut auf dem davor auf, Neues erst einführen. Erste Lernseite
  (`reaktionsgleichungen`): alle Schritte, drei bis fünf kurze Sätze; Kapitelanfang und Folgeseite: ein bis zwei Sätze,
  die ans Bekannte anknüpfen und auch ohne Vorseite Ort und Rolle nennen. Welt der App: Chemielabor oder Chemieraum,
  du schaust der Lehrkraft zu. `recap` ohne Welt und Rolle; Gefahrenhinweise bleiben beim Versuch; kein Ergebnis einer
  Vermutung verraten. Kein Kehrvers: Jede Lernseite beginnt anders, mit dem konkreten Ding oder Vorgang; Alltagsdinge brauchen
  kein Labor. `intro` in `src/app.yaml`: zwei, drei kurze Sätze, auch was man hier tut.
- Satzbau im Einstieg: ein Gedanke je Satz, höchstens etwa 15 Wörter; höchstens zwei neue Wörter, jedes in einem
  eigenen Satz erklärt, nicht als Einschub. „Stell dir vor“ nur einmal in der App (erste Lernseite). Gestrichene
  Erklärungen dorthin setzen, wo sie gebraucht werden.

## Terminology

- de und en vollständig; „du“/„you“. Kurze Sätze, starke Verben, ein Gedanke je Absatz; weil, deshalb, trotzdem.
- Fachwort beim ersten Vorkommen auf jeder Seite kurz erklären, einmal als `definition` (Glossar).
- Ausgangsstoffe, Produkte („Edukte“ nur als Glossarwort); „Zahl vor der Formel“ (Koeffizient) und „kleine Zahl“ (Index);
  Teilchen, Molekül (H₂, O₂, N₂, Cl₂, H₂O); bei Metallen und Salzen kein „Molekül“.
- „Wasser“ der Stoff, „Wasser-Molekül“ das Teilchen. Iod, Oxid, Cobalt, Calcium. Schmelz-/Siedetemperatur.
  Kochsalz (Natriumchlorid) beim ersten Mal, dann ein Name. Atommasse in u, molare Masse M in g/mol, n in mol.
- „alkalisch“ für Lösungen, „Base“ für Teilchen; Oxonium-Ion H₃O⁺.

## Exercise patterns

- Keine trivialen Aufgaben: ohne die Seite lösbar heißt umbauen. Jeder Generator exportiert `naiv(task)`; Test über 67
  Seeds: naiv in mind. 70 % falsch, keine feste Antwort in mehr als 30 % richtig.
- Fehlvorstellungen sind die Ablenker (Index geändert, Index mit Zahl davor verwechselt, Stoff verschwindet beim
  Verbrennen, Teilchen wachsen, Luft zwischen Teilchen).
- Richtige Option an wechselnden Stellen; `ordering` ohne Zahlen. Rückmeldung nennt Fehler und Weg, nie das Ergebnis.
- Zahlenfelder lesen Komma, „+6“, „−2“ (U+2212) und die Einheit dahinter (nur mit `unit: { de, en }`). Rechnen mit `masse` aus `elemente.yaml`, Rundung
  nennen.
- Keine eigene Übungskomponente: Komponenten zeigen, geübt wird mit Blöcken. Ausgleichen und Rechnen: `generated` mit
  einer gesuchten Zahl, Daten in `src/data/` (`gleichungen*.yaml`, `wortgleichungen.yaml`, `formeln.yaml`), an anderen Gleichungen als in Anzeige
  und Beispiel. Ihr `naiv(task)` in `test/naiv.ts`, Test `test/naiv.test.ts`; neue Generatoren dort eintragen.
- Rechenaufgaben: `tolerance: 0`. Die Daten tragen den exakten oder den nach der Anweisung gerundeten Wert (bei 5
  aufrunden); eine Toleranz ließe falsch gerundete Werte gelten. Molare Massen in Texten mit einer Nachkommastelle
  (`mGeg`, `mGes`).
- Fe₂O₃, AlCl₃ gleicht man erst auf `ausgleichen` und danach aus.
- `ausgleichen` steigt: Zettel prüfen (`zettel-kuerzen`), dann `koeffizient-oxid` (`gleichungen-oxide.yaml`),
  `koeffizient-methan` (Brennstoffe, `gleichungen-verbrennung.yaml`; ID ist alt), `koeffizient-gemischt`
  (`gleichungen-schwer.yaml`). Jeder Pool hat seinen Tipp. Startregel überall: Formel mit den meisten Atomen zuerst,
  was allein steht zuletzt.
- Jedes Kapitel beginnt mit einfachen, nicht trivialen Übungen und endet mit schwierigeren; `stoffmenge` endet mit
  `atomzahl` (zwei Schritte).
- Die letzte Übung jedes Kapitels geht vom Text aus, mit neuen Stoffen: `aufstellen` endet mit `gleichung-aus-text`
  (`textgleichungen.yaml`), `massen-berechnen` mit `text-masse` (`mol-text.yaml`: Formeln, ausgleichen, molare Massen,
  drei Schritte).
  Keine Gleichung dieser beiden Dateien steht in einer früheren Übung, Anzeige oder einem Beispiel, keine doppelt
  (`test/schlussuebungen.test.ts`).
- Fehlwerte in den Daten auf höchstens zwei Nachkommastellen runden und gegen den richtigen Wert prüfen.
- Ein Versuchsbild zeigt keinen Wert, aus dem eine Aufgabe per Dreisatz lösbar ist (`natron`: Anzeige nachher leer).
- P₂O₃, P₂O₅, AlBr₃ nicht verwenden: Die Moleküle sind P₄O₆, P₄O₁₀, Al₂Br₆.
- Was in der Selbsteinschätzung steht, ist ohne seine Seite lösbar: Werte (Atommassen) und Rundung stehen in der Aufgabe.
- Rückmeldungen (`info`, `mistakes`, `hint` von `number`) nennen Fehler und Weg, keine Ergebnisse, keine Zahlen des
  Rechenwegs und nicht die richtige Option im Wortlaut. Ein `mistakes`-Wert, der je Datensatz der Lösung gleichen
  würde, steht als -1 in den Daten.
- Alte IDs behalten, wo die Aufgabe bleibt (`koeffizient-ammoniak`); triviale alte Aufgaben entfallen.

## Figures

- `AtomBilanzAnzeige` (C-04, `src/components/`): Teilchen und Zählleiste; Aufruf und Texte: `src/reaktionen/reaktionsgleichungen.yaml`. Farben aus `elementfarben.yaml`; nie nur Farbe.
  Mit `molar` gibt es die Päckchen-Ansicht (`src/mol/massen-berechnen.yaml`).
- `VersuchAnzeige` (C-02, Kopie, Herkunft im Dateikopf): Versuch in Schritten; der Satz nennt nur, was man sieht.
- Sonst selbst gezeichnete SVG oder frei lizenziert mit Nachweis; lesbar bei 360 px und im Dunkeln; `alt` und `caption`.

## Sources

Stand und Ungeprüftes im Prozessplan unter „Recherche“. Fakten aus geöffneten Quellen, eigene Sätze. Stoffwerte aus
`daten/stoffe.yaml` vor Nutzung an der Quelle prüfen, Gefahren aus Sicherheitsdatenblättern, ECHA oder RiSU
(`gestis-api.dguv.de` und fremde Zugangsdaten sind tabu, regeln.md Nachtrag 2). Versuche für zu Hause nur harmlos;
gefährliche (Knallgas, Magnesium) ohne Mengen und ohne Anleitung.

## Before the PR

Zwei Schlussprüfungen, je ein neuer Agent: einer als Kind der Zielstufe (de und en), einer für Chemie, Sicherheit und
Bildrechte. Stoffwerte, Gefahren und Lehrpläne belegen oder im PR „ungeprüft“ nennen. Kein Veröffentlichen, kein Push auf
`main`, kein Listing (regeln.md §6).

## Adding a chapter or round

Ordner `src/<kapitel>/` mit `chapter.yaml`, Seiten eintragen, Kapitel in `chapters` von `src/app.yaml`; dort
`strand: chemie/chemische-reaktion`, jede Seite nennt `competencies` oder `recap`. `npx vp check --fix && npx vp build`,
`npx --no -- lernapps check`, 360 px ansehen, committen. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill
`lernapps-explainer-self-assessment` sagt.

## Rules learned from mistakes

- Aufgaben gehen nicht über das Vorgemachte hinaus (vier Stoffe und halbe Zahlen erst auf `ausgleichen`, mit Beispiel).
- Die Lösung steht nie neben dem Modell oder der Aufgabe, die sie verlangt.
- `vp check --fix` bricht Datensätze in `src/data/` auf mehrere Zeilen um: nur mit einem YAML-Parser umschreiben.

- Haltepunkte nicht mit dem Issue-Wortlaut abhaken: Recherche und Plan genehmigt der Orchestrator.
