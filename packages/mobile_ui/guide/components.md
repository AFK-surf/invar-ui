# Which component for which need

`look NAME …` prints how each is called, `look --for "words"` searches all of this page. First what nearly every app is made of, then the rest by
its subject. Is nothing here for it? `guide theme` makes a part of your own. (There is no map and no video player.)

| You have | Take |
|---|---|
| a row | it opens a page: `NavRow`; a menu: `MenuRow`; it is on or off: `ToggleRow`; it only tells: `ValueRow`; a thing with a face, or a line under its name: `Row` |
| things that belong together | settings, facts, fields: their rows in a `WellGroup`, a `SectionHeader` over it; things of one kind: `Row`s on the page itself, a part of them under `SectionHeader(style=.Prominent)` |
| one of several | two to four short words: `Segmented`; up to seven or so: `MenuRow`; more: `SelectField` with its `SelectSheet`. Any number of them: `Chip`s, `CheckRow`s |
| on or off | it holds at once: `ToggleRow`; it is done, and ticked off: `LeadingCheckRow` |
| a number | typed: `TextField` with the number keys; one more or one less: `Stepper`; felt more than read: `Slider` |
| other views | a place in the app: `TabBar`; one step deeper: a page on the `NavStack`; another face of the same thing: `Segmented` |
| something to ask | a task: `Sheet`; "are you sure?", where there is no Undo: `ConfirmationDialog`; one word, or what has to be answered: `Alert` |
| several acts | behind "…": `MenuIconButton`; a touch and hold: `ContextMenuTrigger`; behind a word: `PullDownButton`; on a row: `SwipeRow`, and once more on the thing's own page |
| something to say | it is done: `ToastOverlay`; it stands till it is dealt with: `Banner`; it is about one field or one line: `InlineNotice`; nobody looks at the app: the system's own, at the end of this page |
| nothing to show | none yet, none found, it did not come: `EmptyState`; on its way: `SkeletonGroup`, in a small place `Spinner` |
| a figure | alone: `Metric`; two to four side by side: `StatStrip`; within a range: `Gauge`; work under way: `ProgressBar` |
| a word in a colour | the state of a thing: `Tag`; a count or a dot on something: `Badge`; what one presses: `Chip` |

## Pages, and the way between them

| Component | For | Not for |
|---|---|---|
| **`NavPage`** | A whole page: its title and buttons in a bar, what scrolls under it, what stands on its foot; Back, where it was pushed. Pushed with something on its foot, the tab bar goes away for it. `picture=`: one from edge to edge under its bar. One long list or `SwipeTabs` in it: `scrolls=false`. | A part of a page (`Surface`, a loop). |
| **`NavStack`** | Pages pushed over one another, taken back by the edge and by Android's Back; in a wide window in two panes, where asked to. | A task that ends (`Sheet`). |
| **`TabBar`** `TabPage` | The app's two to five places, each a glyph and its name (`with_tab_bar(.Floating, labels=true)`: without, a glyph has to be guessed), and what each shows: `MobileShell` joins them. | Acts (a bar's buttons); faces of one thing (`Segmented`). |
| **`WindowedList`** | One long list, of ten rows or ten thousand; a chat, which keeps to its end. | A few rows on a page (a loop); a place within another scroller. |
| **`SectionList`** | One long list in parts, the parts' names at its side or over it: a press goes to a part, and the one on screen is marked. A shop's goods by category, a menu, a manual. | Names A to Z (`IndexBar`); other things under each name (`SwipeTabs`). |
| **`NavBar`** | The bar alone, over a page you put together yourself. | Acts on what the page shows (`Toolbar`). |
| **`ScrollColumn`** | What scrolls, on such a page. | `NavPage`, which has it; a long list (`WindowedList`). |
| **`WellGroup`** | Rows that belong together on one grey ground: settings, facts, fields. | Things of one kind (`Row`s on the page); a group within a group. |
| **`SectionHeader`** `SectionFooter` | The name over a group, a +, "See all", count or compact inline `Segmented` switch (`SectionAction::Segmented`) at its end; what is to be known under it. `.Inset` over a `WellGroup`, `.Prominent` over a part of a page of things (a shelf, a day, "Reviews"). | A page's title (`NavPage`). |
| **`PageInset`** | One thing alone, kept off the page's sides: words, a button, a field; with `most`, text no wider than one reads well. | Rows, groups and strips: they keep off by themselves. |
| **`Gap`** | The room between two parts of a page. | Rows of one group. |
| **`PageGround`** | A tint or a glow behind a page, from side to side; behind each tab's in `MobileShell(backdrop=)`. | A card's own ground (`Surface`). |

