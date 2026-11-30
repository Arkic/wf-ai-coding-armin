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
