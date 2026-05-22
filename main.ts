let sensorWert = 0
let Schwellenwert = 500
basic.forever(function () {
    sensorWert = pins.analogReadPin(AnalogPin.P0)
    if (sensorWert >= Schwellenwert) {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