## Rows

| Component | For | Not for |
|---|---|---|
| **`Row`** | A name with a face or glyph, a description or a value. A long value moves below the words. At larger type the title and details can wrap. | A setting (the rows below). |
| **`NavRow`** | Ends in ›: it opens a page. | What opens a sheet or a menu. |
| **`MenuRow`** | Ends in ⌃⌄: a menu of a few choices, the chosen one shown. | Two to four short words (`Segmented`); many (`SelectField`). |
| **`ToggleRow`** | A switch: a setting that is on or off and holds at once. | What has to be saved; one of two names (`Segmented`). |
| **`ValueRow`** | A name and its value, to read. | What can be changed (`MenuRow`, `NavRow`). |
| **`SettingRow`** | A row round another control: a `Stepper`. | A switch (`ToggleRow`). |
| **`CheckRow`** `RadioRow` | Any number of a list, ticked; one of a list that stands open. | What gets done (`LeadingCheckRow`). |
| **`LeadingCheckRow`** | A task: its ring ticks it off, its words open it. Several picked at once. | A setting (`ToggleRow`). |
| **`LinkRow`** | Ends in ↗: it leaves the app, for help or a web page. | A page of the app (`NavRow`). |
| **`DestructiveRow`** | Red, and the last: sign out, delete. | Doing it without a word: ask, or offer Undo. |
| **`SwipeRow`** | One or two acts behind a swipe, such as Delete, round any row. | The only way to an act. |

## Acts

| Component | For | Not for |
|---|---|---|
| **`Button`** | An act in words; the page's main one goes from side to side. | A glyph alone (`IconButton`); the way to a page (`NavRow`). |
| **`IconButton`** `IconGroup` | An act known by its glyph: +, …; two or three joined to one. | An act that has to be named (`Button`). |
| **`ContextMenu`** | The menu, up to seven acts or choices, out of whatever was pressed, some opening their own (`children`). It stands once, over the app. | A question (`ConfirmationDialog`); a long list (`SelectSheet`). |
| **`ContextMenuTrigger`** | Hold a row, a picture or a link in `MarkdownView` to open its menu. A tap still follows the link. | The only way to an act. |
| **`PullDownButton`** `MenuIconButton` `PopUpButton` | A button in words that opens a few acts; the same behind "…"; one that shows which of a few holds, such as a way to sort. | A setting (`MenuRow`). |

## What one types, chooses, picks

