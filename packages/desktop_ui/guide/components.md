# Which component for which need

`look NAME …` prints how each is called, `look --for "words"` finds one by what you would call it. Is nothing here for it? `guide theme` makes a part of
your own.

| You have | Take |
|---|---|
| a row | it ends in a control: `Field`; in words, a badge, a button: `Item`; its cells stand under others: `TableRow`; anything else: `WellRow` |
| things that belong together | settings: `Section`; a part of an overview: `ChartContainer`; what a thing is set to: `PropertyList`; one thing among others like it, side by side: `Card` |
| one of several | two to five short words: `Segmented`; two to six, a line said of each: `RadioGroup`; more: `Select`; so many that one searches: `Combobox` |
| words that are often the same ones | typed, those there are listed under them: `Input` or `TokenField` with `suggestions=` (`select_found`, or what your server found) |
| on or off | it holds at once: `Switch`; part of a form, or several ticked: `Checkbox`; a button that stays pressed: `Toggle` |
| a number | typed: `NumberInput`; one more or one less: `Stepper`; felt more than read: `Slider` |
| other views | a place in the app: `Sidebar`; another face of the same thing: `Tabs`; the same rows, fewer of them: `Segmented` |
| something to ask | up to six things: `Dialog`; more, or the page must stay in view: `Sheet`; before what cannot be taken back: `AlertDialog` |
| several acts | behind one button: `MenuButton`; one usual, others beside it: `SplitButton`; on a row: `Item`'s `actions`. Choosing a value is no act: `Select` |
| something to say | it is done: `Sonner`; it stands till it is mended: `Alert`; it holds for the whole app: `Banner`; a control's keys, or more than its name: `Tooltip` |
| nothing to show | none yet, none found: `EmptyState`; on its way: `SkeletonTable` and its like, in a small place `Spinner`; it failed: `Alert` |
| a figure | alone: `StatCard`; and how it changed: `MetricCard`; of a limit: `UsageMeter`; of work under way: `ProgressBar` |
| rows and columns | to read: `Table`; to sort, search and pick from: `DataTable` |
| a word in a colour | the state of a thing: `Tag`; a count or a dot on something: `Badge`; what one takes away again: `Chip` |

## Pages, groups, rows

| Component | For | Not for |
|---|---|---|
| **`Page`** | A page: it scrolls, its title, its main act and its groups in the middle of the window; `head_stays=true` keeps the head in sight. | What a dialog holds (`Form`). |
| **`Section`** | Rows that belong together, their title over them: settings, facts, people. | One that folds (`DisclosureGroup`); things side by side (`Card`). |
| **`Item`** | A row for a thing: its picture, its name, a line under it, words or buttons at its end; pressed, it opens. | A row round a control (`Field`); a table's row (`TableRow`). |
| **`Field`** | A control with its label, a line that describes it, and what is wrong with it: a row in a `Section`, one over another in a `Form`. | A row that ends in words (`Item`). |
| **`WellRow`** | A row for what no other row is for: a chart, a text, a picture. | A thing with a name (`Item`). |
| **`Card`** `CardHeader` `CardFooter` | One thing among others like it, side by side, with a head and a foot. | Rows (`Section`); a figure (`StatCard`). |
| **`Sidebar`** | The app's places in groups, what is new in each and what may be done to it; it folds to its icons, by itself where a page would have less than `page_least` beside it. | Faces of one page (`Tabs`); things within things (`TreeView`). |
| **`SplitView`** | A list and the one chosen beside it, a hand between them; `folded=` puts the list away, by a `SidebarButton` in the page. | More than two parts (`ResizablePanelGroup`). |
| **`WindowControls`** | Minimize, maximize/restore and close buttons for borderless desktop windows that draw their own title bar; hidden automatically elsewhere. | macOS traffic lights or system-drawn window chrome. |
| **`Tabs`** | The faces of one thing, under its title; the documents open, each closed by its × (`on_close`). | Places of the app (`Sidebar`); fewer of the same rows (`Segmented`). |

