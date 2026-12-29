# Invar desktop icons

Use `IconStyle::Invar` on the suite to select the drawings. It is the default of the suite. The list of the set is `scripts/invar_icons.txt`: one row for each icon, with its category and its search words. Everything that counts or lists icons is generated from it. Related names may share a construction. All names in the public semantic map resolve to native drawings. A filled alias selects the solid partner even inside an outlined suite. The matrix shows each name's underlying construction under both fill choices. An alias therefore does not count as another independent design.

## Browser

Open **Icons** in the Playground, or `#/icons`. A category on the left, the icons in the middle, the chosen one on the right with its motion on a time line, its sizes and the code that draws it. Size (12, 14, 16, 18, 20, 24, 32; it opens at 16), manner, stroke, fill, corner radius, join (square, round, cut), stance, feel and colour are chosen above the icons, for all of them; on a phone in the card its button opens. A manner sets the ones after it, and reads *Custom* once they are no manner's. The name, an SVG, an SVG that moves and the Pion are copied as the page draws the icon at that moment, and the line is as wide as an app draws it at that size (`glyph_pen`, said beside the icon). `1×`, `2×` and `3×` only look closer. Download pack gives the whole set as the page draws it at that moment, whatever part of it is shown: a zip that opens as one folder, `Invar icon`, with a folder an icon, its SVG in it and, where it moves, one that plays by itself. Autoplay lets the icons in sight act one after another, a few at a time. A search looks in the names and in the search words. `#/icons/<name>` opens one icon. The page reads the list above and holds nothing of its own, so a new icon is there as soon as it is generated.

## Outside an app

`glyph_svg(icon, size~, variant~, ink?)` writes an icon as an SVG file, `animated_glyph_svg(icon, size~, ms~, progress~, variant~, feel~, ink?)` one that plays its motion. Both are whole files: paste one into a page, save it, or open it in a drawing tool. Neither needs a script, a style sheet or an id, so the same one may stand on a page many times.

- Write it at the `size` it is shown at (24 unless said). The line grows slower than the icon: 1.5 at 16, 1.68 at 20, 1.84 at 24. A file of 24 scaled down to 16 has a line of 1.22, thinner than the app's.
- Colour is `currentColor`, so an icon pasted into a page takes the colour of the words round it. In an `<img>` there are none: say `ink`.
- A stroke stays a stroke and a round an arc of its circle. Nothing is flattened into an outline.
- The one that moves plays once as it appears. Where it is pasted into the page it plays again as a pointer comes over it. What stands for work going on repeats for ever.
- The motion is the engine's own. The exporter looks at what `AnimatedGlyph` draws 120 times a second and keeps the moments a straight way between two others would miss by more than 0.02 of the 24 units. A part that keeps its form is moved and turned, one that does not has its outline drawn over. A new gesture needs nothing here.
- A file cannot ask whether motion is to be reduced. Give the still one to who asks for less: `<picture><source srcset="bell.svg" media="(prefers-reduced-motion: reduce)"><img src="bell-moves.svg" alt=""></picture>`.
- React does not take a written-out `onmouseenter`. Pasted into JSX the icon plays once; use the file as an image, or give the element an `onMouseEnter` that calls `setCurrentTime(0)`.
- Most are 1 to 5 KB. A filled plate cut by something that turns (`radar`, `disc`, the wheels of a `truck`) has no simpler telling and takes 100 to 260 KB, a tenth of that as a server sends it.

## Coverage

Beside the working set (navigation, files, agents, code) the catalog covers everyday things in thirteen groups: Commerce, Weather, Nature, Food, Travel, Health, Faces, Play, Objects, Shapes, Tools, Home and Clothes. Logos holds the marks of companies and their products (`youtube-logo`), each in its owner's exact outline and one colour. State holds the locks and scans, Interface the devices. Hands beyond the two thumbs are left out on purpose: they do not survive at 16 pt in this pen.

## Appearance

One skeleton serves every product. A drawing says what a thing is, and a style says five things over it for all icons alike: how heavy the line is, how it turns a corner and ends, what stands for the body, how the thing stands, and how it moves. What each choice may and may not do, which manner suits which product, and how a new choice is added is in [skills/invar-icons/STYLES.md](../skills/invar-icons/STYLES.md). This section is how they are built.

A **manner** (`IconManner`) is one word for five that belong together, and the shortest way to a style:

| `IconManner` | `corner` | `stroke` | `fill` | `stance` | `feel` | For |
| --- | --- | --- | --- | --- | --- | --- |
| `Plain` (default) | `R3` | `S1_5` | `Outlined` | `Upright` | `Restrained` | tools, work |
| `Playful` | `R3` | `S2` | `Toned` | `Upright` | `Lively` | games, children |
| `Athletic` | `C3` | `S2` | `Filled` | `Leaning` | `Brisk` | sport, speed |
| `Technical` | `C2` | `S1` | `Toned` | `Upright` | `Brisk` | instruments, engineering |
| `Soft` | `R3` | `S2` | `Outlined` | `Upright` | `Lively` | health, home, people |
| `Editorial` | `R1` | `S1` | `Outlined` | `Upright` | `Restrained` | reading, set type |

```pion
desktop_tokens::provide_look(root, fn(p) { p.with_icon_manner(desktop_tokens::IconManner::Athletic) })
```

`SuitePreset::icon_manner` reads it back, and is nothing where the choices are no manner's. Each choice can be said by itself, for a whole suite or for a subtree. For example, a view can draw compact square corners as follows.

```pion
desktop_tokens::provide_look(root, fn(p) {
  { ..p, icons: desktop_tokens::IconStyle::Invar,
    icon_variant: { ..desktop_tokens::IconVariant::default(), corner: desktop_tokens::IconCorner::R0Sharp } }
})
```

On a phone the same words are in `mobile_tokens`, with that library's names for the steps: `MobileIcons::Invar(IconVariant)` with `IconCorner` `Sharp`, `Crisp`, `Small`, `Medium`, `Round`, `CutSmall`, `CutMedium`, `CutLarge`, `IconStroke` `Fine`, `Regular`, `Bold`, and `MobilePreset::with_icon_manner`. A manner is the same look on both, and a test holds them together.

`icon_variants()` lists the 144 looks: eight corners, three strokes, three fills and two stances. The default is R3, S1_5, Outlined, Upright. Shared codes say a look by its number in that list, so its order is frozen and new ones go to its end. The first thirty (round corners, outlined or filled, upright) are said in a `j` code, any other in an `l` code together with a feel past the first three, and neither is emitted for the default. The decoder rejects longer forms when a shorter revision can express the same choices.

