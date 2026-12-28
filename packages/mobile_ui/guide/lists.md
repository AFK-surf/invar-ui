# Lists

| What is listed | Take |
|---|---|
| things of one kind, each opened by a press | a `Row` each, on the page itself: `LoanRow` in the starter |
| settings, facts, a few places to go | rows of a `WellGroup`: `SettingsPage`, `LoanPage` |
| what one ticks off, or picks several of | `LeadingCheckRow`: below |
| what happened, by time | `ActivityItem`; money in and out `TransactionRow`; a day's plans `AgendaDay` |
| pictures one looks for by eye | `CoverGrid`; a few in passing `MediaStrip` |
| an order one gives by hand | `ReorderList` |
| messages, read from the newest | `guide chat` |
| many kinds of things, gone to by the kind | `SectionList` |

**The row** shows a name, a picture if it helps, a short description and one value. A long value moves below the description.
The marks then line up with the title. A face stays beside the first two lines. When the system or app makes the type larger,
the name, description and value below them can each use a second line.
Keep extra facts on the item's page instead of joining them with dots.
Put urgent or overdue items first. Name each group for what its items share.

## What the starter's list does

Take `OutPage` as it is and write your own row and groups.

- **`keys`** says what is shown, in which order: the search (`search_for(typed)`: each word of it, wherever it stands), the filter and the groups are all in that one place, and only keys come out
  of it. `sorted_by_name` sorts names as they are read, 9 before 10.
- **Five faces**: the list; on its way (as rows will stand) and did not come (with a way to ask again), both by `NoLoans`; nothing there yet (says what will stand here, and offers to add the
  first); nothing found (says for what and with whom, and the search stays). Each to be seen: `see "appsaid start_phone.server many; until Book 1"`, and `empty`, `never`, `fails`.
- **Pulled down it asks again** (`Store::ask_for_loans`): what is there stays while it does, and also when it fails; then a toast says so.
- **A swipe is a short cut** (`out_row`): the thing's own page has the same as a button, for a swipe is not to be seen. Two acts at the most.
- What is taken away is gone at once, and the toast brings it back: `Store::remove`. The server is told that one thing (`Change`), never the whole list; what it does not keep comes back, and a
  toast says so with "Try again".
- **In a wide window** the row whose page stands beside the list shows it: `current=` in `LoanRow`, asked of `Tab::beside`.

## Many rows

A `for` and an `each` make every row, seen or not: some tens at the most. An `each` of more than fifty stops `see` and a test (UNVIRTUALIZED_SCROLL_EACH); a `for` stops nothing, and is only slow to
open. `WindowedList` makes those in sight, for ten or ten thousand; it is the page's scroller, so it never stands in another. Its row is handed `key()` and is that key's alone: what it keeps goes as it leaves sight, so what is to stay is the app's, by key. Read the thing by `v.keyed_by`, never by going through the list: else
each row is told of every change, and it stops with FAN_OUT.

## What one ticks off

```pion
import "collections"
import "mobile_ui"
import "signals"
import "view"

#derive(Eq)
pub struct Item {
  id : String
  name : String
  is_done : Bool
}

///| Straight in a `NavPage(scrolls=false)`, whose bars it keeps clear of by itself. `items` lives in the store.
pub fn TickList(v : view::View, items : signals::Signal[Array[Item]], on_open~ : (String) -> Unit) -> Unit {
  let by_id = v.keyed_by(fn() { items.get() }, fn(it) { it.id })
  // What was done when the page opened stands last. What is ticked off now stays where it is, under the finger, till the next time.
  let was_done = collections::arr_map(collections::arr_filter(items.untracked(), fn(it) { it.is_done }), fn(it) { it.id })
  let keys = v.memo(fn() -> Array[String] {
    let ids = collections::arr_map(items.get(), fn(it) { it.id })
    let shown = collections::arr_filter(ids, fn(id) { !was_done.contains(id) })
    shown.extend(collections::arr_filter(ids, fn(id) { was_done.contains(id) }))
    shown
  })
  let turn = fn(id : String) {
    items.set(collections::arr_map(items.untracked(), fn(it) { if it.id == id { Item::{ ..it, is_done: !it.is_done } } else { it } }))
  }
  mobile_ui::WindowedList(v, keys~, row=fn(row, key) {
    let it = fn() { by_id.get(key()).unwrap_or(Item::{ id: "", name: "", is_done: false }) }
    // (two presses on a row, here alone: the ring ticks it off, its words open it)
    mobile_ui::LeadingCheckRow(row, title=fn() { it().name }, checked=fn() { it().is_done }, on_toggle=fn() { turn(signals::untracked(key)) }, on_press=fn() { on_open(signals::untracked(key)) })
  }, empty=fn(v) {
    mobile_ui::EmptyState(v, icon=invar_icons::list_check(), title=fn() { "Nothing to do" }, message=fn() { "What you add stands here until it is done." })
  })
}
```

Several at once (delete, move): the same rows after "Select" in the bar, which then says "Done"; the acts stand in a `Toolbar` at the page's foot, off while nothing is picked.
