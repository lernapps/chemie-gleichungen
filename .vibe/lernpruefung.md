# Lernprüfung: Reaktionsgleichungen und Stoffmengen (#421)

Stand: Branch `work`, Commit d3b787e, 2026-12-23. Prüfer: neuer Agent (`fable`), nicht am Bau beteiligt. Nichts geändert.

Vorgehen: App mit `vp dev` gestartet, alle 8 Seiten bei 360 px im Browser (Chromium/Playwright) gelesen, jede der 23
Übungen gelöst, je Seite mehrere absichtlich falsch (typische Fehler, Formatproben mit Komma, „+12“, Einheit). Beide
Anzeigen bedient (Atom-Bilanz mit Päckchen-Ansicht, Versuch, Periodensystem). Selbsteinschätzung Kapitel 2 einmal
durchlaufen. Danach Quelldateien und Datensätze gelesen. `lernapps check`: 0 Fehler, 6 Hinweise (unten eingearbeitet).

## Urteil je Kapitel

**Kapitel 1 · Atome zählen: Reaktionsgleichungen.** Lernbar, der Kern trägt. Die Musterseite `reaktionsgleichungen` ist
stark: Versuch, eigenes Zählen, Modell mit sofortiger Rückmeldung, Regel, Beispiel, vier Übungen, die Fehlvorstellung
„Index ändern“ als Aufgabe. `ausgleichen` fällt ab: nur zwei Übungen, die erste ist sofort die schwerste des Kapitels,
die zweite leicht; der Tipp passt nicht zu allen Gleichungen. `aufstellen` ist kurz und wiederholt das
Magnesium-Beispiel der ersten Seite; der Schluss (Wortgleichung → Gleichung, mehrere Schritte) ist angemessen schwer.
Vor dem Merge: `ausgleichen` stufen (Fund 4).

**Kapitel 2 · Mit dem Mol rechnen.** Lernbar und gut gestuft, besonders `massen-berechnen` (Schritt 1, Schritt 2,
ganzer Weg, Transfer auf Natron). Die Seiten greifen ineinander (drei Gläser → molare Masse; Natron-Versuch →
Schlussaufgabe). Schwächen liegen im Prüfen, nicht im Erklären: Rundung ohne Ansage bei Toleranz 0, eine Aufgabe, deren
Lösung als Beispiel auf der Seite steht, eine Selbsteinschätzungs-Aufgabe, die ohne die Seite nicht lösbar ist, und
fehlende Diagnose der Hauptfehlvorstellung „Gramm verhalten sich wie die Zahlen vor den Formeln“.

Englisch: an vier Seiten im Browser und zwei Seiten in der Quelle gelesen, vollständig und stimmig; kein Fund.
Schreibweisen der Regeln §2 (Ausgangsstoffe, Iod, Kochsalz (Natriumchlorid), M in g/mol, u) eingehalten; keine
Klassenstufe gefunden.

## Tabelle 1: Lernziel | wo erklärt | wo geübt

