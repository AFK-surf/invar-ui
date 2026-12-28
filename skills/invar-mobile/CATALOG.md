# invar-mobile: catalog

The components the library's playground indexes, by Apple's seven HIG component categories, then the building
blocks every screen uses. Each row: the component (its Chinese name, its source file in
`packages/mobile_ui/src/`), how it is called, what it is for and what it is not for. Names and arguments are
held to the source (`scripts/check_doc_names.py`); `…` means more optional arguments exist: open the file, whose
`///|` comment over the component says everything it does, its sizes and its motion.

At larger Dynamic Type, allow room for two lines in a field label, section heading or a card's title and subtitle.
A story or value strip reserves that room across all items. Keep numbers, chips and short tags on one line.

How to read a call: `Name(required~; optional, …)`. The first argument is always the parent `view::View` and is left
out here. `label~ : () -> String` style arguments are functions, followed as they change; most optional arguments
have defaults. Enum arguments can be written whole (`mobile_ui::ButtonKind::Ink`) or leading-dot (`.Ink`).

Every word a component shows or says is such a function, even one that never changes (`title=fn() { "Billing" }`): a
language chosen while the window is up turns them all, and `""` is no word at all, as if it had not been given. An array
of data is one too (`items=fn() { rows.get() }`). A plain `String` is an id, a key or a glyph's name.

What a component says of its own (`Close`, `No results`, what a screen reader hears) comes from one table, English unless
the app says another, once at the root or round a part:

```pion
mobile_ui::provide_words(p, fn() { mobile_ui::Words::zh() })
```

One component's own is its argument: a word (`label`), or its group (`words=fn() { mobile_ui::DateWords::zh() }`). The
library never picks the system's language, nor guesses one from the words it is given.

What a component is for, how it is called and what it measures are Layer A ([SKILL.md](SKILL.md), "Two layers"):
the same in every look. Where a row names a colour ("accent", "grey", "white"), it is that role in the default
look; a product's preset draws the same role in its own colours ([STYLES.md](STYLES.md)). No component here takes a
colour, a radius, a shadow or a spring: the ones that take a look take it by role (`Button`'s `style`, `Surface`'s
`tone`). What a preset's opt-ins turn (a button's shape, lip and weight, a card's line, the accent's own fill, the
tab bar, the canvas's tone) no component takes at all: it is read off the look ([STYLES.md](STYLES.md), "The thirteen
choices").

```pion
///| Both spellings of one call: the function form the library itself is written in, and the tag form.
#render_thread
pub fn MyCatalogCalls(parent : view::View) -> view::View {
  let on = signals::signal(true)
  <mobile_ui::Screen in={parent}>
    <mobile_ui::Button label=>{"Save"} on_press=>{ on.set(!on.get()) } kind={.Ink} size={.M} />
    <mobile_ui::Toggle label=>{"Haptics"} on=>{on.get()} on_change={fn(now : Bool) { on.set(now) }} />
  </mobile_ui::Screen>
}
```

is the same tree as `mobile_ui::Screen(parent, children=fn(root) { let _ = mobile_ui::Button(root, label=fn() { "Save"
}, on_press=fn() { … }, kind=.Ink, size=.M); … })`.

**Before choosing**, ask what the person is doing, then take the first row that fits:

