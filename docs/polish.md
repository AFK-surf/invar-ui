# Going on with the look and the motion

For whoever takes up how the two libraries and their site look and move, person or agent. The rules are in
[AGENTS.md](../AGENTS.md) and the two it names ([Desktop](../packages/desktop_ui/AGENTS.md),
[Mobile](../packages/mobile_ui/AGENTS.md)) and are not said again here.

Keep the lists true. What is done goes out of them in the commit that does it; what is found goes in, with where it is and
how it is seen.

## See it first

```sh
. packages/playground/pion-env.sh      # the compiler CI builds with, as $PIONC; Linux and macOS
export PG_SHOTS=/tmp/after             # where the pictures go

# a page at rest; every page of a library (the phone's, `#/components/`); every frame of a press
PG_AT="#/desktop/question-card" $PIONC run packages/playground_window
PG_AT="#/components/*?pg=dark,de,1.3" PG_SIZE=390x844 $PIONC run packages/playground_window
PG_AT="#/desktop/question-card" PG_DO="tap =Both;wait 600" PG_FILM=1 $PIONC run packages/playground_window
```

What it takes is in [the Playground's README](../packages/playground/README.md). What stands under a stage comes into a
picture of `PG_SIZE=1280x1700`. The steps of `PG_DO` are those of Invar's `ui::Tester::drive`: `tap`, `tapxy X Y` for what bears
no words, `type`, `key`, `drag`, `resize W H`, `wait`, and what else that function takes. Invar's sources lie under
`~/.cache/pion/git/`, in a folder named by the pin of `pion.toml`. What no page comes to is a scene in `packages/desktop_shots`
or `mobile_shots`: `DESKTOP_SHOTS_ONLY=<suite> $PIONC run packages/desktop_shots` draws one suite of its `main.pion` into
`shots_out/`.

Draw the before first, or in a worktree of the commit you start from (`git worktree add ../before HEAD`). Same size, same
data, or it is no comparison. A picture is named by its address alone, so each tree and each size has a `PG_SHOTS` of its own.
The same code draws the same file, so `cmp` says what did not change. On Linux a video comes out as a black field and the code
on the Colors page as boxes: nothing to compare there. Some letters there also come out a level lighter or darker by which
pages the same run drew before: what is held side by side on Linux is drawn one page a run.

Look at the picture itself, not at the code that should have made it. A film is read frame by frame
(`ffmpeg -i x.mp4 f%03d.png`), above all the first frame after the press and the last three. A run is held to what a test is:
where something steps, goes back or lies over words it stops, says what and how far, and leaves no picture.

At rest:

- What is read down a column starts on one line: words under words, whatever stands before them.
- What is nested stands evenly in what holds it, and corners inside corners share their middle.
- Nothing nearly touches and nothing is nearly in line. It does or it does not.
- Quiet is not faint: a caption is read, a hairline is seen, in both looks.
- No word is cut, in six languages, where there is room to say it shorter.

On the way:

- Nothing is there or gone in one frame, and nothing steps: what stands round a change goes with it.
- No words over words, and no edge through a word that is still read.
- Only what changed moves. What is as it was stands still.
- Pressed again half way it goes on from where it is drawn.

## One round

1. **Take one thing**: what you were asked for, else the first of [What is open](#what-is-open) that nobody is on.
2. **See it** first, as a picture or a film. What cannot be seen, nor put into a failing test, is no fault: its line goes.
3. **Find its root.** Who else has it? What do they share? Is there a way for it already ([below](#one-need-one-way), or in
   AGENTS.md under Code)? The layer it is said in is where it is mended.
4. **Write the test that is red**, beside the component, in the plainest scene that shows it. One that held the fault, and
   passed, is turned in the same commit.
5. **Mend it there**, and take out what stood in for it elsewhere. If the change adds more ways of doing a thing than it
   removes, think again. Before what is drawn by hand gives way to the shared one, compare what each follows: its ink, its icon
   library, its size.
6. **See it again**: the page itself, then every page of the library where what changed is shared (a minute), in the dark, at
   390 pt, in German, with letters at 1.3.
7. **Check it** ([below](#check-it)), and have it read by somebody who did not make it. Alone, read it once more from the top
   yourself, and say that nobody else has.
8. **Commit it**: one root a commit, its test and its docs with it, the title saying what is so now.

Several at once work each in a clone of their own, on files the others leave alone; what all share (`m_reshape.pion`,
`m_rows_way.pion`, `base.pion`) is one's alone at a time. What each found goes to one place, and one of them puts it together and
runs it whole.

## How a change is judged

1. **The eye before the rule.** What reads as one thing stands as one. A ring's figure and the words under it are in its
   middle together: the figure was once centred alone, by the book, and it was plainly wrong. So were the letters of faces
   that lie over one another, moved to the middle of what is left to see of each: a letter stands in the middle of its disc.
   Where a guide and the picture part, the picture holds.
2. **One thing to a page.** A stage shows its component as it is used, once. A second specimen whose purpose is not plain at
   a glance goes; a state is come to by the component's own controls.
3. **The ground by case.** What draws a surface of its own stands on the quiet grey; what is fills, words or lines, on the
   canvas. One row a component, in `packages/playground/src/stage_ground.pion`, held by its test.
4. **The root, once.** A fault seen in one component is looked for in what it shares: a token, an atom, the reshape, Invar. Two
   components of one library mended alike by hand are mended in the wrong place. The two libraries share no code: what both
   have is mended in both, in one commit, each with its test.
5. **Every part earns its place.** What no test turns red without is taken out. No new public name where one there will do,
   no mechanism for one caller, no gate for one case. What is said of each component stands in a table by its id, held by a test.
6. **The edges come with it**, by the shared way and with a test: nothing, one, a thousand; zero, below zero, no number, nine
   digits; the longest language and the shortest; 320 pt wide; letters at 1.3 and 2; right to left; dark; on glass and on a
   card in a tone; Reduce Motion; two changes before a frame; a change while its page is put away; the component held smaller than
   it is laid out.
7. **New is not better.** Two pictures alike in size and data, unnamed and shuffled, to readers who do not know which is
   which. What the old one wins is taken back or made anew. Agents will do for readers, but they are not people: say which
   they were.

Much of this comes from the [`stageshow`](https://github.com/benjitaylor/skills) guide.

## One need, one way

| What is wanted | The way | Not |
|---|---|---|
| a part opens, closes or is another height, and what stands round it makes room | Desktop `reshape_turns`, `reshape_for`, a line `reshape_line`, what is there but folded `reshape_hides`; Mobile `reshape_go` | a height on a spring of its own, `motion::moves_for`, a `CardMorph` for a card in a page (`AgentComposer`, `ComposerCard` and `SectionTransition` on the phone still) |
| a control as wide as its words | Desktop `reshape_worded`; Mobile `reshape_go` with its glyphs, as in `button.pion` | a width on a spring |
| rows come and go | `rows_way_each`, in both | `each` alone (`ModelRouter` still) or with a fade |
| words turn into others in one place | `words_turn`; Desktop a line by itself `words_turning` | two texts faded over one another |
| a figure changes | its digits roll: `FigureLabel`, `figure_roll` | words that turn |
| a size that fits its room, and moves as something is typed | what fits is read live, and only how far it still is from that goes on a way, as in `amount_display.pion` | a way sent to the size itself, which knows of no other room |
| what is made only as it is first asked for, and kept | `base_made_once(v, when, build)` for what `v` holds, `base_kept(make)` for anything else; whether a thing has held yet `base_ever(when)`; in both | a flag or an `Option` beside it |
| whether it stood anywhere before the change | `base_stood(v)` | `was_placed()`, which is true of a page switched away and kept |
| what a chart or a figure ends on | the box's own edge: `control_flush` for a control, nothing for a chart | a margin that takes back a component's padding |
| the chevron of a head that opens in place | Desktop `glyph_ends`; Mobile `accessory_turned` | a `Glyph(turn=)` left in its bare square |
| what a phone's page keeps at its sides | `page_side(v)` | `page_x` written again |
| a page of the site opened anew | `St::stage_fresh` in `packages/playground/src/state.pion` | its signals set one by one |

## Within a frame

A display at 240 Hz gives a frame 4.167 ms. In it go what a finger, a key or a word that came does to the app and the frame that
shows it, and the worst frame of a motion counts, not the middle one. The benches ([Check it](#check-it)) say it of each phase:
its longest frame, and on the Desktop how many a run went past that (`>budget/run`).

- **A frame costs what is seen and what changed, never what there is.** The lines in sight alone are made
  (`rows_near`); an answer that goes on is read on from its last paragraph; a query looks through words read once; rows
  are ordered by the shared sort (`arr_sort_by`), never by a loop of one's own. Ask of each loop how long it is for ten thousand.
- **What opens makes what its first frame shows.** What shows the pointer, a press or a key's focus is bound as the first of them
  comes (`pressable_later`), a band as a range first runs through a day. What is put off is there on the frame it is asked for, or
  it is not put off.
- **What moves changes where it is drawn, not what it is**: a shift, a fade, a turn. A frame of a motion that lays out, shapes
  words or cuts a shape anew says why.
- **A test says the law, never the time**: nodes made, comparisons asked, words shaped, for ten of a thing beside a thousand.
- **A profile before a cause.** `valgrind --tool=callgrind` counts instructions, much the same whatever else the machine does.
  Milliseconds are compared on a quiet machine alone: several runs of each, the least of each frame.
- The first use of a size or weight of letters costs its own, once: the second opening shows what the component costs.
- `Select` and `Command` make the entries in sight. A menu makes all of its own: past some dozens it is one of the two.

## Check it

| What | How | About |
|---|---|---|
| one component | `$PIONC test -p desktop_ui --filter "<words of its tests>"` | seconds |
| a library | `$PIONC test -p mobile_ui` | 1 min |
| a page of the site, or what a page shows | `$PIONC test packages/playground --only-pkg --filter audit72` | 1 min |
| all gates, on Linux; one side of them alone | `bash scripts/gates.sh`; with `--scope desktop`, `mobile` or `playground` | 2 min |
| the site's own tests, which the gates run on macOS alone | `$PIONC test packages/playground --only-pkg` | 1½ min |
| every frame drawn whole | `INVAR_LOOKS_EVERY=1 bash scripts/gates.sh` | 4 min |
| what a frame costs, in a release build | `DESKTOP_BENCH_OUT=now.json $PIONC run --release packages/desktop_bench` (`MOBILE_BENCH_OUT`, `mobile_bench`), here and in a worktree of `main`; the two side by side: `python3 packages/desktop_bench/report.py now.json --compare before.json` | 2 min each |

All of it in the shell that has read `pion-env.sh`. The times are for four cores with nothing else to do: shared with others,
several times that, and the first build adds to it. What Pion does not say by itself:

- `pionc test` says nothing till it has ended: `--events <file>` tells as it goes. `--filter` is taken many times.
- `$PIONC fmt --check` ends well on a file that does not parse (`is`, a word of the language, for an argument's name). Compile too.
- `View::padding` is left, top, right, bottom; `padding_logical` is top, end, bottom, start.
- A test says what it saw with `abort(...)`; what it prints is not shown.
- A test of a component's page looks on its stage, `within=t.get(view::Role::Group, label="Stage")`: a card under it may say the
  same words.
- What the Tester refuses is most often a true fault: words over words, sizes or gaps that go back, a page laid out over and
  over in one moment. What it can be told to let by is for a scene, never for a component.

## What is open

Each was seen; none is only suspected. The first list is worth the most: one mend clears several components.

### Shared roots

- **A finger is told in the window's points.** Held at another scale (a phone drawn small on a page), what reads how far a
  finger went takes it for its own points: a swipe row, a slide action, an index bar, a swipe deck, swiped tabs, a mood
  pad; on the Desktop a clip timeline (at half size its ruler pressed at 23 s goes to 10.9), a list put in another order, and
  by reading a board, a switch and a side drawer. The root is Invar's `view::Drag`, which could tell it in the points of the
  node it is on. What works it out by `drawn_scale` goes then: the share chart, the voice message, `SlideMark`, the phone's slider,
  switch and tab bar.
- **Rows that stay jump, on the Desktop.** `rows_way_each` (`m_rows_way.pion`) gives a way to what comes and goes alone. In
  another order, or with as many others in their place, the rows that stay are at their new places in one frame; in another
  order and another number they pass through one another (a `PromptHistory` sorted otherwise). The phone's go from place to
  place, but in another order they too are there at once.
- **A glyph after words that turn lies over them.** The chevron of `Button(trailing_icon=)`, `MenuButton` and `ModelPicker`
  goes to its new place over the words still leaving. It belongs in `reshape_worded`: behind their end till they are gone.
- **Words that turn in the change that puts a row in elsewhere.** The rows that were there are drawn over the new one for some
  100 ms (a button's, a toggle's or a change's tag's words). Two ways set out at one moment, and the later goes by the
  earlier. One mend was tried and refused by the Tester.
- **Too many told of one write.** Past 64 readers a Tester stops: a `CommentThread` of eight told anew.
- **A row said in points where words grow.** A `BillingSchedule`'s lanes at letters of 2, "Thought for 3s" in an answer at 1.5.
  The way is `row_grown`.

### Desktop

- `BarChart` draws a value below zero out of its plot, over the names under it. It wants an axis at zero.
- `OptionFormCard` knows its choices by their place: two that change at once trade their words.
- `ModelRouter`'s names step sideways as the widest kind comes or goes, and a new row is there in one frame; grouped inspector
  sections step as one does.
- A `Tag`'s own words do not turn, and what stands beside it steps.
- A wizard of four named steps runs past its end at 300 pt. A `Pagination` in a card of 240 pt fits in none of its forms.
- A tooltip's card stays where its point stood when the points change under a pointer that stays.
- A `StatCard` in 120 pt loses the figure of its change, and a long unit is cut through a letter.
- Room not said once: a card's action stands 10 pt from its top and 16 from its side; words in a `WellRow` stand 12 pt in and
  in a `Card` 16; the × of a promo 2 pt under its title's middle.
- Three rows put in ahead of one that stays, in the frame something over the list opens as well, are seen at up to half
  their ink under it for four frames: `rows_way_waits` goes by the list's own spring, and the two changes go on the slower.
- A paragraph of an answer with an ideograph in it is one run, shaped whole again at each word that comes (`a_answer.pion`), and
  so is the rest of one past a bracket or a quotation mark that nothing closes (the second of „so“ opens one): what a word costs
  grows with the paragraph.

### Mobile

- As the words or the last attachment of an `AgentComposer` go, what it held and the page over it are at their end in one
  frame, behind a card still on its way: its `CardMorph` moves the card alone.
- Letters at 1.6 and 2: the seven figures in the middle of a `ShareChart` are cut, and at 320 pt its names have no room. At
  320 pt the hex figure of a `ColorPicker` runs out of its field.
- A list changed on a page put away, that brought back before a frame is drawn and a list under it changed: the first is at its
  end in one frame, and what stands under it goes there apart from it, over it or with a gap between.
- A list over a `SectionTransition` taken off the page as it grows, the section changing with it: what follows the section is at
  its place at once and the section goes on, its last pane over it.
- Two changes told before one frame, a quicker one in a card (a `TokenField` taking a line more), then a slower one under it (a
  `DisclosureGroup` opening): the card's foot goes with the slower and what the card holds with the quicker, its last line up
  to 19 pt too low in it.
- An item put into a `BranchList` where another is taken out, over one that came last less than 100 ms before: the line beside
  the one going is still fading in, paler than it is further down.
- Words changed again within 300 ms, with those just told already seen, are there at once, however long (`m_words_turn.pion`). The
  Desktop's turn again unless they take the room of those coming.
- An `AmountPair` whose figure stands on two lines moves 10 pt in one frame as the two trade; an open menu of units fades where
  it stood.
- An `AgendaRow` whose place comes together with its tag has the place at its own at once and what stands under the row on its
  way there: up to 15 pt over one another for its first frames, with nothing else changed.
- A part told of its change on a quicker spring than that of a list over it, in the same frame, comes to its height before what
  stands under it makes way: the room under an `AgendaRow` whose tag comes goes from 30 pt to 20 and back.
- A list and a `DisclosureGroup` in a box of its own under it, set one after the other in one frame but not in one `batch`: the
  card's foot leaves what stands under it, by up to 10 pt, and comes back. In one `batch` they go together.
- In a code block in the dark key words read `Lc` 57.9 and numbers 59.5, under the 60 of words (`md_editor.pion`).
- The button back to the newest (`fab.pion`) goes down behind the composer, and shows again under it for some 60 ms.
- `MessageBubble` has no failed, no retry, no run of several from one person, and does not say whose words they are to a screen
  reader.
- In `packages/mobile_pages` a draft of six lines grows over the last message, the Activity page loads in another shape than
  what comes, and the list of chats is cut square over the tab bar.

### The site

- Cards that show a stand-in drawn for them and not the component: Alert, Confirmation Dialog, Context Menu, Date Sheet, Time
  Sheet, Composer Drawer, Dock Window, Mood Sheet, Option Form Card, the dots of Color Picker.
- At 390 pt words are cut on Direction Provider, Data Table, Kanban Board, Change Summary and Prompt Library. At 320, and in
  windows from 1201 to 1270, some lines on the phone library's cards (Month Bars, Mood Sheet). In German at letters of 1.3,
  nearly all of those lines, and in the sidebar the longest names, a section's with the count beside it.
- Words in English on a German, Japanese, Korean or Spanish page: those of many demos with no row in `i18n_words.pion`, all of
  the phone library's own, and what some twenty phone demos call a control to a screen reader. A short test over the sources
  would hold them. One key with two meanings is told by one word: "Save" beside a download mark is "Merken" in German.
- What a page says and does not do: Spinner is "in three sizes" and takes any; Button offers five of its seven kinds and three
  of its four sizes; Context Menu says press and hold, and opens by a plain press on a button. Email Draft is filed under
  "Code and diffs".
- Markdown View's card shows its table no wider than the heading over it, the last column out of sight.
- A stage sets the whole of what it shows in its middle, so a switch over a specimen moves under the hand that pressed it, half
  as far as the specimen grows: Data List 56 pt, Metric Card 23, Form 22, Inline Diff 20.
- The phone's top bar cuts a long component's name: it stands in the middle between one button and two.
- A `DataTable` that scrolls cuts its last row hard at the foot of its card.
- On Snap Carousel's card the next card is cut square 22 pt short of the stage's side; on its page it runs to it.
- A mouse does not swipe Swipe Tabs where it is put down on words, nor Snap Carousel at all. How it should is to be settled first.
- The palette does not find a component by the line on its card. Tried as plain keywords it answers "date" with 92 for 37.
- From Icons or Colors to a component by the palette the controls in the bar step 82 pt: those pages have no Glass in theirs.

### Not looked at yet

- Any real device. All of it was drawn by the offscreen renderer on Linux and macOS: no iOS, Android or browser, no hand on a
  glass, no eye on a 120 Hz screen.
- People. Every blind reading so far was by agents.
- Motion in the looks past the default ones, and in high contrast.

## Left as it is, on purpose

- In a stack of faces each lies over the end of the letter before it: that letter stays in the middle of its own disc.
- A capsule with a glyph has less room at the glyph's end than at the words' (`capsule_sides`).
- A cover grid's rows stand further apart than its columns: a caption belongs to its picture.
- The light that runs over "Slide to unlock" and "Slide to confirm".
- Copy is wider than Edit beside it: it keeps the room of "Copied".
- The phone's skeleton has uneven sides: its bars stand where the real card's lines do, so nothing moves as it loads.
- The Desktop's pill tabs stand with the pill's edge on the column; the plain ones with their words.
- The strength of a password is said at the field's end, and its bars keep their width.
- The home walls end in the middle of a card: it is a picture's edge.
- A sheet's or an alert's page opens on the one button that brings it.
- Each person on a Kanban board has a colour of their own, in the dark too.
- `figure_roll` is written once in each library, as the two share no code. `figure_follow_ms` (90) is not
  `words_turn_rest_ms` (300): a figure under a hand is not a word.
- Code pressed on a narrow page of long code moves what is under the stage: it is read whole there.

## In Invar itself

A fault whose root is in Invar is mended there, never worked round here twice. What is mended there is taken away here once
the pin holds it. One is mended by half: `was_placed()` is false of what is laid out nowhere, and true still of a page
switched away and kept (`switch_kept`), so `base_stood` stays in both libraries.

The home page's lead can be evened (`balance`): Invar evens words in pieces, and cuts no word for it.

Not mended yet, there: a finger told in the window's points (above); `Scroll::spring_to` to an end that still grows;
`max_width(within=true)` pays no heed to its own margins; code in a line read right to left is not kept apart; a password's dots
stand 1.5 pt under the middle.

## Landing it

- **Open a pull request only when you are asked to.** Go on on one branch until it is merged, and take `main` in often: a
  conflict settled by hand, and the whole suite after it.
- **A commit has a person as its author and no trailer**: `python3 scripts/check_hygiene.py --commits origin/main` refuses the
  rest, and `gates.sh --commits` with it, so the Linux check of a pull request runs no test while an agent's commits are in it.
  They are written again before it lands: on a new branch from `main`, `git merge --squash`, then `git commit --author` with
  the name and the `users.noreply.github.com` address of the person who asked for it. `main` takes a pull request as one commit
  in any case.
- **Pictures** of what changed to the eye, before and after, go into the pull request, never into the repository.
- **macOS.** The gates there run the Playground's tests natively. From Linux say that it has not been done.
