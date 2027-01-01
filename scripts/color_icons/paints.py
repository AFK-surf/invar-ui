"""Every paint of the colour icons, by name: (angle, light top, light foot, dark top, dark foot), each colour RRGGBBAA.

A colour is seen through: it is lighter and a little cooler or warmer at the top, full at the foot, and its shade is a deeper
colour of its own, never black over it, which would dull it. What is drawn on a dark ground keeps its colours. Only the rim
turns: on light it is a little deeper, on dark a little lighter.
"""


def mixed(a, b, k):
    return "".join(f"{round(int(a[i:i+2], 16)*(1-k)+int(b[i:i+2], 16)*k):02X}" for i in (0, 2, 4))


def same(top, foot, angle=180):
    return angle, top, foot, top, foot


# The top, the foot, and the shade that falls on it.
HUES = dict(
    blue=("52B1FF", "0A7AFF", "0034C4"), sky=("6FD0FF", "1CA4FF", "0060CC"), cyan=("4FDDF5", "00B7E0", "0074A6"),
    green=("62E085", "22C55B", "04843C"), yellow=("FFE04F", "FFC400", "D88200"), amber=("FFC24D", "FF9A00", "D45A00"),
    orange=("FFA25C", "FF7214", "C83800"), red=("FF7A74", "FF3636", "B40828"), pink=("FF7C9C", "FF2E60", "B40048"),
    indigo=("9A90FF", "5B50FA", "2C18BC"), kraft=("E9BE8F", "D4975E", "8C501E"),
    brass=("FFE79A", "EDB23A", "A66A08"))


def toned(other, k):
    """Every colour, both ends moved towards white or towards its own shade."""
    return {h: same(mixed(t, other or d, k)+"FF", mixed(f, other or d, k)+"FF") for h, (t, f, d) in HUES.items()}


PAINTS = {
    **toned("FFFFFF", 0),
    # The part of a thing that lies further back, or in its own shade.
    **{h+"_deep": p for h, p in toned(None, .4).items()},
    # The part that lies further forward and takes more light.
    **{h+"_lit": p for h, p in toned("FFFFFF", .17).items()},
    # What falls on it: the shade of an edge, of what lies on it, of a seam.
    **{"rim_"+h: (180, d+"09", d+"0D", "FFFFFF0B", "FFFFFF04") for h, (_, _, d) in HUES.items()},
    # The light and the shade that bend round a body: the one dies away downwards, the other upwards.
    **{"swell_"+h: same(mixed(t, "FFFFFF", .4)+"1A", mixed(t, "FFFFFF", .4)+"00") for h, (t, _, _) in HUES.items()},
    **{"sink_"+h: same(d+"00", d+"12") for h, (_, _, d) in HUES.items()},
    **{"shade_"+h: same(d+"10", d+"10") for h, (_, _, d) in HUES.items()},
    **{"seam_"+h: same(d+"8C", d+"8C") for h, (_, _, d) in HUES.items()},
    "silver": same("EDEEF0FF", "C6C8CCFF"),
    "steel": same("B4B7BDFF", "83868DFF"),
    "iron": same("8B8E95FF", "5F6269FF"),
    "graphite": (180, "4B4E56FF", "1F2126FF", "5A5D66FF", "2E3037FF"),
    "paper": same("FFFFFFFF", "E9EAEDFF"),
    "paper_deep": same("F0F1F3FF", "D9DBDFFF"),
    "white": same("FFFFFFFF", "FFFFFFFF"),
    "glass": same("F2F8FF99", "A9CFFA73"),
    "ink": same("4A4D55FF", "33353BFF"),
    "chrome": same("FAFAFBFF", "BFC2C8FF"),
    "alloy": same("E6E8ECFF", "ABAFB7FF"),
    "map": same("93E8AAFF", "55CE7CFF"),
    "map_lit": same("BDF5CBFF", "7FE09BFF"),
    "road": same("FFFFFFFF", "FFF3D1FF"),
    "river": same("86D2FFFF", "4DB2FFFF"),
    "brass_dark": same("B98228FF", "9A6718FF"),
    "brass_lit": same("FFF6CFFF", "F8D06CFF"),
    "chrome_dark": same("6A6D76FF", "4C4F57FF"),
    "glass_dark": same("9FB4D6FF", "5D7399FF"),
    "well_red": same("A00A22FF", "BE1A30FF"),
    "half": same("04843C38", "04843C38"),
    "lens": same("0F1524FF", "3A5C9CFF"),
    "pupil": same("060912FF", "16264AFF"),
    "leather": same("3F424AFF", "24262BFF"),
    "tape": same("F6E6CCF0", "E6CDA6F0"),
    "print": same("B9BCC3FF", "CDCFD4FF"),
    "print_deep": same("9498A1FF", "A3A7AFFF"),
    "day": same("C9CCD2FF", "D3D5DAFF"),
    "text": same("6D717AFF", "6D717AFF"),
    "sky_far": same("2F9BFFFF", "D9F3FFFF"),
    "hill_far": same("7FB6FFFF", "CBE4FFFF"),
    "hill": same("3A84EAFF", "86BEFFFF"),
    "meadow": same("5BDC7FFF", "1DB05AFF"),
    "moonlight": same("FFFFFF29", "FFFFFF0A"),
    # light and shade
    "rim": (180, "00000006", "00000008", "FFFFFF0D", "FFFFFF04"),
    "swell": same("FFFFFF16", "FFFFFF00"),
    "sink": same("1A223800", "1A223808"),
    "swell_dark": same("FFFFFF0C", "FFFFFF00"),
    "sink_dark": same("00000000", "00000018"),
    "rim_dark": (180, "FFFFFF0C", "FFFFFF03", "FFFFFF0D", "FFFFFF04"),
    "shade": same("00000006", "00000006"),
    "gleam": same("FFFFFF73", "FFFFFF73"),
    "fold": same("D2D5DBFF", "FFFFFFFF", 225),
    "lcd": same("DDF7E4FF", "B5E8C6FF"),
    "dusk": same("5B6CFFFF", "FF9CC4FF"),
    # A picture that is bent: one side turns from the light towards the fold, the other to it.
    "turn_away": same("3A1E9600", "3A1E9666", 90), "turn_to": same("FFFFFF4D", "FFFFFF00", 90),
    "crease_away": same("3A1E9600", "3A1E9629", 90), "crease_to": same("FFFFFF24", "FFFFFF00", 90),
    "deck_glass": same("A46BD9FF", "FFB3CFFF"),
    "deep": same("0A5BFFFF", "6FE3FFFF"),
    "sky_glass": same("E4F3FFFF", "A9D3F8FF"),
    "glow_green": same("5CFF9A1C", "5CFF9A1C"),
    "mist": same("FFFFFFFF", "CDE4FBFF"),
    "sink_wide": same("2C18BC40", "2C18BC40"),
    "sink_soft": same("D8820066", "D8820066"),
    "yellow_warm": same("FFD238FF", "FFB800FF"),
    "green_pale": same("A8F0BAFF", "7FE29AFF"),
    "gleam_faint": same("FFFFFF09", "FFFFFF09"),
    "sink_cloud": same("3C9BF504", "2F8DEB0B"),
    "glow_white": same("FFFFFF10", "FFFFFF10"),
    "glint": same("FFFFFFE6", "FFFFFF8C"),
    "spark": same("FFFFFFE0", "FFFFFFE0"),
    "gleam_soft": same("FFFFFF4D", "FFFFFF4D"),
    "glow": same("FFF3B80F", "FFF3B80F"),
    "well": same("4B2100E6", "6B2F00E0"),
    "slot": same("14161AFF", "2C2F36FF"),
    "seam": same("0000003D", "0000003D"),
    # A mark that stands by itself: dark on light ground, light on dark.
    "graphite_turned": (180, "474A53FF", "0E0F12FF", "FFFFFFFF", "D3D5DAFF"),
    "black": same("3A3D45FF", "0E0F12FF"),
    # The two turns of brushed metal and the light that runs back in from the right.
    "alloy_left": same("333D5478", "333D5400", 90),
    "alloy_right": same("333D5478", "333D5400", 270),
    "light_right": same("FFFFFF4D", "FFFFFF00", 270),
    "recess": same("585D69FF", "BAC0CAFF"),
    # Light through the glass of a display.
    "azure": same("0B2ED7FF", "139BFFFF", 195),
    "lagoon": same("008077FF", "44F399FF", 212),
    "iris": same("3224DDFF", "FE81BAFF", 152),
    "violet": same("FFA2BCFF", "503CEEFF", 206),
    "bloom": same("8EFFFF00", "8EFFFF90", 165),
}


