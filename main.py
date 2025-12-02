music.set_volume(198)
basic.show_leds("""
    # # . # #
    # # # # .
    . # # # .
    . # # # .
    # . # . #
    """)
basic.show_icon(IconNames.ANGRY)
basic.show_icon(IconNames.ASLEEP)
music.play(music.string_playable("C5 E B F A C5 B G ", 120),
    music.PlaybackMode.UNTIL_DONE)

def on_forever():
    game.create_sprite(5, 7).move(5)
basic.forever(on_forever)