| Axis | Construction at 16 pt |
| --- | --- |
| S1, S1_5, S2 | 1, 1.5 and 1.75 pt. In a smaller icon S2 stays at 1.75 sixteenths of it, a heavier line would close its small whites. In a larger one the line grows with the root of the size, and S2 goes evenly from 1.75 pt at 16 to 2.24 pt at 20 (`invar_pen`). The drawings are checked up to 2 sixteenths |
| R0Sharp | Radius 0, square join: square ends and continuous mitered outlines, bevel beyond four half-widths |
| R0Round | Radius 0, round join: joins and caps of radius half the stroke. A radius of 1 to 3 is always joined round |
| R1, R2, R3 | Outer radius 10%, 17% and 25% of the construction side. A corner its edge cannot hold drops to the next quarter unit |
| C1, C2, C3 | The same three sizes, cut by one straight edge as long as the same corner's round, between the shortest cut and the longest, with square ends. On a side of more than about 9 units C2 and C3 are therefore the same |
| Outlined, Filled, Toned | Closed rail, or its solid outer silhouette with semantic counters, or the rail over its body in 22% of the ink (`invar_pale`) |
| Upright, Leaning | As drawn, or the top 14% of the height over the foot (`invar_lean`), about the middle, and as much smaller as it takes to stay in the box. A glyph whose node is turned leans once it is turned (`invar_leant_turned`): a chevron turned down is the leaning chevron down |

**Cut corners.** A cut is as long as the round it stands for, whatever the angle of the corner: between 1.25 and 2.25 of the 24 units of the grid at every size, and shorter only where the side is too short for it (`invar_cut_leg`). It takes a fifth of the side beside it at most, two fifths of one that ends free, and is left out where the corner is as good as cut already, from 118 degrees on. A tip is any corner sharper than seventy-five degrees, of a line as of a mass (`invar_cut_tip`), and is cut straight across: that of a mass no farther in than its round would come, so a star is as large in every look. A square end, there and in R0Sharp, goes on past its last point by .785 of half the pen, which gives it the ink of a round end, and stops in the middle of a line it runs into (`invar_end_reach`). Lines that end in one place are joined into one before they are widened (`invar_joined`), so there is one corner there and no burr. All of it is worked out in every frame of a motion as at rest.

**Two tones.** The body under the lines is said by the drawing's own solid: its ink and the lines on it are one mass, and what is seen of that between the lines is body. A white the lines close in is all body or none of it is, so the ring of a life buoy is and its middle is not. The body goes on under its lines to their middle, so no hair of ground opens between them at any pen, and where an outline stops short for a badge or a strike the body stops with it. Bodies that lie over each other are one shape and never darker. `scripts/icon_tones.py` finds this when the set is generated and keeps it in `scripts/icon_tones.txt`, as digits for the lines that enclose it or as a way round: the generator reads that file, and makes it anew when the drawings or the scripts that look at them are not those it was made from; the checks refuse it then. What it cannot see a shard says with `turned` or `body`. As one state turns into another the body is what the lines enclose at that moment, or, where some of them are open, the solid on its own way in the paler ink.

**What is chosen.** `Filled` fills what stands by itself. A glyph told whether it is chosen (`Glyph(filled=)`) is drawn `Outlined` before in such a suite, or the chosen one could not be told, and `Filled` once it is, whatever the suite says. In `Toned` what is not chosen is in lines over its paler body, and what is chosen is solid. One told `act` or `active` on the desktop is drawn as the suite says. Which component does which is in [skills/invar-icons/STYLES.md](../skills/invar-icons/STYLES.md), Body.

**Leaning** comes last, over the finished shapes (`invar_finish`), so a corner is a corner of the upright drawing and a pen as wide as ever. On a page that reads from the right a glyph is mirrored first and leans the same way after it, as the letters do.

**Feel.** An act takes `MotionFeel::tempo` of its time, and does `MotionFeel::give` of what it does besides its way: gathering itself, passing its place, swinging back. The way itself is the drawing's and stays. Two things have a limit of their own: what is raised for a blow is raised no higher than usual, and a hand that throws gives way as its ball needs it.

**Corners drawn into a curve.** A frame says how long its side is and takes its corners from the table. A curve has them drawn into it: the shoulders of a cup, the tips of a crown, the ends of a thick bar. `scripts/icon_corners.py` finds them when the set is generated, once for all variants, and `data.pion` says for each at which piece of the curve it begins, how many pieces it has and how round it stays at least. The renderer only does what the record says (`invar_cornered`): the sides stay where they are and run on until they meet, and the circle between them gets smaller. At R3 every curve is exactly as drawn. Ovals, bowls, round ends, waves, hoses and arms are no corners, and neither is anything in **Nature** and **Faces** that is wider than the pen. A tip goes no further than nine tenths of a unit out of the box of the drawing and leaves three quarters of the white before it, so with square joins some tips keep a small round.

The live diameter is 14 in a 16-unit em. Square frames shrink to 13.5 in R0, R1 and C1. The drawing families and their shorter axes are in `FRAMES`. A closed rail records the outer edge. The renderer offsets the centerline inwards by half the stroke. The inner radius is the outer radius minus one stroke, clamped at zero. Open rails describe axes and round caps account for their projection. Pure line icons (including arrows, chevrons, plus, check and close) retain their stroke and geometry in either fill. Only the filled play and send constructions request a horizontal optical shift, recorded with their pivots.

For a free internal mark inside a frame, increasing the stroke beyond 1.5 pulls its furthest point inward by half the additional width. The generator tags the rail once, before filtering by part. The renderer scales both axes about its local bounds, so a handle stays aligned to its drawer. A dot retains its center. Connected dividers keep their anchors. The outer frame and lighter weights are unaffected. A plate keeps its size, or it would get smaller just when every line gets thicker.

### Solid silhouettes and optical alignment

Holding the corner, size and optical decision fixed, a solid outer frame keeps its construction bounds when the stroke changes. The interior counter, isolated rails, cap projections and the minimum round join still depend on the stroke. A closed frame without counters or open attachments can have identical ink at several weights. The contract applies to the outer geometry, without promising identical pixels across weights. Round joins on acute tips, sampled curves and small details can change coverage. Compare outline and fill at the **same** corner and stroke, subtracting any declared optical offset first.

