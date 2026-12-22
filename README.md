# RGB Matrix 8×8 – benannte RGB-Farben

Prototyp mit zusätzlichem Farbauswahlblock für MakeCode micro:bit und WS2812B-/NeoPixel-Matrix. Nicht im MakeCode-Editor
oder an Hardware getestet.

## Installation

Alle Dateien im Hauptverzeichnis eines öffentlichen GitHub-Repositories speichern.
In MakeCode unter Erweiterungen die Repository-URL eingeben.

## Verwendung

1. Block „Matrix starten an Pin P0“ an den Programmanfang setzen.
2. Block „Farbe [Keine] definieren: R … G … B …“ hinzufügen.
3. In dessen Dropdown einen neuen Farbnamen anlegen (MakeCode bietet dafür
   „neuen Farbnamen hinzufügen“ an). RGB-Werte von 0 bis 255 eingeben.
   Dies für weitere Farbnamen und Farben wiederholen.
   Alternativ den neuen Block „Farbe [Name] mit Farbauswahl definieren“
   verwenden. Im Farbfeld die Farbe auswählen. Beide Farbdefinitionsblöcke
   schreiben in dieselbe Palette.
4. Acht Zeilenblöcke hinzufügen, Zeilennummern 1–8 setzen und in den acht
   Dropdowns pro Zeile die Namen auswählen.
5. „Matrix anzeigen“ aufrufen.

Der Editor verwendet ein gemeinsam genutztes dynamisches Enum, keine normalen
MakeCode-Variablen. Der anfängliche Eintrag „Keine“ ist aus technischen Gründen
vorgegeben und standardmässig schwarz. Die Dropdowns zeigen alle angelegten
Farbnamen, auch solche, deren Definitionsblock nicht ausgeführt wurde. Namen
können auch im Zeilenblock angelegt werden; ohne ausgeführten Definitionsblock
bleiben sie schwarz. Die Palette ist nicht auf ausgeführte Definitionen filterbar.
Löschen oder Umbenennen von Namen erfolgt über MakeCode.

Definitionsblöcke müssen ausgeführt werden, bevor die Farbe bei „Matrix anzeigen“
sichtbar wird. Eine spätere Änderung wirkt auf gespeicherte Pixel beim nächsten
„Matrix anzeigen“. Matrix starten löscht das Bild, aber nicht die Farbdefinitionen.
„Matrix Bild löschen“ setzt die 64 Pixel auf einen internen schwarzen Wert zurück.
Die feste NeoPixel-Helligkeit ist 32; es gibt keinen Helligkeitsblock.

Alle Zeilen müssen von links nach rechts verlaufen: 0–7, 8–15, …, 56–63.
Vom Ende jeder Zeile wird die Datenleitung zum Anfang der nächsten zurückgeführt.
Geeignete getrennte Versorgung gemäss Datenblatt verwenden, gemeinsame Masse mit
dem micro:bit herstellen und bei Bedarf einen Pegelwandler verwenden.

for PXT/microbit

## Hinweis zum Farbauswahlblock

Der zusätzliche Block verwendet den dokumentierten MakeCode-Farbauswahl-Shadow
`makecode_color_picker` im RGB-Modus. Die Darstellung und Unterstützung hängen
von der verwendeten micro:bit-MakeCode-Version ab. Es handelt sich um die
Standard-Farbauswahl des Editors, nicht um ein selbst programmiertes Dialogfenster.
Ein separater Button „RGB Wert setzen“ ist nicht Teil dieser Erweiterung; das
gewählte Farbfeld wird beim Ausführen des Definitionsblocks übernommen.
Die bestehende Eingabe mit drei RGB-Zahlen bleibt unverändert. Die beiden
Blöcke synchronisieren ihre Eingabefelder nicht miteinander.

Dieser Prototyp wurde nicht im MakeCode-Editor oder an Hardware getestet.
Falls die Farbauswahl in deiner MakeCode-Version nicht erscheint oder beim
Kompilieren Fehler auslöst, bitte die Fehlermeldung mitteilen.