## Acts

| Component | For | Not for |
|---|---|---|
| **`Button`** | An act in words. Without `on_press` it sends the `Form` it stands in. | A glyph alone (`IconButton`); a word within a text (`Link`). |
| **`IconButton`** | An act that is known by its glyph. Its `label` comes in a tip by itself. | A page's main act (`Button`). |
| **`MenuButton`** | A button that opens a menu of acts: "More". | A value one chooses, as a role or a way to sort (`Select`). |
| **`SplitButton`** | The usual act, and a menu of other ways to do it. | Acts of the same weight (`ButtonGroup`). |

## What one chooses, types, picks

| Component | For | Not for |
|---|---|---|
| **`Input`** | One line of text. | Search (`SearchField`); a secret (`PasswordField`); a number (`NumberInput`). |
| **`Textarea`** | Several lines; it grows as one types. | Text with looks (`MarkdownEditor`); a message (`ChatComposer`). |
| **`NumberInput`** | A number typed or stepped, or none yet (`value` is an `Option`), between a least and a most where said, with its unit; a sum or a count `grouped=true`: `1,250,000`. | A few up or down (`Stepper`). |
| **`Switch`** | A setting that is on or off, and holds at once. | A box ticked in a form (`Checkbox`). |
| **`Checkbox`** | Yes or no in a form; rows ticked in a list, some of them too (`mixed`). | A setting that holds at once (`Switch`). |
| **`RadioGroup`** | One of two to six, all in view, a line said of each. | Short words (`Segmented`); more (`Select`). |
| **`Segmented`** | One of two to five short words: a filter, a theme. `selected` of `-1` (or out of range) leaves none chosen, with no knob. | Other content under it (`Tabs`); a question not answered yet (`RadioGroup`, `ToggleGroup(single=true)`). |
| **`Select`** | One of a list that opens: a role on its row, a country. | Fewer than five with room to stand open (`Segmented`, `RadioGroup`); searched (`Combobox`); acts (`MenuButton`). |
| **`DatePicker`** `DateRangePicker` | A day, or a first and a last day, in a form; `on_clear` where it may be none. | A month that is always open (`Calendar`). |
| **`SearchField`** | The search of a page or a list; `shortcut=true` where ⌘K is its key. | Every act of the app by typing (`CommandDialog`); a `DataTable`, which has its own. |
| **`ImageWell`** | A picture one changes by pressing it, a small camera on it: a face, a logo. | Files put to something (`MediaPickerField`). |
| **`Form`** `FieldGroup` | Fields that are checked and sent together, in groups where there are many. | Settings, which hold at once (`Section`). |

## What opens over a page

| Component | For | Not for |
|---|---|---|
| **`Dialog`** | A short task: something added, renamed, asked for. | A long one (`Sheet`); a warning (`AlertDialog`). |
| **`AlertDialog`** | The question before what cannot be taken back. | What can be: do it, and offer Undo (`Sonner`). |
| **`Sheet`** | A longer task at the side, the page still in view: details, filters, a form. | Two answers (`Dialog`). |
| **`CommandDialog`** | Every act and place of the app, found by typing; ⌘K opens it. What your server finds: `field=` to read what is typed, `filters=false`. | The search of a list (`SearchField`). |
| **`Tooltip`** | A control's keys, or more than its name, as the pointer rests on it. A glyph alone says its name without one. | What one must know to use it: say it in view. |
| **`Sonner`** | "It is done", for a moment, with Undo; one in the app, told through its host. `foot=`: how much of the window's foot it leaves free, where a bar stands there. | What must be answered (`AlertDialog`); a field that is wrong (`Field`). |

## What shows

