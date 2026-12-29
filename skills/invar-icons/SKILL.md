---
name: invar-icons
description: Draw, redraw, animate, restyle or review icons of the Invar icon set in invar-ui (scripts/icon_shards, desktop_icon_pack, icon_gesture, IconVariant, IconManner). Use when an icon has to be added, looks ugly, is misread, blurs at 12 or 16 px, feels too literal, sits off centre, moves badly or falls behind the quality of Linear's icons, when it has to be decided whether and how an icon moves, when a product wants the set in a style of its own (playful, athletic, technical, soft, editorial) or a style draws an icon wrong, when a whole set needs a review round, and when a rule of the drawing language or a check changes. Not for choosing an existing icon in a screen (invar-desktop) and not for mobile icons (invar-mobile).
---

# invar-icons

The set is drawn in code: Python describes each icon once on a 16-unit square, a generator packs it into
`packages/invar_icons/src/data.pion`, and the renderer draws it in every style (eight corners, three strokes, three bodies, two stances)
and moves its parts. The bar is Linear's icon set: calm, abstract, exact at the edge, readable at
12 px. The full specification is [docs/invar-icons-spec.md](../../docs/invar-icons-spec.md). This skill is how to work.
The set in colour is another style, with rules of its own: [docs/invar-icons-color.md](../../docs/invar-icons-color.md).

| You want to | Read |
|---|---|
| add an icon, from the wish to the merge | the way below, then the numbers and Drawing on this page |
| decide whether it moves, and make it | [MOTION.md](MOTION.md) |
| give a product a style, or see that an icon holds in all of them | [STYLES.md](STYLES.md) |
| mend one that looks wrong | [FAULTS.md](FAULTS.md) first |
| review many, or test a change blind | [REVIEW.md](REVIEW.md) |

Three rules stand above all others.

1. **A fault goes upstream first.** When an icon looks wrong, ask which rule let it through: the kit
   (`icon_cut`, `icon_geom`), the placement (`icon_place`), the checks (`icon_quality`, `check_icon_ir`), the renderer
   (`packages/invar_icons/src/draw.pion`) or the gesture. Mend it there, then see which other icons change. Redraw a single icon only when no
   rule was at fault.