| Component | For | Not for |
|---|---|---|
| **`TextField`** | One line: a name, an email address, a price, each with its keyboard. | Search (`SearchField`); a secret (`PasswordField`). |
| **`TextArea`** | Several lines; it grows as one types. | A message (`Composer`). |
| **`SearchField`** | The search of a page or a list. | Any other text (`TextField`). |
| **`Segmented`** | One of two to four short words, all in sight: a view, a span of time. One is always chosen: the first, where `selected` says none. | Filters that add up (`Chip`); the app's places (`TabBar`); a question not answered yet (`RadioRow`). |
| **`Chip`** `ChipRow` | A filter, on or off; a row of them that scrolls across. | A state that is only shown (`Tag`); an act (`Button`). |
| **`SelectField`** `SelectSheet` | One of many, such as a country: the field that shows it, and the list it opens, which can be searched. In place of a dropdown. | A few (`MenuRow`). |
| **`DateSheet`** `TimeSheet` | A day, or a first and a last day, from a calendar; a time of day. | From when to when, with the hours (`TimeSpanGroup`). |
| **`MonthCalendar`** | A month in the page itself, a day or a span picked at once, such as a page of what is on that day; with `trace`, a month looked back on, such as a streak: done, missed, not due. Where seven days do not fit it is a list. | A field of a form, a choice to confirm (`DateSheet`). |
| **`Stepper`** | One more, one less: a quantity, guests. It shows no number: a `SettingRow` or a `LineItem` says it. | A wide range (`TextField`). |
| **`Slider`** | A value where the place says more than the figure: loudness, size. | An exact number (`TextField`). |
| **`Toggle`** | The switch by itself. | A setting (`ToggleRow` has it). |
| **`PasswordField`** `OTPField` | A password, shown on demand; a code that was sent, to sign in. | Any other text (`TextField`). |
| **`FieldGroup`** | A field that stands alone, its name over it, help or what is wrong under it. | Fields in a group (`WellGroup`). |

## What opens over a page

| Component | For | Not for |
|---|---|---|
| **`Sheet`** `SheetHead` `SheetGroups` | A task that ends, over the page from the bottom: something added, changed, picked. Its head has × and "Add"; its groups are a form's. | One step deeper (a page on the `NavStack`); two answers (`ConfirmationDialog`). |
| **`ConfirmationDialog`** | "Are you sure?", before what cannot be brought back. | What can: do it, and offer Undo (`ToastOverlay`). |
| **`Alert`** | What has to be answered before one goes on; one word asked for, such as a new name. | News (`ToastOverlay`, `Banner`). |
| **`ToastOverlay`** | A notification for a moment: it is done, with Undo, at the top (`Top`) or over the foot (`Foot`). It stands once, over all. | A question (`Alert`); what is wrong in a form. |

## What shows

| Component | For | Not for |
|---|---|---|
| **`EmptyState`** | A place with nothing in it: its icon (or a custom `picture=`), why, and the act that begins it or tries again. | What is on its way (`SkeletonGroup`); a small place (`InlineEmpty`). |
| **`SkeletonGroup`** `SkeletonLine` `SkeletonCircle` `SkeletonRect` `SkeletonCard` | What is loading, drawn as grey shapes where it will stand; given the `style` of the words to come, as tall as they. | Something small (`Spinner`); a known share (`ProgressBar`). |
| **`Spinner`** | Something small that takes a moment, `label` what does. A `Button` has its own. | A whole page (`SkeletonGroup`). |
| **`ProgressBar`** `ProgressRing` | How much of the work is done; the same in a small place. | A time nobody knows (`Spinner`). |
| **`Banner`** | A notice in the page, till it is dealt with: offline, unpaid. | What was just done (`ToastOverlay`). |
| **`InlineNotice`** | One sentence beside what it is about: an error, a hint. | The whole page (`Banner`). |
| **`Tag`** | The state of a thing in a word, on a quiet colour: "Late". | A count (`Badge`); what is pressed (`Chip`). |
| **`Badge`** | A count of what is new, or a dot, on something else. | A word by itself (`Tag`). |
| **`Avatar`** `AvatarStack` | A person: their picture, their letters, or a portrait (`guide pictures`); who is in something. | Any picture (`Thumbnail`). |
| **`Thumbnail`** | A picture, cut to its box: `.Box(w, h)`, or as wide as its place, `.Fill(1.0)` a square. | One opened whole (`ImageViewer`). |

## More ways round, more parts of a page