Use `Optical::Off` for balanced artwork, `Auto` with the suite strength for directional glyphs in a holder, and `Measured` for an explicitly measured shift. The offset field represents Full. On the 16-unit grid the filled play and send triangles move right by 0.5 at Balanced and 1 at Full. The same decision applies to all parts. Components read the variant from the current look. The theme provider installs the lazy cache before any child paints. The tokens layer owns the slot because it defines the suite and its lifetime. It only supplies a lazy factory. The icon pack owns the data and the UI atom chooses whether the current glyph is eligible. Balanced defaults and unshifted Off glyphs share the same entry. Child paint never writes a provider into an ancestor.

## Craft standard

The bar is the calm of the best product icon sets, Linear's above all: an icon supports the words beside it and never competes with them. The rules are design principles only. Every shape is drawn here from scratch.

- **An object has a silhouette.** A tray tapers, a box narrows towards its floor, a case flares. A plain rectangle is kept for things that are rectangles, such as a window or a table.
- **Shapes are cut from circles.** Every radius is a multiple of a quarter unit, so the whole set shares one ladder of circles. A round meets its neighbour on a tangent: `icon_geom.belt` draws an outline from circles joined only by their common tangents, and `valley` finds the circle that eases a cleft between two others. A corner that is meant to be hard is listed with its reason in `CORNERS`.
- **One solid piece leads.** An outline drawn all in one pen is flat. Where an object has a part that is truly a mass, that part is solid and the rest stays open: a head, a calendar's header, the stripe of a card.
- **Corners are full and share one softness.** The default corner is 25% of the construction side. A large four-sided frame reaches at least 30% of its short edge with its two corners, and nibs, points and tails are eased with it.
- **One pen, one air.** Every line is 1.5 units wide: the wall of an object, and also the crease of a letter, the fold of a map, a slat, a seam, a lace. A second, finer weight was tried and taken out. Beside the wall it read as a mistake and not as depth, and at 12 px it was only grey. A drawing that has no room for its lines at this weight has too many of them. A line is stored as its axis and not as a shape, so it follows the pen of every setting, and it ends one unit inside the wall it meets, which hides its round end up to the boldest pen. Two plates stand 1 unit apart, and never under 0.75. In the solid a line that crosses a plate is the air between two plates, so it is 1 unit of white. A mark inside a frame joins its line or keeps at least three quarters of a unit clear.
- **What lies behind gives way.** Where one thing stands in front of another, the one behind is cut back by an even halo of 1 unit around the one in front: the cloud around its bolt, the lower sheet of a copy, the body of a truck around its wheels. `icon_cut` computes this exactly: `grow` moves an edge outwards, `cut` takes the shape away, `ease` takes the corner off what is left. Circles stay circles through all three.
- **Name the thing, do not portray it.** Each object carries the one part it is known by, such as the scalloped edge of an awning or the bite in a donut, drawn large and abstract. Everything that only makes it look real is left out. A box with a label is not a drawing, and neither is an engraving.
- **Nothing ends in a point.** A tip narrower than the pen is gone at 16 pt. `blunt` gives a sharp corner the circle a pen would leave, and a dot is as wide as a line.
- **What belongs together touches.** A part that is fixed to another ends inside its wall (`moored`). A slit under three quarters of a unit is neither joined nor apart and is refused.
- **One stature.** An object reaches 12.5 to 14.75 units on its long side. An outline holds no solid that a disc of 5.5 fits into: a part that large is drawn as an outline itself, or the icon is listed in `SOLID` with its reason.
- **An object sits where the eye finds its middle.** `icon_place` takes the mean of the middle of the box and the middle of the silhouette to the centre of the square. Signs keep the box of the sign beside them.
- **Small parts have small corners.** A plate eases its corners by 0.25 to 1. The full 25% corner belongs to frames.
- **A fold is a line.** The turned-down corner of `file` and `sticky-note` is one round elbow from wall to wall (`fold` in `icon_cut.py`). A solid fold is a dark spot, and a corner that is only cut off is a memory card. A page with something on it does without: its content names it, and there is no room for both.
- **Half a disc has no points.** Its two corners are eased by half a unit, and its straight side stands on the middle of its ring, so the air round it is even: half a unit back, for the sake of its weight, it was seen to be off in every row. The mark a list draws itself has the same measures (`status_linear_pie_soft`).
- **Lines flow.** A step in a line is a slope with two arcs, never two tight right angles.
- **One idea, few marks.** An object uses at most six separate marks. Sets of equal things (rays, keys, nodes) are listed by name in `MANY`.
- **An arrow head is open.** Its two arms stand at 45 degrees to the line, and their ends lie 2.5 units or more beside it, axis to axis, so that one unit of white is left at the mouth. A bare arrow has 3.25, an arrow in a drawing 2.75 where there is room, and never under 2.25. A line that comes round a circle leaves it on its tangent and runs straight into the head, so both sides of the head have the same white. The line ends 0.6 or more before the tip: a square end that reaches it pokes out beside the point. A new one is drawn with `arrowhead` or `round_arrow` in `icon_geom`, and `heads` measures every one of them. Four heads on one crossing (`move`) take 2.25: longer arms would meet. The head of an arrow that comes round stays inside the box of its circle, or a round sign gets two loud corners.
- **A counter is open or absent.** A box under four units, or a ring under 2.25 in radius, is drawn solid. A dot is at least 0.75 in radius and never loses weight as the pen grows.
- **Equal weight, not equal width.** A full square stands on 13 units where a circle stands on 14.
- **Weight sits low.** An object that stands on something may have shoulders at half the corner radius over a full base, written `(side, .5)` in a shard. A body that hangs from a lid is written `(side, 0)` and joins it without a waist.
- **Marks join the frame.** A ridge, a lip or a divider runs from wall to wall. It does not float in the middle.
- **A mass follows the pen.** Under a thin pen every edge of a mass moves in, or it is a blot beside its lines, and a head or a dot gives up what a line does and no more. A mass that meets a rim reaches half a unit under it, so nothing opens between them at the hairline. A loose dot is at least a quarter wider than a heavy pen.
- **No part gets thinner when the pen gets thicker.** A mark may get shorter to leave white in its frame (`I`, `O`), and it goes there evenly with the pen. What a plate does as the pen changes can be said in its `side`: `HOLDS` for a state that has one size at every pen, such as the half disc of `status-busy`, and `BAR` for a bar that stands for a line, a third thicker than one and never longer. A bar is a span with a beginning and an end, such as a lane of `roadmap`. What stands beside `list` in a switch, like the columns of `kanban`, is a line of the pen.
- **A sign of lines keeps its shape at every pen.** A closed body keeps its outer edge and its wall grows inwards. A sign that is nothing but open lines has no such edge: the whole of it gets a little larger under a thin pen and smaller under a heavy one, about the middle, so that its round ends keep the box and no line moves against another. A plus stays even and an arrow stays in the middle of its shaft. Where lines and bodies are mixed, only the lines that reach the edge of the box go with it.
- **What goes round stays in the box.** A mark of running work turns for as long as the work does, so none of its ink lies further from its hinge than the edge of the box. An arrow head on its ring is part of that, and so the ring is smaller than the keyline.
- **Walls stand on the pixels.** At 16 pt on a 2x screen a pixel is half a unit. The outer edge of a frame lies on a half unit and the axis of a long line on .25 or .75, so both of its edges do. An object is centred by its box, so a box of odd quarters puts every wall between two pixels.
- **Letters are as tall as the marks beside them.** The signs of a text toolbar stand on the `letter` frame, 11 by 12. At the full 14 a B outgrows the list and the link next to it.
- **Solid is built, not inverted.** A solid icon is never the outline with its lines turned white. It is plates with air between them: where the outline has a divider that joins the frame, the renderer parts the plates along a seam of two thirds of a stroke that runs clean through the edge. A door or a portrait is a hole of its own shape. Only a true mark (a tick, a plus, a question mark) is carved in the pen's weight with round ends. Such a mark has the same form at every pen and in both looks (`S` in the outline, `carved` in the solid). A cut that ends near the edge of its plate runs out over it, for it is taken for a seam; `carved(mark, True)` says that it is a mark all the same, for a body so small that the mark comes close to its edge. Where the outline's parts cannot say this, the shard gives `solid=(...)`, a second list of parts, and a closed `Q` in it is a hole.
- **A struck icon is still the icon.** The strike is a full diagonal (`SLASH`). The outline runs into it from the upper right and keeps one unit of air on the lower left, so the drawing loses one strip and not two. A heavier strike cuts where the usual one does and gives up a little of its air, down to three quarters of a unit, or it would swallow the thin parts beside it. A dot that the strike goes through is left out: half a pupil on the strike is a lump, and so is half a small ring, of which only the part below the strike stays (`camera-off`). Where the strike ends at the corner of a body it either ends in the bend of that corner, and the two run into one line, or the wall stops short of it: a wall, a rim and a strike that meet in one corner close it. A solid body is parted on both sides. Pieces that would be crumbs are taken out of the struck drawing, and a drawing that runs along a diagonal itself, that of the strike or the other (`pin-off`, `key-off`, `footprints-off`, `network-off`), stays whole and carries a small cross instead: a stick across the strike is a pair of scissors.
- **Twelve pixels decide.** What only shows at 20 px is not a detail but a smudge at 12. A cell, a slot or a gap inside a frame is 1.5 units or more where the drawing has room, and where it has none there are fewer cells: three squares for the data of a QR code, four keys for a calculator. An outline has at most one enclosed white narrower than a pixel at 12 px, which is 1.33 units: with two it is a grey patch. Small repeated tiles are solid, never frames with a pinhole. The one part that names the thing (the stitches of a ball, the bristles of a brush, the cap of a chili) comes before any other.