2. **Every drawing is original.** Other sets are a list of ideas and a measure of quality. Never trace, never copy a
   coordinate, never commit a picture of someone else's icon. No known characters.
   The marks of companies are the one other kind: a mark is known by its exact outline, so it is taken over as it is and never drawn
   anew ([The mark of a company](#the-mark-of-a-company)).
3. **One drawing, and nothing beside it.** No second drawing for a size, a style or a platform, and no icon's name in the renderer. What
   differs there is asked of all icons alike. Only a solid may be drawn for itself, where the outline does not make a good one (step 5).

## From a wish to an icon in the set

| Step | Do | Go on when |
|---|---|---|
| 1 Is it there? | Search `scripts/invar_icons.txt`, search words too. Often only a word is missing: add that | nothing in the set says it |
| 2 Is it an icon? | One thing with one outline that a reader knows without its name. Not a whole human figure, a sentence. The mark of a company goes [another way](#the-mark-of-a-company), without steps 4 to 8. Two ideas in one are a body with a mark in its corner | you can write "a reader knows it is a … by its …" |
| 3 Has it relatives? | Take the body its relatives have (`icon_bodies.py`, the shard of the nearest one): a page, a cloud, a wheel looks the same everywhere | you know what is given and what is new |
| 4 Draw | Ten drafts in a file outside the checkout, in the outline (`icon_proof.py --trial`, Drawing below). Squint: the best one is right at 12 px already | it is named right at 12 px by someone who was not told |
| 5 The solid | It stands beside the outline on the same proof. Say `solid=` where a mark drowns or the outline of something else comes out | it is the same thing, and as heavy as its neighbours |
| 6 List it | Into the newest shard, a row in `scripts/invar_icons.txt`, whether it turns right to left, generate, build the pictures (Adding an icon, below). Until then only `--trial` knows it | `check_icon_ir.py --strict` has nothing to say |
| 7 The styles | All six manners in a row ([STYLES.md](STYLES.md), the sixty-second check). Say what the *thing* is where a rule cannot know (`soft`, `turned`, `body`) | it is the same thing six times |
| 8 The motion | [MOTION.md](MOTION.md): first whether, then what holds it and who moves it. One word in `icon_gesture`, or none and it rests | the film looks true, or it stands still |
| 9 In its place | Beside words, in a list, a toolbar and a menu, light and dark, all three pens (Icons in the interface, below) | it is neither the first nor the last thing seen there |
| 10 Hand it in | Before a commit, below: pictures, tests, gates | everything is green |

A picture someone sends is about its *idea*. Enlarge it, name its parts and what each is for, and draw those anew from the kit. Then lay both side by side
and compare part by part: what is missing, what is another size, what sits elsewhere.

### Keeping the look of an icon an app has now

"Keep the one we have" is another task than a new icon. What is wanted is its proportions, not a better idea, and your eye is no measure of them: a 5
a little too narrow looks right alone, and three rounds went by before the two were laid over each other.

1. **Lay them over each other from the first draft on.** `icon_proof.py` with your draft as `--trial` and the kept picture as `--over` shows both and their
   overlay. Look at the telling piece alone with `--part` (the figures and not their ring). Nothing goes to anyone before the red and the blue are thin
   rims. The share it prints is for comparing two drafts, not a mark to reach: a heavier pen alone costs some of it.
2. **Mend from the large to the small**: height and width of the whole, where the masses lie, the whites, then how each line ends.
3. **Bends stay bends.** A straight line from a bowl to its end is what gives a copy away. A long bow is two or three circles, each inside the next, whose
   centres lie as far apart as their radii differ: then no flat piece is left between them.
4. **The helpers of the set are drawn for other sizes.** `numeral` is made for letters. In a ring, at half of that, take figures of their own
   (`fifteen`). Where a rule of the set and the look to be kept exclude each other, name the exception in the check with its reason, and say so.
5. **Say what stays different** and why: the pen, the least gap.
6. **It is a drawing of its own**, circles and lines of the kit that were set until they fit. Never take over a path or its coordinates (only the mark of a company is taken over). If it comes close to
   an outline of another set, tell the one who decides, before the merge.

When someone corrects one icon, find the ones that are like it and correct those too, in the same change.

## 1 Before drawing: the one part that names it

Write one sentence: *a reader knows it is a ... by its ...*. A baseball by its stitches, a chili by its cap, a hot dog
by the sausage longer than its bun, a brush by its bristles. Draw that part large enough for 12 px and leave the rest out.

- One strong closed silhouette, at most one or two marks inside. The best read icons of the set (pill, bell, moon,
  duck, wrench, piggy bank) are all built like this.
- Abstract, not a likeness. A quotation is a bar with lines beside it, not two inked commas. No pointed tips: they are
  gone at 16 px and look nervous above.
- Say the silhouette aloud. If it is also the silhouette of something else, change the silhouette, not the marks. A
  slice of melon standing on its rind is a traffic cone; lying on its side it is a melon.
- Check for a neighbour in the set: search `scripts/invar_icons.txt` for things of the same outline and lay the drafts beside them
  (`icon_proof.py --trial`, section 3).

## 2 The numbers

| What | Units of 16 |
|---|---|
| Pen (`PEN`) | 1.5, round ends. Every line of ink, on an object as well as round it. There is no finer line; only figures inside a ring are plates with a stem of 1 to 1.25 (`FIGURES`) |
| Gap between plates, and a line cut out of a plate (`AIR`) | 1. Never under .75 between two things that do not touch |
| Cell or gap inside a frame | 1.5 where there is room. No room: fewer cells |
| Radii | multiples of .25; a frame's corner is a quarter of its side |
| Reach of the long side | 12.5 to 14.75. A full square stops at 13, a circle is 14 |
| Smallest dot | 1.5 across. An enclosed white takes a disc of 1.2 (`HOLE`) |
| Largest solid in an outline | takes no disc wider than 5.5 (`slab`) |
| Separate marks | 6 at most; sets of equal things are named in `MANY` |

One pixel at 12 px is 1.33 units. Anything thinner turns grey there, and grey next to black is what readers call blotchy.
Two enclosed whites narrower than that and the icon is a patch (`icon_proof.py --crowded`). A frame of 14 with a pen of 1.5
has 11 units inside: room for one line with white of 4.75 on each side, for two with 2.7, for three with 1.6. A fourth line
is one too many, however well known the thing is by it. So a basketball has three seams and a rack two rods.

Rows of pixels at 12 px are 1.33 units high, so a horizontal line centred on y = 8 falls between two of them and turns
into two grey rows. Where a line may lie anywhere, try y = 7.25 or 8.75. At 16 pt on a 2x screen a pixel is half a unit:
the outer edge of a frame belongs on a half unit, the axis of a long line on .25 or .75, and a box is an even number of
halves, because it is centred. `icon_space.py --only wall` lists the rest.

### Joints and white

White is drawn as carefully as ink. `python3 scripts/icon_space.py [names]` measures it; each line it prints is a question that
needs an answer in a few words ("the home bar belongs at the bottom") or a mend.

- A mark stands in the middle of the white it is seen in, not of the frame: under a calendar's band that is half a unit
  higher than under none, and in the solid, where the band is parted by a slit, the field is another one.
- Marks in a row are about as far from each other as from the wall. Two strokes in a mug go towards the middle.
- A mark that stands free in a frame has a unit of white on every side, and as much over it as under: the heavy pen takes half of it
  away. Where there is no room, take the smaller mark or a roomier body (`CLOUD_BODY`), never the nearer wall. `stand` refuses under .7.
- White has a least width of about 1 unit, .75 at the narrowest. A frame of outer width w has w-3 inside, so a chimney,
  a handle or a spout is 4 wide, not 3.
- Lines meet at 45 to 90 degrees or run on as a tangent. A flat angle leaves a hump on one side and a needle of white on
  the other.
- A line that comes to a wall stops inside it, and one that slants goes further in, or the shoulder of its cap leaves a nick.
  `held` takes care of ends that are a little short or a little long, at the wall as it is drawn with the lightest and the
  boldest pen (`icon_draw.Wall`). The raw contour is no measure: its corners are sharp and its slanted sides lie elsewhere.
- Lines inside a body either reach the wall or stay about 1.5 off it. Two that run into a pole of the shape pinch the white there.
- A mass that belongs to a rim (a fold, a band, a teat on its collar) reaches half a unit *under* it. Under a thin pen both
  the wall and the mass shrink, and what only touched falls apart. `icon_pieces.py DIR` counts the pieces at all three pens.
- Two filled plates never overlap in part: the overlap is filled even-odd and comes out white (`clash`). `join` them.
- A round thing on a ground line sinks into it by one whole pen. Resting on it with a kiss, it leaves two needles.

## 3 Drawing

A shard is a file in `scripts/icon_shards/` with a function `draw(add)`. A draft is the same outside the checkout:

```python
from icon_cut import cut, grow, oval, plates


def draw(add):
    face = oval(8, 6, 7, 11, 2)                       # a shape: loops of straight lines and true circles
    roll = oval(8, 6, 7, 11, 2, 4.25)
    rice = grow(face, -1)
    add('sushi', 'square', *plates(0, cut(roll, rice)), *plates(1, oval(8, 6, 2, 3, .5)), pivots=[(8, 8)])
```

The words come from four files of `scripts`: shapes, what combines them, `plates`, `shell`, `rails`, `pen`, `fold` and `SLASH`
from `icon_cut`; `bend`, `curve`, `moored`, `behind`, `engraved`, `lean` and `leaned` from `icon_parts`; `arrowhead` and
`round_arrow` from `icon_geom`; bodies, marks and `carved` from `icon_bodies`.

`add(name, family, *parts, pivots=, solid=, hidden=)`. `family` is the frame the thing stands in (`FRAMES` in
`gen_invar_icons.py`): `square`, `disc`, `upright` or `narrow` for what is higher than wide, `tray` or `strip` for what is wider
than high; in doubt that of its nearest relative. Every part carries the number of the piece it moves with, and `pivots=` has one
point for each piece, in the order of the numbers, or a single one that holds them all. `solid=` is the filled drawing; without it
the shells are filled and the `G` and `Q` lines are carved out of them. `hidden=` names parts that are only there while the icon
moves. `body=` and `turned=` say what lies in the paler ink of a style with two tones, where lines and solid do not
([STYLES.md](STYLES.md)). `dark=True` is a thing that is a plate in the outline too, such as sunglasses: its `G` and `Q` lines are
cut out of it in both looks. `soft=True` is a thing whose rounds are what it is, such as a brace, a kettle, a shoulder or the bow
of a gift: the corner setting leaves them round.

`bar`, `arc`, `ribbon` and `ring` are lines. The same line is 1.5 wide where `plates` inks it and 1 wide where `cut` takes it
out of a body. Give no width: a width in a call is a second weight.

| Need | Use |
|---|---|
| A body | `box`, `disc`, `poly` (radius per corner), `round_` (circles joined by tangents), `almond`, `oval` |
| Combine | `join`, `cut`, `common`, then `ease` once at the end. `ease` takes hard corners off with circles |
| Outline of a body | `shell(part, shape)`; solid: `plates(part, shape)` |
| A turned-down corner | `fold(part, x, y, across, up)`: a line, not a plate |
| Lines | `pen(p, q)`, `bend(points, radii)`, `curve(part, *arcs)` |
| A line inside a body | `carved([pen(p, q)])`: ink in the outline and a cut in the solid. Or keep it in a name, `line = bar(p, q)`, ink it with `plates(0, line)` and take it out of the solid yourself: `solid=plates(0, cut(body, line))`. A `pen` or a `bar` alone is black on black there |
| A part fixed to another | `rails(part, moored(shape, body))`: its line ends inside the body's wall. A gap says "two things" |
| A part behind another | `behind(shape, front)` in the solid: an even slit keeps both readable |
| Lines on a solid | `engraved(body, *lines)` |
| One more of a family (a page, a folder, a cloud, a screen that is checked, locked, in trouble) | a `Body` of `icon_bodies.py` that `holds` a mark in its white or `yields` a corner to it, and the marks there: `tick`, `plus`, `minus`, `cross`, `bang` (`low_bang` where the white is under 8 high), `arrow`, `padlock`, `hours`, `loupe`, `play_mark`, `sparkle`. A mark has one size everywhere |
| Something off or missing | `SLASH` behind the parts; for a long thing on either diagonal, the whole drawing and a small cross where it leaves room: along the strike it is lost under it, across it the two are a pair of scissors. Two things with the strike between them are a percent sign |
| A leaning object | draw it upright, then `lean(shape)` and `leaned(part, ...)` |

Look before you build. Icons of the set that are named stand beside the drafts:

```bash
python3 scripts/icon_proof.py --trial draft.py bird-cage lantern --out proof.png
```

It draws outline and solid, and small beside them the outline at 16 and 12 px. Its name stands under each, so for a reader who is
not to be told call the drafts `a`, `b` and `c`. It prints what the gates would say, and four lines that stop nothing. `mass` is a
question: lines and masses are mixed, is that meant? One icon in six has it, the sushi too. `seat` is said of signs, which keep
the box of their neighbours. `holes` and `crowded` are whites that close up at small sizes, and hardly an icon of the set has
them: draw fewer parts, each larger.

Objects are seated by `icon_place`: the mean of the box's middle and the silhouette's middle goes to the centre of the
square, by at most what the margin allows. The signs of a toolbar or a text keep the box their neighbours have: a file of
those is listed in `SIGNS` of the generator, and a drawing of the other kind says `seated=`. Do not nudge by hand; if a drawing sits badly, find out which of the two
middles misleads the rule. An object made of lines alone takes the family `square`: in the families of signs
(`arrow`, `tick`, `cross`, `chevron`, `diagonal`) lines are fitted to the size of an arrow.

### Adding an icon

1. **Move it in**: the best draft goes into the newest shard, the last of `SHARDS` in `gen_invar_icons.py`.
2. **List it**: one row in `scripts/invar_icons.txt`, in its category, beside its nearest relative. Search words
   are what someone types who does not know the name, at least three: other words for the thing (`trash` is also
   `delete remove bin`), what it is used for, what it belongs to (`apple` is a `fruit`), never the name again, and no more than fill the two lines a page keeps for them.
   A `*` gives the solid drawing a name of its own; that is for icons a control turns on, all others are filled through
   the suite.
3. **Say whether it turns** right to left, if it is not its own mirror: in `glyph_mirrors`
   (`packages/desktop_tokens/src/optical.pion`), or among the ones that keep still, `glyph_mirror_test_keeps` in
   `packages/desktop_ui/src/glyph_mirror_test.pion`. What points along the reading turns; what only happens to be lopsided keeps
   still. What points along the reading but holds a figure or a tick is drawn again under its name and `-rtl`: a row in
   `glyph_rtl_own` puts that one in its place, and it keeps still.
4. **Generate and check**. Nothing else knows the set: categories, order, counts, search and the page are generated from the
   list, and no test or text says how many there are.

   ```bash
   python3 scripts/gen_invar_icons.py
   python3 scripts/check_icon_ir.py --strict --commits origin/main
   ```

5. **Build the pictures.** Every command here and in the other pages that says `$SHOTS` means this binary. The drawings and the words for
   motion are inside it, so it is built again after each change of one.

   ```bash
   export SHOTS=/tmp/shots
   (cd packages/desktop_shots && pionc build --release -o "$SHOTS" .)
   ```

6. **Give it a word** in `packages/desktop_tokens/src/icon_gesture.pion` if it moves ([MOTION.md](MOTION.md)). Without one it rests.

The generator says when a drawing has no row or a row no drawing, `check_icon_ir.py` when the search words are too few, a word
for motion does not fit the parts or many new icons stand in a category apart from their families (rows added at the end of the
list all fall into its last one), and the test "glyph_mirrors" of `desktop_ui` when the third step is missing. A forgotten word
stops nothing, for half of the set has none: with `--commits origin/main` the check names the new icons that rest.

### The mark of a company

It says who, not what: sign in with, share to, open in, works with. It belongs to its owner, so nothing of it is ours to change, and the rules for drawing do not ask
anything of it. What the set gives it is its size and its place.

1. **Is it one?** A sign that stands by itself and is told at 16 px. A name written out is none (at 16 px nobody reads it), nor is a sign the owner no longer uses.
   The sets lag years behind: lay it beside the icon that the owner's site shows today, and take the sign from there where it is another.
2. **Take the outline**, one colour, from the owner or from a set whose license lets it be passed on: a row in `scripts/icon_logos.txt` with where it is from.
   A new source takes its row in `THIRD_PARTY_NOTICES.md`. Leave out a `®`. Never mend, round or simplify a mark by hand; one that fails at 16 px stays out.
3. **List it** as `name-logo` under `[Logos]` in `scripts/invar_icons.txt`. A name that ends so never turns right to left, which a test holds.
4. **Draw it in colour**: `packages/invar_logos/svg/name-logo.svg`, the same sign in its owner's colours, and its set in
   `packages/invar_logos/SOURCES.md`. A sign of one colour is the outline of the second step filled in; one of several is taken from the owner or such a set as
   above, of the same years as the outline, and made shorter with SVGO. Its `viewBox` is a square with the mark in its middle, 14 of 16 units long or 13 where it fills its
   square, which a test holds. Where the owner shows it black on light and white on dark, that part is `currentColor`, and the root says both:
   `color="#000" data-dark="#fff"`.
5. Generate (`scripts/gen_invar_icons.py`, `scripts/gen_invar_logos.py`), check and look at it at 12, 16 and 24 px beside its neighbours, in colour on a light and on a
   dark ground too: `INVAR_AUDIT=logos DESKTOP_SHOTS_ONLY=icons` of `packages/desktop_shots`.

`shard_zzzz_logos` does the rest by one rule for all: the outline in lines and true circles, no further from the given one than about a tenth of a pixel at 80 px, its box in
the middle, 14 units on its long side and 13 where it fills its square. `icon_quality.given` holds it to that. It is one plate, the same in the outline and in the
solid, at every pen and with every corner; it rests. `linux-logo` came first: it was drawn with the pen of the set, keeps its own
shard, and `icon_quality.TAKEN` names the rules it may break.

**A name is for good.** An app calls an icon by it (`air-fryer` is `invar_icons::air_fryer()`), so a row is never renamed or
taken out, and the gate compares the list with the branch it goes into. A better name is a search word. A better drawing goes
under the old name. If the thing itself is another one (a floppy is not a download), it is a new icon beside the old one.

## 4 Outline and solid

- The outline is not "less" than the solid. If a part is a mass in life (a chart's slice, a knot, a lamp's roof), it
  is solid in both.
- Small repeated tiles (the windows of a tower, the seeds of a melon) are solid in both. A frame with a pinhole is a smudge.
- Ink stays even: one width of line, no slab beside lines. If half of an icon is solid, the other half is drawn with the pen.
- In the solid nothing gets lost: a line on the object is carved out of the body, or drawn with the pen where no body is under it.
  `drowned` refuses a mark that the body swallows. A mark near the edge of a small body is `carved(mark, True)`: else its ends are
  taken for seams and part the body.
- A thing looks the same in every icon it is in. Before drawing a vehicle, a page, a case or a pair of quotes, look for the one that is
  there (`icon_bodies.py`, or the shard of its nearest relative) and take that body: wheels of one size, lids of one height.

## 5 Icons in the interface

**Judge a redrawing in the scene before you keep it.** Eight icons were redrawn because each had a fault on its sheet, and
every one got better there. In whole scenes the readers preferred the old ones 20 to 8: the pail had given its height to
its handle and was a basket, the branch was wider than its column, the arrowheads left their circle, the half disc had
been moved off the middle for the sake of its weight. A repair takes away one fault and keeps the size, the seat and the
silhouette; if it cannot, the fault was the smaller one.

An icon that is right on its sheet can still be wrong in a row. Judge it there: list, sidebar, menu, settings, toolbar,
chips, in light and dark, at all three strokes (`DESKTOP_SHOTS_ONLY=icons-ui`, scenes and sets in
`packages/desktop_shots/src/shots_icons_ui.pion`). Ask five things of each picture: proportion, detail, does one mark stand out, where is the
weight, is it balanced. What went wrong there was nearly always a rule of the components and not a drawing.

A new icon is in none of these windows. This puts it into rows beside words, and with `INVAR_UI_TYPE=caption` at 12 pt:

```bash
DESKTOP_SHOTS_OUT=out DESKTOP_SHOTS_ONLY=icons-ui INVAR_UI_SCENE=subjects INVAR_CHAPTER="mailbox bell" "$SHOTS"
```

For the list, the toolbar and the menu write its name into the scene for as long as you look.

- **Measure the ink of the glyph that is drawn**, not of the default set: `glyph_clear` reads the suite's style and pen.
- **A gap is counted from the ink**, on both sides of a word: `glyph_leads` for the glyph before it, `glyph_trails` for the
  one after it, `glyph_ends` for one alone on a row's end. Left in, the empty third of a chevron's box is a second gap,
  and the bigger the control the wider the hole. In a button, a chip, a quiet trigger that is 6 pt from word to ink,
  before a notice's title 8. Not in a column: there all words start on one line. Nor where the glyph stands on the end
  of a box as wide as the form makes it. The test "every control that hugs its words" measures those
  a row of controls is made of.
- **Marks that take turns in one place have one name for their room** (`circle` for a ring, a spinner and a tone's sign), or
  the words move as one follows the other.
- **A button in a field's end** stands as far in from it as from the field's top and foot (`field_control_in`), not by the
  words' own pad: its box has clear room already. `Input` does it for whatever its `suffix` holds.
- **One ink at rest, one when lit** (`glyph_rest_ink`, `glyph_lit_ink`, `glyph_lifted_ink`), the same in rows, buttons, menus and tabs. An icon beside
  words is a step quieter than they are. Under a thin stroke it comes part of the way back, but never all the way: then
  a glyph at rest is as bright as the chosen one.
- **A state's mark follows the pen** of the icons beside it (`status_pen`). Its colour reads at 3:1 on the ground it stands
  on, which is a tinted wash as often as the page (`status_on`, `tone_mark`).
- **An empty state is quieter than a full one.** A ring that says "to do" and a send button with nothing to send are grey
  outlines and pale discs, never the darkest thing in the picture.
- **A title takes a heavier pen** (`glyph_weight_beside`): the usual one is a wire beside semibold letters of 22 pt.
- **A capsule is balanced by its white**: before the glyph an eighth less than behind the words (`capsule_glyph_bias`). At a
  quarter four readers out of six called the pair off centre.
- **Two fills that lie on each other differ by a visible step** (`fill_apart`, 8 steps of lightness on dark).

## 6 Review

Review in rounds, one lens a round, the whole set each time. How to run a round, the size benchmark and the blind
reader is in [REVIEW.md](REVIEW.md). Never call a set good on your own eye alone: you know what each drawing is meant
to be.

## 7 Before a commit

1. `python3 scripts/check_icon_ir.py --strict --commits origin/main` and `python3 scripts/selftest_desktop_gates.py`. A new check
   comes with a failing example in the selftest.
2. The tests of `invar_icons`, `desktop_tokens`, `desktop_icon_pack` and `desktop_ui`, and `mobile_ui` after a change of the renderer.
3. `python3 scripts/check_icon_motion.py --out DIR --shots BINARY` after any change of parts, pivots or gestures, and
   once in `INVAR_LOOK=68 INVAR_FEEL=brisk` after one of the renderer.
4. `python3 scripts/bench_icons_visual.py --out DIR --shots BINARY --verify` after a change of the renderer or a new kind of part.
5. Before and after of every changed icon in one picture, same size, from `packages/desktop_shots`, and the new ones in all six manners
   (`DESKTOP_SHOTS_ONLY=icons-manners`).
6. `bash scripts/gates.sh`.

Outputs, reference pictures and drafts stay outside the checkout.
