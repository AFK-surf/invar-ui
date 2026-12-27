# Faults met so far, and where they were mended

Look here first when an icon is wrong: it has probably been wrong in this way before. The last column is the place to go to, and it is nearly
always a rule and not the drawing. A new kind of fault takes a row here in the change that mends it.

| Seen | Cause | Mended in |
|---|---|---|
| Edges look rough | a joint a few degrees off its tangent | `cut` in `icon_quality`; exact circles in `icon_cut` |
| Parts float beside each other | a gap where two parts are one object | `moored`; `stand` rejects slits |
| Tips vanish at 16 px | corners sharper than the pen | `blunt`, `tips` |
| Crumbs, pinholes | cuts that leave a rest | `specks`, `HOLE`, `apart` |
| A plus or cross in a corner is a blot | arms too short | `badges`: a plus of 3, a cross of 3.5 |
| Crowded or tiny icons in a row | no common size | `stature`, `icon_place` |
| "Why is this line thinner?" | a second weight of 1 for details, in the renderer and in the line helpers | one pen in `packages/invar_icons/src/draw.pion`, `Line` in `icon_cut`; `weight` refuses the rest |
| One line stays thick in the light setting and thin in the bold one | it was cut as a plate of a fixed width | `plates` inks a `Line` along its axis with the pen, so all lines grow and thin together. Look at the hairline and heavy sheets of every changed icon |
| In the solid, a thick rim runs into a thin handle | the rim was cut as heavy as a mass, the line out of it left to the pen | an object that is a line all round (a glass on its handle) is one heavier line all round: plates of one width, `join`ed, the corners between them `ease`d (`search`) |
| Bumps on the outside of a ring, often only in the bold setting | a line ran on into its frame and its end came through | `held` in `icon_place.py` ends it one unit deep; `pokes` measures at the boldest pen |
| A round nub inside a ring, a step where a scallop meets the side | a line came from outside, ran through the wall and looked out | `held` ends it half a unit deep, also when the line is a bend; `pokes` reports the rest |
| A small round bump where two open lines meet: a film strip's rib over its frame, a cut line at a crossing | `held` knew closed walls only, so the end of one open line looked out past the axis of the other | `joined` in `icon_place.py` ends it on that axis, unless the other line ends there too (a ledge, a foot); `icon_space.py --only nub` lists what is left |
| A hump on a corner and a needle of white beside a line | the line meets the wall at a flat angle | the drawing: 45 degrees or more, or a tangent; `icon_space.py` lists every corner of white under 36 degrees |
| Plus, tick or face sits low | it was centred on the frame, not on the white it stands in | the drawing; `icon_space.py` measures the four margins |
| Lines on an object crowd each other | too many of them for the pen | the drawing: three seams of a ball and not four, two rows of text and not three; `--crowded` names them |
| Lines stop short of the wall in the light setting | they ended just inside the wall of the usual pen, and a lighter pen has a thinner wall | `held` in `icon_place.py` carries them on along their own line or circle |
| Better at 20 px, worse at 12 | a change of weight was judged at one size only | a blind before-and-after at 12 and 20 px, then fewer parts where 12 px lost |
| Lines missing in the solid | carved where nothing lies under them | `carved` |
| "Off" icons read as scribbles | the slash took a wide strip on both sides | the strike in `packages/invar_icons/src/draw.pion`: joined on one side, one unit of air on the other |
| Named right at 20 px, wrong at 12 | the telling part is under a pixel | the drawing: fewer, larger parts |
| Two waves become a leaf | equal pens .75 apart | a full unit between parallel pens |
| A drawing hangs over the edge and stays there | the seat refused a step while the *other* edge was outside | `offset` in `icon_place` |
| Rib, tile or key turns grey at 12 px | three thin marks where one would do | the drawing: one mark, or solid tiles |
| A mark runs into its frame when it swells | `Pulse` on a mark without room | `swells` in `check_icon_ir` |
| A solid mark is a blot beside hairlines | masses kept their size when the pen thinned | `invar_slim` in `packages/invar_icons/src/draw.pion`: every edge gives up its share |
| Pin-headed people in the light setting | the head gave up twice what its shoulders did | a disc gives up what a line does and no more |
| Two dots instead of an exclamation mark in the bold setting, or a mark that is thinner there than in the usual one | the bar shrank to the width of the dot; its form for the heavy pen was slimmer | a form of its own for the heavy pen (`I`, `O`): a shorter bar, as thick as the usual one at least, over a dot as large. The mark goes there evenly with the pen; `thicker` refuses the rest |
| Grey, soft frames at 16 pt although nothing is wrong with the drawing | walls at a quarter of a unit | `wall` in `icon_space.py`; the frames of the everyday icons moved to the half unit |
| The small sizes close up in the bold setting: pinholes, wedges for arrowheads | the pen had 2 sixteenths of the icon at 16 pt and less | `invar_pen` holds it to 1.75 up to 16 pt; from 20 on it is as wide as before |
| The microphone loses an arm when it is off, in the bold setting only | the strike and its air together grew faster than the parts beside them | `invar_strike_gap`: a heavy strike cuts where the usual one does; `struck` |
| A dark lump in the middle of a struck eye | the strike goes through the pupil, and half of it stays on the strike | the drawing: what the strike would halve is left out; `struck` |
| Flush with the usual pen, and with a thin one a tooth stands out of its comb or a second wall looks out under a seat | a line keeps its middle, a body its outer edge, a plate gives way: three rules for one edge | the drawing: one line for both, plates that both `HOLDS`, or a line that ends on the middle of the other's wall; `icon_space.py --only step` looks at every pen |
| One state is drawn in two sizes at two pens | its solid gave up what a mass beside a hairline does | `HOLDS` as the `side` of the plate |
| Bars that stand for lines stay as they are while the lines change | a plate has no pen | `BAR` as the `side` of the plate: 1.33 pens thick at every stroke |
| A mark of running work wobbles, or its arrow is cut off | the head of the arrow lay outside its ring and swung out of the box | the drawing: a smaller ring; `orbit` measures every mark that goes round |
| Heads of arrows are wedges, brackets or solid corners, first at 12 px and in the bold setting | arms of 2.25 to 3.5 units drawn by eye; on an arc the line was still bending in the head and came close to one arm | `arrowhead`, `round_arrow` in `icon_geom`; `heads` measures the white at the mouth |
| A dash lies loose between the strike and the foot of a struck microphone | the strike took the end of the arm where it met the post square | the strike a little nearer to the upper right, so it passes the joint. Bending the arm down into the post kept the air too, and was a swan |
| A chain parts from its ring, a tank from its bowl, or both make a lump, but only at some pens | a closed body keeps its outer edge and grows inwards, a line keeps its middle: laid along each other they agree at one pen | the drawing: both by their middle line (`wall`, `bend`), so that one ends on the axis of the other; or one outline for both (`join`) |
| A dark corner where the strike of an "off" icon ends | strike, wall and rim met there | the drawing: the wall ends free beside the strike, or the strike ends in the bend of the corner |
| A small hook at the end of a struck wall | the strike cut a closed body in the middle of a rounded corner | the drawing: open lines, the wall straight to its end (`camera-off`) |
| Two small corners beside the point of an arrow in the sharp setting, a bump on it in the bold one | the line ran up to the tip, and its end was as wide as the pen there | the line ends 0.9 before the tip; `heads` measures it |
| A crumb is reported where there is none | the edges of a box ran on past its corner when they were moved in | `_inset` in `icon_quality` |
| An arrowhead grows into the ring beside it | .75 of air holds for plates, not for a barb and a ring | at least 1.25 between an arrow and what it points at |
| A page is taken for a memory card, or its fold is the darkest spot of the column | the corner was only cut off, or folded as a solid | `fold`: a line, begun a unit before the cut, so that the white in it stays open |
| Three bars are read as a pause, a timeline as a list | loose marks say what they are only by their number | the drawing: what holds them is drawn too, the frame of the table, the rail between two moments |
| One of three views in a switch is the bold one | its marks were bars and the others were lines | the pen for all three; compare the ink of neighbours, not of icons alone |
| The marks of a state end in two needles | half a disc, excused by name in `CORNERS` | `ease` by half a unit; a name is excused only for a corner that is meant |
| An animal is a dark knot | a solid head, front legs and body meet in one place | the head as an arch on the shell, legs that spread as they go out. Without the head, and with feelers, it was a tick |
| A plus, a tick or an arrow head beside a wall goes lopsided under a thin or a heavy pen | in a sign of open lines, those near the edge moved with the pen and the others stood | `lines_alone`: the generator lets the whole sign go as one; the test "a sign of lines keeps its shape at every pen" |
| A kettle is a box and braces are brackets with square joins, or a frame keeps its rounds | the round was taken for a corner, or the corner for a round | look at R0Sharp in both looks. A whole kind of shape: `icon_corners.py`, never by name. One thing: `soft=True` in its shard |
| Leaning lines shrink with sharp corners | square ends were measured against the family's keyline | `invar_draw`; the test "square ends leave a drawing its size" |
| In two tones a white shines out of a body, or a body lies where there is air | the solid says the wrong thing about that white, or the lines are too open to say it | `turned` or `body` in the shard ([STYLES.md](STYLES.md)); more than a few of a kind: `scripts/icon_tones.py` |
| A hair of ground between a paler body and its line, at one pen only | the body ended on the edge of the line | `icon_tones`: it goes on as far as the middle of its lines |
| Burrs where lines meet, square corners sticking out, with cut or square corners | a square end was laid over the line it meets | `invar_end_reach`, `invar_joined`: it stops in the middle of that line, and lines that end in one place are one |
| Lines look too long with square ends, or the feet of a figure stand on two levels | a square end has more ink than a round one | `invar_square_end`: .785 of half a pen |
| A star or a play mark is smaller in one style | the cut went as deep as it liked | `invar_cut_leg`: no farther in than the round would come |
| A square is an octagon, a wheel a nut | the cut took too much of its side; a round was taken for a corner | a fifth of a side at most; `icon_corners.py`, or `soft` |
| A leaning icon leans backwards on a page that reads from the right | it was leant first and mirrored after | `text_mirrored(lean=)`: the mirror leans as the letters do |
| A solid looks like another thing in one style only (a magnifier is a bat) | the solid drawing filled a white that names it | the solid drawing: it keeps its glass |
| "It does not follow the one we had" | judged side by side by eye; straight lines where it had bends; helpers made for another size | `icon_proof.py --over`, and "Keeping the look" in [SKILL.md](SKILL.md) |
| Folds of a brain are crumbs, or eyes and a mouth | short lines of their own laid into the clefts | the drawing: a fold is the round of its lobe that runs on past the next one |
| Figures in a ring are two blots | the pen of a letter at half its height | `fifteen`: plates with a stem of 1 to 1.25, named in `FIGURES` |
| A mark over a corner or in a white is not the one its relatives have, or is a blot | it was drawn again in the shard, or made smaller than its pen allows | the `small_` marks of `icon_bodies.py`, one drawing for all; where the white is too small for it, the body opens at a corner |
