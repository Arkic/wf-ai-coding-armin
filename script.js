// script.js – das Verhalten der Seite

// Daten (siehe Datenmodell in SPEC.md)
// kacheln: die Zahlen von links oben nach rechts unten, 0 = leeres Feld
let kacheln = [1, 2, 3, 4, 5, 6, 7, 0, 8];

// Feldgrösse: vorerst fest 3 (also 3×3). Später wird sie aus level berechnet.
const feldgroesse = 3;

// Zustand: Ist das Level gelöst? (Name aus dem Datenmodell)
let geloest = false;

// Elemente aus index.html holen
const spielfeld = document.getElementById("spielfeld");
const meldung = document.getElementById("meldung");
const naechstesLevelButton = document.getElementById("naechstes-level");

// Zeichnet das Spielfeld neu aus der Liste kacheln
function zeichneSpielfeld() {
  spielfeld.textContent = "";              // altes Spielfeld leeren

  // Wiederholung: für jede Zahl in kacheln eine Kachel erzeugen
  for (let index = 0; index < kacheln.length; index++) {
    const zahl = kacheln[index];
    const kachel = document.createElement("div");   // neues <div> erzeugen
    kachel.classList.add("kachel");

    // Entscheidung: die 0 ist das leere Feld (ohne Zahl)
    if (zahl === 0) {
      kachel.classList.add("leer");
    } else {
      kachel.textContent = zahl;
    }

    // Beim Klick merken wir uns, an welcher Stelle (index) die Kachel liegt
    kachel.addEventListener("click", function () {
      kachelAngeklickt(index);
    });

    spielfeld.appendChild(kachel);         // Kachel ins Spielfeld einfügen
  }
}

// Liegt die Kachel an der Stelle index direkt neben dem leeren Feld?
function liegtNebenLeerem(index) {
  const leer = kacheln.indexOf(0);         // Stelle des leeren Felds

  // Stelle in Zeile und Spalte umrechnen (bei 3×3: Zeile 0–2, Spalte 0–2)
  const zeile = Math.floor(index / feldgroesse);
  const spalte = index % feldgroesse;
  const leerZeile = Math.floor(leer / feldgroesse);
  const leerSpalte = leer % feldgroesse;

  // Math.abs macht aus -1 eine 1: «genau eins daneben», egal ob links oder rechts
  // links/rechts: gleiche Zeile und genau eine Spalte daneben
  const nebeneinander = zeile === leerZeile && Math.abs(spalte - leerSpalte) === 1;
  // oben/unten: gleiche Spalte und genau eine Zeile daneben
  const uebereinander = spalte === leerSpalte && Math.abs(zeile - leerZeile) === 1;

  return nebeneinander || uebereinander;
}

// Ist das Level gelöst? Richtige Reihenfolge: 1, 2, 3 … und die 0 ganz am Ende
function istGeloest() {
  // Wiederholung: jede Stelle ausser der letzten muss die Zahl index + 1 enthalten
  for (let index = 0; index < kacheln.length - 1; index++) {
    if (kacheln[index] !== index + 1) {
      return false;                        // eine falsche Zahl genügt → nicht gelöst
    }
  }
  return kacheln[kacheln.length - 1] === 0; // ganz am Ende muss das leere Feld sein
}

// Klick auf eine Kachel: nur Nachbarn des leeren Felds rutschen
function kachelAngeklickt(index) {
  // Entscheidung: Level schon gelöst → keine Kachel rutscht mehr
  if (geloest) {
    return;
  }

  // Entscheidung: liegt nicht daneben → nichts tun
  if (!liegtNebenLeerem(index)) {
    return;
  }

  // Tauschen: die Zahl ins leere Feld, die 0 an die alte Stelle
  const leer = kacheln.indexOf(0);
  kacheln[leer] = kacheln[index];
  kacheln[index] = 0;

  zeichneSpielfeld();                      // neu anzeigen

  // Nach jedem Zug prüfen: gelöst? → Meldung und Button zeigen
  if (istGeloest()) {
    geloest = true;
    meldung.textContent = "Gelöst!";
    naechstesLevelButton.hidden = false;   // Button einblenden (macht noch nichts)
  }
}

// Beim Laden der Seite das Spielfeld zum ersten Mal zeichnen
zeichneSpielfeld();