| Lernziel (aus iCan und Seiten) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| Atome einer Art in mehreren Teilchen zählen | `reaktionsgleichungen` Modell | `atome-zaehlen`, Atom-Bilanz | – |
| Nur die Zahl davor ändern, nie die kleine Zahl | `reaktionsgleichungen` Regel | `index-geaendert`; Ablenker in `gleichung-waehlen`, `zettel-kuerzen` | – |
| Einfache Gleichung ausgleichen | Beispiel Magnesium | `koeffizient-finden`, `koeffizient-ammoniak` | kein leichter Einstieg im Pool (alle „mittel“) |
| Planvoll ausgleichen (kleinste gemeinsame Zahl, halbe Zahl verdoppeln, kürzen) | `ausgleichen` Regel, Beispiel Ethan | `koeffizient-methan`, `zettel-kuerzen` | nur 2 Übungen; Regelschritte nicht einzeln geübt |
| Elemente als Ausgangsstoff richtig schreiben (H₂, N₂ … gegen Mg, P) | `aufstellen` Regel | `formel-zum-stoff`, `gleichung-waehlen` | – |
| Aus Wortgleichung die Reaktionsgleichung aufstellen | `aufstellen` Tabelle (nur Magnesium, bekannt von Seite 1) | `gleichung-aufstellen` | Produktformel immer vorgegeben (passt zur Abgrenzung #420); nie die ganze Gleichung, nur eine Zahl; Schritt „Versuch → Wortgleichung“ nur im Recap |
| Ausgangsstoffe, Produkte, Koeffizient, Index (Begriffe) | Definitionen Seite 1 | nicht geübt | erklärt, nicht geübt (vertretbar) |
| Stoffmenge ↔ Teilchenzahl | `stoffmenge` Modell, Formel | `teilchen-aus-mol`, `mol-aus-teilchen` | – |
| Mol Atome in n Mol Verbindung | Beispiel „2 mol Wasser“ | `atome-im-mol` | – |
| Gleiche Stoffmenge heißt nicht gleiche Masse | `stoffmenge` Versuch und Text | `gleiche-stoffmenge` | – |
| Molare Masse aus Atommassen bestimmen | `molare-masse` Modell, Beispiel Wasser | `molare-masse-bestimmen` | Beispielstoff ist im Aufgabenpool (Fund 3) |
| m = n · M und n = m : M | nur Formel und ein Satz | `masse-aus-mol`, `mol-aus-masse` | verlangt, aber ohne Zahlenbeispiel vorgemacht |
| Masse → Teilchenzahl in zwei Schritten | nirgends vorgemacht | `teilchen-aus-masse` | verlangt, nie erklärt (nur der Tipp nennt den Weg) |
| Selbst bestimmtes M weiterverwenden | – | – | M wird nach der ersten Aufgabe überall mitgegeben, auch in der Schlussaufgabe |
| Zahlen vor den Formeln als Mol-Verhältnis | `massen-berechnen` Modell (Päckchen) | `schritt-verhaeltnis` | – |
| Drei Schritte von Masse zu Masse | Beispiel Fe + S (nur 1 : 1) | `schritt-stoffmenge`, `masse-berechnen`, `natron-soda` | Beispiel zeigt kein Verhältnis ≠ 1 |
| Masse bleibt erhalten (Päckchen-Ansicht: Masse links = rechts) | `massen-berechnen` Anzeige | nicht geübt | erklärt, nicht geübt |

## Tabelle 2: Schwierigkeit in Reihenfolge

| Seite | Übung | Stufe | Begründung |
|---|---|---|---|
| reaktionen/das-brauchst-du | 2 Selbsttests | leicht | Wiederholung; Ablenker sind echte Fehler (kleine Zahl dem falschen Atom zugeordnet). |
| reaktionsgleichungen | `atome-zaehlen` | leicht | Ein Schritt (Teilchen mal kleine Zahl), ohne die Seite nicht sicher; guter Einstieg. |
| | Atom-Bilanz Wasser | leicht | Probieren mit Rückmeldung, keine Prüfung. |
| | `koeffizient-finden` | mittel | Zwei abhängige Zahlen, z. B. 6 Li + N₂ → 2 Li₃N; deutlich über dem Beispiel (2, 1, 2). |
| | `koeffizient-ammoniak` | mittel | Wie davor, 2 gegen 3 bei H. |
| | `index-geaendert` | leicht bis mittel | Begründen; fängt die Hauptfehlvorstellung ab. |
| ausgleichen | Atom-Bilanz Aluminium | mittel | 4, 3, 2 durch Probieren, Zähltabelle hilft. |
| | `koeffizient-methan` | schwer | Vier Stoffe, halbe Zahlen; einzelne Gleichungen (NH₃ + O₂, Fe₂O₃ + CO) am oberen Rand der Zielstufe. **Sprung**: erste geprüfte Übung der Seite. |
| | `zettel-kuerzen` | leicht | Teiler erkennen; steht am Ende, nach der schwersten. |
| aufstellen | `formel-zum-stoff` | leicht | Wendet den Satz direkt darüber an (Wiedererkennen). |
| | `gleichung-waehlen` | leicht bis mittel | Vier plausible Gleichungen, jede ein eigener Fehler. |
| | `gleichung-aufstellen` | mittel bis schwer | Formeln setzen und ausgleichen (P₂O₅, B₂O₃, AlBr₃); **angemessener Kapitelschluss**. |
| mol/das-brauchst-du | 2 Selbsttests | leicht | Massenerhaltung mit Fehlvorstellung „Stoff verbraucht sich“. |
| stoffmenge | `teilchen-aus-mol` | leicht | Ein Schritt, mal 6,02. |
| | `mol-aus-teilchen` | leicht | Umkehrung, ein Schritt. |
| | `atome-im-mol` | leicht | Wie `atome-zaehlen`, nur in Mol. |
| | `gleiche-stoffmenge` | leicht | Begriff; **Seite ohne schwierigeren Schluss**. |
| molare-masse | `molare-masse-bestimmen` | mittel | Ablesen, runden, mit kleiner Zahl malnehmen, addieren. |
| | `masse-aus-mol` | leicht | Ein Schritt, M gegeben; bei n = 10 nur Komma schieben. |
| | `mol-aus-masse` | leicht | Ein Schritt, M gegeben. |
| | `teilchen-aus-masse` | mittel | Zwei Schritte. |
| | `gleiche-masse` | mittel | Begründen, löst die Einstiegsfrage auf. |
| massen-berechnen | `schritt-stoffmenge` | leicht | Ein Schritt. |
| | `schritt-verhaeltnis` | leicht bis mittel | Verhältnis aus der Gleichung, Richtung beachten. |
| | `masse-berechnen` | mittel bis schwer | Drei Schritte, Verhältnis ≠ 1. |
| | `natron-soda` | schwer | Neuer Stoff, Zerfall, vier Stoffe, 2 : 1, Runden; **guter Kapitelschluss**. |

Triviale Übungen: keine gefunden. Über der Zielstufe: keine ganze Übung; einzelne Datensätze in
`gleichungen-schwer.yaml` (Fund 4). Sprung: Beginn von `ausgleichen`. Ohne schwierigen Schluss: Seite `stoffmenge`
(Kapitel 2 als Ganzes endet schwer), Seite `ausgleichen` (endet leicht).

## Funde: muss vor dem Merge

1. **Selbsteinschätzung fragt eine Aufgabe, die ohne die Seite nicht lösbar ist.**
   Datei: `src/mol/chapter.yaml:11` (`/mol/molare-masse/#molare-masse-bestimmen`), Aufgabe in `src/mol/molare-masse.yaml:125`.
   Beleg: `/mol/einschaetzung/`, Seite 2: „Wie groß ist die molare Masse M von SO₂ in g/mol? Prüfe: Hast du jedes Atom
   gezählt?“ Keine Atommassen, kein Periodensystem, keine Rundungsregel; erwartet wird 64,1 bei Toleranz 0.
   Skill `lernapps-explainer-self-assessment`: „Each must be clear without its page … no figure that stands elsewhere“.
   Vorschlag: Atommassen und Rundung in den Aufgabentext nehmen („H 1,0 u, S 32,1 u …“ aus `elemente.yaml`), oder in
   der Selbsteinschätzung `teilchen-aus-masse` statt dieser Aufgabe listen.

2. **Richtig gerechnet, trotzdem falsch: Rundung fehlt im Aufgabentext, und die Rückmeldung nennt sie nicht.**
   Dateien: `src/mol/massen-berechnen.yaml:273` (`masse-berechnen`), `:306` (`natron-soda`), `src/data/mol-reaktionen.yaml`
   (2 Na + Cl₂: 17,75 → 17,8; Fe + S: 17,58 → 17,6).
   Beleg: `natron-soda`, Eingabe „13,25“ → „Leider nicht richtig. n(Natron) = 21,0 g : 84,0 g/mol. Dann halbieren wegen
   2 : 1, dann mal 106,0.“ Der Rechenweg war richtig, nur das Runden fehlte. `masse-berechnen` sagt die Rundung nur im
   Absatz über den Übungen; die Aufgabe steht zweimal in der Selbsteinschätzung, dort ohne diesen Absatz.
   Regel `quiz-number-precision`, regeln.md §4 („sagen, wie gerundet wird“).
   Vorschlag: „Runde auf eine Nachkommastelle.“ in den Text von `masse-berechnen`; je einen `mistakes`-Eintrag für den
   ungerundeten und den abgerundeten Wert („Dein Weg stimmt. Runde zum Schluss auf eine Nachkommastelle, bei 5 nach
   oben.“), im Datensatz als Feld.

3. **Die Lösung steht als Beispiel auf derselben Seite.**
   Datei: `src/data/mol-formeln.yaml:2` (H₂O, 18), Seite `src/mol/molare-masse.yaml` („Beispiel: Wasser … M = 18,0 g/mol“).
   Beleg: `molare-masse-bestimmen` zieht ohne `where` aus allen 16 Formeln, also auch „M von H₂O“.
   `app-content`: „Die Lösung steht nie neben dem Modell oder der Aufgabe, die sie verlangt“; Übungen „an anderen
   Gleichungen als in Anzeige und Beispiel“.
   Vorschlag: H₂O aus dem Pool nehmen oder das Beispiel mit einem Stoff rechnen, der nicht im Pool ist. Dabei den
   Lösungsschritt ausschreiben: heute nur „M(SO₂) = 64,1 g/mol.“ (Regel `explainer-steps-explain`), besser
   „32,1 + 2 · 16,0 = 64,1“.

4. **`ausgleichen`: Sprung am Anfang, leichter Schluss, zu wenig Übung, Tipp passt nicht.**
   Datei: `src/reaktionen/ausgleichen.yaml` (Abschnitt `uebung`), `src/data/gleichungen-schwer.yaml`.
   Beleg: Die Seite hat zwei geprüfte Übungen (`lernapps check`: „only 3 exercises (fewer than 4)“, die Anzeige
   mitgezählt). Die erste zieht sofort aus dem ganzen Pool, z. B. „NH₃ + O₂ → N₂ + H₂O“ oder „Fe₂O₃ + CO → Fe + CO₂“;
   danach kommt die leichte Auswahl `zettel-kuerzen`. Der Tipp „Beginne mit C oder Al, danach H. Zähle O zuletzt.“
   passt nicht zu NH₃ + O₂, Fe₂O₃ + CO, P + O₂, Fe + O₂.
   Regeln, Nachtrag 3: einfache Übungen am Anfang, „dazwischen steigt es ohne Sprung“, schwierige am Ende.
   Vorschlag: Pool teilen und Reihenfolge drehen: (a) `zettel-kuerzen` nach vorn; (b) neue `generated` nur mit
   zwei Ausgangsstoffen und einem Produkt (Fe₂O₃, P₂O₅, AlCl₃: Regelschritt 2); (c) neue `generated` zu Regelschritt 3
   (CₓHᵧ + O₂, halbe Zahl verdoppeln); (d) zuletzt die gemischten Fälle (NH₃ + O₂, Al + HCl, Fe₂O₃ + CO). Tipp je Pool
   schreiben. Die ID `koeffizient-methan` bleibt (alte ID), ihr Pool enthält aber kein Methan.

5. **Rückmeldungen nennen das Ergebnis oder den ganzen Rechenweg.**
   a) `src/mol/stoffmenge.yaml`, `gleiche-stoffmenge`: Die Rückmeldung zur falschen Option „Beide Gläser wiegen gleich
   viel.“ beginnt mit „Gleich viele Teilchen heißt nicht gleiche Masse.“ Das ist die richtige Option im Wortlaut.
   Ebenso „2 mol sind 2 Päckchen“ bei der dritten Option.
   b) `src/mol/massen-berechnen.yaml:326`, `natron-soda`: Der `hint` ist der vollständige Rechenweg mit allen Zahlen und
   erscheint bei jeder nicht gelisteten falschen Antwort als Rückmeldung (Beleg: Eingabe „5,3“).
   regeln.md §4: „Rückmeldungen nennen Fehler und Weg, nie das Ergebnis, auch nicht verdeckt.“
   Vorschlag: a) „Vergleiche: Wiegt ein Eisen-Atom so viel wie ein Schwefel-Atom?“ und „Was zählt die Einheit Mol?“;
   b) Tipp ohne Zahlen: „Geh die drei Schritte. Achte auf die 2 vor NaHCO₃.“