| Component | For | Not for |
|---|---|---|
| **`MobileShell`** | The app's places as tabs at the foot, each a page whole: a `NavPage`, a `NavStack`, one long list. | What is modal (a `Sheet`, an `Alert`): that stands beside it. |
| **`SwipeTabs`** | Faces of one thing, swiped across. | The app's places (`TabBar`); the same rows, fewer of them (`Segmented`). |
| **`SplitView`** | A list of places and the one chosen beside it, in a wide window; on a phone one after the other. | An app for phones alone (`NavStack`). |
| **`Screen`** `ScreenLayer` `FootBar` `EasingEdge` `ProgressiveBlur` | A screen you put together yourself: its ground, a layer over all of it, what stands on its foot, how what scrolls fades or progressively blurs under a bar or edge (default easing `paint::ProgressiveEasing::EaseOut`, override via `easing~`). For a hero, a picture up under the bar: `guide pages`. | A page (`NavPage` has them). |
| **`PullToRefresh`** | Pulled down, a list asks again. | A page that is no list. |
| **`DisclosureGroup`** | A few settings that fold on their page, as an accordion does. | One step deeper (`NavRow`). |
| **`SectionTransition`** | A part of a page that turns into another, what follows moving with it. | Other views (`Segmented` over them). |
| **`SnapCarousel`** `ValueCarousel` `PageDots` | Cards across, one at a time, the next one peeping in, its dots under it; such cards with sums that can be hidden; the dots alone. | Pictures (`MediaStrip`); what is compared (rows). |
| **`InlineEmpty`** | "Nothing yet", inside a group or a card. | A whole page (`EmptyState`). |
| **`SystemChrome`** `BarActions` | A device whose system draws an app's bars itself: the tabs and a page's acts are handed to it; those acts where the app draws them. | An app for phones alone. |

## More lists

| Component | For | Not for |
|---|---|---|
| **`ListRow`** `WellRow` | A row with something of your own at its ends, on the page; in a group. | What a `Row` can hold. |
| **`GroupRule`** | A list on the page in parts: the line between two, each under its `SectionHeader`. | Groups (`WellGroup`). |
| **`ReorderList`** | A list one puts in order by hand. | Sorting by a rule (`MenuRow`). |
| **`IndexBar`** | The letters at the side of a long list of names. | A short list (`SearchField`). |
| **`PeopleList`** | Very many people in rows. | A few (`Row`). |
| **`ActivityItem`** | What happened, and when: a history, a feed. | Steps still to come (`Timeline`). |
| **`Timeline`** `TimelineStep` | How far something is: an order, a repair; one of its steps. | What happened (`ActivityItem`). |
| **`AgendaDay`** `AgendaRow` `AgendaDetailHead` | A day's plans in a calendar, one of them, the head of its page. | Choosing a day (`MonthCalendar`, `DateSheet`). |
| **`TransactionRow`** `TransactionGroup` `TxPrivacyToggle` | Money in and out, day by day; the button that hides the sums. | Things in a basket (`LineItem`). |
| **`LineItem`** | A thing in a basket: its picture, how many, what it costs. | Money that moved (`TransactionRow`). |
| **`BranchList`** | A thing and what hangs on it, one step deep. | Deeper (`NavRow`). |
| **`SwipeDeck`** | Cards one decides on, thrown to the left or the right; with buttons beside it. | Looking through them (`SnapCarousel`). |
| **`StatusIcon`** `StatusRing` `StatusPill` `PriorityIcon` | Where a piece of work stands: a glyph, a plain ring, with its word; how much it matters. | Any other state (`Tag`). |

## More acts