| Component | For | Not for |
|---|---|---|
| **`EmptyState`** | A place with nothing in it: why, and the act that begins it. | What is on its way (`Skeleton`); what failed (`Alert`). |
| **`Alert`** | What went wrong or is to be known, in the page until it is dealt with. | What is done (`Sonner`); a remark in a text (`Callout`). |
| **`Skeleton`** `SkeletonText` `SkeletonCard` `SkeletonTable` `SkeletonCircle` | What comes, drawn as grey shapes of the same size. A card and a table say they load; of loose ones give one a `label`. | Something small (`Spinner`); a known share (`ProgressBar`). |
| **`Spinner`** | Something small that takes a moment. A `Button`, an `IconButton` and a `SplitButton` have their own (`loading`). | A whole page (`Skeleton`). |
| **`ProgressBar`** `ProgressRing` | How much of the work is done; told many times a second, as a sound's place: `live=true`. | A time nobody knows (`Spinner`). |
| **`Tag`** | The state of a thing in a word, on a quiet colour: "Late". | A count on a glyph (`Badge`); what is pressed (`Chip`). |
| **`Badge`** | A count or a dot on something else. | A word by itself (`Tag`). |
| **`Avatar`** `AvatarGroup` | A person, a team: their picture, their letters, or a portrait (`guide pictures`); several, one over another. | Any picture (`Photo`). |
| **`Table`** | A few rows and columns to read, or a control in each cell; closer with `density=desktop_tokens::TableDensity::Snug`. | Sorting, picking, many rows (`DataTable`). |
| **`TableHeader`** `TableBody` `TableFooter` `TableRow` `TableHead` `TableCell` `TableCaption` | What a `Table` is written of: a head of `TableHead`s, a body of rows, each of `TableCell`s. A `width` holds the room at a cell's sides too, 24 in all. `ink_by`: a loss in red, a sum paid in grey, its words saying so too. | Rows of a page (`Item`). |
| **`DataTable`** | Data to work in: sorted, searched, picked from (`on_select`), opened (`on_open`), any number of rows; a cell is words, or what `draw` puts there to read (a `Tag`, a face). A filter of the page's own: `filtered=`, `on_clear=`, so none left says "No results" and how to clear it, not `empty`. | A few rows to read, or with controls in them (`Table`); things opened one after another (a list, and the one beside it); one thing's facts (`DataList`). |
| **`PropertyList`** | What one thing is set to, on its page: a `Field` a line, its label and its value, each value pressed to change it, no box round any. | Settings, with a line said of each (`Section`); facts only read (`DataList`); its text of many lines (under the list). |
| **`DataList`** | The facts of one thing, a name and a value each, some to be copied. | What can be changed (`PropertyList`). |
| **`StatCard`** | One figure, its name and a word about it. | Its change over time (`MetricCard`). |
| **`MetricCard`** | A figure, how much it changed (a share: 0.061 is 6.1%), and its line. | A figure alone (`StatCard`). |
| **`BarChart`** | How much each of a few things is, or each week. As every chart it names its series and keeps its room itself: no legend, no margin round it. | A trend over many points (`LineChart`). |
| **`LineChart`** | How something goes over time, several beside one another. Its axis begins near the least of it: of amounts one compares by their height, money, visits, `from_zero=true`. | Shares of a whole (`BreakdownChart`). |

## More acts

| Component | For | Not for |
|---|---|---|
| **`ButtonGroup`** | Two to five acts joined to one: back and forward. | One of several that stays chosen (`Segmented`). |
| **`Toggle`** | One thing that stays on while its button is pressed in: bold, pinned. | A setting (`Switch`); one of several (`ToggleGroup`). |
| **`ToggleGroup`** | Several of these side by side, one or any number on: how a text stands. | Other content (`Tabs`); a filter (`Segmented`). |
| **`Toolbar`** | A bar of buttons, toggles, menus and links over what they work on; Tab stops at it once. | The way to other pages (`TabNav`). |
| **`Link`** | A word within a text that leads somewhere: `href`, a web or a mail address, which it opens and says by itself. | An act (`Button`). |
| **`CopyButton`** | Copies a text, and shows that it did. | |
| **`Pressable`** | Anything of your own that is pressed as one: a card, a picture. | What is a button (`Button`) or a row (`Item`). |

## More that is chosen, typed, picked