`check_icon_ir.py --strict` runs the measurable rules in the gates, and `selftest_desktop_gates.py` keeps a failing example of each.

| Check | Refuses |
| --- | --- |
| `craft` | too many marks, a closed counter, a frame with small corners |
| `cut` | a radius off the quarter ladder, a joint off its tangent |
| `air`, `stand` | plates or parts closer than three quarters of a unit that do not touch |
| `seam` | a pen line on the very edge of a plate, which darkens that row |
| `tips`, `specks` | ink that ends in a point, a dot smaller than the pen |
| `badges` | a plus under 3 units or a cross under 3.5, which close up at 12 px |
| `weight` | a line in an outline that is thinner than the pen, also one that is drawn as a plate |
| `pokes` | a line that runs so far into its frame that its round end comes out on the other side at the boldest pen, or that enters it from outside and looks out as a nub in the white |
| `slab`, `stature` | a heavy solid in an outline, an object too large or too small |
| `clash`, `drowned` | two plates that partly lie on each other, a mark that the solid body under it swallows |
| `struck` | a line that a heavy pen loses beside the strike and the usual one keeps, a crumb, a dot cut in two |
| `thicker` | a mark whose form for the heavy pen is thinner than the usual one |
| `orbit` | a mark of running work that leaves the box as it goes round |
| `heads` | an arrow head whose arms end closer than three quarters of a unit to its line, a line that runs up to the tip |
| `loose_hinges`, `swells` | two hinges in one swing, a gesture without a mark to move, a mark that grows into its frame, a line that should flow and is cut out of a plate, a wheel whose line is not seen on it, a line on a ball that rolls |

`scripts/icon_draw.py` draws an icon the way the renderer does, at any pen and filled, so that the tools measure what is seen: corners are round, slanted sides stand a little off the drawing, and a wall is thinner in the light setting. Given an overview of the shot suite, it says which icons differ from it. An overview goes on over several pictures (`overview-light.png`, `overview-light-2.png`), and `icon_sheet.py` reads them as one. `held` and `pokes` use the same wall.

Silhouette, flow and likeness stay a matter for the eye. `scripts/icon_proof.py` shows a draft in outline, solid and at 16 and 12 px before it enters the set, and with `--crowded` names every outline that closes up at 12 px. `scripts/icon_space.py` measures how the white is shared out: nubs, pinched corners, cracks, marks off the middle of their white, rows nearer to the wall than to each other, and long walls that stand between two rows of pixels. `scripts/icon_pieces.py` reads the hairline, usual and heavy overview sheets and names every drawing that falls apart, grows together or loses a white at one of them. `scripts/icon_bench.py` compares a version with another and with a reference set at 10 to 20 px and lays out sheets for a blind reader. How a review round is run is in [skills/invar-icons/REVIEW.md](../skills/invar-icons/REVIEW.md).

## Provenance and encoding

