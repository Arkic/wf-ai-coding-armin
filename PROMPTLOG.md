# Prompt-Log

> **Ihr KI-Journal.** Halten Sie hier **jeden** KI-Einsatz fest – kurz, aber ehrlich.
> Das Prompt-Log ist Teil der Bewertung. Am wichtigsten ist die letzte Zeile:
> **Was habe ich selbst geprüft, geändert oder verworfen?**
>
> **Modus:** Browser-Chat · Ask · Inline-Chat · Agent · Cloud-Agent
>
> Diese Datei schreiben Sie selbst – nicht die KI.

## Vorlage (kopieren für jeden neuen Eintrag)

```
### #N · Tag X
Ziel:      Was wollte ich erreichen?
Modus:     Welcher KI-Modus / welches Werkzeug?
Prompt:    (kurz, oder die wichtigste Zeile)
Ergebnis:  Was kam heraus – brauchbar?
Korrektur: Was habe ich geprüft, geändert, verworfen?
```

---

## Einträge

### #1 · Tag 1
Ziel:      Setup abschliessen (Hello-Agent-Check): Überschrift ändern, committen und auf GitHub pushen.
Modus:     Claude Code in VS Code
Prompt:    «mach Hallo, Armin! und färbe es blau»
Ergebnis:  Farbe in style.css geändert (color: blue). index.html war
           kaputt (falsche Überschrift, Rest fehlte) – aus dem letzten
           Commit wiederhergestellt. Push zuerst blockiert, weil meine
           private E-Mail im Commit stand → noreply-Adresse eingetragen,
           danach Push ok.
Korrektur: Kaputte index.html aus dem letzten Commit zurückgeholt.
           Push blockiert → private E-Mail durch die noreply-Adresse ersetzt.

### #2 · Tag 1
Ziel:      Datenkarte für das Schiebe-Puzzle ausfüllen und prüfen
Modus:     Browser-Chat (Claude)
Prompt:    Eigene Antworten auf die 6 Fragen → «gib mir kurz Beispiele für die fehlenden Sachen» → Prüfung von der KI machen lassen
Ergebnis:  Rückmeldung zu jeder Frage, Beispiele, Abgleich mit den User Stories, 7 Verbesserungen, Eintrag in SPEC.md
Korrektur: Selbst beantwortet: Eingabe = Klick, Zustand = Kachelanordnung, Ausgabe = Raster. Daten, Entscheidungen und Wiederholung von der KI übernommen.
           Die Prüfung hat die KI gemacht, ich habe die Ergebnisse gelesen.
           Selbst entschieden: Bestzeit pro Feldgrösse statt pro Level (fairer, weil jedes Level zufällig gemischt wird). Die User Story habe ich angepasst.
           Erkannt: «neben» heisst nicht diagonal. Zufälliges Verteilen kann unlösbare Puzzles ergeben.
           Offene Fragen notiert: Wie startet das nächste Level? Was kommt nach Level 15? Wird das Level gespeichert?
           Aufbau dieses Prompt-Logs von der KI ordnen lassen (Inhalt von mir).

### #3 · Tag 2
Ziel:      Bug-Hunt: alle Fehler im Steckbrief finden und korrigieren
Modus:     Claude Desktop als Tutor – Tipps, keine Lösungen
Prompt:    Konsolen-Meldungen in den Chat kopiert oder Fehler in eigenen Worten geschildert, danach um Erklärung gefragt
Ergebnis:  1. Bug: Zeile 15 von script.js, fehlende ) → SyntaxError
           2. Bug: Wohnort steht in script.js als «wohnrot» statt «wohnort» → TypeError (null)
           3. Bug: In der Ausgabe kommt 2-mal der Name statt das Hobby vor – keine Fehlermeldung, nur in der Ausgabe ersichtlich
Korrektur: Bug 1 und 2 selbst in der Konsole gefunden; die KI hat erklärt, wie man die Meldungen liest (null = Element nicht gefunden).
           Bug 3 selbst in der Ausgabe gesehen, nach dem Tipp, Zeile 11 anzuschauen. Alle 3 Fehler selbst im Code korrigiert.
           Gelernt: Es gibt Fehler mit Meldung (SyntaxError, TypeError) und Fehler ohne Meldung, die man nur durch Testen findet.
           Eintrag von der KI aufräumen und Korrektur-Zeile aus dem Chat zusammenfassen lassen.

