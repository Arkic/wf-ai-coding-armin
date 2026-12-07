# Schiebe-Puzzle

> **SPEC.md – Ihr Projektsteckbrief.** Diese Datei beschreibt, *was* Ihre App können soll.
> Sie wächst über alle vier Kurstage und ist Ihr wichtigster Kontext für die KI.
> Ersetzen Sie die Platzhalter in *kursiv*. Ein Beispiel finden Sie ganz unten.

## Idee
Ein Schiebe-Puzzle, bei dem man durcheinander gemischte Zahlen-Kacheln verschiebt, bis sie wieder in der richtigen Reihenfolge sind.

## Für wen
Nur für mich – zum Spielen, wenn mir langweilig ist.

## User Stories
*Format: Als … möchte ich …, damit …*

- Als Spieler möchte ich ein gemischtes Spielfeld sehen, damit ich sofort losspielen kann.
- Als Spieler möchte ich eine Kachel neben dem leeren Feld anklicken, damit sie ins leere Feld rutscht.
- Als Spieler möchte ich sehen, dass ich ein Level gelöst habe, damit ich weiss, dass es weitergeht.
- Als Spieler möchte ich, dass das Spielfeld alle 5 Levels grösser wird (3×3 → 4×4 → 5×5), damit es schwieriger wird.
- Als Spieler möchte ich eine Uhr sehen, die bei jedem Level neu startet, damit ich weiss, wie schnell ich bin.
- Als Spieler möchte ich, dass meine Bestzeit pro Feldgrösse (3×3, 4×4, 5×5) gespeichert bleibt, damit ich sie beim nächsten Mal schlagen kann.

## Datenmodell
*Welche Dinge (Objekte) gibt es, und welche Eigenschaften mit welchem Typ haben sie?*

```
// Objekt: Bestzeit · Zweck: schnellste Zeit pro Feldgrösse merken (im Browser gespeichert)
{
  feldgroesse: 3,   // Zahl: 3, 4 oder 5
  sekunden: 42      // Zahl: Zeit in Sekunden
}

// Drei Beispieldatensätze
const bestzeiten = [
  { feldgroesse: 3, sekunden: 42 },
  { feldgroesse: 4, sekunden: 130 },
  { feldgroesse: 5, sekunden: 400 }
];

// Objekt: Spielstand · Zweck: das laufende Spiel
{
  level: 1,                              // Zahl
  kacheln: [1, 2, 3, 4, 5, 6, 7, 0, 8],  // Liste von Zahlen, 0 = leeres Feld
  zeit: 0,                               // Zahl: Sekunden seit Levelstart
  geloest: false                         // Wahrheitswert
}
// feldgroesse wird aus level berechnet und nicht gespeichert
```

## Datenkarte
| Frage | Meine App |
| --- | --- |
| Welche Daten gibt es? | `level` (Zahl), z. B. 1<br>`feldgroesse` (Zahl, berechnet aus `level`): 3, 4 oder 5<br>`kacheln` (Liste von Zahlen), z. B. `[1, 2, 3, 4, 5, 6, 7, 0, 8]` – 0 = leeres Feld<br>`zeit` (Zahl, Sekunden)<br>`bestzeiten` (Liste von Objekten mit `feldgroesse` und `sekunden`, im Browser gespeichert) |
| Welche Eingaben braucht es? | Klick auf eine Kachel (welche Kachel angeklickt wurde)<br>Klick auf den Button «Nächstes Level» (erscheint erst, wenn das Level gelöst ist) |
| Welche Entscheidungen werden getroffen? | Liegt die angeklickte Kachel direkt neben dem leeren Feld (oben, unten, links, rechts – nicht diagonal)? → rutscht / passiert nichts<br>Sind alle Kacheln in der richtigen Reihenfolge (1, 2, 3 …, leeres Feld unten rechts)? → Level gelöst, Uhr stoppt<br>Sind 5 Levels geschafft? → Feld eine Stufe grösser (höchstens 5×5)<br>Ist die Zeit besser als die Bestzeit für diese Feldgrösse? → neue Bestzeit speichern<br>Ist das Feld nach dem Mischen schon gelöst? → neu mischen |
| Was wird wiederholt? | Uhr: jede Sekunde +1<br>Raster zeichnen: für jede Kachel ein Feld anzeigen<br>Gelöst prüfen: jede Kachel mit ihrer richtigen Position vergleichen<br>Mischen: viele zufällige, aber erlaubte Züge (damit das Puzzle lösbar bleibt) |
| Was ist der Zustand? | Anordnung der Kacheln, aktuelles Level, laufende Zeit, Bestzeiten |
| Welche Ausgabe entsteht? | Raster mit Kacheln, Uhr («Zeit: 0:42»), «Level 3», Meldung «Gelöst!», Bestzeit für diese Feldgrösse |

## Offene Fragen
*Was ist noch unklar? (z. B. Antworten aus dem KI-Sparring an Tag 1)*

- ~~Wie startet das nächste Level – automatisch oder per Button?~~ → entschieden: per Button «Nächstes Level»
- Was kommt nach Level 15 – endlos 5×5 oder Spielende?
- Soll auch das erreichte Level gespeichert werden (damit ich nach einem Neustart nicht wieder bei Level 1 beginne)?

## Nicht im Umfang
*Was die App bewusst NICHT kann – hilft gegen ausufernde KI-Vorschläge.*

- …

---

<details>
<summary>Beispiel: SPEC.md v0 «Giess-Planer»</summary>

```
# Giess-Planer

## Idee
Erinnert mich, wann welche Zimmerpflanze Wasser braucht.

## Für wen
Mich und meine WG

## User Stories
- Als Nutzer:in möchte ich Pflanzen erfassen, damit ich den Überblick habe.
- Als Nutzer:in möchte ich sehen, welche Pflanze heute Wasser braucht.
- Als Nutzer:in möchte ich eine Pflanze als gegossen markieren,
  damit der nächste Termin neu berechnet wird.

## Datenmodell
// Objekt: Pflanze · Zweck: Giess-Erinnerung
{
  name: "Monstera",
  intervall_tage: 7,
  zuletzt_gegossen: "2026-11-01"
}
```
</details>