6. **Die Hauptfehlvorstellung der Schlussseite wird nicht erkannt.**
   Datei: `src/mol/massen-berechnen.yaml:288` (`mistakes` von `masse-berechnen`), Daten `mol-reaktionen.yaml`.
   Beleg (N₂ + 3 H₂ → 2 NH₃, 3 g H₂): „3“ (gleiche Masse, weil „gehört dazu“) → „Lies dazu noch einmal auf dieser Seite
   nach.“ Ebenso „38,25“ (Verhältnis vertauscht) und „1“ (Mol statt Gramm). Erkannt werden nur zwei Fehler.
   Das Beispiel der Seite warnt selbst davor („Nicht 3,2 g Eisen, obwohl 1 : 1 dasteht“). regeln.md §3,
   `explainer-mistakes-diagnosed`.
   Vorschlag: Felder `m1` („Gramm sind nicht Mol: Rechne erst in Mol um“), vertauschtes Verhältnis (`n1 · a : b · M`)
   und `n2` („Das ist die Stoffmenge. Gefragt ist die Masse.“) als `mistakes` ergänzen.

## Funde: kann später

7. **Falsche Diagnose.** `koeffizient-methan`/`koeffizient-finden`, Frage nach der Zahl vor O₂: Wer die O-Atome zählt
   und nicht durch 2 teilt („16“ statt 8 bei C₅H₁₂), liest „Prüfe, ob du wirklich die kleinsten Zahlen genommen hast.“
   (`2 * g.zahl`). Vorschlag: bei `vor: O₂` eigene Meldung „Das sind die O-Atome. Wie viele O₂ sind das?“.
