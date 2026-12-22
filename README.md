# RGB Matrix 8×8 für micro:bit

MakeCode-Erweiterung für 64 einzeln adressierbare WS2812B/NeoPixel-RGB-LEDs,
in Zeilen von links nach rechts nummeriert: 0–7, 8–15, …, 56–63.
Die Farbreihenfolge ist GRB (NeoPixelMode.RGB).

## Blöcke
- Matrix starten an Pin P0: initialisiert und schaltet alle 64 LEDs aus.
- Zeile 1–8: acht Farbfelder von links nach rechts in den Bildspeicher schreiben.
- Pixel 0–63: ein Pixel im Bildspeicher schreiben.
- Farbe Rot/Grün/Blau: frei wählbare 0–255-Werte, statt eines Farbauswahlblocks einsetzen.
- Matrix Helligkeit: 0–255, Standard 32.
- Matrix Bild löschen: Bildspeicher löschen.
- Matrix anzeigen: gespeicherte Farben mit aktueller Helligkeit auf LEDs übertragen.

Für ein vollständiges Bild acht Zeilenblöcke mit Zeilennummern 1–8
untereinander verwenden und danach Matrix anzeigen ausführen.
Die Farbfelder bieten vorgegebene Farben; für jede Position lässt sich der
Farbe-Rot-Grün-Blau-Block einsetzen. Das ist kein einzelner 8×8-Grafikeditor.
Farbauswahl und Layout bitte in der verwendeten MakeCode-Version überprüfen.

## Installation
Dateien direkt im Hauptverzeichnis eines öffentlichen GitHub-Repositories speichern.
Die Repository-URL in MakeCode unter Erweiterungen einfügen. Nicht das ZIP direkt
als Erweiterungs-URL eingeben. Ein Testprogramm steht in test.ts.
Die Implementierung wurde nicht in einem MakeCode-Editor oder an Hardware getestet.

## Aufbau
Alle Streifen müssen für dieses Programm von links nach rechts zeigen.
Verbinde DOUT von Zeile 1 per Kabel mit DIN am linken Anfang von Zeile 2,
dann ebenso bis Zeile 8. Plus und GND jeweils passend verbinden.
Keine Zickzack-Datenführung ohne entsprechende Änderung der Software.
Versorgung, Logikpegel und maximale Stromaufnahme gemäss Datenblatt des LED-Streifens auslegen.

for PXT/microbit