| The person wants to | Use |
|---|---|
| go to a top-level place | `MobileShell` (its `TabBar`: the floating capsule, or the system's docked bar where the look says so) |
| go deeper into one thing | a row that pushes (`NavRow`) onto `NavStack` |
| do a task and come back | `Sheet` |
| choose one of 2-5, all in sight | `Segmented` |
| choose one of up to about 7 | a menu: `MenuRow`, `PopUpButton` |
| choose one of many | `SelectField` + `SelectSheet` |
| choose several | `Chip`s (filters), `CheckRow`s (a list) |
| turn something on or off, at once | `Toggle` / `ToggleRow` |
| act on what is on screen | `Button` (one solid commit), `Toolbar`, `FAB` |
| act on one row or item | `SwipeRow`, `ContextMenuTrigger` |
| confirm something that destroys | `ConfirmationDialog` |
| answer a question that blocks | `Alert` |
| learn what just happened | `ToastOverlay` |
| see a standing condition | `Banner`, `InlineNotice` |
| wait | `Skeleton*` (known shape), `Spinner` (unknown), `ProgressBar` (known length) |

## Content

What a screen shows: words, pictures, people, numbers and charts, messages and records.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Activity Item** 动态条目<br>`m_activity.pion` | `ActivityItem(icon~, text~, meta~; avatar)` | One line of a feed or history: a glyph or small avatar, what happened, when. | Progress through known steps (`Timeline`). |
| **Agenda Day** 日程分组<br>`agenda_row.pion` | `AgendaDay(title~; action, empty, has_cover, children)`<br>with `AgendaRow`, `AgendaDetailHead`, `AgendaStatus` | A schedule grouped by day: each row a cover, a status tag, a title, time and place, who. | Picking a date (`DateSheet`). |
| **Avatar** 头像<br>`a_avatar.pion` | `Avatar(content~; size, tint, badge, ring_by, whole, turn, tint_by)` | A person or a thing by its face: `Initials`, `Glyph`, `Image` or `Face` (a small creature drawn by number), S 24 / M 40 / L 64, an optional corner badge. | A photograph (`Thumbnail`); a bare icon (`Glyph`). |
| **Avatar Stack** 头像组<br>`m_avatar_stack.pion` | `AvatarStack(person~, total~; size, words, summary, on_press)`<br>with `Participant`, `PeopleWords` | Who is in something: up to three faces overlapping, `+N`, one summary line; one target opening the full list. | The full list itself (`PeopleList` on a pushed page). |
| **Branch List** 分支列表<br>`branch_list.pion` | `BranchList(title~, items~; on_title_press, expanded, on_toggle, label, speech)`<br>with `BranchItem`, `BranchTrailing` | A parent and the items branching off it (a task and its subtasks), tied by one quiet line; can fold. | More than one level deep (push a page); a flat list (`ListRow`). |
| **Change Summary** 变更摘要<br>`change_summary.pion` | `ChangeSummary(entries~; title, words, on_edit, edit_label, footer, label)`<br>with `ChangeEntry`, `ChangeValue` | Confirming edits before they are saved: each field its old value quiet over its new one. | Plain details (`SummarySection`). |
| **Cover Grid** 封面网格<br>`m_cover_grid.pion` | `CoverGrid(count~, cell~; columns, gap_x, gap_y)` | Covers or photographs n to a row, scrolling with the page. | A strip scrolling across (`MediaStrip`); a grid with a scroll of its own (never). |
| **Empty State** 空状态<br>`empty.pion` | `EmptyState(icon~, title~; message, action)`<br>with `InlineEmpty` | Nothing here yet: a glyph disc, a title, one line, one secondary action, centred on the canvas. `InlineEmpty` inside a well. | Loading (`Skeleton*`); an error to answer (`Alert`); decoration. |
| **Feature Promo** 功能推介<br>`feature_promo.pion` | `FeaturePromo(top~, stage~, title~, points~, primary~, on_primary~; stage_h, subtitle, secondary, on_secondary, scroll)`<br>with `PromoPoint`, `PromoStage` | What's new: a hero stage, a title, two to four points, a commit and a quieter second, on a page or in a sheet. | Step by step instructions (`Walkthrough`). |
| **Guide Step** 引导步骤<br>`guide_step.pion` | `GuideStep(number~, title~; mark, stage)`<br>with `GuideMark` | One numbered step of a guide, optionally over a stage showing real components. | A state of progress (`Timeline`). |
| **Link Preview** 链接预览<br>`link_preview.pion` | `LinkPreview(title~, host~, on_open~; picture, aspect, side, on_long_press, arrives)` | A link in a conversation as the page it opens: its `og:image`, title and host in a message's bubble. | An attached file (`AttachmentCard`); a page's own card. |
| **Sub Chat** 子会话<br>`sub_chat.pion` | `SubChat(title~, lead~, on_open~; detail, live, trail, lines, screen, aspect, action, on_action)`<br>with `SubChatLine`, `SubChatLead`, `SubChatTrail` | A side conversation live in the one it was opened from: a call, another person asked, a browser. | A phone's run (`RunCard`); the conversation itself. |
| **Line Item** 清单项<br>`line_item.pion` | `LineItem(title~, unit_price~, total_price~, quantity~; variant, thumbnail, on_quantity_change, on_remove, min, max, unavailable, …)`<br>with `LineItemWords` | An order or cart line: thumbnail, title, variant, a quantity stepper, a tabular total, unavailable state. | A ledger (`TransactionRow`). |
| **Markdown Editor** Markdown 编辑器<br>`markdown_editor.pion` | `MarkdownEditor(host~)`<br>with `MarkdownEditorHost`, `MarkdownEditorLayer`, `MarkdownEditorScreen` | A document written block by block with Markdown shortcuts, mentions, drag to move. In paragraphs and quotes, ordinary line endings join the words. A wrap between Chinese or Japanese characters adds no space. Korean keeps a space. A trailing backslash or two spaces make a hard break. The editor saves hard breaks with a backslash. List items in the editor fit on one line. Document offsets (including `DocEdit.caret`, `DocMention.start` and `put_caret`) count UTF-8 bytes. Only the underlying field counts UTF-16 units. An @ can follow Chinese or Japanese text directly. | A short text (`TextArea`); a message (`Composer`). |
| **Markdown Toolbar** Markdown 工具栏<br>`markdown_toolbar.pion` | `MarkdownToolbar(host~; meta, on_image, on_file)`<br>with `MarkdownMeta` | The document editor's floating toolbar over the keyboard. | A screen's actions (`Toolbar`). |
| **Markdown View** Markdown 视图<br>`markdown_view.pion` | `MarkdownView(source~; on_link, copy_text, on_copied, words, decorate)`<br>with `MarkdownWords` | Read headings, lists, quotes, links, tables and code blocks with a copy button. A table wider than the page scrolls across alone; it is read as it is written, a row at a time. Bold, italic and strikethrough marks touch the words they enclose. Spaces keep the stars in `2 * 3 * 4` visible. Underscores in names stay visible, while `(_word_)` puts only the word in italics. | Editing (`MarkdownEditor`); one plain paragraph (`Body`). |
| **Media Strip** 媒体横条<br>`m_media_strip.pion` | `MediaStrip(items~, label~; height, on_press)`<br>with `MediaItem` | Photographs scrolling across, each at its own aspect, the next one cut by the edge. | Paged cards (`SnapCarousel`); a grid (`CoverGrid`). |
| **Message Bubble** 消息气泡<br>`m_message.pion` | `MessageBubble(text~; side, on_long_press, arrives, flight, flight_id)`<br>with `MessageActions` | A conversation: `Mine` in a grey bubble at the end, `Theirs` as plain paragraphs; `on_long_press` hands the bubble to a menu. | Formatted replies (`MarkdownView`); audio (`VoiceBubble`); a notice (`Banner`). |
| **Metric** 指标<br>`m_metric.pion` | `Metric(title~, value~; change, since, up_is_good, said, figure)`<br>with `MetricChange` | One number with its name and how it changed (`Up` / `Down` / `Even`, or `NoCompare`), said whole to a screen reader. | Several numbers choosing a chart (`MetricSelector`); a row of summary figures (`StatStrip`). |
| **Month Bars** 月度柱状图<br>`a_month_bars.pion` | `MonthBars(label~, months~, chosen~, on_choose~; shown, said, scroll, ink)`<br>with `Month`, `MonthValue` | A count for each month, one chosen, scrolling across; no data is a dashed ring, zero a flat mark. | A continuous series (`TrendLine`). |
| **Photo Stack** 照片堆叠<br>`m_photo_stack.pion` | `PhotoStack(photos~, title~; count, count_words, author, author_size, author_tint, on_press)` | An album's cover: the first photo in front, covers behind telling the count, its author on the corner. | One picture (`Thumbnail`). |
| **Promo Screen** 推介屏<br>`promo_screen.pion` | `PromoScreen(title~, children~; text, back, note)` | A small phone screen inside a `PromoStage`, holding real components. The stage grows at large type to keep them in reach. | A real screen. |
| **Share Chart** 占比图<br>`m_share_chart.pion` | `ShareChart(shares~, empty~; kind, selected, on_select, title, shown)`<br>with `Share`, `ShareChartKind` | Parts of a whole as a donut or a segmented bar with one legend; tap a slice or a legend row to select. | A value over time (`TrendLine`); more than a handful of parts (`ShareRows`). |
| **Share Rows** 占比行<br>`m_share_rows.pion` | `ShareRows(shares~, empty~; shown)`<br>with `ShareRow`, `Share` | Where a whole came from: a row each with its bar and per cent, adding up to 100. | A ranking with no whole; a chart to explore (`ShareChart`). |
| **Story Strip** 动态横条<br>`m_story_strip.pion` | `StoryStrip(label~, items~, on_press~; create, active, state)`<br>with `StoryItem`, `StoryState`, `StoryCreate` | Stories across: ringed covers in four states (unread, seen, active, uploading), a leading create entry. | People only (`AvatarStack`). |
| **Summary Section** 汇总区块<br>`change_summary.pion` | `SummarySection(rows~; title, words, on_edit, edit_label, footer, copy_text, on_copied, …)`<br>with `SummaryRow` | A key / value detail list in a grey group, each value copyable, an emphasised total. | Before and after (`ChangeSummary`); settings (the row presets). |
| **Thumbnail** 缩略图<br>`a_thumbnail.pion` | `Thumbnail(source~, size~, label~; radius, ring, rimmed, lifted, on_press)`<br>with `ThumbnailSize`, `Ringed` | A photograph cut to a fixed box (aspect-fill), grey while loading or missing; `rimmed` a hairline round it, `lifted` the float shadow under it (a preview standing on a card). | A person (`Avatar`); a full view (`ImageViewer`). |
| **Timeline** 时间线<br>`m_timeline.pion` | `Timeline(steps~; label, speech)`<br>with `TimelineItem`, `StepState` | Progress of something under way down a rail: `Complete` / `Active` / `Upcoming` / `Failed`. | A history of events (`ActivityItem`); instructions (`GuideStep`). |
| **Transaction Row** 交易行<br>`transaction_row.pion` | `TransactionRow(title~, amount~, lead~; subtitle, sub_amount, kind, state, masked, words, on_press)`<br>with `TransactionGroup`, `TxPrivacyToggle`, `TxLead` | A ledger row: who, what, a tabular amount (income positive), pending and cancelled states, amounts maskable. | A cart or order line (`LineItem`). |
| **Trend Line** 趋势线<br>`a_trend_line.pion` | `TrendLine(values~, label~; compare, start, end, now_label, compare_label, empty, ink, …)`<br>with `TrendStyle` | How one number went over a period: one accent line, an optional compared period, three quiet rules; hold to scrub. | Categories (`MonthBars`, `ShareChart`). Never a filled area, a gradient or a card round it. |
| **Value Mark** 值与图标<br>`m_value_mark.pion` | `ValueMark(value~, mark~)`<br>with `value_mark` | A grey value and the mark after it in a row's end slot. | Rows that already do it (`NavRow(value=)`, `MenuRow`). |
| **Voice Bubble** 语音气泡<br>`voice_bubble.pion` | `VoiceBubble(levels~, duration~, position~, playing~, on_toggle~, on_seek~; rate, on_rate, on_end, side, label, disabled)`<br>with `VoiceSide` | A voice message or short recording: play / pause morphing, a waveform to tap or drag, a rate capsule. | Music or video playback. |
| **Walkthrough** 分步引导<br>`walkthrough.pion` | `Walkthrough(top~, action~, on_action~, children~; action_disabled, scroll)` | A page of guide steps with one commit on its foot. | A what's-new page (`FeaturePromo`). |

## Layout and organization

How a screen is put together: surfaces and separators, rows, groups and lists.

Disclosure, stacked menu and branch list chevrons, the floating action button, the camera controls button and the unit swap icon change state immediately. To animate those turns, opt in at the app root with `mobile_tokens::provide_icon_motion`.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Disclosure Group** 展开分组<br>`disclosure_group.pion` | `DisclosureGroup(title~, open~, on_toggle~, children~; disabled, wrap_title)` | A few settings that belong with their screen, opened and closed in place. | Hierarchy: going deeper is a push. |
| **List Row** 列表行<br>`list.pion` | `ListRow(title~; subtitle, icon, icon_ink, leading, trailing, on_press, disabled, …)`<br>with `GroupHeader`, `GroupRule` | A flat row on the canvas: title, optional second line, a leading glyph or slot, a trailing slot. 48 / 64 tall. | A row in a grey group (`WellRow`); a settings row with a known end (`NavRow`, `ToggleRow`, `MenuRow`, …). |
| **Navigation Row** 导航行<br>`list.pion` | `NavRow(title~, on_push~; value, icon, icon_ink, disabled, title_mark, current, subtitle)`<br>with `PushRow`, `MenuRow`, `LinkRow`, `ValueRow`, `ToggleRow`, `SettingRow`, `CheckRow`, `RadioRow`, `DestructiveRow` | A settings row whose end mark says what a press does: `›` pushes, `⌃⌄` a menu, `↗` leaves, a tick chooses, red destroys. | An end mark that does not match the press (a `›` that opens a sheet). |
| **People List** 成员列表<br>`people_list.pion` | `PeopleList(person~, total~, scroll~, top~, foot~; detail, on_press)`<br>with `Participant` | Everyone an `AvatarStack` stands for, a row each, on a pushed page. | In a sheet. |
| **Pull to Refresh** 下拉刷新<br>`pull_to_refresh.pion` | `PullToRefresh(scroll~, refreshing~, on_refresh~, top~; label)` | A list's refresh by pulling it down past its top. | Content that refreshes by itself; a page that is not a list. |
| **Reorder List** 拖拽排序列表<br>`list_reorder.pion` | `ReorderList(items~, on_move~, label~; icon, badge)`<br>with `reorder_moved` | Rows put in order by their grip or a long press, in a grey group; two may share a title. | Sorting by a rule (a menu). |
| **Section Header** 分区标题<br>`m_section.pion` | `SectionHeader(title~; style, action)`<br>with `SectionFooter`, `SectionAction` | A group's name: `Plain` on the canvas, `Inset` over a well; an optional `+`, link or counter. | A page's title (`NavBar`). |
| **Separator** 分隔线<br>`a_separator.pion` | `Separator(inset, tone, above, below, end, upright, shown)`<br>with `SeparatedGroup`, `SeparatorTone` | The one line between two things: `Rule` on the canvas, `Cut` in a well, `Hair` upright in a chip. | A full-width bar; a line before the first or after the last row. |
| **Snap Carousel** 吸附轮播<br>`snap_carousel.pion` | `SnapCarousel(count~, key~, selected~, on_select~, label~, height~, item~; page_label, align, peek, gap, min_card_w, max_card_w, …)`<br>with `SnapAlign`, `ValueCarousel` | Cards across that snap, the neighbour peeking (no edge fade for a peek of 24pt or less), bounded dots under them. | A photo strip (`MediaStrip`); a pager of tabs' pages (`SwipeTabs`). |
| **Swipe Deck** 滑动卡堆<br>`swipe_deck.pion` | `SwipeDeck(host~, count~, height~, label~, left~, right~, card~)`<br>with `SwipeDeckHost`, `SwipeDeckMark` | Cards decided one at a time, thrown left or right; put buttons beside it that call the host. | Browsing without deciding (`SnapCarousel`). |
| **Split View** 分栏视图<br>`split_view.pion` | `SplitView(selected~, on_select~, sidebar~, detail~, empty~; sidebar_w, wide_at)` | A sidebar and a detail side by side from 700pt wide, one stack below that. | A phone-only screen (`NavStack`). |
| **Surface** 表面<br>`a_surface.pion` | `Surface(kind~, children~; radius, tone, clips, lift, radius_by, shown, fill_by, drawn_by, …)`<br>with `SurfaceKind`, `SurfaceRadius`, `mobile_tokens::SurfaceTone`, `surface`, `surface_corner_by` | A new component's ground: fill, corners, shadow and rim from one table, its role corners drawn in the look (`Theme::corner`). `tone`: `Kind` (its own fill), `Tinted(tone)` (a wash), `Solid(tone)` (the tone's ground, the accent's in `Theme::accent_fill`, every `Label` and `Glyph` in it turned to read on it), `Wash(tone)` (the tone's tint at its head going down into its own fill, as faint as its inks still read: a hero card's glow, the one gradient a surface draws): how an app's own card component stands in the accent, the ink or a state's colour. In a look of crisp edges a `Well` standing on the page keeps the look's one line (`edge_crisp`); one inside another does not. | Pages (they call your card component); a card to decorate content; a raw colour, a border or a gradient of your own (there is no such argument). |
| **Well Group** 分组<br>`list.pion` | `WellGroup(label~, children~)`<br>with `WellRow` | A grey inset group of rows, on a page or in a sheet; lays itself `group_x` in. | A card round arbitrary content; a group inside a group (no boxes in boxes). |
| **Windowed List** 窗口化列表<br>`windowed_list.pion` | `WindowedList(keys~, row~, scroll~; rows, top, foot, head, empty, follows_end, short_at_end, place)`<br>with `WindowedRows` | A long list (hundreds to thousands): a screenful of nodes whatever its length, rows reused by key. | Inside another vertical scroll; a short list (`ScrollColumn`). |

## Menus and actions

What a person does: buttons, menus opened by a press or a hold, quick actions and swipe actions.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Action Strip** 操作条<br>`action_strip.pion` | `ActionStrip(actions~; more, menu, lead, label)`<br>with `StripAction` | A few labelled quick actions as tiles (two to four at best, any number stands), the first in ink, the rest grey, an optional More. | One commit (`Button`); glyph-only tools (`Toolbar`). |
| **Button** 按钮<br>`button.pion` | `Button(label~, on_press~; kind, size, style, icon, trailing_icon, fill, disabled, loading, …)`<br>with `ButtonKind` (`style()`), `ButtonSize`, `mobile_tokens::ButtonStyle` | A capsule action (a rounded key where the look says `MobileButtonShape::Rounded`; on a hard lip it goes down into where the look is `Tactile3D`; its words 700 in a heavier `DisplayWeight`). `Primary` (the commit, the default kind: drawn in the look's `Theme::cta`, the accent's fill unless the preset says ink) or `Ink` (neutral, in every look) for the one commit; `Secondary`, `Tinted`, `Text` for the rest; `Destructive` / `DestructiveFilled` for what destroys. `style=ButtonStyle::new(tone, emphasis)` paints it by role in place of its kind's (`Neutral` / `Ink` / `Accent` / `Danger` / `Positive` / `Warning` x `Solid` / `Tinted` / `Quiet` / `Plain`); its kind still says its size, weight and haptic. | Two solid commits on a screen; navigation (a row); a glyph alone (`IconButton`); an outlined button (there is no such emphasis); an accent solid on a card in the accent's ground. |
| **Context Menu** 上下文菜单<br>`menu.pion` | `ContextMenu(host~)`<br>with `MenuHost` (`show`, `close`), `MenuItem`, `ContextMenuTrigger` | The screen's anchored menu layer: a menu of up to about seven items growing out of the view it is shown from. A choice that cannot be made now: `MenuItem::new(disabled=true)`. | A long or searchable list (`SelectSheet`); a question (`ConfirmationDialog`). |
| **Edit Menu** 编辑菜单<br>`edit_menu.pion` | `EditMenu(host~)`<br>with `EditMenuHost`, `EditAction` | Copy, paste and the like in a capsule over what a finger holds. | A general menu (`ContextMenu`). |
| **Floating Action Button** 悬浮操作按钮<br>`fab.pion` | `FAB(icon~, label~; on_press, kind, extended, hidden, actions, dial, disabled)`<br>with `FabAction`, `FabDial`, `FabKind` | A screen's one main action as a disc over its foot; can extend with words or open a speed dial. `Accent` is the accent's fill (`Theme::accent_fill`: the brand's own colour in a vivid look; also where the preset's commit is in ink). | A shell that already has an action circle; more than one on a screen. |
| **Icon Button** 图标按钮<br>`icon_button.pion` | `IconButton(label~, on_press~; kind, tier, size, glyph, badge, disabled, label_by, …)`<br>with `IconButtonKind`, `RoundTier`, `IconGroup` | A round glyph button: `Regular` 44 in a bar or head, `Compact` 32 in what floats; `IconGroup` joins several in one capsule. Always has a `label`. `kind=Accent` (a sheet's ✓) is drawn in the accent's fill (`Theme::accent_fill`, its glyph `on_accent_fill`). Round in every look: a rounded key and a lip are `Button`'s. | An action that needs words (`Button`); the main action (`FAB`). |
| **Pop-up Button** 弹出按钮<br>`menu_button.pion` | `PopUpButton(host~, label~, options~, chosen~, on_choose~; kind, size, disabled)`<br>with `PullDownButton` | A capsule that chooses one of a few options and shows the choice (`PullDownButton`: a few actions). | Many options (`SelectField`); two or three always in sight (`Segmented`). |
| **Share Sheet** 分享面板<br>`share_sheet.pion` | `ShareSheet(host~, title~, contacts~, on_contact~, quick~, actions~; subtitle, on_closed, presence)`<br>with `ShareContact`, `ShareAction` | Sharing something: people, quick tiles, then the rest of the actions. | A list of unrelated actions. |
| **Slide Action** 滑动确认<br>`slide_action.pion` | `SlideAction(title~, on_confirm~; icon, disabled, label, shimmer, pending)` | A weighty commit confirmed by sliding (pay, send, start). | An everyday commit (`Button`); asking before destroying (`ConfirmationDialog`). |
| **Stacked Menu** 级联菜单<br>`stacked_menu.pion` | `StackedMenu(host~)`<br>with `StackedMenuHost`, `StackedMenuItem` | A menu whose branches open in place as cards over their row. | A flat menu (`ContextMenu`). |
| **Swipe Row** 滑动行<br>`swipe_row.pion` | `SwipeRow(children~; leading, trailing, host, disabled, label, on_open)`<br>with `SwipeHost`, `swipe_action`, `SwipeActionTone` | Actions revealed by swiping a row; one row open at a time. A `SwipeAccent` action is drawn in the accent's fill. | The only way to an action; an action that runs by the swipe alone. |

## Navigation and search

Where a person goes and how they find things: bars, tabs, search and filters.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Filter Bar** 筛选栏<br>`filter_bar.pion` | `FilterBar(field~, items~, active~, on_toggle~, on_clear_all~; on_submit, on_cancel, words, disabled)`<br>with `FilterItem`, `filter_item`, `filter_toggle` | A search field over a row of toggling filter chips with Clear all. | Search alone (`SearchField`); filters alone (`ChipRow`). |
| **Index Bar** 索引栏<br>`index_bar.pion` | `IndexBar(letters~, on_select~; label, disabled)` | A long alphabetical list's section letters at its trailing edge. | A short list. |
| **Navigation Bar** 导航栏<br>`navbar.pion` | `NavBar(title~; subtitle, mode, scrolled, leading, trailing, backdrop, title_mark, …)`<br>with `TitleMode`, `nav_bar_room`, `nav_fold_room`, `EasingEdge` | The top bar: back at the start, the title (`Inline`, or `Large` folding as the page scrolls), up to two buttons or one group at the end. | Actions on what the screen shows (`Toolbar`); a coloured bar or a rule under it. |
| **Page Dots** 分页圆点<br>`a_page_dots.pion` | `PageDots(count~, current~)` | Which page of a few is showing; looks only. | A control to press. |
| **Scope Bar** 搜索范围栏<br>`scope_bar.pion` | `ScopeBar(scopes~, selected~, on_select~, shown~; label, disabled)` | A search's scopes under its field, coming in as the field takes the keyboard. | A general switch (`Segmented`). |
| **Search Field** 搜索框<br>`search.pion` | `SearchField(field~; placeholder, label, on_submit, on_cancel, floating, disabled)` | A grey search field: clear while it holds words, Cancel sliding in on focus; `floating` for a capsule over content. | A field for anything but searching (`TextField`). |
| **Swipe Tabs** 滑动标签页<br>`swipe_tabs.pion` | `SwipeTabs(tabs~, selected~, on_select~, page~; label, scrolls, disabled)` | Tabs inside a screen over pages swiped across one to one. | Top-level places (`TabBar`). |
| **Tab Bar** 标签栏<br>`tabbar.pion` | `TabBar(items~, selected~, on_select~; on_reselect, action, hidden, hidden_way, style, labels)`<br>with `TabItem`, `MobileShell` | Two to five top-level places; use it through `MobileShell`. A floating capsule of glyphs in the library's own look (on a narrow screen its sides come in and then its action circle is a finger's least, `tabbar_fit`, every tab 44 / 48 wide). Where the look says `TabBarStyle::Docked`, the system's bar across the foot: 49 over the home indicator, a rule over it, equal tabs, the chosen in the accent, the action an accent disc in a slot of its own; solid whatever the material. With `tab_labels`, each tab's name (Caption 1) under its glyph in either. `style` / `labels` say it here in place of the look; read once as the bar is made. | Actions; switching views inside one place (`Segmented`, `SwipeTabs`); a bar of your own drawing. |
| **Toolbar** 工具栏<br>`toolbar.pion` | `Toolbar(leading, primary, trailing, more, menu, shown, …)`<br>with `ToolbarItem`, `ToolbarPlace` | Actions on what a screen shows: helpers in floating capsules (3 a side, the surplus under More), one main disc, the rest under More. | Navigation. |

## Presentation

What comes over a screen: sheets, alerts, confirmations, popovers, toasts.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Alert** 警告框<br>`alert.pion` | `Alert(host~)`<br>with `AlertHost` (`show`), `AlertAction`, `AlertField` | One question that must be answered, optionally with a text field; no actions given, one OK; the scrim takes no press. | What can be waved off (`ConfirmationDialog`); routine notices. |
| **Confirmation Dialog** 确认对话框<br>`dialog.pion` | `ConfirmationDialog(host~)`<br>with `DialogHost` (`show`, `close`), `DialogAction` | Confirming what the person just asked for, above all what destroys; ×, the scrim and Back cancel (`on_cancel`). | Information with nothing to decide (`ToastOverlay`, `Banner`). |
| **Dock Window** 停靠窗口<br>`dock_window.pion` | `DockWindow(host~, title~, content~; subtitle, actions, foot, under, back_closes)`<br>with `DockWindowHost` | Something that keeps running while the person goes on (a draft, a player, a task): a whole window or only its head docked on the foot. | A one-off task (`Sheet`). |
| **Image Viewer** 图片查看器<br>`image_viewer.pion` | `ImageViewer(host~, source~, aspect~, label~; zoom_most, on_closed)`<br>with `ImageViewerHost` (`open(from?)`) | A photograph whole over the screen: pinch, double tap, pan, pull down to close, growing out of its thumbnail. | A picture in a list (`Thumbnail`); a strip to browse (`MediaStrip`). |
| **Mood Sheet** 情绪面板<br>`mood_sheet.pion` | `MoodSheet(host~, value~, on_change~; on_end, words, detents, motion, presence, ahead, ahead_idle, …)`<br>with `MoodPoint`, `MoodWords` | The mood pad in a fitted sheet. | The pad in a page (`MoodPad`). |
| **Morph Tray** 变形托盘<br>`morph_tray.pion` | `MorphTray(host~)`<br>with `TrayHost` (`open`, `push`, `back`, `close`), `TrayStep`, `TrayPane`, `FloatingCardHead` | A short flow of steps in one floating card that changes shape and can open out to a whole page. | One step (`ConfirmationDialog`, `Sheet`). |
| **Popover** 弹出框<br>`popover.pion` | `Popover(host~)`<br>with `PopoverHost` (`show`) | A little content in a card beside the control that opened it, an arrow pointing at it. | A list of actions (`ContextMenu`); a task (`Sheet`). |
| **Question Card** 问答卡片<br>`question_card.pion` | `QuestionCard(host~, field~, on_done~; placeholder, on_close)`<br>with `QuestionHost`, `Question` | An agent's questions on a conversation's foot, never modal: numbered answers or one's own. | A blocking question (`Alert`). |
| **Sheet** 底部面板<br>`sheet.pion` | `Sheet(host~, content~; detents, on_closed, on_presence, presence, head, foot, fit, …)`<br>with `SheetHost` (`open(detent~)`, `close`), `SheetHead`, `SheetGroups`, `Detent` | A self-contained task over the screen: `Medium` / `Large` detents, a grabber, a balanced head (× … title … ✓), an optional fixed foot. | Going deeper (push); a yes / no (`ConfirmationDialog`); a few choices (`ContextMenu`). |
| **Toast** 轻提示<br>`toast.pion` | `ToastOverlay(host~)`<br>with `ToastHost` (`show(kind, text)`), `ToastKind` | Telling what just happened, briefly, at the top; one optional action; gone by itself. | A question; an error the person must fix (`Alert`, `InlineNotice`). |
| **Tooltip** 提示<br>`tooltip.pion` | `Tooltip(text~, children~; side, touch_hold, disabled, text_by, group)`<br>with `TooltipSide`, `TipGroup` | A few words about a control under a mouse's pointer (desktop and web hosts). | The only way to learn or reach anything: a finger never hovers. |

## Selection and input

What a person sets or types: fields, switches, choices, sliders, pickers and the composers.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Agent Composer** 智能体输入栏<br>`agent_composer.pion` | `AgentComposer(field~, on_send~; placeholder, attachments, on_remove_attachment, refs, on_remove_ref, modes, mode, …)`<br>with `AgentMode`, `AgentAttachment` | An agent's composer: attachments across its top, references, a mode capsule, send that turns into stop. | Person-to-person chat (`Composer`, `RichComposer`). |
| **Amount Field** 金额输入<br>`amount_field.pion` | `AmountField(field~, title~, units~, unit~, on_unit~, menu~; unit_label, rules, separator, placeholder, note, disabled, on_change, …)`<br>with `AmountUnit`, `AmountRules` | A large number typed with the system's decimal keyboard, its unit in a capsule opening a menu. | A hero amount over a keypad (`AmountDisplay` + `NumberPad`). |
| **Amount Pair** 双向金额换算<br>`amount_pair.pion` | `AmountPair(state~, units~, menu~; words, rules, separator, placeholder, rate, max, clamp_max, …)`<br>with `AmountPairState` | Two amounts converting into each other with a swap, a rate and Max. | One amount (`AmountField`). |
| **Attached Thumbs** 已附缩略图<br>`attached_thumbs.pion` | `AttachedThumbs(items~, on_remove~; hidden, seats)`<br>with `AttachPhoto`, `AttachSeats` | Photographs attached, over a composer's words, each with a remove badge. | Documents (`AttachmentStrip`). |
| **Attachment Card** 附件卡片<br>`attachment_card.pion` | `AttachmentCard(title~, subtitle~, icon~; icon_by, on_remove, on_leave, pops)`<br>with `AttachmentStrip`, `AgentAttachment` | What an agent was given (a document, a folder, a picture) as a small card; a press takes it away. | Photographs in a chat composer (`AttachedThumbs`). |
| **Checkbox** 复选框<br>`m_choice.pion` | `Checkbox(checked~, on_change~, label~; disabled)`<br>with `CheckboxLabel` (`Shown`, `SaidOnly`) | A multiple choice's circle in a list being edited: `Shown(words)` draws its words, `SaidOnly(words)` leaves them to the row it leads. | On / off (`Toggle`); confirming a decision (`ConfirmationDialog`). |
| **Chips** 筛选片<br>`chips.pion` | `Chip(label~, selected~, on_press~; trailing_icon, count, spoken, disabled)`<br>with `ChipRow`, `ChipWrap`, `MetaChip` | Filters and facets: a row of capsules scrolling across, chosen ones floating white. | Exclusive views (`Segmented`); actions (`Button`). |
| **Choice Tiles** 选项卡片<br>`choice_tiles.pion` | `ChoiceTiles(options~, chosen~, on_choose~, label~)`<br>with `ChoiceTile` | Two to four looks side by side (an appearance), the chosen one ringed. | Plain text options (`RadioRow`, `Segmented`). |
| **Color Picker** 取色器<br>`color_picker.pion` | `ColorPicker(host~; words)`<br>with `ColorPickerHost`, `ColorWell` | A colour chosen from a grid or sliders in the floating card; `ColorWell` is its trigger. A ring too close to its ground uses the secondary ink while the disc keeps its colour. | A few fixed colours (swatches in `OptionFormCard`). |
| **Composer** 输入栏<br>`composer.pion` | `Composer(field~, on_add~, on_send~; placeholder, attachments, on_remove, on_voice, menu, add_items, on_add_from, flight)`<br>with `Attachment` | A floating multi-line message input with attachments and send or voice; its `+` can turn into a menu. | An agent (`AgentComposer`); the full messaging kit (`RichComposer`). |
| **Composer Attach Flow** 附件添加流程<br>`composer_attach_flow.pion` | `ComposerAttachFlow(host~, anchors~, photos~, on_attach~, on_take~, on_files~, on_plugins~, on_all~; words, grid_words, viewfinder)`<br>with `AttachHost`, `AttachStep` | What a composer's `+` opens: one card from the `+` into a menu, the camera or the photographs. | Outside a `ComposerCard` / `RichComposer`. |
| **Composer Card** 输入卡片<br>`composer_card.pion` | `ComposerCard(field~, placeholder~, on_add~, on_send~; head_key, head, can_send, on_mic, drawer, anchors, flight)`<br>with `ComposerAnchors` | The base of the messaging kit: a card whose `+` floats beside it and whose head holds an add-on. | A plain message input (`Composer`). |
| **Composer Drawer** 输入抽屉<br>`composer_drawer.pion` | `ComposerDrawer(host~)`<br>with `DrawerHost`, `DrawerPane` | One card in the keyboard's place under a composer, a pane at a time. | A general sheet (`Sheet`). |
| **Composer Plugins** 输入插件浮层<br>`composer_plugins.pion` | `ComposerPluginPopover(host~, items~, anchors~, on_pick~, on_settings~; title)`<br>with `PluginHost`, `PluginItem` | Plugins over a composer, by an `@` or the `+` menu. | A general menu (`ContextMenu`). |
| **Date Sheet** 日期面板<br>`date_sheet.pion` | `DateSheet(host~, value~, on_apply~, today~; mode, words, presets, min_date, max_date, is_disabled, spans_off, …)`<br>with `DatePickMode`, `DatePreset`, `DateWords` | A day or a span picked in a large sheet: quick periods, a month grid, one commit. | A time of day (`TimeSheet`); a start and end with times (`TimeSpanGroup`). |
| **Date Wheel Drawer** 日期滚轮抽屉<br>`date_wheel_drawer.pion` | `DateWheelDrawer(when~, on_change~, today~, now~; words)`<br>with `SendTime` | Day, hour and minute wheels setting when a message is sent, in the drawer. | Picking a date elsewhere (`DateSheet`, `TimeSheet`). |
| **Field Group** 表单字段组<br>`field_group.pion` | `FieldGroup(label~, children~; help, error, refused)` | A field's name over it and its help under it; refused, its error in the help's place. | A group of rows (`WellGroup`). |
| **Inline Camera Card** 内联相机卡片<br>`inline_camera_card.pion` | `InlineCameraCard(on_back~, on_take~, flash~, front~; label, viewfinder)` | A camera in the attach flow's card: shutter, flash, flip. | A camera screen of its own. |
| **Inline Photo Grid** 内联照片网格<br>`inline_photo_grid.pion` | `InlinePhotoGrid(photos~, chosen~, on_back~, on_add~, on_all~; words, away, stands)`<br>with `AttachPhoto` | Photographs to choose from in the attach flow's card, numbered as chosen. | A gallery (`CoverGrid`). |
| **Inspector Card** 样式检查器<br>`inspector_card.pion` | `InspectorCard(host~; words)`<br>with `InspectorHost` | A format inspector on the morphing tray: styles, alignment, pushed steps. | General settings (rows). |
| **Keyboard Accessory** 键盘工具条<br>`keyboard_accessory.pion` | `KeyboardAccessory(field~; sets, on_submit, words)`<br>with `AccessoryItem` | A floating card riding the keyboard: its field over a row of capsules that put their words at the caret. | A toolbar of tools (`Toolbar`). |
| **Media Picker Field** 媒体选择字段<br>`media_picker_field.pion` | `MediaPickerField(title~, items~; max_items, pick_kind, hold, by_path, on_picked, on_pick, on_remove, …)`<br>with `MediaPickerItem`, `MediaUploadState` | Pictures or files added, uploading, failed and retried, removed, reordered; opens the host's picker. | Showing photographs (`CoverGrid`, `MediaStrip`). |
| **Metric Selector** 指标选择器<br>`m_metric_selector.pion` | `MetricSelector(label~, metrics~, chosen~, on_choose~; since, start, end, now_label, compare_label)`<br>with `MetricSeries` | A row of metrics choosing what the one line under it shows. | One metric (`Metric`). |
| **Mood Pad** 情绪板<br>`mood_pad.pion` | `MoodPad(value~, on_change~; on_end, words, motion, show_header)`<br>with `MoodPoint`, `MoodPadMotion` | A continuous two-way value chosen on a pad of dots. | One dimension (`Slider`). |
| **Number Pad** 数字键盘<br>`number_pad.pion` | `NumberPad(on_key~; style, letters, decimal, mark, can_delete, …)`<br>with `NumberKey`, `NumberPadStyle` | A keypad of its own for an amount or a code, under an `AmountDisplay`. | Ordinary numbers (the system's decimal keyboard: `AmountField`). |
| **Option Form Card** 新增选项卡片<br>`option_form_card.pion` | `OptionFormCard(host~; words)`<br>with `OptionFormHost` | Adding one option to a list in the floating card: a name and a colour. | A longer form (`Sheet`). |
| **OTP Field** 验证码输入<br>`otp_field.pion` | `OTPField(field~; length, label, secure, numeric, on_complete, error, disabled)` | A one-time code, a figure a cell; paste spreads; an error rings red and shakes. | A password. |
| **Password Field** 密码输入框<br>`password_field.pion` | `PasswordField(field~, placeholder~; label, strength, strength_of, strength_label, …)` | A password, hidden or shown by its eye, with an optional strength meter. | Any other text. |
| **Poll Draft Card** 投票草稿卡片<br>`poll_draft_card.pion` | `PollDraftCard(draft~, on_close~; label, choice)`<br>with `PollDraft` | A poll being written in a composer's head. | Showing a poll's results. |
| **Range Bar** 时间范围条<br>`m_range_bar.pion` | `RangeBar(options~, chosen~, on_choose~, label~; said)` | A chart's period in one line (`1H 1D 1W 1M 1Y`). | Views of content (`Segmented`). |
| **Range Slider** 区间滑块<br>`range_slider.pion` | `RangeSlider(low~, high~, on_change~, label~; min, max, step, min_gap, low_label, high_label, disabled)` | A range between two thumbs on one track. | One value (`Slider`). |
| **Rating Indicator** 评分<br>`rating_indicator.pion` | `RatingIndicator(value~; on_change, label, count, half, small, disabled)` | A rating in stars, shown or set by a tap or a scrub. | A measured value (`Gauge`). |
| **Reaction Picker** 表情选择器<br>`reaction_picker.pion` | `ReactionPicker(host~; frequent, emojis, words)`<br>with `ReactionPickerHost`, `ReactionItem` | Choosing a reaction from the floating card: search, most used, all. | Text input. |
| **Rich Composer** 富功能输入栏<br>`rich_composer.pion` | `RichComposer(host~, today~, now~, on_send~, on_take~, children~; placeholder, plugins, photos, on_plugin, on_files, on_all, later_words, flight)`<br>with `RichComposerHost`, `ComposerMessage` | The whole messaging composer joined up: attach flow, plugins, send later, poll, sketch, the drawer and the keyboard taking turns. | A plain input (`Composer`); an agent (`AgentComposer`). |
| **Segmented Control** 分段控件<br>`chips.pion` | `Segmented(labels~, selected~, on_select~; label, fill, wraps, disabled, size, names)`<br>with `SegmentedSize` | A small set of views or options of one thing, all in sight, the pill sliding between them (or wrapping onto multiple lines with `wraps=true`). | Filters that combine (`Chip`); top-level places (`TabBar`). |
| **Select Field** 选择字段<br>`select_field.pion` | `SelectField(label~, value~, placeholder~, on_open~; style, leading, lead_by, error, disabled)`<br>with `SelectSheet`, `SelectOption`, `SelectCommit` | One value from many: a field that opens a sheet of radio rows, searchable. | A few options (`MenuRow`, `PopUpButton`). Never a dropdown. |
| **Send Later Pill** 定时发送胶囊<br>`send_later_pill.pion` | `SendLaterPill(when~, today~, on_press~, on_clear~; open, words)`<br>with `SendTime`, `SendLaterWords` | A message to be sent later, shown in a composer's head. | A date chip elsewhere (`MetaChip`). |
| **Sketch Drawer** 手绘抽屉<br>`sketch_drawer.pion` | `SketchDrawer(strokes~, ink~, on_send~; label)`<br>with `SketchPad`, `SketchStroke` | A sketch drawn in the drawer: brush, palette, pad, clear, send. | A drawing canvas screen. |
| **Slider** 滑块<br>`m_slider.pion` | `Slider(value~, on_change~, label~; min, max, step, leading, trailing, disabled)` | A value along a range, set by feel; tap puts, drag is 1:1. | An exact number (`Stepper`, `AmountField`). |
| **Stepper** 步进器<br>`m_stepper.pion` | `Stepper(value~, on_change~, min~, max~, label~; step, decrement_label, increment_label, disabled)` | A small number nudged up and down; a held half repeats. | A wide range (`Slider`); typing a value (`TextField`). |
| **Text Field** 文本输入框<br>`m_field.pion` | `TextField(field~, placeholder~; label, style, leading, clear, secure, keyboard, on_submit, …)`<br>with `FieldStyle`, `TextArea` | Text typed in: `Filled` (a well-grey box, no border) or `InRow` (a row of a grey group). | A border at rest; search (`SearchField`); a code (`OTPField`); a secret (`PasswordField`). |
| **Time Sheet** 时间面板<br>`time_sheet.pion` | `TimeSheet(host~, value~, on_apply~; clock, words, minute_step, min_minutes, presence, on_closed)`<br>with `TimeClock`, `TimeWords` | A time of day on wheels in a fitted sheet. | A date (`DateSheet`). |
| **Time Span Group** 起止时间组<br>`time_span.pion` | `TimeSpanGroup(value~, host~; clock, words, timezone, show_year)`<br>with `TimeSpanSheets`, `TimeSpanHost`, `TimeSpan` | A start and an end, date and time, in a grey group; the end never before the start. | One date (`DateSheet`). |
| **Toggle** 开关<br>`toggle.pion` | `Toggle(label~, on~, on_change~; disabled, description)` | A switch: something on or off, taking effect at once. | A choice among several (`Segmented`, `RadioRow`); something that needs Save. |
| **Token Field** 标记输入框<br>`token_field.pion` | `TokenField(tokens~, on_add~, on_remove~, field~, placeholder~, label~; disabled)` | Names typed into a field, each becoming a chip. | Choosing from a fixed set (`Chip`). |

## Status

What a screen tells of state: progress, badges, marks, tags and notices.

| Component | Call (required~; optional) | Use it for | Not for |
|---|---|---|---|
| **Badge** 徽标<br>`a_badge.pion` | `Badge(kind~; tone, ring_by)`<br>with `BadgeKind`, `badge_corner` | A dot, a count or a word on a corner or inline. | A state label (`Tag`). |
| **Banner** 横幅通知<br>`m_banner.pion` | `Banner(title~; text, tone, action, on_close, raised)`<br>with `NoticeTone` | A notice in the page: a tone glyph, a title, a line, an optional action and a close. | A full-width coloured strip; what just happened (`ToastOverlay`). |
| **Gauge** 仪表<br>`gauge.pion` | `Gauge(value~, label~; min, max, style, tone, format, bounds)`<br>with `GaugeStyle`, `GaugeTone` | A value within a range, as a ring open at its foot or a bar; said as a meter. | Progress (`ProgressBar`); something to set (`Slider`). |
| **Inline Notice** 行内提示<br>`m_banner.pion` | `InlineNotice(text~; tone)` | One sentence beside what it is about: a field's error, a hint. | A notice for the whole page (`Banner`). |
| **Progress Bar** 进度条<br>`a_progress.pion` | `ProgressBar(value~; ink, label)` | How far something has got, along a line. | A value in a range that is not progress (`Gauge`). |
| **Progress Ring** 环形进度<br>`a_progress.pion` | `ProgressRing(value~; size, ink, label)` | Progress in a small square place: an upload's corner. | A measured value (`Gauge`). |
| **Skeleton** 骨架屏<br>`skeleton.pion` | `SkeletonCard(lines, avatar, label)`<br>with `SkeletonLine`, `SkeletonCircle`, `SkeletonRect`, `SkeletonGroup` | Placeholders shaped as the content will be while it loads, breathing in opacity. | Unknown-length work with no shape (`Spinner`). Never a shimmer. |
| **Spinner** 加载指示<br>`a_progress.pion` | `Spinner(size, ink, label)` | Work of unknown length; held still with Reduce Motion. | Known progress (`ProgressBar`, `ProgressRing`); content loading into a known shape (`Skeleton*`). |
| **Status Icon** 状态图标<br>`a_status.pion` | `StatusIcon(status~; size)`<br>with `Status`, `StatusRing`, `SelectionIndicator` | A work item's state as a ring that fills; `StatusRing` the plain ring for dense lists. | Progress of a task running now (`ProgressRing`). |
| **Status Pill** 状态胶囊<br>`m_tag.pion` | `StatusPill(status~, label~)` | A work item's state as a capsule: its icon and its word. | Any other label (`Tag`). |
| **Tag** 标签<br>`m_tag.pion` | `Tag(label~; tone, icon)`<br>with `TagTone` | A short label on a quiet wash: neutral, accent, positive, warning, danger or a hue; an optional glyph or dot. | Something to press (`Chip`); a count (`Badge`). |

## Building blocks outside the index

Every screen uses these; the playground shows them only as part of other entries.

### Screen layout (the only layout a page needs)

| Block | Call | What it does |
|---|---|---|
| Screen | `Screen(children~)`, `screen(v)` | The canvas, as big as its holder. |
| App shell | `MobileShell(tabs~, selected~, on_select~, page~, presence~; action, backdrop)` | Tabs, each on its own kept scroll; the tab bar the look says (the floating capsule, or the docked bar, with or without names: `tab_bar_of(v)`); an optional action (`(icon, label, on_press)`: a circle beside the capsule, an accent disc at the docked bar's end). A page's room under its last row is the shell's (`shell_page_tail`: past the capsule and its soft edge, or past the docked bar). |
| Page stack | `NavStack(nav~, root~, page~)` | Pushed pages over a `nav::NavController[String]`; edge swipe back on iOS, Back on Android. |
| The one scroll | `ScrollColumn(top~, foot~, children~; scroll, gap)` | A screen's single vertical scroll, kept clear of bars by `top` / `foot`. |
| Layer | `ScreenLayer(children~; shown, top, foot)` | A layer over the whole screen between its bars (each tab's bar, a greeting over an empty chat). |
| Side inset | `PageInset(children~; side, above, below, least, centered, most)` | Lays what it holds in from the sides. `InsetSide`: `TextColumn` 20, `Chrome` 16, `WellInset` (`group_x`), `SheetSide`, `Flush`. |
| Padding | `Padded(children~; x, y, top, bottom, centered)` | Padding by steps of the spacing ladder where no role fits. |
| Gaps | `Gap(step~; axis)`, `Spacer(h~)` | A gap of one ladder step; a gap that follows something else (a bar's room). |
| Foot | `FootBar(children~)` | What stands on the screen's foot over what scrolls: a round button beside the one commit. |
| Soft edge | `EasingEdge(height~; top, fade, reach, past, rest, scroll)` | The canvas easing in over what scrolls under a bar or over a foot. Give it the page's `scroll`: it goes with the finger, and glides as rows come and go. |
| Sheet body | `SheetGroups(children~)`, `SheetHead(title~, on_close~; subtitle, confirm, subtitle_lines, subtitle_said)` | A sheet's grey groups one under the other; its balanced head. |

### The look (`mobile_tokens`)

How a subtree's look is said. Pages call none of these: the app's root and its one look file do
([STYLES.md](STYLES.md), "The look file").

| Block | Call | What it does |
|---|---|---|
| The default look | `provide_theme(v, dark)` | `MobilePreset::default()` light or dark, words in Inter. Also what a subtree gets with nothing provided (the system's light or dark). |
| A product's look | `provide_preset(v, preset)` with `preset : () -> MobilePreset` | The subtree's theme (`Theme::from_preset`), its motion's feel, its chrome's material and its icons, followed as the preset changes: switched while up, nothing is laid out (a face and a display weight excepted, once; a tab bar's style is read as its shell is made). |
| A subtree turned | `provide_look(v, f)` with `f : (MobilePreset) -> MobilePreset` | The look round `v` turned by `f` (`p.inverted()`, `p.with_dark(true)`, `p.with_brand(seed)`, `p.with_accent(.Orange)`), followed as the look round it changes. |
| The preset | `MobilePreset::default()`, `warm_editorial()`, `brand_consumer(seed)`, `fintech_crisp()`, `minimal_flat()`, `oled_banking()`, `vivid_money(seed, on?, ink?)`, `playful_tactile(seed, on~)`; `with_accent`, `with_brand`, `with_brand_ink`, `with_tones`, `with_switch_tint`, `with_brand_lip`, `with_neutral`, `with_cta`, `with_roundness`, `with_finish`, `with_feel`, `with_faces(heading~, body~)`, `with_material`, `with_dark`, `inverted()`, `with_fill(fill, on?)`, `with_canvas`, `with_tab_bar(style, labels~)`, `with_docked_tab`, `with_button_shape`, `with_edge`, `with_row_dividers`, `with_icons`, `with_icon_manner(manner)`, `with_display_weight`; `to_pion()` | The one input of a look: `MobileAccent`, a brand seed, `brand_ink`, `BrandTones`, `SwitchTint`, `brand_lip`, `NeutralChroma`, `MobileCta`, `Roundness` (`Sharp` included), `MobileFinish`, `MobileFeel`, `MobileFace` x2, `SurfaceMaterial` (`Frosted` included), `dark`, and the opt-ins `AccentFill` with `brand_on`, `CanvasTone` (`PureWhite` included), `TabBarStyle` with `tab_labels` & `DockedTabSelection` (`InkTint` / `FramedBox`), `MobileButtonShape`, `MobileEdge` (`Subtle` / `Crisp`), `row_dividers`, `DisplayWeight` ([TOKENS.md](TOKENS.md), "Looks"). |
| Reading it | `theme(v)`, `preset_of(v)`, `Theme::corner(r)`, `Theme::pressed(ground)`, `Theme::hovered(ground)` | For atoms, inside a `view::Live::By`. Roles only: `theme(v).cta`, never a value. A solid ground in the accent is `theme(v).accent_fill` under `on_accent_fill`. |
| Reading the opt-ins | `edge_crisp(th)` (a crisp line's width and ink, `(0, 0)` where the look has none), `tactile(th)`, `lip_ink(ground)`, `lip_at(k)`, `key_corner(th, h)`, `display_weight_of(th, style, own)`, `display_commit_weight(th, own)`, `tab_bar_of(v)`, `tabbar_fit(w, n, action, hit)`, `surface_wash(th, tone, base)`, `canvas_toned(base, tone)`, `vivid_on(fill, on)`, `brand_tint_of(accent)` | For atoms and tests. A component of your own gets all of it by building on `Surface` (the line, the wash), `SurfaceRadius::Key(h)` (a key's corner), `pressable_key_lip` (the lip) and `Label` (the weight), never by reading a preset's field. |
| A brand's face | `provide_brand_face(bytes, weight~)` | The app's own font for `MobileFace::Brand`, a call a weight, once, before the first screen. |
| Roles | `ButtonStyle::new(tone, emphasis)`, `Tone`, `Emphasis`, `SurfaceTone` (`Kind`, `Tinted`, `Solid`, `Wash`), `control_paint(th, style, under)`, `tone_fill(th, tone)`, `tone_on_color(th, tone)` | What `Button(style=)` and `Surface(tone=)` take; `control_paint` for a control of your own; `tone_fill` / `tone_on_color` a tone's solid ground as a card draws it and the words on it. |
| Colour arithmetic | `palette(hue, step, dark)`, `palette_alpha`, `grey(l)`, `apca(words, ground)`, `ensure_lc(words, ground, least)`, `on_color(ground)`, `oklch_of`, `from_oklch`, `brand_pair`; `contrast(a, b)` (WCAG 2's ratio, to report) | What the derivation uses; in a test, `apca` proves a look's words read. |

### Text and glyphs

| Block | Call | Notes |
|---|---|---|
| Any text | `Label(text~; style, weight, ink, ink_by, tabular, wrap, max_lines, shrinks, centered, lines, loc, weight_by, mono, trim, lines_by, balance)` | `Lines`: `One`, `Clip`, `Max(n)`, `Wrap`. `Ink`: `Primary`, `Secondary`, `Tertiary`, `Accent`, `Danger`, `Positive`, `Warning`, `WarningText`, `PositiveText`, `Informative`, `Vivid(tone)` (a tone's own colour as given: a large bold figure or a badge, never running words), `OnAccent` (on the accent alone, never on a state's ground), `OnAccentFill` (the words on the accent's solid ground: an accent disc's, a vivid look's brand ink), `OnChosen` (on `Theme::chosen`: a tick, a chosen day's figure), `OnMedia` (white over a picture's scrim), `OnInk`, `Control(style)` (a styled control's words). On a surface in a solid tone the first four turn to read on it (`ink_on`). Titles are set in the look's heading face, the rest in its body face, where a preset says them; `Display`, `LargeTitle` and `Title1` stand in the look's display weight unless `weight` or `weight_by` says one. |
| Titles | `Title(text~; level, ink, lines, weight, tabular, centered)` | `level` 0 LargeTitle, 1 Title1, 2 Title2, 3 Title3; one line unless said. |
| Body text | `Body(text~; ink, lines, compact, weight, tabular, centered)`, `Caption(text~; ink, lines, weight, tabular, centered, trim)`, `Footnote(text~; ink, lines, weight, tabular, centered, mono)` | Wrap unless said; `Body(compact=true)` is Callout. |
| A glyph | `Glyph(name~; size, ink, ink_by, weight, filled, turn, dx, dy, optical, loc)` | `filled` swaps to the filled twin on the same node; `optical=true` inside a disc, square or capsule. |
| A glyph's shapes on a node of your own | `glyph_inked(g, shapes, ink)`, `shapes` a `() -> Array[paint::Shape]` over `glyph_shapes_here(v, name, size, weight)` (made once, `.eval()` in it), `eye_toggle_shapes`, … | Its ink, with the paler body of a look in two tones kept: a tint of your own fills that body in. How far its ink stands off its box: `glyph_clear(name, size, weight; style)`. |

### Rows

`Row(title~; subtitle, leading, trailing, density, ink, on_press, role, disabled, title_mark, current)` is every row of the library. `Leading`: `NoLead`, `Glyph(name, ink)`, `Avatar`, `Status`, `Selection`.
`Trailing`: `NoTrail`, `Value`, `Push`, `PushValue`, `PushCustom`, `Menu`, `External`, `Check`, `CheckCustom`,
`Toggle`, `Badge`, `Danger`, `Handle`, `Grip`, `Custom`. `RowDensity`: `Plain`, `Setting`, `Well`. The end says what a
press does and is checked as the row is made: `Push` / `Menu` / `External` / `Check` / `Danger` need `on_press`;
`Toggle` / `Grip` refuse it. A value that does not fit moves below the words. Marks then align with the first line.
An avatar keeps its place beside the first two lines. When the system scale times the nearest `provide_type_scale`
exceeds 1, the title, subtitle and a value below them can each take a second line. Prefer the presets:

| Preset | Call |
|---|---|
| pushes a page | `NavRow(title~, on_push~; value, icon, icon_ink, disabled, title_mark, current, subtitle)` (`PushRow` is the same) |
| opens a menu | `MenuRow(title~, value~, on_open~; icon, icon_ink, disabled, title_mark, subtitle)` (`on_open` is handed the row to grow the menu from) |
| leaves the app | `LinkRow(title~, on_open~; icon, disabled)` |
| shows a value | `ValueRow(title~, value~; icon, disabled)` |
| a switch | `ToggleRow(title~, on~, on_change~; subtitle, icon, disabled)`, or `SettingRow(title~, control~; subtitle, icon, disabled)` for another control |
| one of several | `RadioRow(title~, selected~, on_select~; subtitle, icon, disabled, lead_by, title_mark, trailing_mark)` |
| several of several | `CheckRow(title~, checked~, on_press~; subtitle, icon, disabled)`, `LeadingCheckRow(title~, checked~; subtitle, on_toggle, check_label, value, trailing, push, …)` |
| destroys | `DestructiveRow(title~, on_press~; icon, disabled)` |
| in a grey group | `WellRow(title~; icon, badge, trailing, on_press, disabled)` inside `WellGroup(label~, children~)` |

### Pressing

`Pressable(label~, on_press~, children~; feel, hit, haptic, disabled, role, value, selected, capsule, description)` is the only way a control gets press feedback, a target, a name and a haptic. `PressFeel`: `Sink`,
`RowWash`, `Wash(kind)`, `Ink`, `None`. `Haptic`: `None`, `Select`, `Tap`, `Rigid`, `Impact`, `Confirm`, `Reject`.
Helpers on a node you hold: `pressable`, `pressable_extend(v, visual~, wide~)`,
`pressable_sink_of(by~; scale, still)` (`still`: where it holds, the face does not shrink: a tactile key),
`pressable_wash(face, by~, feel~)`, `pressable_key_lip(face, by~, ground)` (a tactile look's hard lip under `face`
and its way down into it; nothing in any other look), `pressable_hold(v, f)`, `pressable_held(by)`,
`pressable_presented_rect(v)`.

### Overlay hosts

An overlay is two things: a host you keep and call, and its layer built once, after the screen's content.
If the layer goes away during dismissal, the host finishes closing then and delivers its close callback once.
An open menu or popover closes with its layer. An open dialog, sheet, drawer or tray can be mounted again with the same host.

| Layer (build once) | Host | Call to show |
|---|---|---|
| `ContextMenu(root, host~)` | `MenuHost::new()` | `show(from, items, long_press~, align_to?)`, `close()` |
| `Sheet(root, host~, content~, …)` | `SheetHost::new()` | `open(detent~)`, `close()`, `is_open()` |
| `ConfirmationDialog(root, host~)` | `DialogHost::new()` | `show(title~, message~, actions~, cancel_label~, icon?, on_cancel?)` (`false`: one is up already, nothing of this one is told), `close()` (a cancel), `is_open()` |
| `Alert(root, host~)` | `AlertHost::new()` | `show(title~, message~, actions~, field?, icon?)` |
| `ToastOverlay(root, host~)` | `ToastHost::new()` | `show(kind, text, ms~, detail~, action?)`, `hide()` |
| `Popover(root, host~)` | `PopoverHost::new()` | `show(from~, label~, width~, content~)` |
| `EditMenu(root, host~)` | `EditMenuHost::new()` | `show(from~, actions~, long_press~)` |
| `StackedMenu(root, host~)` | `StackedMenuHost::new()` | `open(from, items)`, `push(label)`, `pop()` |
| `MorphTray(root, host~)` | `TrayHost::new()` | `open(first)`, `push(step)`, `back()`, `close()` |
| `DockWindow(root, host~, …)` | `DockWindowHost::new()` | `open()`, `minimize()`, `expand()`, `close()`, `toggle()` |
| `ImageViewer(root, host~, …)` | `ImageViewerHost::new()` | `open(from?, from_radius~)`, `close()` |
| `ColorPicker(root, host~)` | `ColorPickerHost::new()` | `show(color~, on_change~, title~)` (or a `ColorWell`) |
| `QuestionCard(root, host~, …)` | `QuestionHost::new()` | `ask(questions)`, `go(i)`, `close()` |
| `ComposerDrawer(root, host~)` | `DrawerHost::new()` | `open(pane)`, `toggle(pane)`, `close()` |

`SheetPresence::new()` is shared by a `MobileShell` and every sheet over it, so a sheet sinks the tab bar while it is
up. The system's Back closes the topmost first: alert, confirmation, edit menu / menu / popover, sheet, a speed dial,
a split view's detail, a pushed page, then the first tab.

### Generic primitives added after the playground's index

Present on `main`, not in every older pin: `Waterfall(phases~, label~; summary, said)` (a multi-phase timing breakdown), `CodeBox(text~; placeholder, max_lines, on_copy)` (a compact
monospace block with copy), `WellJoin(label~)` (a logic connector between two wells), `StatStrip(items~, label~)` (2-4 summary figures),
`LeadingCheckRow(title~, checked~; subtitle, on_toggle, check_label, value, trailing, …)`,
`QrCode(matrix~; size_pt, radius, label)` (a code to scan from an `(n, cells)` matrix of dark modules: white paper and black modules in light and in dark, a neutral placeholder while `n` is 0),
`PairingCode(label~, code~; peer, hint, kind, radius)` (a device-pairing or verification code on a card: a label, who it is for, the code wide-tracked in tabular monospace, a hint),
`RunCard(title~, line~, source~, on_open~)` (one run of an agent in a conversation: a rimmed, lifted preview of what it sees, its title over one line of what it does now),
`RunStage(frames~, at~, shot~, caption~, tap~, running~, on_close~, on_stop~; glow)` in a `RunStageHost(opened~, children~; about)` (the opened run, always dark: the screen the agent sees as a card over a blurred copy of it, a mark where it pressed, a segment a frame, its words and its stop on the foot, a glow along the edge while it works; the one view that blurs at rest, by design).
Its atoms: `RunScreen(source~)`, `BackdropBlur(source~)`, `EdgeGlow(shown~)`, `TapMark(at~)`, `FrameSegments(count~, at~; label)`, `StopDisc(label~, on_press~)`.
If a symbol is missing at your pin, raise the pin; do not rebuild it locally.

### Atoms you may meet

For authoring components, not pages: `Surface(kind~, children~; radius, tone, clips, lift, radius_by, shown, …)` (`SurfaceRadius`: `Auto`, `Capsule`, `Half(h)` for round ends said by a height, `Key(h)` for a button's ground (round ends, or the look's rounded key), `KeyStep(h, by)` (a key's corner so far further out), `R(r)`, `Concentric(outer, inset)`, `Step`, `StepIn`, `Keep`; a role corner on a node you hold is `surface_corner_by(v, r)`, never a static `.radius`), `Separator(inset, tone, above, below, …)`, `Accessory(kind~)`, `Grabber`, `Scrim(on_dismiss~, shown_at~, moving_at~; slide, till, …)`,
`Mark(kind~, fill~)`, `PriorityIcon(priority~)`, `SelectionIndicator(selected~, style~)`, `StatusRing(status~)`, `Wheel(label~, count~, item~, value~, on_change~; spoken, min_index, tail, side)`, `Ringed(r~,
children~)`, and their lower-case forms that style a node you already hold (`surface`, `separator`, `accessory`,
`badge_corner`, `spinner`, `progress_bar`, `progress_ring`, `grabber`, `mark`, `scrim`). Helpers every layer uses:
`said_group(v, label)`, `gives_way(v)`, `hit_of(v)`.
