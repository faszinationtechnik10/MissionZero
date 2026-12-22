/**
 * Ansteuerung einer 8x8-NeoPixel-Matrix.
 */
//% color="#8A35C7" icon="\uf00a" block="RGB Matrix 8x8" weight=90
namespace rgbMatrix8x8 {
    let strip: neopixel.Strip = null
    let farben: number[] = []
    let helligkeit = 32

    function vorbereiten(): void {
        if (farben.length == 0) {
            for (let i = 0; i < 64; i++) {
                farben.push(0)
            }
        }
    }

    /**
     * Matrix initialisieren. Die Matrix wird ausgeschaltet.
     * @param pin Datenpin des micro:bit, z.B. P0
     */
    //% blockId=rgb8x8_start block="Matrix starten an Pin %pin"
    //% weight=100
    export function starten(pin: DigitalPin): void {
        vorbereiten()
        for (let i = 0; i < 64; i++) {
            farben[i] = 0
        }
        strip = neopixel.create(pin, 64, NeoPixelMode.RGB)
        strip.setBrightness(helligkeit)
        strip.clear()
        strip.show()
    }

    /**
     * Alle acht Farben einer Zeile im Bildspeicher setzen.
     * Danach "Matrix anzeigen" aufrufen.
     * @param zeile Zeilennummer von 1 bis 8, eg: 1
     */
    //% blockId=rgb8x8_row block="Zeile %zeile: %a=neopixel_colors %b=neopixel_colors %c=neopixel_colors %d=neopixel_colors %e=neopixel_colors %f=neopixel_colors %g=neopixel_colors %h=neopixel_colors"
    //% zeile.min=1 zeile.max=8 zeile.defl=1
    //% inlineInputMode=inline
    //% weight=95
    export function zeileSetzen(zeile: number, a: number, b: number, c: number,
        d: number, e: number, f: number, g: number, h: number): void {
        zeile = Math.floor(zeile)
        if (zeile < 1 || zeile > 8) return
        vorbereiten()
        let i = (zeile - 1) * 8
        farben[i] = a
        farben[i + 1] = b
        farben[i + 2] = c
        farben[i + 3] = d
        farben[i + 4] = e
        farben[i + 5] = f
        farben[i + 6] = g
        farben[i + 7] = h
    }

    /**
     * Ein Pixel anhand seiner Nummer im Bildspeicher setzen.
     * @param nummer Pixelnummer von 0 bis 63, eg: 0
     */
    //% blockId=rgb8x8_pixel block="Pixel %nummer setze auf %farbe=neopixel_colors"
    //% nummer.min=0 nummer.max=63 nummer.defl=0
    //% weight=90
    export function pixelSetzen(nummer: number, farbe: number): void {
        nummer = Math.floor(nummer)
        if (nummer < 0 || nummer > 63) return
        vorbereiten()
        farben[nummer] = farbe
    }

    /**
     * Eine eigene Farbe aus RGB-Werten mischen.
     * @param rot Rotanteil von 0 bis 255, eg: 255
     * @param gruen Grünanteil von 0 bis 255, eg: 0
     * @param blau Blauanteil von 0 bis 255, eg: 0
     */
    //% blockId=rgb8x8_rgb block="Farbe Rot %rot Grün %gruen Blau %blau"
    //% rot.min=0 rot.max=255 gruen.min=0 gruen.max=255 blau.min=0 blau.max=255
    //% inlineInputMode=inline
    //% weight=85
    export function rgb(rot: number, gruen: number, blau: number): number {
        return neopixel.rgb(
            Math.clamp(0, 255, Math.floor(rot)),
            Math.clamp(0, 255, Math.floor(gruen)),
            Math.clamp(0, 255, Math.floor(blau))
        )
    }

    /**
     * Helligkeit einstellen. Die Änderung wirkt beim nächsten Anzeigen.
     * @param wert Helligkeit von 0 bis 255, eg: 32
     */
    //% blockId=rgb8x8_brightness block="Matrix Helligkeit %wert"
    //% wert.min=0 wert.max=255 wert.defl=32
    //% weight=80
    export function helligkeitSetzen(wert: number): void {
        helligkeit = Math.clamp(0, 255, Math.floor(wert))
    }

    /**
     * Alle gespeicherten Farben ausschalten. Danach anzeigen aufrufen.
     */
    //% blockId=rgb8x8_clear block="Matrix Bild löschen"
    //% weight=75
    export function loeschen(): void {
        vorbereiten()
        for (let i = 0; i < 64; i++) {
            farben[i] = 0
        }
    }

    /**
     * Das gespeicherte Bild auf der Matrix anzeigen.
     */
    //% blockId=rgb8x8_show block="Matrix anzeigen"
    //% weight=70
    export function anzeigen(): void {
        if (!strip) return
        vorbereiten()
        strip.setBrightness(helligkeit)
        for (let i = 0; i < 64; i++) {
            strip.setPixelColor(i, farben[i])
        }
        strip.show()
    }
}