| Component | For | Not for |
|---|---|---|
| **`Combobox`** | One or several of a long list, found by typing: people, with a `detail` and a `lead`. What your server finds: `query=` to read what is typed, `filters=false`. `clear=true` where it may be none. | A short list (`Select`); words of one's own (`TokenField`). |
| **`Slider`** | A value where the place says more than the figure: loudness, size; what goes both ways, as a balance, is filled from its middle: `origin=`. Save in `on_commit`. | An exact number (`NumberInput`); two ends (`RangeSlider`). |
| **`Stepper`** | A small whole number, one more or one less. | A wide range (`NumberInput`). |
| **`TimePicker`** | A time of day; `on_clear` where it may be none. | How long something takes (`NumberInput` with a unit). |
| **`CheckboxGroup`** | Several boxes under one label. | One of them only (`RadioGroup`). |
| **`RangeSlider`** | A least and a most on one track: a price from, to. | One value (`Slider`). |
| **`Rating`** | Stars given or shown. | Yes or no (`Toggle`). |
| **`PasswordField`** | A secret, shown on demand; how strong it is, where a new one is made. | A code that was sent (`InputOTP`). |
| **`InputOTP`** | A code of a few figures, a cell for each. | A password (`PasswordField`). |
| **`InputGroup`** | A field with words, a unit or a button within its box: "https://". | A glyph at its start (`Input` has it). |
| **`TokenField`** | Several words of one's own, each a chip: tags, receivers. | Only those of a list, as the labels a team has (`Combobox(multiple=true)`). |
| **`NativeSelect`** | A `Select` for a toolbar or a close row. | A form (`Select`). |
| **`ChoiceList`** | One of a list that stands open in its page, ticked. | A few (`RadioGroup`); one that opens (`Select`). |
| **`RadioCards`** `CheckboxCards` | A few choices worth a card each, one or any number: a plan, extras. | A line of words each (`RadioGroup`, `CheckboxGroup`). |
| **`ChoiceTiles`** | A few looks to choose from, each drawn: a template, a theme. | Words (`RadioGroup`). |
| **`Calendar`** `RangeCalendar` | A month that stands open, for a day or a span. | A date in a form (`DatePicker`, `DateRangePicker`). |
| **`ColorPicker`** `ColorWell` | A colour of any kind; the well shows it and opens the picker. | One of a few (`Swatch`es in a row). |
| **`MediaPickerField`** `Dropzone` `AttachmentStrip` | Files put to something, how far each has come; a place to drop them alone; those of a message in a row. | One picture (`ImageWell`). |
| **`AmountField`** `AmountPair` `AmountDisplay` | A sum of money typed large, what its page is for; the same in two currencies; one shown large. | One among other fields, a sum too (`NumberInput`). |
| **`MoodPad`** | A place on a plane of two axes. | One axis (`Slider`). |
| **`WizardStepper`** | A form in steps, each checked before the next. | Faces one goes to freely (`Tabs`). |
| **`FieldLabel`** | A label by itself, over something that is no control. | A control's (`Field` brings it). |

## Search and filters

| Component | For | Not for |
|---|---|---|
| **`FilterMenu`** | Many filters in groups, several ticked at once, in a `Popover`. | Two to five that exclude each other (`Segmented`). |
| **`FilterBar`** | The filters that hold now, each taken away by a press, and "Clear". | Choosing them (`FilterMenu`). |
| **`ChoiceChips`** `Chip` `ChipRow` | One of a few in a row that breaks; a chip of your own, a row of them. | A state that is only shown (`Tag`). |
| **`ScopeBar`** | Where a search looks, while one searches. | The app's places (`Sidebar`). |
| **`SearchButton`** | Looks like a search field and opens the `CommandDialog`, from the `head` of the `Sidebar`. | Typing in place (`SearchField`). |
| **`Command`** | What a `CommandDialog` holds, standing in a page or a panel of yours. | The whole window's (`CommandDialog`). |

## More that opens

