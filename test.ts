// Nur Laufzeittest: IDs 1 und 2 stehen beispielhaft für Farbnamen.
rgbMatrix8x8.starten(DigitalPin.P0)
rgbMatrix8x8.farbeDefinieren(1, 0, 0, 0)
rgbMatrix8x8.farbeDefinieren(2, 255, 0, 0)
rgbMatrix8x8.zeileSetzen(1, 2, 1, 2, 1, 2, 1, 2, 1)
rgbMatrix8x8.anzeigen()
