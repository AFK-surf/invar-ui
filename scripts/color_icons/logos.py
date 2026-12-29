"""Marks that are kept as their owner draws them. What is added is the ground, the light and the shade."""
from icon_cut import box, shift
from icon_trace import fewer, loops

from .kit import HAIR, Layer, Rim, crown, fine, lit, thing

COMMA = """M143.907 0C223.385 0.000175924 287.813 64.4298 287.813 143.907C287.813 154.609 286.624 165.031 284.396 175.063C283.689 178.251 279.194 178.491 277.699 175.588C271.144 162.854 260.992 151.786 247.668 144.094C210.671 122.736 163.346 135.424 141.986 172.42C120.634 209.415 133.32 256.726 170.312 278.086C170.653 278.283 170.995 278.476 171.338 278.667C174.193 280.253 173.817 284.72 170.608 285.324C161.956 286.954 153.032 287.813 143.907 287.813C64.4305 287.813 0.00138314 223.384 0 143.907C0 64.4297 64.4297 0 143.907 0Z
M169.068 184.737C183.324 160.046 214.898 151.585 239.59 165.841C263.27 179.513 272.021 209.112 260.124 233.294C260.153 233.323 260.183 233.351 260.212 233.38C259.804 234.135 259.34 234.936 258.82 235.776C258.711 235.972 258.599 236.168 258.486 236.363C255.817 240.987 252.54 245.041 248.815 248.483C236.786 261.1 216.844 275.118 189.21 279.016C188.135 279.167 187.527 277.864 188.331 277.136C193.368 272.579 199.279 267.179 205.128 261.459C199.245 260.46 193.435 258.417 187.964 255.259C163.272 241.003 154.813 209.429 169.068 184.737Z"""     # comma.surf, 287.813 square


def comma(size):
    """The mark, `size` wide, in the middle of the square. No more than a hair from the owner's line."""
    k = size/287.813
    return [fewer(way, near*k/.0334) for way, near in zip(loops(COMMA, k, 8-size/2, 8-size/2), (.012, .03))]


def draw(add):
    body, dot = comma(14)
    ink = "graphite_turned"
    add("comma-logo", Layer([body, dot], ink), Rim([body], ink), Rim([dot], ink), crown([body]), lit([dot], paint="gleam_soft"))

    tile, sign = box(1.25, 1.25, 14.75, 14.75, 3.25), comma(9.6)
    # It is let into its tile: dark, and the light on the edge under it.
    add("comma-logo-tile", *thing(tile, "paper"), fine(Layer(shift(sign, 0, HAIR), "white"))[0], Layer(sign, "black"))