8. **Fehlende Diagnosen** (Rückfall auf „Lies dazu noch einmal auf dieser Seite nach.“): `mol-aus-teilchen` bei
   vertauschter Division („2“ statt 0,5); `molare-masse-bestimmen` bei ungerundeten Atommassen („28,014“);
   `teilchen-aus-mol` bei gerundetem Wert („24,1“); `formel-zum-stoff` (Zuordnung) nennt nur „1 von 4“.
9. **Vorhersage fehlt** auf drei von vier Seiten mit Versuch. `reaktionsgleichungen`: Das Bild der Tropfen und „Die
   Tropfen sind Wasser“ kommen ohne Frage. `aufstellen`: Der Versuch wird samt Ergebnis erzählt. `massen-berechnen`:
   „Das Pulver wird leichter“ steht schon im Titel. Nur `molare-masse` fragt („Rate erst, dann rechne“).
   Vorschlag: vor dem letzten Schritt eine Frage oder Auswahl mit der Fehlvorstellung als Ablenker (Natron: „bleibt
   gleich / wird leichter / wird schwerer“; „beim Erhitzen verschwindet Stoff“).
10. **`aufstellen` wiederholt statt zu erweitern.** Versuch und Tabelle zeigen wieder 2 Mg + O₂ → 2 MgO von Seite 1
    (`explainer-repetition`); kein Beispiel, das die drei Schritte an einer neuen Reaktion mit zweiatomigem Element und
    ungleichen Zahlen zeigt. Die Lösungsschritte von `gleichung-aufstellen` zeigen nur die fertige Gleichung, nicht den
    Schritt „Sauerstoff steht allein, also O₂“. Nur 3 Übungen (`lernapps check`).
