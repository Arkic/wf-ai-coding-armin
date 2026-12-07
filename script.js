// script.js – das Verhalten der Seite

// Elemente aus index.html holen
const meldung = document.getElementById("meldung");

// Alle Kacheln holen: alle Elemente mit class="kachel"
const kachelElemente = document.querySelectorAll(".kachel");

// Diese Funktion läuft, wenn eine Kachel angeklickt wird
function kachelAngeklickt(event) {
  const kachel = event.target;        // die angeklickte Kachel
  const zahl = kachel.textContent;    // ihre Zahl als Text, z. B. "5"

  // Entscheidung: Das leere Feld hat keine Zahl → nichts tun
  if (zahl === "") {
    return;                           // Funktion hier beenden
  }

  // Ausgabe unter dem Spielfeld
  meldung.textContent = "Kachel " + zahl + " angeklickt";
}

// Wiederholung: Jeder Kachel denselben Klick-Befehl geben
for (const kachel of kachelElemente) {
  kachel.addEventListener("click", kachelAngeklickt);
}