The construction source is `scripts/gen_invar_icons.py`. It uses independently authored boxes, circular arcs, regular polygons and open rails. Comparisons informed the general design rules. No third-party path, coordinate tracing, per-reference width fitting or proprietary data is an input to generation. Shared names come from the public semantic map. Imported icon sets remain separate and retain their respective licenses. Similarity measurements are review aids and cannot establish legal clearance.

Regenerate with `python3 scripts/gen_invar_icons.py`. It writes three files in `packages/invar_icons/src`. Each function in `data.pion` carries its own drawing, so an app keeps just the icons it calls. Only `icon_named` uses the sorted name index and immutable array of drawing literals in `named.pion`. Pion shares identical literals when both paths are used. The browser uses `list.pion` for categories, display order and search words.

The packed records preserve the 1/256 resolution of the 24-unit grid. A run gives its byte length so another part or style can skip it without decoding any points. Each axis starts at 3840. A point coordinate on the common quarter-unit construction grid or a repeat of the last coordinate takes one byte. Other coordinates take two bytes for an exact 13-bit difference from the last value on that axis. Angles use the same encoding in their own units. `scripts/icon_codec.py` restores the original printable records for the npm renderer. `scripts/check_icon_ir.py` compares every restored record with its construction drawing byte for byte.

Each base record stores its frame compensation, optical correction, cap span, part pivots and tagged runs, each with the look it is drawn in (always, in an outline, in a solid, as a body) and what it is in two tones. The five operations are Poly, Cubic, Arc, Circle and Cut. Of a straight piece of a Cubic run only the end is stored: the run says before its points which of its pieces are straight, and the renderer sets the other two at the thirds. The paint role is independent of the operation. A cut processes every preceding fill and stroke in its scope, including open rails. A clipped ring has an open gap. A moving strike removes only the portion reached by its tip. A cubic stores its start and successive triples of controls and endpoints. Elliptical arcs store a center, two radii and a pair of angles, with an explicit bit for tangent legs and room for contiguous arcs. A polygon limits its corner radius to 0.45 times the shorter incident edge times the tangent of half the included angle. Cubic subdivision uses the second derivative bound on chord error. The evaluator uses 3–12 subdivisions per rounded corner and coalesces compatible contours. Overlapping knockout contours are united before a single even-odd subtraction from the shell. Expanded sharp outlines use the nonzero winding rule. Hidden rails belong only to an articulated part and are omitted from a complete resting drawing. The tested sizes are rendered from vectors directly at the requested resolution.

Use the `F` paint role for an open cubic that needs a closed silhouette when filled. Supply the same centerline as `U` with a start point and one or more triples of control points and endpoints. Keep the ends distinct. The outline uses the normal caps. The solid silhouette follows the outside of that stroke and closes across its tips. Sharp caps retain their projected corners. An optional positive span fits the same rail before either operation.

Each theme scope owns the cache. The first eligible medium-weight request (balanced Auto or zero-offset Off) at 16, 20 or 24 pt populates one slot. Repeated lookups return the same arrays in constant time. Treat the returned arrays as borrowed and read-only. The renderer checks their contents before and after drawing. Other sizes and variants are evaluated on demand. No process-wide table of paths is built on startup.

## Animation

`AnimatedGlyph` accepts the same name and appearance roles as `Glyph`. Told nothing it is a `Glyph` and stands still. Reduced motion resolves a bound state immediately and suppresses every other motion.

### When an icon moves

In a component an icon is still. Its other state (an eye struck through, a copy that became a tick, a pause in the place of play) is there at once, and nothing acts as it is pressed or chosen. An app that wants its icons to move says so once at its root, or for a part of a page:

```pion
desktop_tokens::provide_icon_motion(root)   // on a phone: mobile_tokens::provide_icon_motion(root)
```

What says that work goes on is no decoration and runs either way: `loader`, `progress-ring`, `spinner`. So does what is told a moment by number (`progress`). The rest of this section is what an icon does where icons move.

An icon moves when what it stands for happens, and at no other time. A pointer passing over a list is not an event: a row of icons that all stir under it is noise, and Linear's never do. Nor does an icon play as it comes into view.

| It is told | It does | In the library |
| --- | --- | --- |
| `active` | turns into its other state and back | a bell that is muted, an eye, a microphone, play and pause, copy; a star, a heart, a bookmark, a pin and a thumb fill in |
| `done` (a count) | acts once each time the count goes up | "Again" under an answer, an `IconButton` with `acts` |
| `act` with `brisk` and `place` | if its body turns or swings (`icon_acts_in_place`: a gear goes on by one tooth), acts once as its place is chosen, in 333 ms at most, and hurries home in 100 ms when it is let go; every other one stands still | tabs, a sidebar's rows, a segmented control |
| the name of a state | the mark of one state is rebuilt into the next: `WorkMark` | an agent's tag, a thought, a notice, the steps of a setup |
| nothing | runs as long as the work does | `spinner` |
| `by`, `hover`, `press`, `progress` | follows a view or a number | the filming bench |

A press that is dragged off or refused is no event. An act never waits for the act before it: the state it ends in is right from the first frame, for the eye and for a screen reader.

Where a place is chosen, a thumb, a line or a ground already moves there. In a blind comparison with icons that stood still the readers preferred stillness for everything but the gear: columns that are written again and a line that sinks in a folder read as a flicker beside a word that does not move, and a lid says that something is put in or taken out, which going to a place does not.

`WorkMark` is one mark for all states of a piece of work, and never two pictures over each other. The arc of work under way is a piece of the very ring that round glyphs stand in. It closes to that ring as the work is done, a clock's ring opens to it as the work begins, and where the next glyph has no ring its tail runs after its head and is gone in 117 ms. What stood in the ring is wiped off, what stands there next is written, and the ink goes from one to the other. The mark is never absent.

Every frame is drawn from the points of the drawing, turned, moved or cut, with the pen at its full width. Nothing is scaled, blurred or laid over as a picture, so an edge can stand on any fraction of a pixel and a line is as sharp under way as at rest. The first and the last frame are the drawing itself.

### What may move

An icon acts only if the thing it shows does so in life, and only if its few lines can tell it. About half of the names have an act of their own, some two dozen change with the state of their owner and a few run while something is at work. The rest stand still on purpose: signs and letters, priorities and states, buildings, furniture, and everything whose motion was drawn, looked at and said nothing about the thing. A status that stirs under the pointer looks as if it had changed. No motion is better than a doubtful one, so a name that is not in the table of `icon_gesture` rests. A `-filled` name does what its outline does.