11. **Wiederverwendete Gleichungen.** `wortgleichungen.yaml` fragt bei Li₂O, Li₃N, Fe₃O₄, Mg₃N₂ dieselbe Zahl wie
    `gleichungen.yaml` auf Seite 1 (5 von 11 Datensätzen). Bei „vor Mg“ (Mg₃N₂) und „vor Fe“ (Fe₃O₄) ist die Antwort
    die kleine Zahl im Produkt, also ablesbar. Vorschlag: auf `aufstellen` andere Stoffe oder die andere Zahl fragen.
12. **`stoffmenge` ohne schwierigeren Schluss.** Vorschlag: eine Aufgabe aus zwei Schritten, z. B. Zahl der H-Atome
    (nicht Mol) in n mol H₂O, vor oder nach `gleiche-stoffmenge`.
13. **M wird immer mitgegeben.** Nach `molare-masse-bestimmen` steht M in jeder Aufgabe, auch in `natron-soda`. Die
    Kette „M selbst bestimmen, dann rechnen“ kommt nie vor. Vorschlag: in einer späten Aufgabe M weglassen und die
    Atommassen nennen. Dazu ein Zahlenbeispiel für n = m : M und für Masse → Teilchen auf `molare-masse` (Tabelle 1).
14. **Beispiel- und Modellgleichung im Pool von `massen-berechnen`.** `mol-reaktionen.yaml` enthält Fe + S → FeS (das
    Beispiel) für `schritt-stoffmenge` und 2 Mg + O₂ → 2 MgO (die Anzeige mit Massen in der Päckchen-Ansicht).
    Außerdem lässt sich `natron-soda` ohne Mol mit dem Versuch lösen: 21,0 : 8,4 · 5,3 = 13,25. Das ist kluges
    Rechnen, übt aber nicht den Weg. Vorschlag: andere Gleichungen; im Versuch nur die Anfangsmasse zeigen und die
    5,3 g erst in der Erklärung der Schlussaufgabe nennen (dort steht sie schon).