# What a device can be had in: its metal (light, foot, shade) and the picture on its screen (top, foot, its deep, its light).
TONES = dict(
    graphite=("70747D", "383B42", "14161B", "2A2E38", "8D95A6", "171A21", "C3C9D6"),
    cobalt=("7F9DFF", "2F52E6", "0E1F8C", "1B3BE0", "7FC4FF", "1226A8", "B5E0FF"),
    tomato=("FF9277", "EE4A2B", "8E1708", "E8391C", "FFB36B", "B81E14", "FFD9A0"),
    butter=("FFE591", "F0BE38", "9A6508", "F5A800", "FFE98A", "DB7B00", "FFF6C4"),
    sage=("BBD3B4", "7FA37A", "35563A", "3F7F58", "CBE8A8", "235B45", "E6F7C8"),
    lilac=("D9CBFF", "A48AEC", "4F3699", "7350E6", "F0B8FF", "4A2BC0", "FFD9F4"),
    rose=("FFC9D7", "F085A4", "96284F", "EE4A80", "FFC7B0", "B81F62", "FFE3D4"))


def in_tone(name):
    """The paints a device turns to in a tone. Each keeps the angle it has in `PAINTS`; what is not here stays as it is."""
    light, foot, shade, top, low, deep, pale = TONES[name]
    white = "FFFFFF"
    full = lambda a, b: same(a+"FF", b+"FF")
    return {
        "alloy": full(light, foot),
        "silver": full(mixed(light, white, .3), mixed(foot, white, .16)),
        "steel": full(mixed(foot, shade, .2), mixed(foot, shade, .55)),
        "graphite": full(mixed(light, shade, .18), mixed(foot, shade, .3)),
        "fold": full(mixed(light, white, .12), mixed(light, white, .5)),
        "recess": full(mixed(foot, shade, .7), mixed(foot, white, .2)),
        "paper": full(mixed(light, white, .45), mixed(light, white, .1)),
        "alloy_left": same(shade+"78", shade+"00"), "alloy_right": same(shade+"78", shade+"00"),
        "dusk": full(top, low), "deck_glass": full(top, low), "iris": full(deep, low), "violet": full(pale, top),
        "azure": full(deep, top), "lagoon": full(deep, low), "bloom": same(pale+"00", pale+"A8"),
        "turn_away": same(shade+"00", shade+"66"), "crease_away": same(shade+"00", shade+"29"),
        **{"rim_"+h: (180, shade+"09", shade+"0D", "FFFFFF0B", "FFFFFF04") for h in ("blue", "indigo", "green")},
        "shade_blue": same(shade+"22", shade+"22"),
    }