| Component | For | Not for |
|---|---|---|
| **`Popover`** | A few controls beside what they are for. | Words alone (`Tooltip`); acts (`MenuButton`). |
| **`DropdownMenu`** | Acts behind something of your own that one presses. | A button (`MenuButton` has it all). |
| **`ContextMenu`** | The same acts by a right click. | The only way to an act: show it elsewhere too. |
| **`HoverCard`** | More about a name or a link, as the pointer rests on it. | What one has to press or must know (`Popover`). |
| **`Menubar`** | The menus of a whole program in a bar: File, Edit. | The acts of one page (`Toolbar`). |
| **`MenuList`** | A menu that stands open in its page: the parts of an account. | The app's places (`Sidebar`). |
| **`ProfileMenu`** | One's accounts behind one's picture: change, add, sign out. | Settings (`Page`). |
| **`EditMenu`** | Cut, copy and paste beside chosen text of your own. | Fields, which have it. |
| **`ShareDialog`** | A link to give away: who may open it, copy it, where to send it. | Any other dialog (`Dialog`). |
| **`MorphTray`** | One card that grows from step to step. | One step (`Dialog`); a form in steps (`WizardStepper`). |
| **`Drawer`** | A panel at the window's foot, pulled up and down. | A task at the side (`Sheet`). |
| **`SideDrawer`** | Something of your own that comes in from the side of a narrow window. | The app's places (`Sidebar` does so by itself). |
| **`Toast`** | One notice drawn in a page, as a picture of itself. | Telling something (`Sonner`). |

## More ways round, more parts of a page