What stands in the world acts as it does there: by what holds it, by who moves it and by what comes after. So an act is said in two words. `IconGesture` is the joint, that is how the thing is held and which part of it goes, and `IconDrive` is who or what moves it. `Hinge(Weight,...)` is a lid that is lifted and falls, `Hinge(Motor,...)` a barrier that is driven and held. A law that is missing is one more drive with its walk in `icon_drive.pion`, never another gesture and never a curve for one icon.

| How it is held | Words | What stays true |
| --- | --- | --- |
| free, whole | `Carry`, `Hop`, `Toss`, `Turn`, `Swell`, `Dip`, `Talk` | goes the way it points; in the air nothing pushes it, so it rises and falls in a parabola and keeps its spin |
| in an open box, or loose above it | `Peek` | the box stands; who is in it ducks and pops up behind the rim, which hides what is lower, and never shows more than is drawn; what is loose is thrown up one after the other, keeps its spin in the air, and lands as it lay after one turn round its own middle |
| on a hook, a foot or a grip | `Rock`, `Ring`, `Weigh`, `Slosh` | one hinge, that of the drawing; the far end goes 2.3 units at most, so a long arm swings through fewer degrees; what is poured in stays level, and what hangs from a beam stays plumb |
| by one end, or along one edge, and it gives | `Sway`, `Flutter` | what is held stays where it is, and all of it stays as long as it is; the further from there the more it is turned and the later. A leaf turns over to its side as the wind takes it. Through a cloth a wave runs from its mast to its loose edge, and what lies across it keeps its way |
| whole, and part of it hangs loose | `Trail` | goes as in `Carry`; what hangs from it is fast at its root, and every point of it is where the stiff thing had it a while ago, the longer ago the further from there. What swims by a jet gets narrower as it lets that out |
| on a head, with a weight on a soft tail | `Dangle` | the head nods, and that is seen first; the thing goes with it and keeps its form. Only the tail gives: its root is fast, and the weight on its end stays behind, is thrown up, falls past its place and swings out |
| on wheels | `Ride` | a wheel turns by what has rolled under it, so a small one turns faster; a line across it is there only while it turns; the wheels stay on the road, and what is on them hangs back as it sets off and leans forward as it is braked |
| in two hands | `Keys` | a thumb presses one key and holds it a moment, the other thumb the other key twice; the whole tips under each, by how far the key is from its middle, and comes back a little too far |
| under a finger, or in a hand that tips it | `Press` with an `IconLaw` | nothing comes out before the head is half way down, or the pot half tipped; it leaves its mouth by its law, and what is thrown out goes apart in a cone; the vessel of a pump stands |
| on its two ends, loose | `Rattle` | rocks from one end to the other, and neither sinks into what it lies on, which stands |
| in the light, polished | `Shine` | is turned a little and back, and the light runs over its faces as far as it is turned: a narrow band and a broad one, off the upright, cut off at the edge of each face |
| a part on a rail | `Go`, `Pair`, `Knobs`, `Catch` | keeps its rail and stops at its end; where a rail breaks round its knob (`Knobs`: a slider, a caret in a field) each end of it gets as much longer as the knob goes away from it, so the white round the knob stays as wide |
| a part on a hinge | `Hinge`, `Open`, `Snip`, `Fold` | in the plane, or out of it; what comes nearer is seen larger. A leaf that is drawn open is turned on from there, not from shut (`Open` takes both angles), and what it hides is drawn in the picture as a hidden part and seen as far as the leaf has bared it |
| an edge that is fixed | `Stretch`, `Grow`, `Write`, `Draw`, `Mark` | the edge it stands on is there all the time, and a pen goes with the end of its line |
| on an axle, or a ball | `Spin`, `Roll`, `Rotor`, `Globe`, `Facets`, `Swivel`, `Launch`, `Wield`, `Wring`, `Twist`, `Twirl`, `Iris` | goes one way, and ends where it lands on itself; the marks of a ball that rolls away (`Roll`) go over its top and come up from under it, each as wide as it is drawn and as flat as the ball is round there; what is round about an upright axle (`Swivel`) stands in its outline and goes half round, its handles one before it and one behind, both with their ends in its wall, so the one before it crosses its face as one upright line, its mark out over one rim and in over the other; what is rolled once about its own length, whichever way that leans, is as thick as it is from its edge and never nothing: a rocket climbs on its fire (`Launch`), a fin before its hull as the other one is behind it, and a sword is rolled in a hand (`Wield`), so its tip goes round a small ring; `Twist` draws back five degrees first, the rings of `Twirl` slide to and fro, and `Iris` shuts fast and opens slowly, a little past its place, to stop as it stood |
| in a window that looks for something | `Aim` | the window closes on what stands in it, holds it while the beam goes over it from edge to edge, and springs open again |
| not at all: it flows | `Flow` with an `IconLaw` | runs along its own line and comes out of the thing it comes from, never back and never all gone at once |
| not at all: it sends or glows | `Wave`, `Rays`, `Flicker`, `Twinkle`, `Signal`, `Flash`, `Bolt`, `Laid`, `Sound`, `Pulse`, `Rise`, `Blink` | from the source outwards, one after the other; a flame stands on its foot and bends to its tip, more the higher and faster the smaller, each tongue in its own time |

| Who moves it | Drives | What comes after |
| --- | --- | --- |
| nobody, it is a sign | `Sign`, `Quick` | a little too far home, and there |
| a hand | `Hand`, `Flick`, `Leaf`, `Over`, `Swung`, `Rubs`, `Scribbles`, `Stab`, `Button` | what slides stops where it was; what a wrist rolls is drawn back first, goes round in one go and is caught a little past its place; what stands open is opened, pressed a little past its place and let go; a page is turned right over, out of the one wall of the book and into the other; what is swung is taken back first; what is worked to and fro keeps its stroke until it stops |
| a machine | `Motor`, `Axle`, `Beam`, `Buzz` | as fast all the way, and nothing after |
| its own weight | `Weight`, `Latch`, `Blow`, `Stick` | fastest where it hits, and off again by what the thing gives back |
| a spring | `Coil`, `Springs` | in at once and drawn out by hand, or bobbing until it is at rest |
| a push, and then nobody | `Hook`, `Gust` | swings out, each time less, in its own time: 133 ms for a few centimetres, 183 for more than a man |
| air, water, a body | `Air`, `Water`, `Thrust`, `Lungs`, `Heart`, `Wings`, `No` | off at once and slowly home |