15. **Vier verschiedene Startregeln.** Tipp Seite 1: „Atomart, die im Produkt steht und die meisten Atome hat“;
    Regel `ausgleichen`: „Atomart, die in der größten Formel oft vorkommt“ (unklar: was ist „oft“, was „größte“?);
    Tipp `ausgleichen`: „C oder Al, danach H, O zuletzt“; Tipp `aufstellen`: „größte kleine Zahl im Produkt“.
    Vorschlag: eine Regel, überall gleich: „Fang mit der Formel mit den meisten Atomen an. Was allein steht (O₂, H₂,
    Metalle), kommt zuletzt.“
16. **Kleine Sprachfunde.** Atom-Bilanz: „rechts fehlen 1“ (besser „rechts fehlt 1“, Plural erst ab 2; Texte in den
    Props aller drei Seiten). Aufgaben aus `mol-portionen.yaml` schreiben „M = 12 g/mol“, „17 g/mol“ statt mit einer
    Nachkommastelle wie `app-content` verlangt. `masse-berechnen`, letzter Schritt: „≈ 17 g“ auch bei exaktem Wert.
17. **Glossar unvollständig** (regeln.md §2 „einmal ins Glossar“): Molekül, Stoffportion, Atommasse (u),
    Avogadro-Konstante und Wortgleichung sind im Text erklärt, aber kein `definition`. `massen-berechnen` benutzt
    Stoffmenge und molare Masse, ohne sie auf der Seite noch einmal kurz zu erklären.
