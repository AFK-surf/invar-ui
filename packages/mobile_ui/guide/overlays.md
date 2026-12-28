# What opens over a page

| It is for | Component | What closes it |
|---|---|---|
| a task that ends: something added, changed, picked | `Sheet` | its ×, its answer, a pull down, a press beside it, Back |
| what can be done with a thing; one of a few | `ContextMenu` | a choice, a press beside it, Back |
| a yes, before something is lost for good | `ConfirmationDialog` | its answer; its ×, a press beside it and Back mean no |
| one word asked for; what has to be answered | `Alert` | an answer; Back is its "Cancel" (`style=.AlertCancel`) |
| a few words or controls beside what they are for | `Popover` | a press beside it, Back |
| what was done, with Undo | `ToastOverlay` | its time, a push toward its edge |

What one goes into and comes back from is none of these: a page on the stack (`guide pages`).

**Where it stands.** Once each, last in the app, its host in the store: any page opens it (`app.menu.show`, `app.ask.show`, `app.alert.show`, `app.toast.show`). The later lies over the
earlier, and Back closes the last first: so the sheets, then menu, question, alert, and the toasts at the end, as in `AccountPages`.

**What the library does by itself.** It comes and goes, follows the finger, keeps clear of the keyboard and the edges, scrolls what is too tall, stays as wide as a phone in a wide window, and
is read out as the one thing there is. So no `over`, no shade, no height of your own. A sheet's height you choose: `detents=[.Large]` for a form, `fit=fn() { true }` for a few rows,
nothing said for what one also reads half open.

**Undo, or ask?** What can be brought back is done at once and told with Undo: `Store::remove`. What cannot, or touches other people, is asked first, and the question says what goes:
`me_ask`. What was typed in a sheet that is swept away is still there, and asked about: `LoanSheet`; or it stays: `closes=` on a `Sheet` or a `NavPage` is asked on every way out, `false` keeps it.

**Words.** The title is the act or the question; the answer repeats its verb, "Delete", never "OK" or "Yes". In a menu, seven at most; what deletes stands last, red, under a rule. A
toast says what was done in one line and is gone in seconds: what one has to know stays in the page (`Banner`, the field).

```pion
///| A folder in a list. Touched and held it offers what else can be done with it, as "…" on its own page does.
pub fn FolderRow(v : view::View, menu~ : mobile_ui::MenuHost, alert~ : mobile_ui::AlertHost, ask~ : mobile_ui::DialogHost, move_to~ : mobile_ui::SheetHost, name~ : signals::Signal[String], on_open~ : () -> Unit, on_delete~ : () -> Unit) -> Unit {
  mobile_ui::ContextMenuTrigger(v, host=menu, label=fn() { name.get() }, items=fn() {
    [
      mobile_ui::MenuItem::new("Rename", icon=invar_icons::edit(), on_press=fn() { folder_rename(alert, name) }),
      mobile_ui::MenuItem::new("Move", icon=invar_icons::folder(), on_press=fn() { move_to.open() }),
      mobile_ui::MenuItem::new("Delete", icon=invar_icons::trash(), destructive=true, section=true, on_press=fn() {
        // (it takes all that is in it along, and nothing brings that back: so it asks)
        ask.show(title=fn() { "Delete “\{name.get()}”?" }, message=fn() { "The notes in it go too." }, actions=fn() { [mobile_ui::DialogAction::new("Delete", destructive=true, on_press=on_delete)] }) |> ignore
      }),
    ]
  }, children=fn(v) {
    mobile_ui::Row(v, title=fn() { name.get() }, leading=.Glyph(invar_icons::folder(), .Secondary), trailing=.Push, on_press=on_open)
  })
}

///| One word asked for. While there is none, Rename is off.
fn folder_rename(alert : mobile_ui::AlertHost, name : signals::Signal[String]) -> Unit {
  let typed = ui::Field::new(text=name.untracked())
  alert.show(title=fn() { "Rename" }, field=mobile_ui::AlertField::new(typed, placeholder=fn() { "Name" }), actions=fn() {
    [
      mobile_ui::AlertAction::new("Cancel", style=.AlertCancel, on_press=fn() { () }),
      mobile_ui::AlertAction::new("Rename", preferred=true, disabled=fn() { typed.text().trim() == "" }, on_press=fn() { name.set(typed.text().trim()) }),
    ]
  })
}

///| Where to: a sheet as tall as its rows. A press is the answer, so it needs no ✓; the toast has the way back.
pub fn MoveSheet(v : view::View, move_to~ : mobile_ui::SheetHost, toast~ : mobile_ui::ToastHost, places~ : Array[String], place~ : signals::Signal[String]) -> Unit {
  mobile_ui::Sheet(v, host=move_to, fit=fn() { true }, head=fn(head) { mobile_ui::SheetHead(head, title=fn() { "Move to" }, on_close=fn() { move_to.close() }) }, content=fn(sheet) {
    mobile_ui::SheetGroups(sheet, children=fn(groups) {
      mobile_ui::WellGroup(groups, label=fn() { "Places" }, children=fn(rows) {
        for to in places {
          mobile_ui::Row(rows, title=fn() { to }, density=.Well, trailing=.Check(fn() { place.get() == to }), on_press=fn() {
            let was = place.untracked()
            place.set(to)
            move_to.close()
            toast.show(.Success, fn() { "Moved to \{to}" }, action=(fn() { "Undo" }, fn() { place.set(was) }))
          })
        }
      })
    })
  })
}
```