What flows keeps one of nine laws: `Falls` (faster and faster until something stops it, the next one forms where it hung), `Pours`, `Drifts`, `Passes` (always as fast), `Climbs` (at once, slower the higher it is, and thinner), `Bursts` (fast out and soon slower), `Throws` (fast up, slow over the crown), `Traces` (as fast all the way, wiping the old line in front of it), `Gleams` (light on a polished thing: not there at rest, drawn along its line and taken in from its start). A line keeps its full pen while it is a line and is never cut in two. A drop keeps its size while it falls.

### Beats

The rhythm was measured frame by frame, at 60 frames a second, on the icon animations of Telegram for macOS. Only timing and technique are taken from there. No drawing, path or animation file of theirs is an input to this set. The walks of the drives live in `icon_drive.pion`, those of what gives (`Sway` to `Shine`) in `icon_give.pion`, everything else in `icon_beat.pion`:

| Beat | Times in ms | For |
| --- | --- | --- |
| `Sign`, `Quick` | 83, 250, 383, 517; crest 167, counter 283, rest 400 | arrows, marks that answer at once |
| `Swung` | gather 150, crest 333, counter 467, rest 600 | what has a body and is swung |
| `Hand`, `Motor` | out 267, shut 533; out 250, held to 383, home 667 | doors, drawers, lids; barriers, arms |
| `Leaf`, `Over` | open 267, past its place 533, rest 700; over in 600, at one pace | doors, flaps and lids that are drawn open; pages |
| `Weight`, `Latch` | up 250, down 417; a weight jumps once by an eighth, to 533 | what is lifted and let go |
| `Blow` | raised 200, down 300 | hammers, axes, knives |
| `Hook`, `Gust` | 3.5 to 4 swings of 133 to 183 | what hangs, what is rooted |
| `icon_axle` | 717 for a whole turn, less for less | wheels, gears, hands |
| `icon_wring` | `icon_axle`, the last end two rows (166) after the first | a band that is twisted half round |
| `icon_quarter_turn` | 67 to 433, cubic (.69, 0, .68, 1) | a plus or a cross |
| `icon_lift`, `icon_write` | 0 to 133, 133 to 350, cubic (.4, 0, .3, 1) | strokes written anew; rows keep 45 % of their length, a single stroke 30 % |
| `icon_next_wisp` | 66 apart | rain, steam, confetti |
| `Sway`, `Flutter` | the loose end 60 after the one that is held; that of a cloth 200, in swings of 150 | leaves, flowers, tails, ribbons; flags |
| `Trail` | the loose end 67 after its root for hairs, 150 in the water, 183 for a tail in the air | brushes, what swims with arms, a kite |
| `Dangle` | the head at 110, 270, 460, home at 620; the weight highest at 327, lowest at 472, at rest at 833 | a cap with a bobble |
| `Ride` | gathers speed to 250, is braked from 417, stands at 833 | whatever has wheels |
| `Keys` | in by 67, held to 117, out by 233; the next one 217 later | what is played with two thumbs |
| `Press` | the drive it names (`Button`, `Motor` for a pot that is tipped); what it lets out leaves half a first step after the hand: 50, 125 | sprays, pumps, a bell on a desk, a teapot |
| `Shine` | turned by 367, held to 433, back at 800 | glasses |
| `icon_flame` | licks of 300 for one as tall as its icon, less by the fourth root of its height, for 750; its tip 0.45 of a lick after its foot | whatever burns |

Parts answer 33 to 100 ms apart, never the whole drawing at once. What was pushed once swings at most three times, each smaller than the last; what is driven or worked by hand keeps its stroke until it stops. Only what has a body goes past its place; strokes and changes of state stop dead. The first and the last frame are the drawing at rest, the pen has its width in every frame, and an act that has begun is played to its end. A thicker pen leaves less white between the parts, so a part that goes a way goes that much less far (`IconTrack::spared`). Nothing that stood clear of its neighbour touches it on the way, except what is meant to: a stamp, a hammer, a letter in its tray.

### Changes of state

A change is made of the parts of both drawings and never fades one into the other. A strike is drawn in 217 ms, is taken off in 183, and what it passes makes room for it as it passes. A mark that is given to a thing (a star, a heart, a bookmark, a pin, a thumb) gets its body: its line grows inwards, everywhere at once, until the hollow is closed, in 200 ms, and it stops dead there; taken back, the hollow opens from its middle in 183. (A plate that grew in the middle of its line was a star in a star.) Play and pause, sun and moon and network take 317 ms, copy 300: a triangle is divided by one line and its halves become the bars, the rays go in before the sun is bitten, the sheet behind is drawn in to its corner on its way under the front one, and a corner of that turns into the tick. Two solid halves are one body for the last seventh of the way together and go on taking their form as one: if they met only at the end, a hair of ground would stand between them for a tenth of a second; much sooner, and the one body has a dent in its sides. The pupil of an eye shuts as the strike runs through it, not before. A line is drawn slowly at first and wiped off fastest at its end, so that no last crumb of it stands about. The rays of the sun grow from their own feet, clear of the disc. A tick is written in 233 ms and leaves in 133. A lock opens in 317 ms and snaps shut in 217. There and back are told separately, and a change that is interrupted runs back the way it came. The clock is linear and each step has an ease of its own.

### Filled icons

In a solid the marks are cuts in one plate. A cut moves exactly as the same part of the line drawing does, and the plate is drawn anew around it in every frame (`a_glyph_cut.pion`), so the eyes of a filled face shut and the hands of a filled clock turn. Only ink can turn pale: where a line would dim, a dot closes. A part of the plate that lies apart, such as an arrow under a cloud, moves as a layer of its own. In the generator a cut that is baked into the plate belongs to the part whose line mark lies in it (`owned` in `icon_quality.py`). The flap of a filled folder and the level of a filled battery cannot be seen and do not move.

### The rest

`loader` and `progress-ring` turn for as long as the work runs. The arrow in a ring (`arrow-up-circle`, `arrow-down-circle` and the others of that name) stands for 283 of its 1000 ms, takes 717 (`icon_axle`) to leave through its ring the way it points, and is followed by the next one from the other side: what has left lies under the line of the ring, and in a solid the rim stays whole. The ring is never empty. What runs round has its ink on its ring: a corner that stands outside swings out of the box. `icon_motion` lists the names that answer to a state or run on. Resident status marks release their clocks when inactive, hidden or under reduced motion. In a window behind another they go on: the work does too. A dormant segmented mark uses the original unsplit geometry to preserve coverage at joins.