| Component | For | Not for |
|---|---|---|
| **`Breadcrumb`** | The way down to this page, each step of it pressed. | One step back (a ghost `Button` in the page's `bar`). |
| **`TabPanels`** | What the `Tabs` over it show, and read out as theirs. | Tabs that lead to other pages (`TabNav`). |
| **`TabNav`** | Links to a few pages, side by side; smaller in a bar: `size=.S1`. | Faces of one page (`Tabs`). |
| **`NavigationMenu`** | The top of a web site: words that open panels of links; `current=` on the link of the page shown. | An app (`Sidebar`). |
| **`Pagination`** | The pages of a long answer, by number; at the end of a row, `flush=.End`. | A `DataTable`, which has its own. |
| **`SidebarRow`** | One row of a side bar you lay out yourself, or at the `foot` of a `Sidebar`: who is signed in, its picture alone as that is folded. | The whole of it (`Sidebar`). |
| **`SidebarButton`** | Folds and opens the side bar, in the `head` you give a `Sidebar` or beside a `SplitView(folded=)`. | A button that turns `rail` itself: in a narrow window it would do nothing. |
| **`MenuSubArrow`** | The arrow at the end of a row that opens another list. | |
| **`ResizablePanelGroup`** `ResizablePanel` `ResizableHandle` | Three or more parts with hands between them. | Two (`SplitView`). |
| **`Accordion`** | Several titles that fold, one or many open: questions and answers. | One (`Collapsible`). |
| **`Collapsible`** `DisclosureGroup` | One part that folds; the same on a ground of its own. A field in it that is wrong opens it as the form is sent. At its head's end how what it holds is doing (`value`, `trailing`). | Several (`Accordion`). |
| **`ScrollArea`** | A part of a page with an edge, scrolled by itself; sideways with `axis=.ScrollX`; opt-in top progressive blur with `scroll_edge=`. | A page (`Page`); a long list (`DataTable`). |
| **`ProgressiveBlur`** | An opt-in variable blur overlay anchored to an edge (`Top`, `Bottom`, `Start`, `End`), tinted or `pure=true` over photos, defaulting to `paint::ProgressiveEasing::EaseOut` (override via `easing~`). | Default resting chrome (opt-in only). |
| **`WellGroup`** | Rows on one grey ground, inside a dialog or a card. | Rows of a page (`Section`). |
| **`TreeView`** | Things within things, opened and closed: folders, layers; rows may carry a trailing count (`badge`) and a row menu (`entries`). | Places of the app (`Sidebar`). |
| **`PickList`** | Any number of things in rows of your own, one picked: mail, orders, an inventory. `added=` shows the one just made. | A few (`Item`s in a `Section`); compared by columns (`DataTable`). |
| `long_rows` | Very many rows of your own in a `Section`, a `TableBody` or a page, none picked. | A few (`v.each`); one picked (`PickList`). |
| **`PeopleList`** | Very many people in rows, one chosen. | A few (`Item`). |
| **`ReorderList`** `RerankList` | A list put in order by hand; the same with its places numbered. | Columns (`KanbanBoard`). |
| **`KanbanBoard`** | Cards moved from one state to the next, opened by a press (`on_open`), down to the foot of a `Page(fills=true)` with `fills=true`; two lines each, a card's sum in `amount`, what a column comes to in its head: `trailing=` a `FigureLabel(…, end=true)`. | One list (`ReorderList`). |
| **`ProjectCard`** | A project: its picture, its people, how far it is. | Any other card (`Card`). |
| **`Banner`** | A notice over the whole app. | A notice within a page (`Alert`). |
| **`Callout`** | A remark in a text. | What went wrong (`Alert`). |
| **`SetupGuide`** `Walkthrough` `FeaturePromo` `TipsPanel` | For someone new: first steps to tick off, a welcome in pages, one new thing, a few tips. | An empty page (`EmptyState`). |
| **`StatusIcon`** `PriorityIcon` | Where a piece of work stands, and how much it matters, as a glyph. | A state in a word (`Tag`). |

## Words

| Component | For | Not for |
|---|---|---|
| **`Title`** `Label` `Body` `Caption` `Footnote` | Words of your own where no part brings them: a heading, a line, a text, what is said under it, the smallest. | A page's or a group's title (`Page`, `Section`). |
| **`Heading`** `Strong` `Em` `Quote` `Blockquote` `InlineCode` `Inset` | What a long text is made of; `Inset`: a picture out to the edges. | A text that comes as Markdown (`MarkdownView`). |
| **`Kbd`** `Shortcut` `PlainShortcut` | A key, or several, as this computer writes them. | Keys written as words. |
| **`SteadyWords`** `NameLabel` `FigureLabel` | Words, a name, a figure that change often: nothing beside them moves; a sum whose digits roll: `rolls=true`. | Words that stay (`Label`). |
| **`Separator`** `Gap` | A line, a room between two things of your own. | Rows (`Section` draws theirs); the room of a box (`gap`). |
| **`Glyph`** `AnimatedGlyph` | A picture of the set (`look --icon`); one that moves as it is pressed. | One that is pressed (`IconButton`). |

## Pictures, sound, film

| Component | For | Not for |
|---|---|---|
| **`Photo`** `AspectRatio` | A picture, rounded and cut to its box; a box that keeps its shape. | One that is changed (`ImageWell`). |
| **`ImageViewer`** `CoverGrid` `PhotoStack` | A picture opened whole and drawn nearer; the grid or the pile it is opened from. | One that stands in a page (`Photo`). |
| **`PhotoLoupe`** | A picture looked at closely where it stands. | Opened whole (`ImageViewer`). |
| **`Carousel`** | A few things one after another, with arrows. | What is compared (`grid`). |
| **`VideoPlayer`** `VideoFloatHost` | A film with its controls; the small picture that goes on as one scrolls away. | A picture (`Photo`). |
| **`ClipTimeline`** | The clips of a film one after another: cut, put in order, gone through by hand; `joints=` puts a button on each cut. | A film that is only watched (`VideoPlayer`). |
| **`AudioPlayer`** | A sound with its controls. | A spoken message (`VoiceBubble`). |

## More charts and figures

| Component | For | Not for |
|---|---|---|
| **`ChartContainer`** | A part of an overview in a card, its title inside: a chart, a table (`outdent=true`), what is due. | Settings (`Section`). |
| **`AreaChart`** | A whole that is made of parts, over time. | One line against another (`LineChart`). |
| **`PieChart`** | Two to five shares of a whole. | More of them (`BreakdownChart`). |
| **`BreakdownChart`** `ShareBar` `CompactBreakdown` | Shares as one bar with their names and figures; the bar alone; with short names. | Change over time (`AreaChart`). |
| **`RadarChart`** `RadialBarChart` | A few things measured on several sides; a few shares as rings. | Time (`LineChart`). |
| **`TrendLine`** | A small line beside a figure. | One that is read (`LineChart`). |
| **`KpiChart`** | One figure, its span to choose, its bars. | Several figures (`MetricCard`s). |
| **`Gauge`** `UsageMeter` `RangeBar` | How near a value is to its limit: as a dial, as a bar; where it lies between a least and a most. | Work under way (`ProgressBar`). |
| **`WaterfallBar`** `LatencyRange` `FlowMeter` | What took how long, thousands of spans; how the slowest compare; what flows between two ends. | Plain bars (`BarChart`). |
| **`CostWaterfall`** `MeteringChart` | How parts add up to a sum; what was used of a quota, day by day. | Plain bars (`BarChart`). |
| **`BillingSchedule`** `RateLimitPlanner` | Bills over the months; quotas, and when each begins anew. | Any calendar (`Calendar`). |
| **`ChartLegend`** `ChartTooltip` `ChartCanvas` | Parts of a chart of your own: its names, what the pointer tells, its plane. | A chart, which has them. |

## Code, documents, review

| Component | For | Not for |
|---|---|---|
| **`CodeBlock`** | Code in its colours, to be copied. | A word of it in a text (`InlineCode`). |
| **`InlineDiff`** `DiffTimeline` | What changed in a text, and its earlier versions. | Changed fields (`ChangeSummary`). |
| **`ChangeSummary`** `SummarySection` `ReviewTag` | Fields before and after; a summary to check; the word that says how it stands. | Changed code (`InlineDiff`). |
| **`MarkdownView`** | A text that comes as Markdown, shown: an agent's answer, a note. It may still be coming. Use `decorate` to mark words as links, even in a table. Fenced code stays literal. A document in a wide column: `measured=true`, its lines no longer than one reads well. | Writing one (`MarkdownEditor`). |
| **`MarkdownEditor`** `MarkdownToolbar` `WritingAssistant` | A document one writes, its bar, and the bar that offers better words. | A plain text (`Textarea`). |
| **`CommentThread`** `CommentsPanel` | Remarks on a place in a text; all of them. | Messages (`Message`). |
| **`ReviewCenter`** | What waits for a yes or a no, and the one chosen beside it. | A plain list (`Item`). |
| **`DecisionTable`** | Rules: when this, then that. | Any table (`Table`). |
| **`MailCompose`** `EmailDraft` | A letter that was written for you, to be read, written anew and sent: its body cannot be typed in. | A letter one types (a `Dialog` with `TokenField`, `Input`, `Textarea`); a message in a conversation (`ChatComposer`). |

## A conversation, and an agent in it

| Component | For | Not for |
|---|---|---|
| **`MessageScroller`** | The conversation: it opens at its end and stays there while words come; any length. | A list of things (`DataTable`). |
| **`Message`** `MessageGroup` `Bubble` `ChatBubble` | What a person said; several in a row; the bubble alone; one with a tail. | An agent's answer (`AiAnswer`). |
| **`AiAnswer`** | An agent's answer in plain words: it thinks, they come, then what one can do with it. | An answer in Markdown (`MarkdownView`: `guide chat` has it whole); what a person said (`Message`). |
| **`ThinkingState`** `ThinkingLoader` `ReasoningSummary` `ResponseStream` `CitedAnswer` | Parts of an answer of your own: that it thinks, what it thought, plain words as they come, an answer with its sources. | A whole answer in plain words (`AiAnswer`). |
| **`MessageActions`** `ReactionBar` `ReactionPicker` | What one does with an answer: copy, again, good or bad; small faces given to a message. | Stars (`Rating`). |
| **`ChatMarker`** | A line across the conversation: a day, "new". | A line elsewhere (`Separator`). |
| **`ChatComposer`** | The box one writes in, to people or to an agent; while an answer comes, its button stops it. | A field of a form (`Textarea`). |
| **`AgentComposer`** `RichComposer` | The same with the ways an agent goes about it, "Plan" and "Build"; the same with `@` and what it calls up. | Plain messages (`ChatComposer`). |
| **`ComposerPlugins`** `AttachmentCard` `ScheduleSend` `PollComposer` | What a composer offers: helpers by `@`, a file, a later hour, a question put to all. | |
| **`QuestionCard`** `OptionFormCard` | The agent asks: several things in turn, or one. | A form (`Form`). |
| **`InspectorCard`** | The facts of a thing beside the conversation. | What can be changed (`Section` with `Field`s). |
| **`LinkPreview`** | The page a link leads to, in a message. | A link in a text (`Link`). |
| **`VoiceBubble`** `VoiceSession` `InlineCameraCard` `SubChat` | A spoken message; a talk going on; the camera; another conversation within this one. | |
| **`OutgoingFlightOverlay`** | Lets a message fly from the box into the conversation; once, over both. | |

## Models, prompts, tokens

| Component | For | Not for |
|---|---|---|
| **`ModelPicker`** | Which model answers. | Any other list (`Select`). |
| **`SmartRecommendation`** | A better model, offered for what is being asked. | |
| **`ModelRouter`** `ModelCascade` `ModelUsage` | What share goes to which model; which is tried after which; how much each used. | Choosing one (`ModelPicker`). |
| **`ModelPull`** `ModelFit` | A model being fetched; whether it fits this computer. | |
| **`PromptLibrary`** `PromptHistory` | Prompts to begin with; those sent before. | Acts of the app (`CommandDialog`). |
| **`TokenBudget`** `TokenForecast` | How a budget is shared out; where it is heading. | Money (`BillingSchedule`). |

## What parts of your own are made of

| Component | For | Not for |
|---|---|---|
| **`Surface`** | A ground with the theme's colour, edge and corners. | A card with a head (`Card`). |
| **`Selection`** `SelectionIndicator` | A box that is drawn chosen; the tick or the ring that says so. | A row (`Item` has it). |
| **`ToneDot`** `StepMark` `WorkMark` `NoticeToneMark` | Small marks: a dot in a tone, a number in a ring, work that ends in a tick, a notice's sign. | A word (`Tag`). |
| **`Swatch`** `SwatchChip` `ThemeSwatchChip` `SwatchKnob` `SwatchPlane` `SwatchTrack` | A colour shown: a disc to choose, a square beside its name, a theme; parts of a picker. | Choosing any colour (`ColorPicker`). |
| **`FieldFrame`** | The box of a field round a control of your own. | Text (`Input`). |
| **`IconTurnGlyph`** `FigureInk` `ContentSwap` | A glyph that turns into another, figures drawn large, one content that fades into the next. | |
| **`NoticeRow`** `NoticeButton` `NoticeClose` | Parts of a notice of your own. | A notice (`Alert`, `Sonner`). |
| **`DropDisc`** `MediaThumb` `DayMark` | Parts of a place to drop files, of a file's tile, of a calendar's day. | |
| **`AgentColumn`** `AgentRow` `AgentHead` `AgentTitle` `AgentMeta` `AgentNote` `AgentReveal` `AgentSwap` `AgentStateTag` `AgentStateKey` | What the cards of an agent's work are laid out of. | A page (`Section`, `Item`). |
| **`PopoverCaret`** `FloatLayerHost` | The point of something that floats; the layer it stands in. | A `Popover`, which has both. |
| **`ShapeCanvas`** `ConnectorCurve` | A shape of your own; the curve between two boxes on a canvas. | A glyph (`Glyph`). |
| **`DirectionProvider`** | A part that reads from right to left. | |
| **`FrameMeter`** | How long frames really take, while you look for what is slow. | |