| Component | For | Not for |
|---|---|---|
| **`FAB`** | A page's one main act, round, over its foot; it can open into a few. | A page that has its + in the bar. |
| **`Toolbar`** | Acts on what a page shows, at its foot: a picture, a document. | The way to other pages (`TabBar`). |
| **`ActionStrip`** | Two to four acts as tiles with their words: invite, share, edit. | One main act (`Button`). |
| **`ShareSheet`** | Your own list of people and places to send something to. | The phone's own (`ui::share`). |
| **`SlideAction`** | What weighs much and is slid, not pressed: pay, send. | Any other act (`Button`). |
| **`EditMenu`** | Copy, paste and their like over what a finger holds. | Other acts (`ContextMenu`). |
| **`Tooltip`** | What a control does, under a pointer: for a browser and a computer. | What one has to know: a finger never hovers. |
| **`Pressable`** | Anything of your own that is pressed as one: a card, a picture. One that holds a control (a More) says `holds=true`, and hides the words its `label` says (`.hides(…)`). It is a finger's reach wide: seven side by side need 308 points, 336 on Android, or two lines. | A `Button`, a row. |

## More that is typed, chosen, picked

| Component | For | Not for |
|---|---|---|
| **`MediaPickerField`** | Photos and files to upload: how far each has come, tried again, taken away. | Showing photos (`MediaStrip`). |
| **`TimeSpanGroup`** `TimeSpanSheets` | From when to when, days and hours; the sheets it opens. | A day (`DateSheet`). |
| **`AmountField`** `AmountPair` | A sum of money or a measure, typed large, with its unit; one turned into another. | A number among other fields (`TextField`). |
| **`AmountDisplay`** `NumberPad` | A sum shown large, over keys of its own. | The phone's own keys (`AmountField`). |
| **`RangeSlider`** | A least and a most: a price from, to. | One value (`Slider`). |
| **`RatingIndicator`** | Stars, given or shown. | A measured value (`Gauge`). |
| **`ChoiceTiles`** | Two to four looks to choose from, each drawn: light, dark. | Words (`Segmented`, `RadioRow`). |
| **`Checkbox`** | A tick by itself: "I agree". | On or off (`ToggleRow`); a row (`LeadingCheckRow`); "are you sure?" (`ConfirmationDialog`). |
| **`TokenField`** | Several words of one's own, each a chip: tags, receivers. | Choosing from a list (`Chip`). |
| **`ChipWrap`** `MetaChip` | Chips that break onto the next line; a small one for a fact or a suggestion. | A filter (`ChipRow`). |
| **`FilterBar`** `ScopeBar` | A search with its filters and "Clear all"; where a search looks, while one searches (`shown=fn() { mobile_ui::search_on(field) }`). | A search alone (`SearchField`). |
| **`ColorPicker`** `ColorWell` | A colour of any kind; the well shows it and opens the picker. | One of a few looks (`ChoiceTiles`). |
| **`MoodPad`** `MoodSheet` | A place on a plane of two axes: a mood; the same in a sheet. | One axis (`Slider`). |
| **`KeyboardAccessory`** | A field over the keyboard, with words to put in by a press: a formula. | A message (`Composer`). |
| **`OptionFormCard`** `InspectorCard` | One more choice for a list, its name and its colour; how a text or a cell looks. | A form (`Sheet`). |

## More that opens

| Component | For | Not for |
|---|---|---|
| **`ImageViewer`** | A picture opened whole, and drawn nearer. Its `aspect` is worked out of `ui::image_natural(src)`, once that has come. | One in a page (`Thumbnail`). |
| **`Popover`** | A few words or controls beside what they are for. | Acts (`ContextMenu`); a task (`Sheet`). |
| **`MorphTray`** `TrayPane` `FloatingCardHead` | A few steps in one card that changes its shape; a step; its head. | One step (`Sheet`). |
| **`DockWindow`** | A window of its own work that folds to its head and back: a draft, a call. | A line over every page (`MiniBar`); a task that ends (`Sheet`). |
| **`MiniBar`** `MiniBarStand` | One line over every page of the app: a mini player (what is playing now), what is picked so far. In `MobileShell(mini=…)` over the tabs; in an app without tabs a `MiniBarStand` round its `NavStack`. A press opens the whole of it. | A page's own act (`NavPage(foot=…)`); news (`ToastOverlay`). |