18. **Ungenutztes** (regeln.md §4). Periodensystem auf `molare-masse`: Legende Metall, Nichtmetall, Halbmetall wird
    von der Seite nicht gebraucht. Päckchen-Ansicht auf `massen-berechnen`: „dann schau auf die Massen“ ohne Frage;
    Vorschlag: eine Frage dazu („Was fällt dir an Masse links und rechts auf, wenn ausgeglichen ist?“), das schließt
    auch die Lücke „Massenerhaltung nicht geübt“.
19. **Formeln ohne Namen** in `gleichungen-schwer.yaml`: C₄H₈, C₅H₁₂, CH₄O, C₂H₂ sind für die Zielstufe reine
    Zeichenketten. Vertretbar als Formalübung; ein Halbsatz („Formeln von Brennstoffen“) würde reichen.
20. **Textmenge** (`lernapps check`, `explainer-text-load`): `reaktionsgleichungen` 434 Wörter, `massen-berechnen` 366
    Wörter und zwei Versuche im Einstieg (der Eisen-Schwefel-Absatz kann ins Beispiel), `stoffmenge` fünf Textblöcke
    in Folge.

## Was gut ist (bleibt so)

- Jede falsche Option der Auswahlaufgaben ist eine echte Fehlvorstellung mit eigener Begründung (NaCl₂, K₂, Cl statt Cl₂).
- Atom-Bilanz: Zähltabelle mit Zeichen und Text, Hinweis „noch durch 2 teilen“, Marken Formel/Teilchen, bei 360 px bedienbar.
- Zahlenfelder lesen „+12“, „24.08“, „0,50 mol“, „13.3 g“; „24,08 · 10²³“ wird freundlich abgewiesen.
- Rechenaufgaben tragen einen Prüfsatz („n mal M muss wieder die Masse ergeben“).
- Sicherheit: gefährliche Versuche nur bei der Lehrkraft, ohne Mengen und Anleitung.

## Nicht geprüft

- Englisch nur an vier Seiten im Browser und zwei in der Quelle; `ausgleichen`, `reaktionsgleichungen` und die
  Datensätze nicht Satz für Satz.
- Je `generated`-Übung nur ein bis drei gezogene Aufgaben im Browser; die übrigen Datensätze nur gelesen, nicht jede
  Zahl nachgerechnet (Stichproben stimmten).
- Selbsteinschätzung von Kapitel 1 und der ganzen App nicht durchlaufen; `?via=tutor` nicht.
- Breite 1280 px, Dunkelmodus, ohne JavaScript, Vorlesen, KI-Tutor, Glossar-Links.
- Fachliche Richtigkeit der Chemie, Sicherheitsangaben, Quellen und Bildrechte (das ist die fachliche Schlussprüfung).
- `vp test` (naiv-Test über 67 Seeds) und die e2e-Tests nicht ausgeführt.
- Die Lernlandkarte selbst nicht geöffnet; Lernziele aus `app-content` und dem Issue genommen.

## Nachprüfung

Stand: Branch `work`, Commit fd0bf50, 2026-12-23. Nur die behobenen Stellen, bei 360 px im Browser (Chromium), danach
Quellen und Datensätze. Alle Gleichungen der vier Ausgleichs-Pools, von `wortgleichungen` und `mol-reaktionen` per
Skript nachgezählt (ausgeglichen, kleinste Zahlen, `zahl`, `zaehlung`), alle Zahlen in `mol-reaktionen`, `mol-atome`,
`mol-formeln`, `mol-portionen` nachgerechnet: kein Fehler. `lernapps check` 0 Fehler, `vp test` 80 von 80.

