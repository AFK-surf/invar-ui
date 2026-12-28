# Pages: the frame, a page, its groups, settings

Read the starter's page nearest to yours first:

| In the starter | What it shows |
|---|---|
| `Shell` | the frame: whose app it is, the places, the person at its foot; folded where a page needs the room |
| `OverviewPage` | an overview: what stands now, what waits for one, and what became of the weeks one chooses, in one screen |
| `ListPage`, `KitPage` | a list, and the thing chosen beside it: what it is set to, its text, what became of it; in a narrow window in the list's place, with a way back |
| `ProfilePage`, `NoticesPage`, `MembersPage`, `GeneralPage` | settings |

A new place in the app: a line in `shell_places`, one in `shell_page`, a file for its page.

**A page is a `Page`.** It scrolls, stands in the middle and keeps its room; its title and its one main act (`actions=`) stand at its head. Where one works
on it or looks it over by a choice at its head, `head_stays=true` keeps it in sight; `StayingHead`, with a way back in it. Its `width` says what it holds:

| `width=` | For |
|---|---|
| `.Settings` | settings, a form |
| `.Reading` | one thing and what belongs to it, running text |
| `.Wide` | an overview, cards, two parts side by side |
| `.EdgeToEdge`, `fills=true` | what scrolls by itself: a long list, a table of thousands, a board |

**What stands on it goes by what one does there.** Work laid out as settings is long and all boxes:

| The page | Its parts |
|---|---|
| settings: changed once a year, each explained | a `Section` a group, its small title over it. All in one is a row by itself: a `Field` round a control, an `Item`, a `WellRow` for the rest. People, invoices, keys, many of a kind: a `Table` in it, a column for each fact, `.Compact`: `MembersPage` |
| an overview: read every morning | a card a part, its title in it: `ChartContainer`, round a chart or a `Table(outdent=true)`; cards share rows, and what matters shows with nothing scrolled |
| one thing: worked on all day | no boxes: a `PropertyList` of `Field`s, each value pressed to change it; its text; a `Title(level=4)` over what became of it, which the store writes where it makes the change |
| a list or a table one works in | it fills the page: `guide lists` |

**Copying text.** Call `desktop_ui::words_read(column)` once per page. Notices, `DataList` and `MarkdownView` do this already. Keep the text intact in `decorate`.

**An overview answers "what do I do now?"** Three or four figures one would act on, then the things that wait, each a press away from being done, and a chart whose shape says what
a number cannot. No greeting, no doors to other places.

- **What one chooses at its head changes every part but what is of now.** A figure of a span says what it was in the span before, as long as itself; a rise and a fall have
  their colours in a table too: `Changed`.
- **Rows stand by what one compares**, the largest first; what is called recent, the newest first, with the time for today: `when_words`. What is cut short has a way to the rest.
- Two parts share a row at one height: `overview_beside`. An amount in words is written as the charts write it: `figure_text(x, figure_format(prefix="$"))`.

**A number says the same wherever it stands.** One beside a place in the sidebar is how many its page lists as it opens; any other says of what: "2 late". Each is counted by one
function of the store, and who is only invited is no member in any: `Store::standing`.

## Settings

| Not this | But this |
|---|---|
| a "Save" for what can hold at once | it holds as it is changed; a name as its field is left: `KeptInput` |
| a picture, and "Change picture" beside it | `ImageWell`, and the line beside it says that one presses it |
| what one came to see, a plan and its price, as grey words at a row's end | first and largest on its page: a `StatCard`, or a `Card` with its act |
| an address one types over | the address as words, "Change email", and a dialog that checks the new one: `ask_email` |
| three lists of switches for one set of notices | one table: a row for what is told, a column for how: `NoticesPage` |
| a role in a menu, among acts | a role is a value one chooses: a `Select` on the row |
| a red "Remove" on every person | last in the menu at the end of their row, and done at once, with Undo: `member_row` |
| "Delete" among the rest | a group of its own at the foot, and the name typed out: `ask_end` |
| a line of explanation under every label | only where the label leaves a question open |

What must be checked together, an address, has its Save: a `Form(on_submit=, footer=)` in the `Section`; the button is its last row.

## Every state, with nothing changed in the code

The starter's `sample_server` answers as it is told to by a step: `ui.py see "appsaid my_app.server fails; tap =Equipment"`, your package's own name before the dot. It knows `fails`, `never` (what shows while
one waits), `empty` and `many`, two thousand. Said later in a run, it is the saving that fails: `"tap =Members; appsaid my_app.server fails; …"`. Keep that in your own, and give the sample its longest names.