### #4 · Tag 2
Ziel:      Grundgerüst index.html mit den Bereichen aus der SPEC
Modus:     Browser-Chat (Claude) – die KI hat index.html geschrieben
Prompt:    Bereiche bestätigt (Überschrift, Infoleiste, Spielfeld, Meldung, Button); Entscheid: nächstes Level per Button
Ergebnis:  index.html mit 5 Bereichen, 9 Platzhalter-Kacheln (1–7, leer, 8) und verstecktem Button «Nächstes Level»;
           alter Klick-Zähler aus script.js entfernt (id «knopf» gibt es nicht mehr → sonst TypeError null);
           Entscheid in SPEC.md eingetragen
Korrektur: Selbst entschieden: Bereiche aus der Datenkarte übernommen, nächstes Level per Button statt automatisch.
           Geprüft: Vorschau zeigt die Seite. Konsole: nur 404 für favicon.ico (Tab-Symbol fehlt) – kein Fehler im Code.
           Code von der KI, Prompt-Log-Eintrag von der KI geschrieben.

### #5 · Tag 2
Ziel:      Spielfeld als 3×3-Raster darstellen (style.css)
Modus:     Browser-Chat (Claude) – die KI hat style.css ergänzt
Prompt:    «kannst den Schritt direkt machen» (Schritt 3: Raster mit CSS)
Ergebnis:  Neue Regeln für #infoleiste, #spielfeld (display: grid, 3 Spalten), .kachel, .kachel.leer und #meldung;
           bestehende Regeln (body, main, h1, button) nicht verändert
Korrektur: Angepasst: Titel schwarz und fett statt blau (selbst entschieden, von der KI umgesetzt).
           Geprüft: Vorschau zeigt das 3×3-Feld mit hellgrauer Lücke zwischen 7 und 8; Titel schwarz und fett.
           Code und Prompt-Log-Eintrag von der KI geschrieben.

### #6 · Tag 2
Ziel:      Erstes Event: Klick auf eine Kachel zeigt unter dem Spielfeld, welche Kachel angeklickt wurde
Modus:     Browser-Chat (Claude) – die KI hat script.js geschrieben
Prompt:    «nächster Schritt» (Schritt 4: ein erstes Event)
Ergebnis:  script.js: alle Kacheln holen (querySelectorAll), jeder Kachel per Schleife einen Klick-Befehl geben,
           Funktion kachelAngeklickt schreibt «Kachel X angeklickt» in #meldung; Klick auf das leere Feld wird ignoriert (if)
Korrektur: Geprüft (erst vorhergesagt, dann getestet): Klick auf 5 und 8 zeigt «Kachel 5/8 angeklickt»,
           Klick auf das leere Feld ändert nichts, Konsole ohne neue Fehler – alles wie erwartet.
           Code und Prompt-Log-Eintrag von der KI geschrieben.

### #7 · Tag 3
Ziel:      Übung Quiz-Logik (E-Learning L1): drei Rückmeldungen mit if / else if / else
Modus:     Bedingungen selbst geschrieben (ohne Completion); Browser-Chat (Claude) als Tutor und statt Copilot Ask
Prompt:    Gerüst und Beispiel für BEDINGUNG 1 erfragt; danach «Erkläre meine Bedingungen. Welchen Fall habe ich nicht getestet?»
Ergebnis:  if (a === 5 && b === 6) → alle richtig; else if (a === 5 || b === 6) → eine richtig; else → keine richtig.
           KI-Erklärung: Reihenfolge ist wichtig – die strengere Bedingung (&&) muss vor || stehen, sonst meldet 5/6 nur «eine».
           Ungetesteter Fall laut KI: ein Feld richtig, das andere leer (5 / leer).
Korrektur: BEDINGUNG 1 nach Beispiel der KI geschrieben, BEDINGUNG 2 selbst (&& durch || ersetzt), Texte selbst formuliert.
           Geprüft mit 6 Testfällen (5/6, 5/7, 4/6, 1/1, leer/leer, 5/leer) – alle wie erwartet, die Erklärung der KI stimmte.
           Hinweis der KI nicht umgesetzt: leer/leer meldet «keine richtig» statt «bitte ausfüllen» (nicht Teil der Aufgabe).
           Prompt-Log-Eintrag von der KI geschrieben.

