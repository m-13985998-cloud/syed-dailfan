music.setVolume(198)
basic.showLeds(`
    # # . # #
    # # # # .
    . # # # .
    . # # # .
    # . # . #
    `)
basic.showIcon(IconNames.Angry)
basic.showIcon(IconNames.Asleep)
music.play(music.stringPlayable("F G E A G F D G ", 120), music.PlaybackMode.UntilDone)
music.play(music.stringPlayable("C5 E B F A C5 B G ", 120), music.PlaybackMode.UntilDone)
music.play(music.stringPlayable("A A F D D G C C ", 120), music.PlaybackMode.UntilDone)
basic.forever(function () {
    game.createSprite(5, 7).move(5)
})