The mounted audit takes 203 samples at 240 Hz through the longest script. No icon may keep less than a quarter of its ink in any frame or change by more than a fifth between two of them, and there are no exceptions by name. A script has to land on its drawing to one grey level, every registered action must move and unregistered drawings must remain still.

The review reel hovers one target at a time for 900 ms and leaves 400 ms between targets. Set `INVAR_LIGHT=1` for light, `INVAR_SIZE=24` for actual size and `INVAR_SCALE=1` for single density. `INVAR_CHAPTER` accepts up to nine space-separated names. A resident status runs for three periods, with a final two-second idle interval.

## Reproduction

Run the normal repository gates. For a native release build of desktop_shots, supply its binary and an output directory to the following command. The offline checks require Python, NumPy, OpenCV, Shapely 2 and Pillow. Film export also needs ffmpeg.

```sh
python3 scripts/bench_icons_visual.py --shots "$SHOTS" --out "$OUT" --film --verify
python3 scripts/check_icon_motion.py --shots "$SHOTS" --out "$OUT/motion"
python3 scripts/check_icon_budget.py --base "$BASE" --native arm64_apple --out "$BUDGET"
DESKTOP_BENCH_DECODE=1 "$BENCH" > "$OUT/decode.csv"
DESKTOP_BENCH_RUNS=5 DESKTOP_BENCH_FRAMES=all DESKTOP_BENCH_ONLY=icons_ DESKTOP_BENCH_OUT="$OUT/perf.json" "$BENCH"
python3 scripts/check_icon_frames.py "$OUT/perf.json"
```

The visual audit compares the public view against direct evaluation on the same rasterizer. It checks every variant at 16, 20 and 24 pt. A separate 1× pass samples coverage at the second percentile channel width. If several adjacent samples have that width, use the middle of the first run. The CSV also retains the first sample in scan order, which can fall on a cap. The distance transform uses 24 samples per design unit and requires opposed boundary normals. Unavailable ridges are left blank. For peer comparisons group by frame, outline or solid role, sorted rail types, number of parts and control point count. Compare to the arithmetic mean at identical size and variant, counting each base once. A single-member group has no peer evidence. Bare signs are reported separately. Outlined density limits scale with stroke. Solid area is measured against the convex hull. The audit reports geometric and pixel errors separately.

A convex hull spans intentional air between rays, separate tracks and interrupted frames. These compound drawings have their own rows and retain raw ink fractions. For triangular frames at S1 and S2 the CSV keeps the linear extrapolation alongside a perimeter-based bound for the rim plus the area of any interior mark. The warning frame is a complete 14-unit triangle. Its internal mark has a shorter axis on the heaviest outline and is as thick as beside the usual one. All stroke settings record the same raw clearance measurements. The separate alpha-boundary table includes all samples whose coverage rounds to 128.

Optional local comparisons use numbered slots `INVAR_REF_1_LABEL`, `INVAR_REF_2_LABEL` and per-name environment values. Keep reference adapters and outputs outside the checkout. Only numbers are needed for `--metrics`.

Compare matched names for cold evaluation, warm lookup and first mounted frame separately. The size probe builds identical consumers, measures decimal KB and alternates process launches. Startup CPU and peak resident memory are process measurements, including runtime and loader costs. The 120 KB Wasm budget and unused-process startup guard are independent of the platform-neutral test gate.


### Reading the audit reports

Run `python3 scripts/check_icon_geometry.py "$OUT"` on the native captures. The offline audit is separate from the compiler and unit tests. The command exits with status 1 for any remaining measurement failure, including findings that need visual inspection. Read `blocking` for release failures and `advisory` for visual review. Keep the original measurements and review both columns even when the command succeeds. A pixel mismatch blocks at any size or variant.

- `hero.csv` covers every master at S1.5 / R3 / Outlined at 16, 20 and 24 pt. Broken connections, unintended fragments below two square units and G1 discontinuities block release. A curve meeting a line fails at a turn above 20 degrees or a parallel step above one eighth of a design unit. Intentional dots and declared corners have separate rules.
- `outlined-s2.csv` records heavy-stroke channels. For S2 or R0Sharp, treat tapers at measured welds and extreme acute corners as advisory warnings for visual inspection. High 1× coverage alone cannot identify a broken design. The `gap_policy` column grades the clearance measurement. For example, `block` marks a remaining S2 measurement failure above half coverage, including 128/255. It does not establish that the primary shape has lost a channel. Compare `clearance_p2`, `alpha_1x` and the raw coordinates with `remaining_p2`, `remaining_alpha` and the final coordinates after local exclusions. Inspect holes and independent channels separately. Preserve physical connections in the hero drawing even when a heavier or sharper variant narrows a gap.
- `collisions.csv` compares registered binary masks at 1× and 4×. Overlap above 0.90 is a warning. Exact matches across all six samples block unless declared aliases. The aliases are `more` and `more-horizontal`, `git-pr` and `git-pull-request`, and `check-circle` and `status-done`.

`check_icon_geometry.py` keeps the original result for each test in `raw_*`, plus the adjusted result and the rule used. A solid mark has no stroke ridge. A measured negative stroke within 0.25 of the requested width removes only the samples in that counter from the clearance test. The remaining channels still have to pass. Struck variants compare the uncut hull and the strike separately. Document marks compare normalized ink across sizes within their own typographic cohorts. The lower priority levels register to the three-column frame and baseline of the full scale. The single-wave speaker uses a compact ten-unit frame. Solid marks use the solid density range even in the outline setting.

`python3 scripts/check_icon_similarity.py full-iou.csv ip-review.csv` expects the complete ordered list of names with numeric overlap scores. It preserves the input scores and original classification. The constrained constructions include the 14-unit status and information rings, the clock and history dials, the solid alert disk with its cross counter, and the aligned plus and minus of the difference sign. The script checks the drawing before assigning `spec-primitive`. A raw crossing stays visible even for those primitives. A common construction needs matching keys from at least three independent open libraries. A score more than 0.10 above the largest open-library score requires review when the input also identifies a distinctive private detail in `private_feature`. Unexplained non-generic differences are listed under `feature_pending`. Retain both counts when reporting results.