## Pictures, sound, codes

| Component | For | Not for |
|---|---|---|
| **`ScrollRow`** | Things of your own in a row that scrolls across: a shelf of covers with their names, some tens at the most. | Chips (`ChipRow`); pictures alone (`MediaStrip`); one card at a time (`SnapCarousel`). |
| **`MediaStrip`** `CoverGrid` `CoverGridItems` `PhotoStack` | Pictures across; pictures in columns (static or keyed with smooth reflow); an album as a pile. | One (`Thumbnail`). |
| **`StoryStrip`** | People's stories in rings, across the top. | Who is in something (`AvatarStack`). |
| **`VoiceBubble`** | A spoken message, played and gone through. | Music. |
| **`QrCode`** `PairingCode` `CodeBox` | A code to be scanned; one to compare on two devices; a line of code to copy. | A code one types (`OTPField`). |

## Figures and charts

| Component | For | Not for |
|---|---|---|
| **`Metric`** `StatStrip` | One figure and how it changed; two to four side by side (with optional `split` ratio bar and colour-dotted legends below). | A figure in a row (`ValueRow`). |
| **`TrendLine`** `RangeBar` | A line chart: how something goes over time, and against the time before; the span it shows, "1W 1M 1Y". | A count for each month (`MonthBars`). |
| **`MetricSelector`** | Several figures, the chosen one's line under them. | One (`Metric`). |
| **`MonthBars`** | A bar for each month, week or day, one of them chosen; `fits=true`: a few (a week's days) share the width. | Something without a break (`TrendLine`). |
| **`ShareChart`** `ShareRows` `ShareRow` `CompactShareRow` | The parts of a whole as a ring or a bar; as rows; one such row; a compact non-wrapping row for `WindowedList` (`WindowedRows::Estimated`). | A value over time (`TrendLine`). |
| **`Gauge`** | A value between a least and a most. | Work under way (`ProgressBar`). |
| **`Waterfall`** | What took how long, one after another. | Steps (`Timeline`). |
| **`SummarySection`** `ChangeSummary` | A thing's facts to check and copy, with a total; fields before and after a change. | Settings (`WellGroup`). |

## For someone new

| Component | For | Not for |
|---|---|---|
| **`Walkthrough`** `GuideStep` | How something is done, in numbered steps: an onboarding. | An empty page (`EmptyState`). |
| **`FeaturePromo`** `PromoStage` `PromoScreen` | What is new, or a welcome, in a picture and a few points; the picture's stage; a small phone in it. | Steps (`Walkthrough`). |

## Words and documents

| Component | For | Not for |
|---|---|---|
| **`Title`** `Body` `Caption` `Footnote` `Label` | Words of your own where no part brings them: a heading (`level`, the largest 0), a text, what is said under it, the smallest, one line in any style. A `Title` and a `Label` are cut to one line unless `lines=.Wrap`. | A page's or a group's title. |
| **`SpanLabel`** `SplitAmount` `FigureLabel` | A line in several styles; a sum with small cents; a figure that rolls on to its next value. | Plain words (`Label`). |
| **`Glyph`** | A picture of the set (`look --icon`). | One that is pressed (`IconButton`). |
| **`MarkdownView`** | An agent's answer or a note in Markdown. Use `decorate` to mark words as links, even in a table. Fenced code stays literal. | Writing one (`MarkdownEditor`). |
| **`MarkdownEditor`** `MarkdownEditorScreen` `MarkdownEditorLayer` `MarkdownToolbar` | A document one writes; the whole screen of it; its menus; its bar over the keyboard. | A plain text (`TextArea`). |

## A conversation, and an agent in it

| Component | For | Not for |
|---|---|---|
| **`MessageBubble`** `MessageActions` | A chat with an agent: what one said, in a bubble; between people a bubble each (`.Outgoing`, `.Incoming`); what one does with an answer: copy, again. | An answer in Markdown (`MarkdownView`: `guide chat`). |
| **`AgentComposer`** | The box one writes in to an agent; its button stops the answer. | People (`Composer`). |
| **`Composer`** `RichComposer` | The box one writes in to people; the same with photos, a poll, a sketch, a later hour. | A field of a form (`TextArea`). |
| **`QuestionCard`** | The agent asks back: a few answers, or one's own. | What stops everything (`Alert`). |
| **`AttachmentCard`** `AttachmentStrip` `AttachedThumbs` | A file given to an agent; several; photos in a message. | Pictures in a page (`MediaStrip`). |
| **`LinkPreview`** | The page a link leads to, in a message. | A link in a page (`LinkRow`). |
| **`SubChat`** | Another conversation going on within this one: a call, someone else asked. | A page (`Row`). |
| **`RunCard`** `RunStage` `RunStageHost` | An agent working on a phone: the card in the conversation, the whole of it opened, what it opens in. | A plain step (`ActivityItem`). |
| **`ReactionPicker`** | Small faces given to a message. | Stars (`RatingIndicator`). |

## Parts of the above

What the parts above are made of, for one of your own (`guide theme`); an app seldom needs them.

| Component | For |
|---|---|
| **`Surface`** `Padded` `Spacer` | a ground with the look's colour and corners; room round something; room as tall as something else |
| **`Separator`** `WellJoin` | a line between two things; "and", "or" between two groups |
| **`Accessory`** `ValueMark` `SelectionIndicator` | what a row ends in: ›, ⌃⌄, ↗; the same after a value; a tick or a ring |
| **`Wheel`** `DayMark` `Grabber` `Scrim` | a wheel of a time or a number; a day of a calendar; a sheet's handle, and the shade behind it |
| **`ColorSwatch`** `ColorBlock` `ColorNone` `ColorTrack` | a colour as a disc, a block; no colour; a picker's track |
| **`BranchLead`** `BranchRail` `Rail` | the lines of a `BranchList` and of a `Timeline` |
| **`Mark`** `Ringed` `RemoveBadge` | a toast's sign; a face cut out of what is behind it; the × on a picture |
| **`StoryRing`** `ViewerPhoto` | the ring of a story; the picture in an `ImageViewer` |
| **`ComposerCard`** `ComposerDrawer` `ComposerAttachFlow` `ComposerPluginPopover` | a `RichComposer`'s card, what takes the keyboard's place, what its + and its @ open |
| **`InlineCameraCard`** `InlinePhotoGrid` `SketchDrawer` `SketchPad` | its camera, its photos, its sketch |
| **`PollDraftCard`** `SendLaterPill` `DateWheelDrawer` `OutgoingFlightOverlay` | its poll, its later hour, and where that is set; how a message flies from the box to its place |
| **`RunScreen`** `BackdropBlur` `EdgeGlow` `FrameSegments` `TapMark` `StopDisc` | what a `RunStage` is made of |

## The system's notifications

They are Invar's, in `ui`, and need no component. Ask after a press on what needs them ("Remind me"), never as the app opens: `ui::notice_ask()`. `ui::notice_permission()` says how
it stands: `granted`, `denied`, `ask` and `default` (not asked yet), `unknown`, `unsupported`. Where it is denied say so in a row that opens `ui::notice_settings()`.

- `ui::notice_show(channel="Due", tag=loan.id, title=loan.thing, body="Due back today", opens="out/\{loan.id}")` shows one; the next of the same `tag` takes its place.
- `ui::notice_opened()`, read in a `v.reacts`, is the `opens` of the one that was pressed: in the starter, for `app.go_to`.
- Only an app that runs can show one. What is to come while it is shut, your server sends; nothing here brings that.
- In a test: `t.set_notice_permission("ask")`, `t.notices()`, `t.tap_notice("Due back")`.