| Fund | Stand | Beleg |
|---|---|---|
| 1 | erledigt | `/mol/einschaetzung/` Seite 2: „M von H₂S … Atommassen in u: H 1,0; S 32,1. Runde auf eine Nachkommastelle.“ |
| 2 | erledigt | Rundung steht in beiden Aufgaben; „17,75“ und „17,7“, „13,25“ und „13,2“ → „Dein Weg stimmt. Runde …“ |
| 3 | erledigt | H₂O nicht mehr in `mol-formeln.yaml`; Lösungsschritt „32,1 + 2 · 16,0 = 64,1“ |
| 4 | erledigt, mit Rest | Zettel → Oxide → Brennstoffe → gemischt, je eigener Tipp; kein Sprung am Anfang. Reste unten (a, b) |
| 5 | erledigt | `gleiche-stoffmenge`: Fragen statt Lösung; `natron-soda` „5,3“ → „Geh die drei Schritte. Achte auf die 2 vor NaHCO₃.“ |
| 6 | erledigt, mit Rest | „3“, „1“, „38,3“ werden erkannt. „38,25“ und „85,33“ (vertauscht, ungerundet) fallen weiter auf „Lies dazu noch einmal …“ |
| 7 | zum Teil | `ausgleichen`: „16“ bei C₅H₁₂ → Hinweis auf zwei Atome je Molekül. `koeffizient-finden` (Seite 1) hat noch die alte Meldung |
| 12 | erledigt | `atomzahl` (zwei Schritte) am Schluss von `stoffmenge`; „3,01“ und „1“ werden erkannt |
| 15 | zum Teil | Seite 1, Regel `ausgleichen`, `aufstellen`, Tipp „gemischt“ gleich. Tipp `koeffizient-oxid` widerspricht (Rest a) |
| 16 | zum Teil | „links zu wenig: 1“ und „M = 18,0 g/mol“ erledigt; „≈ 17 g“ bei exaktem Wert steht noch |
| 19 | erledigt | „Ein Brennstoff verbrennt.“ vor den Formeln |

Neue Funde „muss vor dem Merge“: keine. Rückmeldungen und Tipps der geänderten Aufgaben nennen kein Ergebnis.

Kann später (neu oder Rest):

- a) Tipp `koeffizient-oxid` „Fang beim Molekül an (O₂ oder Cl₂)“ steht gegen Regel 1 derselben Seite („O₂ … kommt
  zuletzt“) und passt nicht zu Al + C → Al₄C₃ (kein Molekül) und Si + N₂ → Si₃N₄.
- b) Stufung: Die größten Zahlen stehen in der Mitte (C₄H₁₀: 2, 13, 8, 10; C₃H₆: 9), der Schluss-Pool enthält Leichteres
  (Fe₂O₃ + H₂: 1, 3, 2, 3). C₄H₁₀ mit 13 kommt auch in der Selbsteinschätzung. Vorschlag: C₄H₁₀ und C₃H₆ in den Schluss.
- c) N₂ + O₂ → N₂O₅ ist ausgeglichen, entsteht so aber nicht aus den Elementen. Besser streichen oder ersetzen.
  Al + C → Al₄C₃, „vor C“: Antwort ist die kleine Zahl im Produkt, ablesbar.
- d) Halbe Zahl („6,5“ vor O₂) und nicht verdoppelt („2“ vor NH₃ statt 4) bekommen keine eigene Meldung.
- e) P + O₂ → P₂O₅ steht jetzt in `gleichungen-oxide` und `wortgleichungen` mit derselben gefragten Zahl (wie Fund 11).
- f) `molare-masse`, Absatz über den Übungen: „Runde jede Atommasse zuerst …“ ist überholt, die Massen stehen gerundet
  in der Aufgabe. Das Ablesen aus dem Periodensystem wird damit nicht mehr geübt.

Nicht nachgeprüft: Englisch der neuen Texte nur gelesen, nicht im Browser; Funde 8–11, 13, 14, 17, 18, 20.
