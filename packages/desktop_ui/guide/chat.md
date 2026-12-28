# A conversation with an agent

What was said is a list of turns in the store; the page shows it and keeps no words of its own. The conversation below stands in a page that gives it a height to scroll in:
`desktop_ui::Page(v, title=fn() { "Assistant" }, width=.Reading, fills=true, children=fn(column) { … })`.

Use `MarkdownView` with `decorate` to turn a reference in an answer into a link. Split the runs at its edges and keep their text and metrics. The pointer and keyboard follow the marked words.

```pion
///| How far an agent's answer is.
#derive(Eq)
pub enum TurnState {
  Thinking
  Writing
  Done
  Failed
}

///| One turn. Its `id` stays the same while its words still come.
#derive(Eq)
pub struct Turn {
  id : String
  mine : Bool
  text : String
  state : TurnState
}

///| The last answer as far as it has come: called for each piece the server sends, ten times a second at most.
pub fn answer_is(turns : signals::Signal[Array[Turn]], text : String, state : TurnState) -> Unit {
  let all = turns.untracked().copy()
  let at = all.length() - 1
  all[at] = Turn::{ ..all[at], text, state }
  turns.set(all)
}

///| The conversation over the box one writes in. `field` lives in the store, so that a draft is still there on coming back.
pub fn AgentChat(page : view::View, field~ : ui::Field, turns~ : () -> Array[Turn], on_send~ : (String) -> Unit, on_stop~ : () -> Unit, on_retry~ : () -> Unit) -> Unit {
  let list = desktop_ui::MessageScrollerHost::new()
  // (kept by their id: words that come change the one answer they belong to)
  let all = page.keyed_by(turns, fn(t) { t.id })
  page.switch_by(fn() { all.keys().is_empty() }, fn(room, nothing) {
    room.fill()
    if nothing {
      room.justify(.Middle)
      desktop_ui::EmptyState(room, glyph=invar_icons::message_circle(), title=fn() { "Ask about your equipment" }, description=fn() { "Who has it, what is late, what to buy next." })
      return
    }
    desktop_ui::MessageScroller(room, host=list, keys=fn() { all.keys() }, row=fn(slot, id, enters) {
      guard all.peek(id) is Some(was) else { return }
      let turn = fn() { all.get(id).unwrap_or(was) }
      if was.mine { desktop_ui::Message(slot, role=.User, text=fn() { turn().text }, enters~) } else { agent_answer(slot, turn, on_retry) }
    })
  })
  let is_running = fn() {
    let now = turns()
    now.length() > 0 && (match now[now.length() - 1].state { Thinking | Writing => true; _ => false })
  }
  desktop_ui::ChatComposer(page, field~, placeholder=fn() { "Ask anything" }, running=is_running, on_stop~, on_send=fn(said) {
    on_send(said)
    list.to_end()
  })
}

///| An answer: that it is at work, its words as they come, then what one can do with them.
fn agent_answer(slot : view::View, turn : () -> Turn, on_retry : () -> Unit) -> Unit {
  slot.gap(desktop_tokens::sp_12)
  slot.show(fn() { turn().state is Thinking }, at_once=true, contents=true, fn(v) { desktop_ui::ThinkingLoader(v) })
  // (what agents write is Markdown; `AiAnswer` shows plain words)
  desktop_ui::MarkdownView(slot, source=fn() { turn().text })
  slot.show(fn() { turn().state is Done }, at_once=true, contents=true, fn(v) {
    desktop_ui::MessageActions(v, on_copy=fn() { ui::clipboard_set(turn().text) })
  })
  slot.show(fn() { turn().state is Failed }, at_once=true, contents=true, fn(v) {
    desktop_ui::Alert(
      v,
      tone=.Danger,
      title=fn() { "The answer broke off" },
      description=fn() { "Check your connection, then try again." },
      actions=[desktop_ui::NoticeAction::new(fn() { "Try again" }, on_retry)],
    )
  })
}
```

What these do by themselves:

- The conversation opens at its end and stays there while words come. Scrolled up, it stays where it is, and shows a button to the newest.
- Return sends, Shift and Return begins a line, the box empties itself; its button stops while an answer comes. What was written so far then stays, as `Done`.
- What one said oneself has a bubble; an answer has none, and no face.

Where the work asks for it: `ReasoningSummary` (what it thought, folded), `QuestionCard` (it asks back), `CitedAnswer` (where it has it from), `ChatMarker` (a day, "new"),
`AgentComposer` (ways to go about it, "Plan" and "Build"), `ModelPicker`. Several conversations are a list at the side: `guide lists`. Between people `ChatBubble` has the tail, `RichComposer` the `@`.
A tool it called, a step of its work: a `Collapsible` that ends in its state (`trailing=` an `AgentStateTag`, `value=` the same in words) and holds a `CodeBlock` of what came back; steps of a step
stand in it.
