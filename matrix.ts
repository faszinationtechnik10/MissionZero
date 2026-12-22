/**
 * Eine 8x8-Matrix mit benannten RGB-Farben.
 */
//% color="#8A35C7" icon="\uf00a" block="RGB Matrix 8x8" weight=90
namespace rgbMatrix8x8 {
    let strip: neopixel.Strip = null
    // Die Bildwerte enthalten Farb-IDs, keine direkt gespeicherten RGB-Werte.
    let bild: number[] = []
    let farbIds: number[] = []
    let farbWerte: number[] = []

    function bildVorbereiten(): void {
        if (bild.length == 0) {
            for (let i = 0; i < 64; i++) bild.push(0)
        }
    }

    function farbwert(id: number): number {
        for (let i = 0; i < farbIds.length; i++) {
            if (farbIds[i] == id) return farbWerte[i]
        }
        return 0
    }

    /**
     * Interne Definition des gemeinsamen, erweiterbaren Farb-Dropdowns.
     */
    //% shim=ENUM_GET
    //% blockId=rgb8x8_palette_name
    //% block="$arg"
    //% enumName="MatrixFarbname"
    //% enumMemberName="Farbname"
    //% enumPromptHint="z.B. Rot oder Himmelblau"
    //% enumInitialMembers="Keine"
    //% enumStartValue=1
    export function _farbname(arg: number): number {
        return arg
    }

    /**
     * Matrix initialisieren und LEDs ausschalten.
     * @param pin Datenpin, eg: DigitalPin.P0
     */
    //% blockId=rgb8x8_palette_start block="Matrix starten an Pin %pin"
    //% weight=100
    export function starten(pin: DigitalPin): void {
        bildVorbereiten()
        for (let i = 0; i < 64; i++) bild[i] = 0
        strip = neopixel.create(pin, 64, NeoPixelMode.RGB)
        // Fester Wert: Es gibt keinen Helligkeitsblock.
        strip.setBrightness(32)
        strip.clear()
        strip.show()
    }

    /**
     * Eine benannte Farbe anlegen oder ändern. Zuerst im Dropdown einen Namen erstellen.
     * @param rot Rotanteil, eg: 255
     * @param gruen Grünanteil, eg: 0
     * @param blau Blauanteil, eg: 0
     */
    //% blockId=rgb8x8_palette_define block="Farbe %name definieren: R %rot G %gruen B %blau"
    //% name.shadow=rgb8x8_palette_name
    //% rot.min=0 rot.max=255 rot.defl=255
    //% gruen.min=0 gruen.max=255 gruen.defl=0
    //% blau.min=0 blau.max=255 blau.defl=0
    //% inlineInputMode=inline
    //% weight=95
    export function farbeDefinieren(name: number, rot: number, gruen: number, blau: number): void {
        let wert = neopixel.rgb(
            Math.clamp(0, 255, Math.floor(rot)),
            Math.clamp(0, 255, Math.floor(gruen)),
            Math.clamp(0, 255, Math.floor(blau))
        )
        for (let i = 0; i < farbIds.length; i++) {
            if (farbIds[i] == name) {
                farbWerte[i] = wert
                return
            }
        }
        farbIds.push(name)
        farbWerte.push(wert)
    }

    /**
     * Eine benannte Farbe über die MakeCode-Farbauswahl definieren.
     * @param name Farbname aus der gemeinsamen Palette
     * @param farbe Farbe in der Farbauswahl
     */
    //% blockId=rgb8x8_palette_define_picker block="Farbe %name mit Farbauswahl definieren %farbe"
    //% name.shadow=rgb8x8_palette_name
    //% farbe.shadow=makecode_color_picker
    //% farbe.fieldOptions.format=rgb
    //% farbe.defl=0xff0000
    //% inlineInputMode=inline
    //% weight=94
    export function farbeMitAuswahlDefinieren(name: number, farbe: number): void {
        farbeDefinieren(name, (farbe >> 16) & 255, (farbe >> 8) & 255, farbe & 255)
    }

    /**
     * Acht benannte Farben für eine Zeile speichern.
     * @param zeile Nummer von 1 bis 8, eg: 1
     */
    //% blockId=rgb8x8_palette_row block="Zeile %zeile: %a %b %c %d %e %f %g %h"
    //% zeile.min=1 zeile.max=8 zeile.defl=1
    //% a.shadow=rgb8x8_palette_name b.shadow=rgb8x8_palette_name
    //% c.shadow=rgb8x8_palette_name d.shadow=rgb8x8_palette_name
    //% e.shadow=rgb8x8_palette_name f.shadow=rgb8x8_palette_name
    //% g.shadow=rgb8x8_palette_name h.shadow=rgb8x8_palette_name
    //% inlineInputMode=inline
    //% weight=90
    export function zeileSetzen(zeile: number, a: number, b: number, c: number,
        d: number, e: number, f: number, g: number, h: number): void {
        zeile = Math.floor(zeile)
        if (zeile < 1 || zeile > 8) return
        bildVorbereiten()
        let i = (zeile - 1) * 8
        bild[i] = a
        bild[i + 1] = b
        bild[i + 2] = c
        bild[i + 3] = d
        bild[i + 4] = e
        bild[i + 5] = f
        bild[i + 6] = g
        bild[i + 7] = h
    }

    /**
     * Gespeicherte Farbzuordnungen ausschalten.
     * Danach Matrix anzeigen aufrufen.
     */
    //% blockId=rgb8x8_palette_clear block="Matrix Bild löschen"
    //% weight=80
    export function loeschen(): void {
        bildVorbereiten()
        for (let i = 0; i < 64; i++) bild[i] = 0
    }

    /**
     * Gespeichertes Bild mit den aktuellen RGB-Werten anzeigen.
     */
    //% blockId=rgb8x8_palette_show block="Matrix anzeigen"
    //% weight=70
    export function anzeigen(): void {
        if (!strip) return
        bildVorbereiten()
        for (let i = 0; i < 64; i++) {
            strip.setPixelColor(i, farbwert(bild[i]))
        }
        strip.show()
    }
}