### #8 · Tag 3
Ziel:      Datenmodell des Schiebe-Puzzles in SPEC.md (Übung E-Learning L2)
Modus:     Browser-Chat (Claude) – Vorschlag der KI auf Basis meiner Datenkarte
Prompt:    Übung «Datenmodell» gezeigt → Vorschlag für Objekte → «das passt»
Ergebnis:  Objekt Bestzeit (feldgroesse, sekunden) mit 3 Beispieldatensätzen als Array von Objekten;
           Objekt Spielstand (level, kacheln, zeit, geloest); feldgroesse wird aus level berechnet, nicht gespeichert.
           Datenkarte angepasst: bestzeiten = Liste von Objekten.
Korrektur: Vorschlag gelesen und übernommen. Selbst-Check User Story 6 (Bestzeit pro Feldgrösse): bestzeiten[0].sekunden → 42 ✓
           Syntax der Datensätze von der KI getestet (kein Fehler). Schritt 4 (Ask) entfällt, weil das Modell schon von der KI kam.
           Prompt-Log-Eintrag von der KI geschrieben.

### #9 · Tag 3
Ziel:      User Story 2 per Agent: Kachel neben dem leeren Feld anklicken → sie rutscht ins leere Feld
Modus:     Agent (Plan → Umsetzen) – Claude im Chat statt Claude Code in VS Code
Prompt:    «Plane (noch nicht umsetzen): User Story 2 … Halte dich an AGENTS.md und an das Datenmodell in SPEC.md.
           Nur dieses eine Feature – kein Mischen, keine Uhr, kein Level, keine Bestzeit.»
           Antwort auf den Plan: «Meldung entfernen. Nicht benachbarte Kachel: nichts tun. Sonst wie geplant – bitte umsetzen.»
Ergebnis:  script.js: Liste kacheln, feldgroesse = 3, zeichneSpielfeld() (Schleife), liegtNebenLeerem(index)
           (Zeile/Spalte mit Math.floor und %), kachelAngeklickt(index) (tauschen + neu zeichnen).
           index.html: 9 Platzhalter-Kacheln entfernt. style.css, SPEC.md, PROMPTLOG.md vom Agenten unverändert.
Korrektur: Plan mit drei Fragen geprüft: passt zu SPEC.md, nur nötige Dateien, keine Extras.
           Zwei offene Fragen selbst entschieden: Meldung «Kachel X angeklickt» entfernen; nicht benachbarte Kachel → nichts tun.
           Diff-Entscheid: Keep – Plan eingehalten, keine ungefragten Änderungen.
           Getestet von der KI mit 8 simulierten Klicks (diagonal, weit weg, leeres Feld, Nachbarn, Index-2/3-Fall) – alle OK.
           Prompt-Log-Eintrag von der KI geschrieben.

### #10 · Tag 3
Ziel:      User Story 3 (Sprint 1): Ich sehe, dass ich ein Level gelöst habe
Modus:     Agent (Plan → Umsetzen) – Claude im Chat statt Claude Code in VS Code
Prompt:    Plan der KI: geloest (Datenmodell), istGeloest() mit Schleife, nach jedem Zug prüfen → «Gelöst!» + Button zeigen,
           danach keine Züge mehr. Nur script.js. Freigabe: «mach alles».
Ergebnis:  script.js: let geloest = false; Funktion istGeloest() (Schleife über kacheln, 0 am Ende);
           in kachelAngeklickt: Sperre wenn gelöst, nach jedem Zug Prüfung → Meldung «Gelöst!», Button «Nächstes Level» sichtbar.
           Der Button macht noch nichts (Level ist eine eigene Story). Nur script.js geändert.
Korrektur: Diff-Entscheid: Keep – Plan eingehalten, keine Extras, nur eine Datei.
           Getestet von der KI mit 10 simulierten Klicks: Diagonale (4, 6) bewegen sich nicht, Nachbarn hin und zurück,
           8 → «Gelöst!» + Button sichtbar, danach sind alle Kacheln gesperrt – alle OK.
           Gefunden beim Testen: In der Test-Anleitung der KI war die 5 fälschlich als «diagonal» bezeichnet –
           sie liegt direkt über dem leeren Feld und rutscht zu Recht. Anleitung korrigiert, Code war richtig.
           Prompt-Log-Eintrag von der KI geschrieben.
