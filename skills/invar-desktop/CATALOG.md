# invar-desktop catalog

Every public component of `desktop_ui`, in the 14 sections of `packages/playground/src/desktop_registry.pion`, then those
that are parts of one or stand below them ("Also exported"). Each name and argument here is held to the public signatures
(`scripts/check_doc_names.py`). Every component is called as
`desktop_ui::Name(parent, name=value, …)` (or as a Pion-JSX tag, `SKILL.md` §6) and returns its `view::View`.

How to read a row:

- **Required** arguments have no default; **Optional** ones do (their defaults are in the source file named in the
  first column, under `packages/desktop_ui/src/`).
- An argument that changes while the component is up is a closure the component follows (`label~ : () -> String`,
  `disabled~ : () -> Bool`, `value~ : () -> T`), and so is every word it shows or says, even one that never changes
  (`title=fn() { "Billing" }`): a language chosen while the window is up turns them all. A plain `String` is an id, a
  key or a glyph's name. The signature in the source says which. An `on_*` argument is told the change: the caller owns the state.
- What a component says of its own (`Close`, `No results`, a chart's names for a screen reader) comes from one table,
  English unless the app says another: `desktop_ui::provide_words(root, fn() { desktop_ui::Words::zh() })` once at the
  root, or round a part. One word changed is `{ ..Words::en(), common: { ..CommonWords::en(), close: "Done" } }`; one
  component's own is its argument (`close_label`, or a group `words=fn() { … }`).
- `label` is the name a screen reader says and a test finds (`t.tap_by_name`); it is required on anything pressable.
- A `host` (`DialogHost`, `SheetHost`, `SonnerHost`, …) is made once by the caller and opened from anywhere;
  the component is put once in the window (§ Hosts below).
- An `icon` / `glyph` / `leading` is a semantic glyph name of `scripts/desktop_icon_map.txt` (`"search"`,
  `"file-plus"`), drawn in the suite's icon style.
- A look is said by role, never by value: `style` (`desktop_tokens::ButtonStyle`), `tone` (`SurfaceTone`, or a
  `desktop_tokens::Tone`), `edge` (`desktop_tokens::EdgeStyle`), `look` (`SidebarLook`, `TabsLook`,
  `desktop_tokens::SliderLook`), `shape` (`desktop_tokens::ControlShape`, `desktop_tokens::AvatarShape`), `emphasis`
  (`desktop_tokens::Emphasis`). What each draws: `TOKENS.md` §2.3; when to reach for them: `STYLES.md` §3. The "Use
  for" notes below describe the default look where they name a colour.
- What a component takes from the suite's preset is not an argument: a field filled or outlined and how it shows the
  keys (`FieldStyle`, `FocusRingStyle`), a menu's look and its lit row (`MenuLook`, `MenuAccent`), a toolbar's, a menu
  row's, a tree's, a table's and a segmented control's measures (`MetricsProfile`, `TOKENS.md` §9.1), how close every control and row stands
  (`Density`, §9.2), every control a
  capsule (`ControlShape`), corners (`RadiusOverride`), how heavy titles and a metric's figures are (`DisplayWeight`),
  the canvas's tone (`CanvasTone`), a brand's own fill and the ink on it. Say them once on the `SuitePreset`
  (`TOKENS.md` §10, `STYLES.md` §2).

Sections: [Buttons and toggles](#buttons-and-toggles) · [Selection and sliders](#selection-and-sliders) · [Text and forms](#text-and-forms) · [Search and filters](#search-and-filters) · [Pickers and dates](#pickers-and-dates) · [Menus and popovers](#menus-and-popovers) · [Dialogs and sheets](#dialogs-and-sheets) · [Feedback and notices](#feedback-and-notices) · [Navigation and tabs](#navigation-and-tabs) · [Layout and surfaces](#layout-and-surfaces) · [Data and tables](#data-and-tables) · [Charts and metrics](#charts-and-metrics) · [Code and diffs](#code-and-diffs) · [AI chat and prompts](#ai-chat-and-prompts)

## Buttons and toggles

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Button`**<br>`button.pion` | `label`, `on_press` | `kind`, `size`, `icon`, `trailing_icon`, `fill`, `disabled`, `loading`, `liquid`, `said_by`, `haptic`, `style`, `shape`, `flush`, `lead`, `value`, `link`, `value_room`, `shimmer` | Any labelled act. `Ink` is the one main call to action of a view (ink by default, the brand under `CtaSource::Accent`); `Accent` for the single accented commit (on the accent's fill: a brand's own colour as it is, what reads on it its words); `Outline`/`Secondary` beside it; `Ghost` in dense chrome; `Destructive` to delete; `Link` inline. `style`: a look by role over the kind's (a tinted accent, an outlined danger, a solid positive); `shape=Capsule`: round ends whatever the suite's style. `flush=ControlFlush::End` (`Start`): a clear button at a row's end, its words on the row's edge, its ground out past it. `shimmer` (followed): a light passes over it every three seconds, for the one act a page is there for; none while it loads, is off or motion is reduced. | Two `Ink` buttons side by side; an icon with no words (`IconButton`); a state that stays on (`Toggle`). |
| **`IconButton`**<br>`icon_button.pion` | `label`, `on_press` | `kind`, `size`, `shape`, `disabled`, `liquid`, `haptic`, `compact_layout`, `flush`, `icon`, `turn`, `mark`, `turned`, `acts`, `link`, `shimmer` | A glyph-only act in a toolbar, a row or a card head (`flush=ControlFlush::End`: its glyph on the head's edge). Always wrap in `Tooltip`; `label` is its spoken name. `acts`: its glyph plays its act once at each press (copy, send, refresh); `turned` (followed): the glyph has another state and turns into it (an eye, a bell, a pin). `shimmer`: as `Button`'s. | The main commit of a form; anything whose meaning needs words. |
| **`ButtonGroup`**<br>`button_group.pion` | `label`, `children` | `vertical`, `size` | 2–5 related buttons joined on one seam (undo/redo, a range). | Mutually exclusive choices (`Segmented`, `ToggleGroup(single=true)`). |
| **`SplitButton`**<br>`split_button.pion` | `label`, `on_press` | `menu_label`, `entries`, `on_menu`, `open`, `icon`, `kind`, `size`, `disabled` | A button and its menu's chevron joined into one control (a commit with its other ways to commit, a tool with its variants): a seam standing `split_divider_inset` in, the chevron 24 wide, a soft round under it while its menu is open. `entries`: a menu of its own; otherwise `on_menu` and `open`. | Two separate acts side by side (`ButtonGroup`); a menu with no default act (`DropdownMenu`). |
| **`Toggle`**<br>`toggle.pion` | `label`, `on`, `on_change` | `icon`, `text`, `variant`, `size`, `disabled`, `turn`, `value`, `turned` | One formatting or view flag that stays on (bold, pin); `turned` (followed): its glyph turns into its other state. | A setting that takes effect on its own (`Switch`); a choice among several (`ToggleGroup`). |
| **`ToggleGroup`**<br>`toggle_group.pion` | `label`, `items`, `value`, `on_change` | `single`, `variant`, `size`, `vertical`, `joined`, `disabled` | A set of flags, single or multiple, with roving focus (alignment, text style). | Switching views of a page (`Segmented`, `Tabs`). |
| **`Toolbar`**<br>`toolbar.pion` | `label`, `items` | `vertical`, `disabled`, `more_label` | A compact bar of buttons, toggles and links that is one Tab stop (`toolbar_button`, `toolbar_toggle`, `toolbar_link`, `toolbar_separator`, `toolbar_group`: items set together, on a well where the suite's metrics say). A design tool's suite floats it (`MetricsProfile::DesignTool`). A row wider than its holder moves its last items whole into a `⋯` menu (`more_label`). | Page navigation (`Tabs`, `TabNav`); more than one row of controls. |

## Selection and sliders

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Switch`**<br>`switch.pion` | `label`, `on`, `on_change` | `disabled` | A setting that applies at once (auto-save). | A choice that waits for Save (`Checkbox`); a formatting flag (`Toggle`). |
| **`Checkbox`**<br>`checkbox.pion` | `label`, `checked`, `on_change` | `mixed`, `detail`, `words`, `disabled` | One independent option, also mixed (`mixed`), with a line of detail. `words=false`: the box alone in a table's or a list's row, its label read out. | An immediate system setting (`Switch`); one of several exclusive (`RadioGroup`). |
| **`RadioGroup`**<br>`radio_group.pion` | `label`, `value`, `on_change`, `choices` | `across`, `disabled` | 2–6 exclusive choices all visible, with details. | More than ~6 (`Select`); a view switch (`Segmented`). |
| **`Slider`**<br>`slider.pion` | `value`, `on_change`, `label` | `min`, `max`, `step`, `leading`, `trailing`, `disabled`, `look`, `origin` | A continuous or stepped value where the position matters more than the number. `look=desktop_tokens::SliderLook::Scrubber`: a media player's progress line, its played part in the accent's fill under a compact 12pt knob. `origin`: a value that goes both ways (a brightness from `-50` to `50`) is filled from there up or down to its knob; a scrubber takes none. | An exact number (`NumberInput`, `Stepper`). |
| **`RangeSlider`**<br>`range_slider.pion` | `low`, `high`, `on_change`, `label` | `min`, `max`, `step`, `min_gap`, `low_label`, `high_label`, `disabled` | A low and a high bound on one track (`min_gap` keeps them apart). | A single value (`Slider`). |
| **`Stepper`**<br>`stepper.pion` | `value`, `on_change`, `min`, `max`, `label` | `step`, `decrement_label`, `increment_label`, `disabled` | A small integer nudged up or down (seats, copies). | A wide range or a typed value (`NumberInput`). |
| **`Rating`**<br>`rating.pion` | `label`, `value` | `on_change`, `count`, `half`, `read_only`, `disabled`, `ink` | A star score, whole or half, also read-only as a meter. | A yes/no reaction (`ReactionBar`, `MessageActions`). |
| **`CheckboxGroup`**<br>`checkbox_group.pion` | `label`, `value`, `on_change`, `choices` | `across`, `named`, `disabled` | Several checkboxes under one label with one disabled state. | Rich options with a glyph and text (`CheckboxCards`). |

## Text and forms

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Input`**<br>`input.pion` | `field` | `placeholder`, `label`, `size`, `leading`, `prefix`, `suffix`, `clear`, `clear_label`, `mono`, `keyboard`, `max_length`, `on_submit`, `on_change`, `invalid`, `disabled` | One line of text: `FieldSize` S/M/L, a leading glyph, prefix/suffix, clear. Outlined or filled, its focus a deep grey line or the accent's frame, as the preset says. | Search (`SearchField`); several lines (`Textarea`); a secret (`PasswordField`). |
| **`Textarea`**<br>`textarea.pion` | `field` | `placeholder`, `label`, `rows`, `max_rows`, `max_length`, `counter`, `on_change`, `on_submit`, `invalid`, `disabled` | Several lines that grow from `rows` to `max_rows`, optional counter. | Rich or Markdown text (`MarkdownEditor`); a chat box (`ChatComposer`). |
| **`PasswordField`**<br>`password_field.pion` | `field` | `placeholder`, `label`, `size`, `strength`, `strength_of`, `strength_word`, `strength_name`, `show_label`, `hide_label`, `revealed`, `on_reveal`, `on_submit`, `on_change`, `invalid`, `disabled` | A secret with reveal and an optional strength meter, its word on a line of its own under the bars. | A one-time code (`InputOTP`). |
| **`InputGroup`**<br>`input_group.pion` | `field` | `placeholder`, `label`, `size`, `start`, `end`, `clear`, `clear_label`, `keyboard`, `on_submit`, `on_change`, `invalid`, `disabled` | An input with text, unit, icon or button add-ons inside one box (`InputAddon`). | A single leading glyph (`Input(leading=…)`). |
| **`InputOTP`**<br>`input_otp.pion` | `field` | `length`, `groups`, `label`, `secure`, `numeric`, `on_complete`, `invalid`, `disabled`, `valid`, `valid_label`, `fill` | A fixed-length code or PIN in grouped cells. | Free text. |
| **`Field`**<br>`field.pion` | `label`, `children` | `required`, `description`, `error`, `disabled`, `field` | Label + control + one line of description or live error. Wrap every form control in it. | A control that already says its own label (a `Switch` row in a `WellGroup`). |
| **`Form`**<br>`form.pion` | `children` | `layout`, `label`, `on_submit`, `summary`, `disabled`, `footer` | A set of `Field`s laid `Vertical` or `Horizontal`, groups, error summary, ⌘Return submit. | A single inline control; a filter bar. |
| **`WizardStepper`**<br>`wizard_stepper.pion` | `label`, `steps`, `at`, `on_change`, `on_finish`, `body` | `validate`, `back_label`, `next_label`, `finish_label` | A linear multi-step flow with per-step validation. | Steps of unequal weight in one card (`MorphTray`); free navigation (`Tabs`). |

## Search and filters

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`SearchField`**<br>`search_field.pion` | `field` | `placeholder`, `label`, `clear_label`, `shortcut`, `on_submit`, `floating`, `disabled`, `size`, `trailing` | The search of a page or a list, with clear and a shortcut badge. | A command launcher (`CommandDialog`); filtering a `DataTable` (built in). |
| **`SearchButton`**<br>`search_button.pion` | `label`, `on_press` | `keys`, `size`, `said_by` | What looks like a search field and opens a palette (`CommandDialog`), its key caps at its end. | Typing in place (`SearchField`). |
| **`ScopeBar`**<br>`scope_bar.pion` | `scopes`, `selected`, `on_select`, `shown` | `label`, `disabled` | The scopes of a search, shown while it is active; in less room than they take the row scrolls, the chosen one in sight. | Top-level navigation. |
| **`FilterBar`**<br>`filter_bar.pion` | `items`, `active`, `on_toggle`, `on_clear_all` | `label`, `clear_label`, `disabled` | The active filters as pills with one Clear. | Choosing the filters (`FilterMenu`). |
| **`ChoiceChips`**<br>`chips.pion` | `labels`, `selected`, `on_select`, `label` | `disabled`, `look`, `size`, `value_by` | `ChoiceChips`: one of a few short choices in a wrapping row; `Chip`/`ChipRow` for removable or custom chips. | More than ~8 choices (`Select`, `Combobox`). |
| **`TokenField`**<br>`token_field.pion` | `tokens`, `on_add`, `on_remove`, `field`, `placeholder`, `label` | `remove_label`, `disabled` | Typed entries that turn into removable chips (recipients, tags). | Choosing from a fixed list (`Combobox(multiple=true)`). |
| **`FilterMenu`**<br>`filter_menu.pion` | `groups`, `chosen`, `on_toggle`, `on_clear_all` | `open`, `on_close`, `title`, `clear_label`, `empty_label`, `navigate_label`, `select_label` | A grouped filter panel with check boxes, folding groups and keys. | Two or three filters (`ChoiceChips`, `Select`). |

## Pickers and dates

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`AmountDisplay`**<br>`amount_display.pion` | `text` | `prefix`, `placeholder`, `refused`, `label`, `fill`, `group` | A large amount, its whole digits grouped by three, that shrinks as it grows and shakes off a refused key. | A figure in running text (`FigureLabel`). |
| **`ColorPicker`**<br>`color_picker.pion` | `color`, `on_change` | `mode`, `presets`, `label`, `copy_text`, `on_copied`, `card` | Choosing a colour by sliders or grid, with presets and a copyable hex. `ColorWell` is its trigger. | Picking among a few brand colours (`Swatch` in a `RadioGroup`-like row). |
| **`MediaPickerField`**<br>`dropzone.pion` | `items`, `on_remove`, `on_add` | `on_files`, `label`, `add_label`, `disabled` | Attachment tiles with progress, remove and a drop target. `Dropzone` is the bare drop area. | A chat's attachments (`ChatComposer(attachments=…)`). |
| **`Select`**<br>`select.pion` | `label`, `options`, `value`, `on_change` | `placeholder`, `icon`, `disabled`, `size`, `variant`, `content_variant`, `position`, `radius`, `high_contrast`, `open`, `lead` | One of a known list, 5–50 options, grouped. Opens instantly when enabled and nonempty. `ItemAligned` lays the chosen option over the trigger. The list fits short windows and announces the highlighted option. Give each choice a distinct value. For a repeated value only the first row is checked. | Fewer than 5 visible choices (`RadioGroup`, `Segmented`); searching (`Combobox`). |
| **`Combobox`**<br>`combobox.pion` | `label`, `options`, `value`, `on_change` | `multiple`, `placeholder`, `search`, `empty`, `icon`, `disabled`, `open`, `query` | A long list filtered by typing, single or multiple. | A short list (`Select`); free entries (`TokenField`). |
| **`Calendar`**<br>`month_calendar.pion` | `value`, `on_change` | `label`, `today`, `min_date`, `max_date`, `is_disabled`, `presets`, `words` | An inline month for a day (`Calendar`) or a range (`RangeCalendar`), with presets. | A field in a form (`DatePicker`). |
| **`DatePicker`**<br>`date_picker.pion` | `label`, `value`, `on_change` | `placeholder`, `today`, `min_date`, `max_date`, `is_disabled`, `presets`, `disabled`, `open`, `words` | A form field that opens a calendar (`DateRangePicker` for a range). In a window too narrow for both, the presets stand over the month. | An always-visible calendar (`Calendar`). |
| **`TimePicker`**<br>`time_picker.pion` | `label`, `value`, `on_change` | `hour12`, `step`, `wheels`, `placeholder`, `disabled`, `open`, `field` | A time of day by wheels or typing, 12 or 24 hours. | A duration (`NumberInput` with a unit). |

## Menus and popovers

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`DropdownMenu`**<br>`dropdown_menu.pion` | `label`, `entries`, `trigger` | `feel`, `along`, `disabled`, `host`, `place`, `value` | Acts on what a control stands for: actions, checks, radios, submenus (`MenuEntry`). `place`: beside its trigger or a panel (`MenuPlace`) in place of under it. Opens in the look the preset gives its menus (`MenuLook`), its lit row quiet or on the accent's fill (`MenuAccent`), as every menu does. | Choosing a value (`Select`); navigation; the only way to a primary act. |
| **`ContextMenu`**<br>`context_menu.pion` | `entries`, `children` | `label`, `disabled`, `host` | The same acts on a right click, a long hold or the menu key inside an area. | The only way to reach an act: every entry needs another route. |
| **`MenuList`**<br>`menu_list.pion` | `entries` | `selected`, `label` | A menu standing in its page, never opened nor closed (an account's places beside its page, a settings pane's sections): a menu's own rows, in the look the preset gives its menus, the row called `selected` lit; one stop of Tab, ↑ ↓ Home End along it. | Acts on one thing (`DropdownMenu`); an app's whole navigation (`Sidebar`). |
| **`Menubar`**<br>`menubar.pion` | `menus` | `label`, `host` | An application's menus in a bar; gliding along it swaps menus at once. | A page's local actions (`Toolbar`, `DropdownMenu`). |
| **`EditMenu`**<br>`edit_menu.pion` | `label`, `actions`, `trigger` | `feel`, `disabled`, `host` | Cut, copy, paste beside selected text. | Anything but text editing acts. |
| **`ProfileMenu`**<br>`profile_menu.pion` | `accounts` | `current`, `on_switch`, `entries`, `label`, `named`, `switch_title`, `host` | The account switcher and account acts behind an avatar. | General settings navigation (`Sidebar`). |
| **`CommandDialog`**<br>`command.pion` | `open`, `items`, `on_select` | `label`, `placeholder`, `empty`, `shortcut`, `rows`, `wraps`, `scopes`, `foot` | Every act of the app by typing, on ⌘K. `scopes` (`CommandScopes`): a row of what it looks through, under its search line; `foot` (`CommandFoot`): its keys and how many it found; a choice's `detail` stands after its label. Opens and closes with no animation; Tab keeps the keys on its search line, ringed inside the palette. `Command` is the inline list. Both show the first enabled choice on opening and tell screen readers which option the keys are on. | A list search with results as pages (`SearchField`); fewer than ~10 commands. |
| **`Popover`**<br>`popover.pion` | `open`, `label`, `trigger`, `content` | `side`, `along`, `width`, `pad`, `layer` | A little interactive content beside its control: quick settings, a small form. | Words only (`Tooltip`); a task that needs focus (`Dialog`, `Sheet`); a list of acts (`DropdownMenu`). |
| **`HoverCard`**<br>`hover_card.pion` | `label`, `trigger`, `content` | `side`, `along`, `width`, `layer`, `open` | A preview of what a link, a name or an avatar stands for, on hover or focus. `trigger` answers the node whose hover and focus open it (a `Link`'s own). | Anything a person must be able to press on touch; essential information. |
| **`Tooltip`**<br>`tooltip.pion` | `text`, `children` | `side`, `disabled`, `text_by`, `group`, `layer`, `keys` | A control's name after the pointer rests (500 ms; neighbours at once), the keys that do the same as caps after it (`keys`). | Information needed to use the control; interactive content (`Popover`). |
| **`ReactionBar`**<br>`reaction_picker.pion` | `reactions` | `choices`, `picker`, `add_label`, `layer` | Emoji reactions with counts and a picker. | A rating (`Rating`); thumbs on an answer (`MessageActions`). |

## Dialogs and sheets

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Dialog`**<br>`dialog.pion` | `host` | `scrim`, `on_key` | A short modal task: a title, a message, review rows or a small body, answers at its foot. `size=DialogSize::Wide` (on `show`) for code or a table; `on_key`: an app's shortcut that holds over it. | A long or scrolling task (`Sheet`); a destructive confirmation (`AlertDialog`); a notice (`Toast`). |
| **`AlertDialog`**<br>`alert_dialog.pion` | `host` | (none) | Confirming what cannot be undone: no ×, the scrim does nothing, focus starts on Cancel. | Anything undoable (do it, then offer Undo in a `Toast`); information. |
| **`Sheet`**<br>`sheet.pion` | `host`, `title`, `children` | `side`, `description`, `actions`, `close_label`, `scrim` | A side panel for a longer task that keeps the page in view (filters, details, edit). | A two-button question (`Dialog`); permanent navigation (`Sidebar`). |
| **`Drawer`**<br>`drawer.pion` | `host`, `title`, `children` | `description`, `actions`, `close_label`, `scrim` | A bottom panel a pointer drags between two rests or flings away. | A desktop form (`Sheet`): prefer it only where dragging matters. |
| **`SideDrawer`**<br>`side_drawer.pion` | `open`, `label`, `children` | `scrim`, `close_label` | An app's navigation from a narrow window's start edge: dragged or flicked back, closed by its scrim or Escape. | A side panel with a task (`Sheet`); a wide window's navigation (`Sidebar`). |
| **`MorphTray`**<br>`morph_tray.pion` | `host` | (none) | One card that goes step to step and opens out to a panel without closing. | A single step (`Dialog`); a linear form (`WizardStepper`). |
| **`ShareDialog`**<br>`share_dialog.pion` | `host` | (none) | Sharing a link with copy feedback and destinations. | A generic dialog. |

## Feedback and notices

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Toast`**<br>`toast.pion` | `title` | `kind`, `description`, `action`, `on_close` | One short notice card; rendered by `Sonner`, or inline as a specimen. | Standing alone as a notification system (use a `SonnerHost`). |
| **`Sonner`**<br>`sonner.pion` | `host` | `position`, `expand`, `label` | The window's stack of timed notices: `SonnerHost::show` from anywhere; one `Sonner` per window. | Errors a person must answer (`AlertDialog`); a field's error (`Field`). |
| **`Alert`**<br>`alert.pion` | `title` | `tone`, `description`, `actions`, `on_close`, `close_label` | A notice inside a page that stays until dealt with, with actions. | A passing confirmation (`Sonner`); a tip in prose (`Callout`). |
| **`Banner`**<br>`banner.pion` | `title`, `children` | `open`, `tone`, `description`, `actions`, `closable`, `on_close`, `close_label` | A notice across the top of a page or window that closes away. | One section's notice (`Alert`). |
| **`EmptyState`**<br>`empty_state.pion` | `title` | `glyph`, `description`, `primary`, `secondary` | A view with nothing in it yet: a glyph, a sentence, the next step. | Loading (`Skeleton`); an error (`Alert`). |
| **`Callout`**<br>`callout.pion` | `text` | `title`, `glyph`, `tone`, `variant`, `high_contrast`, `size` | A tinted note inside documentation or settings prose. | A status that needs action (`Alert`). |
| **`Skeleton`**<br>`skeleton.pion` | (none) | `height`, `width`, `radius`, `label` | Placeholders shaped like what loads (`SkeletonText`, `SkeletonCard`, `SkeletonTable`, `SkeletonCircle`). | Work of unknown shape (`Spinner`); progress with a known share (`ProgressBar`). |
| **`Badge`**<br>`a_badge.pion` | `kind` | `tone`, `emphasis` | A dot, a count or a short word in a tone, on an avatar or a row; `emphasis=Solid` a solid capsule, any lighter one a soft wash, over what its kind draws by itself. | A removable filter (`Chip`); a workflow state (`StatusIcon`). |
| **`ProgressBar`**<br>`a_progress.pion` | `value` | `ink`, `label`, `live` | A known share of work, as a bar (`ProgressBar`) or a ring (`ProgressRing`). | Unknown duration (`Spinner`). |
| **`Spinner`**<br>`a_spinner.pion` | (none) | `size`, `ink`, `label`, `size_by`, `sizes` | Work of unknown duration, in a button or a row. | A whole page loading (`Skeleton`). |

## Navigation and tabs

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Sidebar`**<br>`sidebar.pion` | `groups`, `selected`, `on_select`, `rail` | `label`, `shortcut`, `collapse`, `expand`, `layer`, `look`, `selection_tone`, `density`, `head`, `foot` | The app's places down its side: groups (followed), badges, nested rows, a rail on ⌘B; it scrolls, only the rows in sight made, one Tab stop with ↑ ↓ ← → Home End. `look`: `Recessed` (its own grey), `Flush` (the page's canvas), `Inverted` (the other look), `Branded` (the brand's deep colour, the accent's where no brand is said, in either look). | Views of one page (`Tabs`); a tree of files (`TreeView`). |
| **`SidebarRow`**<br>`sidebar_row.pion` | `label` | `on_press`, `kind`, `icon`, `lead`, `value`, `count`, `selected`, `open`, `entries`, `host`, `density`, `reused`, `on_hover` | One row of a navigation an app lays out itself (thousands of rows windowed, a menu among the places): `Place`, `Title`, `Nested`. | A whole navigation of known places (`Sidebar`). |
| **`Tabs`**<br>`tabs.pion` | `labels`, `selected`, `on_select` | `look`, `glyphs`, `label`, `disabled`, `tone`, `size` | Views of one page: `Underline` for a document or settings pane (its hairline starts under the first tab's words), `Pill` for a toolbar, `Text` for a panel switch, `Document` for a browser's or an editor's open documents (the chosen tab rising out of a well's strip as one outline, its feet turned out). `tone`: the role its mark takes (the underline in the tone, the pill a wash of it). | Top-level places (`Sidebar`); 2–4 short choices of a control (`Segmented`). |
| **`TabPanels`**<br>`tab_panels.pion` | `labels`, `selected`, `panel` | | What the `Tabs` over it show: a panel a tab, the chosen one's made and read out as its tab's panel. Given the same `labels` and `selected` as the strip. | Tabs that go to another page (`Breadcrumb`, `Sidebar`, `Link`). |
| **`Segmented`**<br>`segmented.pion` | `labels`, `selected`, `on_select` | `size`, `glyphs`, `label`, `fill`, `disabled`, `dots`, `dividers`, `names`, `shape` | 2–5 short choices or view modes with a gliding knob; `size` unsaid is the suite's (`SegmentedSize::FromSuite`). | Navigation between pages (`Tabs`, `TabNav`). |
| **`NavigationMenu`**<br>`navigation_menu.pion` | `items` | `label` | A site-style top navigation whose one panel glides between triggers. | An app's main navigation (`Sidebar`). |
| **`Breadcrumb`**<br>`breadcrumb.pion` | `crumbs`, `on_crumb` | `mark`, `glyphs`, `most`, `label`, `more`, `wraps` | The way down to the current page; folds its middle into a menu, and in a bar is cut before the buttons beside it. | Sibling views (`Tabs`). |
| **`Pagination`**<br>`pagination.pion` | `pages`, `current`, `on_page` | `label`, `previous`, `next`, `disabled` | Page numbers of a long result, fewer of them where the room is narrow. | A `DataTable` (paging built in with `page_size`). |
| **`TabNav`**<br>`tab_nav.pion` | `tabs`, `active`, `on_select` | `label`, `size`, `high_contrast`, `disabled` | A link bar between pages, in three sizes; scrolls across where its tabs do not fit. | Views kept inside one page (`Tabs`). |

## Layout and surfaces

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Accordion`**<br>`accordion.pion` | `items`, `open`, `on_change`, `content` | `multiple`, `disabled`, `size` | Several titled sections, one or many open. | One section (`Collapsible`, `DisclosureGroup`). |
| **`Collapsible`**<br>`accordion.pion` | `title`, `open`, `on_toggle`, `children` | `disabled` | One bare section that shows or hides. | A settings group in a well (`DisclosureGroup`). |
| **`DisclosureGroup`**<br>`accordion.pion` | `title`, `open`, `on_toggle`, `children` | `disabled` | One section in a grey well with a turning chevron. | Several in a row (`Accordion`). |
| **`ResizablePanelGroup`**<br>`resizable.pion` | `children` | `direction`, `on_layout` | Panes with draggable handles and limits (`ResizablePanel`, `ResizableHandle`). | Sidebar + detail (`SplitView`). |
| **`SplitView`**<br>`resizable.pion` | `sidebar`, `detail` | `width`, `default_width`, `least`, `most`, `label`, `disabled` | A sidebar and a detail with a draggable, double-click-reset divider. | More than two panes (`ResizablePanelGroup`). |
| **`ScrollArea`**<br>`scroll_area.pion` | `children` | `axis`, `height`, `scroll`, `label` | A bounded box that scrolls with thin overlay bars. `label`: where nothing in it takes the keys, it is a Tab stop itself, scrolled by the arrows, Page Up / Down, Home and End. | A long uniform list (use the windowed `DataTable`, `PeopleList`, `MessageScroller`). |
| **`TreeView`**<br>`tree_view.pion` | `nodes`, `expanded`, `on_expand`, `selected`, `on_select` | `label`, `guides`, `density`, `selection_tone` | Nested things with guides, disclosure and arrow keys; `density` unsaid is the suite's (`TreeDensity::FromSuite`: a design tool's `Spacious` 32 / 24 layers, its chosen row flush). | Flat navigation (`Sidebar`). |
| **`ChatBubble`**<br>`a_shape.pion` | `children` | `tail`, `tone`, `radius` | A message's bubble with its tail (`BubbleTail::BottomStart` / `BottomEnd`) as one outline, no seam; `tone=SurfaceTone::Solid(Tone::Accent)` for what you wrote. | A card (`Card`); a whole message row with its avatar (`Message`). |
| **`PopoverCaret`**<br>`a_shape.pion` | (none) | `side` | The small rounded caret a popover points with, its rim along the slanted edges alone. | A popover's own body (`Popover`). |
| **`ConnectorCurve`**<br>`a_shape.pion` | `width`, `height`, `from`, `to`, `c1`, `c2` | `tone`, `handles` | A canvas's cubic between two nodes, handles at its ends. | A chart's line (`Chart`). |
| **`ShapeCanvas`**<br>`a_shape.pion` | `width`, `height`, `build` | (none) | Any outline worked out of the theme (`ShapePath`: lines, quadratics, cubics, arcs cut within `paint::curve_tol(v.pixel_scale())`). | A glyph (`Glyph`); a corner (a node's `radius`). |
| **`Card`**<br>`card.pion` | `children` | `style`, `padded`, `tone`, `edge`, `liquid`, `lifted` | A grouped surface: `CardFilled` (flat grey) or `CardRaised` (the floating fill, the look's edge and low lift); `liquid` for one over a wallpaper, of glass where the material is; `tone=SurfaceTone::Tinted(…)` / `Solid(…)` for a toned one (what it holds reads on it by itself), `Wash(…)` for a tone fading down from its top, `edge` for an edge of its own; `CardHeader`, `CardFooter`, `WellGroup`, `WellRow`, `Section`. | Wrapping every block: a page is not a wall of cards. |
| **`ProjectCard`**<br>`card.pion` | `title`, `subtitle`, `on_press` | `cover`, `people`, `progress`, `disabled` | A project tile with cover, people and progress. | A generic card. |
| **`Item`**<br>`item.pion` | `title` | `subtitle`, `lead`, `trailing`, `actions`, `selected`, `on_press`, `disabled`, `status`, `meta`, `lead_mark`, `one_line`, `value`, `opens` | A list row: lead, title, second line, trailing, hover actions, `status`/`meta`; `opens`: a chevron at its end, for a row that opens something. A setting's row leads with `LeadTile` (a glyph on a quiet tile). | A table's row (`TableRow`); a menu's row (`MenuEntry`). |
| **`PeopleList`**<br>`item.pion` | `people` | `selected`, `on_select`, `scroll` | A windowed list of people with avatars and selection (`AvatarGroup` for a cluster). | A handful of rows (`Item`). |
| **`ImageViewer`**<br>`image_viewer.pion` | `photos`, `open`, `index` | `label` | A cover grid that opens a zoomable viewer (`CoverGrid`, `PhotoStack`). | A single inline picture (`Photo`). |
| **`AudioPlayer`**<br>`audio_player.pion` | `media` | `label`, `download` | A sound with its controls on a card: play, volume, a timeline, speed and, where given, a download (`MediaDownload::new`, how it stands its app's to say: `DownloadState`). `media` is the framework's own `player::Media`, opened by the app. | A voice call going on (`VoiceSession`). |
| **`PhotoLoupe`**<br>`photo_loupe.pion` | `source`, `label` | `zoom`, `ratio`, `at`, `fine` | A photograph looked at closely where it stands: a round lens dragged or thrown over it (`fine`: a larger copy, asked for after the photograph, for the lens alone). | A photograph opened whole and zoomed (`ImageViewer`). |
| **`VideoPlayer`**<br>`video_player.pion` | `media` | `label`, `poster`, `ratio`, `place`, `download`, `float` | A video on a page (`place`: or in a message, smaller and edged) with its controls over its foot, and the whole window it opens into; the app owns its player (`player::Media`: opens it, closes it). `ratio` said beforehand keeps the page still. When the video moves, it waits for a still frame in two 40 ms intervals so one slow frame cannot exhaust both. `float`: it plays on in the window's small picture once out of sight (`VideoFloatHost`). | A picture (`Photo`, `ImageViewer`); the camera's own picture (`InlineCameraCard`). |
| **`VideoFloatHost`**<br>`video_float.pion` | `floats` | `area`, `clear` | The small picture a playing video goes on in once its frame has left the screen, over a window's root: one `VideoFloats` a window, a `VideoFloat` for each `VideoPlayer` that is to have it (`back`: shows the page and scrolls to the video). Sent back, or opened over the whole window, it goes at once, and the video is in its frame while the page is still on its way. One at a time; carried by the hand, kept in `area` and off `clear`. A list that lets go of its rows gets their players from `VideoFloats::media`, which opens and closes them. | A video opened over the whole window (`VideoPlayer` does that itself); the picture of a call (`VoiceSession`). |
| **`ClipTimeline`**<br>`clip_timeline.pion` | `clips`, `at`, `on_seek`, `chosen`, `on_choose`, `on_trim`, `on_move`, `zoom`, `on_zoom`, `picture` | `wave`, `on_seen`, `on_scrub`, `on_trimming`, `fps`, `label`, `disabled` | A film's clips one after another, their pictures over their sound: a clip pressed is chosen, cut by its two ends on whole frames, carried to another place; the playhead goes along the ruler. The clips are the app's: each act is told once as it is done (`on_trim`, `on_move`), and what the app does not take goes back. `picture(id, moment)` may come late (a grey stands in for `""`); only what is in sight is made, however long the film, and `on_seen` tells which moments those are. `clip_timeline_length` and `clip_timeline_frame` work out what a player shows. | One video's progress (`VideoPlayer`, `Slider` with `SliderLook::Scrubber`); agents' spans of time (`DiffTimeline`). |
| **`Carousel`**<br>`image_viewer.pion` | `count`, `index`, `slide` | `label`, `arrows` | Paged slides with arrows, dots, drag and keys. | Content a person must compare side by side. |
| **`Walkthrough`**<br>`promo.pion` | `pages`, `index`, `on_finish` | `finish` | A paged welcome tour with a finishing call to action. | A single tip (`FeaturePromo`). |
| **`FeaturePromo`**<br>`promo.pion` | `glyph`, `title`, `text`, `action` | `second`, `on_dismiss` | A dismissible card introducing one new feature. | A system notice (`Banner`). |
| **`SetupGuide`**<br>`promo.pion` | `title`, `steps`, `done`, `on_action` | (none) | A checklist of first steps with the next one ready. | A wizard (`WizardStepper`). |
| **`TipsPanel`**<br>`promo.pion` | `tips`, `index`, `on_dismiss` | (none) | Pageable tips with dismiss. | Required instructions. |
| **`DataList`**<br>`data_list.pion` | `items` | `orientation`, `size`, `label`, `on_copy` | Label and value pairs with tags, links and copyable values. | Tabular data (`Table`). |
| **`CheckboxCards`**<br>`choice_cards.pion` | `options`, `chosen`, `on_change`, `label` | `columns`, `size`, `disabled` | Options as cards, any number on. Fewer across where a card would be under `choice_card_least`. | Plain options (`CheckboxGroup`). |
| **`RadioCards`**<br>`choice_cards.pion` | `options`, `chosen`, `on_change`, `label` | `columns`, `size`, `disabled` | Options as cards, one chosen (`ChoiceTiles` for glyph tiles). Fewer across where a card would be under `choice_card_least`. | Plain options (`RadioGroup`). |
| **`Heading`**<br>`typography.pion` | `text` | `level`, `ink`, `lines`, `centered` | Prose on the ladder: `Heading`, `Blockquote`, `Quote`, `Em`, `Strong`, `InlineCode`, `Link`, `Inset`; plus the atoms `Label`, `Title`, `Body`, `Caption`, `Footnote`. | A size or weight written by hand. |
| **`DirectionProvider`**<br>`direction.pion` | `dir`, `children` | (none) | A subtree read right to left: rows, insets and arrow keys flip. | Mirroring one glyph. |
| **`Avatar`**<br>`a_avatar.pion` | `content` | `size`, `tint`, `badge`, `ring_by`, `whole`, `shape`, `presence`, `dashed`, `tint_by` | Initials, a glyph, a picture or a face of the library's own (`Face(n)`, a small creature with two eyes) in three sizes with a presence badge. `shape=desktop_tokens::AvatarShape::Rounded`: a rounded square for the disc. | A generic picture (`Photo`). |
| **`Kbd`**<br>`a_kbd.pion` | `keys` | `quiet`, `look`, `chord_sep` | Key caps and shortcuts as the platform writes them (`Shortcut`, `PlainShortcut`). | Typing a shortcut as text ("Cmd+K"). |
| **`Separator`**<br>`a_separator.pion` | (none) | `inset`, `tone`, `above`, `below`, `end`, `upright`, `shown` | A rule between groups or upright between items; tones `Rule`, `RuleHair`, `Cut`, `Hair`. | Space: use a gap (`Gap`, `Theme::gap`) before a line. |
| **`AspectRatio`**<br>`card.pion` | `children` | `ratio`, `ratio_by` | A box that keeps a ratio for media and previews. | Fixed-size thumbnails. |

## Data and tables

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`Table`**<br>`table.pion` | `children` | `label`, `density`, `rules`, `row_style` | A small structured table (`density` unsaid the suite's, `TableDensity::FromSuite`: a workspace's 50pt rows, a media app's 56pt under spaced capitals) written part by part (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`). A column of a share is never under `table_share_least`: a narrower table pans across. | More than a screenful, sorting or selection (`DataTable`). |
| **`DataTable`**<br>`data_table.pion` | `label`, `columns`, `count`, `row_id` | `selected`, `on_select`, `actions`, `page_size`, `body_h`, `search`, `placeholder`, `scroll`, `row_label`, `outdent` | Any real data set: windowed rows, sort, filter, column toggles, selection, row actions, paging; headings, words and footer start on one line with the search above. Its body is one Tab stop: ↑ / ↓, Page Up / Down, Home and End go row to row, Space chooses. | A dozen static rows (`Table`); key/value facts (`DataList`). |
| **`FrameMeter`**<br>`frame_meter.pion` | `scroll` | `label` | How long a scroll's frames really took, beside its title (`DataTable(scroll=)`). | A loading or progress state (`ProgressBar`, `Spinner`). |
| **`DecisionTable`**<br>`decision_table.pion` | `label`, `conditions`, `actions`, `rules` | `selected`, `on_select`, `confidence`, `hits` | Rules as conditions × actions with confidence and hits. | Generic data. |
| **`ReorderList`**<br>`reorder_list.pion` | `label`, `items`, `on_move` | `detail`, `disabled` | A list reordered by drag or keys; two rows may share a title. | A ranking with numbered badges (`RerankList`). |
| **`KanbanBoard`**<br>`kanban.pion` | `label`, `columns`, `cards`, `on_move` | `rows`, `disabled` | Work moved from one state to the next: cards dragged (or moved by the keys) across columns; `kanban_moved` gives the cards as moved. One Tab stop: the arrows, Home and End go card to card, Space takes one. | One list put in order (`ReorderList`). |
| **`RerankList`**<br>`reorder_list.pion` | `label`, `items`, `on_move` | `detail`, `disabled` | A numbered ranking whose badges update in place. | Free ordering without rank (`ReorderList`). |

## Charts and metrics

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`BarChart`**<br>`chart.pion` | `data` | `categories`, `stacked`, `horizontal`, `height`, `tooltip`, `axis`, `format`, `label`, `on_select` | Comparing categories; grouped, stacked or horizontal. Wrap in `ChartContainer`. | A trend over many points (`LineChart`). |
| **`LineChart`**<br>`chart.pion` | `data` | `categories`, `curve`, `height`, `tooltip`, `axis`, `format`, `label`, `on_select` | Trends over time, several series, solid or dashed. | Parts of a whole (`PieChart`, `BreakdownChart`). |
| **`AreaChart`**<br>`chart.pion` | `data` | `categories`, `stacked`, `expand`, `curve`, `height`, `tooltip`, `axis`, `format`, `label`, `on_select` | Volume over time, stacked or normalised to 100%. | Precise comparison of series (`LineChart`). |
| **`PieChart`**<br>`chart.pion` | `values` | `categories`, `tones`, `donut`, `height`, `tooltip`, `legend`, `name`, `format`, `label`, `on_select` | A few shares of a whole, pie or donut. | More than ~5 slices (`BreakdownChart`, `BarChart`). |
| **`RadarChart`**<br>`chart.pion` | `data` | `categories`, `height`, `legend`, `tooltip`, `format`, `label`, `on_select` | Several axes compared, each named round it (`RadialBarChart` for progress rings). | Time series. |
| **`TrendLine`**<br>`chart.pion` | `values` | `tone`, `area`, `height`, `label` | A sparkline beside a figure (`FigureLabel`, `NameLabel`). | A chart a person reads values off. |
| **`MetricCard`**<br>`metric_card.pion` | `label`, `value`, `trend` | `format`, `change`, `up_is_good`, `caption`, `glyph`, `tone` | A headline figure with its change and a sparkline (`StatCard` without one), its figures as heavy as the preset's display weight says. | A table of numbers. |
| **`KpiChart`**<br>`metric_card.pion` | `label`, `periods` | `selected`, `on_select`, `format`, `up_is_good`, `tone`, `height` | One KPI with a period switch over a bar chart. | Several KPIs (a row of `MetricCard`). |
| **`BreakdownChart`**<br>`breakdown_chart.pion` | `items` | `format`, `total_label`, `label` | Shares as one bar with a legend and totals (`ShareBar`, `CompactBreakdown`). | Change over time. |
| **`CostWaterfall`**<br>`breakdown_chart.pion` | `steps` | `format`, `up_is_good`, `height`, `label`, `on_select` | How steps add to and take from a total (`MeteringChart` for quota). | Plain categories (`BarChart`). |
| **`Gauge`**<br>`telemetry_meters.pion` | `value` | `most`, `format`, `tone`, `label`, `height` | One value against a limit with warning and danger thresholds (`UsageMeter` as a bar). | A history (`LineChart`). |
| **`LatencyRange`**<br>`telemetry_meters.pion` | `samples` | `format`, `tone`, `label`, `on_select` | p50/p95/p99 bands per sample over the scale's figures (`RangeBar` for min/max). | A single average. |
| **`TokenBudget`**<br>`telemetry_meters.pion` | `parts`, `budget` | `format`, `label` | A budget split into parts (`TokenForecast` for the run rate). | Money over time (`BillingSchedule`). |
| **`BillingSchedule`**<br>`billing_schedule.pion` | `lines`, `items` | `cycle`, `today`, `invoices`, `start_name`, `end_name`, `label`, `on_select` | Billing cycles on lanes: paid, current, due, invoices. | Generic timelines. |
| **`RateLimitPlanner`**<br>`billing_schedule.pion` | `limits` | `format`, `label` | Quota meters with their reset windows. | One meter (`UsageMeter`). |

## Code and diffs

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`CodeBlock`**<br>`code_block.pion` | `code` | `lang`, `title`, `numbers`, `marked`, `max_lines`, `head`, `gives_way`, `copy_text`, `on_copied`, `words` | Highlighted code with line numbers, marked lines and a copy button (`CopyButton`). `gives_way` in a dialog: its lines scroll where the window is short. | A word of code in prose (`InlineCode`). |
| **`InlineDiff`**<br>`inline_diff.pion` | `before`, `after` | `lang`, `layout`, `on_layout`, `file`, `numbers`, `context`, `max_lines`, `words` | A unified or split diff with a revision timeline (`DiffTimeline`). | Structured before/after fields (`ChangeSummary`). |
| **`ChangeSummary`**<br>`change_summary.pion` | `entries` | `words` | Before/after rows with review tags (`ReviewTag`, `SummarySection`). | Source code changes (`InlineDiff`). |
| **`MarkdownView`**<br>`markdown_view.pion` | `source` | `on_link`, `on_task`, `copy_text`, `on_copied`, `words`, `measured`, `decorate` | Render headings, tasks, tables and code natively. `measured=true` in a column wider than words are read well (its words `measure_read` 40 ems at the most, code and tables all of it). Bold, italic and strikethrough marks touch the words they enclose. Spaces keep the stars in `2 * 3 * 4` visible. Underscores in names stay visible, while `(_word_)` puts only the word in italics. | Editing (`MarkdownEditor`). |
| **`MarkdownEditor`**<br>`markdown_editor.pion` | `host` | `assistant` | A block editor with toolbar, @mentions and an assistant (`MarkdownEditorHost`). In paragraphs and quotes, ordinary line endings join the words. A trailing backslash or two spaces make a hard break. The editor saves hard breaks with a backslash. List items in the editor fit on one line. Document offsets (including `DocEdit.caret`, `DocMention.start` and `put_caret`) count UTF-8 bytes. Only the underlying field counts UTF-16 units. An @ can follow Chinese or Japanese text directly. | One paragraph of plain text (`Textarea`). |
| **`ReviewCenter`**<br>`review_center.pion` | `items`, `chosen`, `on_choose`, `on_decide`, `detail` | `words` | An approval queue with comment threads (`CommentThread`, `CommentsPanel`). | A simple list of items (`Item`). |
| **`EmailDraft`**<br>`review_center.pion` | `to`, `subject`, `body`, `on_send` | `on_regenerate`, `copy_text`, `words` | An editable generated email with copy, regenerate, send. | A full mail composer (`MailCompose`). |

## AI chat and prompts

| Component | Required | Optional | Use for | Not for |
|---|---|---|---|---|
| **`AgentComposer`**<br>`chat_composer.pion` | `field`, `on_send`, `modes`, `mode`, `on_mode`, `running`, `on_stop` | `attachments`, `on_remove`, `on_attach`, `placeholder`, `label`, `floating`, `disabled`, `flight` | The agent's input: modes, attachments, send that turns into stop while `running`. `ChatComposer` is the base, `RichComposer` adds @ plugins. | A plain form field (`Textarea`). |
| **`Message`**<br>`message.pion` | `role`, `text` | `author`, `time`, `avatar`, `on_copy`, `on_retry`, `on_rate`, `rating`, `version`, `versions`, `on_version`, `more`, `reveal_on_hover`, `always_show_actions`, `enters`, `flight`, `flight_id` | A turn of a conversation with meta and hover actions; `Bubble`, `MessageGroup`, `MessageActions`, and the windowed `MessageScroller`. | A streaming assistant answer (`AiAnswer`). |
| **`AiAnswer`**<br>`ai_answer.pion` | `text` | `streaming`, `thinking`, `seconds`, `reasoning`, `on_copy`, `on_retry` | An assistant's answer: thinking line, streamed words, actions (`ResponseStream`, `CitedAnswer`, `ThinkingState`, `ReasoningSummary`). | A person's own message (`Message`). |
| **`LinkPreview`**<br>`link_preview.pion` | `title`, `host`, `on_open` | `picture`, `aspect`, `mine`, `enters` | A link in a conversation as the page it opens: its `og:image`, title and host in a message's bubble; words alone where there is no picture. | A link in running words (`Link`); an attached file (`AttachmentCard`). |
| **`SubChat`**<br>`sub_chat.pion` | `title`, `lead`, `on_open` | `detail`, `live`, `trail`, `lines`, `screen`, `aspect`, `action`, `on_action` | A side conversation live in the one it was opened from: a call, another person asked, a browser; the last things said (`SubChatLine`) or the screen. | The conversation itself (`MessageScroller`). |
| **`VoiceSession`**<br>`voice_bubble.pion` | `state`, `on_mute`, `on_end` | `level`, `muted`, `seconds`, `label` | A live voice session's status bar (`VoiceBubble` for a recorded message). | Text chat. |
| **`ModelPicker`**<br>`model_picker.pion` | `models`, `selected`, `on_select` | `label`, `disabled` | Choosing a model with provider metadata (`SmartRecommendation` banner). | A generic select (`Select`). |
| **`ModelRouter`**<br>`model_picker.pion` | `routes` | `title` | Routing shares; with `ModelCascade`, `ModelFit`, `ModelPull`, `ModelUsage`. | Choosing a model (`ModelPicker`). |
| **`PromptLibrary`**<br>`model_picker.pion` | `prompts`, `field`, `on_pick` | `title` | A searchable prompt grid (`PromptHistory` for recent ones). | Commands (`CommandDialog`). |
| **`QuestionCard`**<br>`question_card.pion` | `questions`, `at`, `on_answer`, `on_step` | `on_close` | An agent's questions, one step at a time (`OptionFormCard` for one confirmation). | A long form (`Form`). |
| **`InspectorCard`**<br>`question_card.pion` | `title`, `sections`, `at`, `on_section`, `rows` | `glyphs`, `on_row`, `grouped` | Key/value rows switched by section. | Editable settings (`Form`). |
| **`MoodPad`**<br>`question_card.pion` | `value`, `on_change` | `label`, `labels`, `disabled` | A two-axis value dragged on a pad, with keys. | One axis (`Slider`). |
| **`PollComposer`**<br>`composer_extras.pion` | `draft`, `on_change` | `label` | Drafting a poll with options and a multi-answer switch. | Voting UI. |
| **`ScheduleSend`**<br>`composer_extras.pion` | `presets`, `value`, `on_change`, `custom`, `on_custom`, `on_schedule` | `label`, `custom_label`, `schedule_label`, `hour12` | Preset send times with a custom time. | A general date field (`DatePicker`). |
| **`ChatMarker`**<br>`composer_extras.pion` | `text` | `kind`, `align`, `tone`, `outlined`, `trailing_icon` | A divider in a conversation: unread, a day, a session. | A generic rule (`Separator`). |
| **`InlineCameraCard`**<br>`inline_camera.pion` | `on`, `front`, `photo`, `on_photo`, `on_clear` | `label`, `opens` | An inline viewfinder that takes a photo. | Choosing a file (`MediaPickerField`). |
| **`MailCompose`**<br>`mail_compose.pion` | `from`, `to`, `subject`, `body`, `writer`, `model`, `on_add`, `on_remove`, `on_send`, `on_discard` | `on_attach`, `on_model`, `send_disabled`, `label`, `from_label`, `to_label`, `subject_label`, `subject_placeholder`, `add_label`, `discard_label`, `send_label` | A mail composer card with capsules, template fields and a writing status. | A generated draft to review (`EmailDraft`). |

## Also exported

Public components that are not registry entries of their own: parts of an entry above, or atoms and molecules an
app may call directly. Each takes `parent` first and returns `view::View`.

| File | Components (required arguments) |
|---|---|
| `a_animated_glyph.pion` | `AnimatedGlyph`(name) — a glyph with an act of its own (`act`, `done`) or another state to turn into (`active`: a struck bell, a solid star); told nothing, as still as `Glyph`. It acts when what it stands for happens, never because a pointer passes. As a file to use outside an app: `glyph_svg`, and `animated_glyph_svg` for one that plays by itself, each at the `size` it is shown at |
| `a_chart_canvas.pion` | `ChartCanvas`(spec) |
| `a_day.pion` | `DayMark`(number, state, by) |
| `a_drop_well.pion` | `DropDisc`(over, children) · `MediaThumb`(src, children) |
| `a_field.pion` | `FieldFrame`(focused, children) |
| `a_figure_ink.pion` | `FigureInk`(text, ink_by) |
| `a_flow_meter.pion` | `FlowMeter`(spec) |
| `a_gap.pion` | `Gap`(step) |
| `a_icon_turn.pion` | `IconTurnGlyph`(turn) — a turn's glyph alone (`IconTurn`), for a control that draws its own face; it takes no press |
| `a_kbd.pion` | `Shortcut`(mods, key) · `PlainShortcut`(mods, key) |
| `a_menu_mark.pion` | `MenuSubArrow`() |
| `a_notice.pion` | `NoticeToneMark`(tone), in a row `notice_lead_gap` apart · `NoticeButton`(label, on_press) · `NoticeClose`(on_press) |
| `a_outgoing_flight.pion` | `OutgoingFlightOverlay`(host) — sent messages on their way from the composer to the conversation, once over both; it takes no press |
| `a_photo.pion` | `Photo`(source, label) |
| `a_pressable.pion` | `Pressable`(label, on_press, children) |
| `a_priority.pion` | `PriorityIcon`(priority) — a work item's priority, a glyph of the icon set (`Priority::icon`) |
| `a_progress.pion` | `ProgressRing`(value) |
| `a_select_face.pion` | `ThemeSwatchChip`(dark) — a theme's swatch, light or dark: the `lead` of a theme picker's option |
| `a_selection.pion` | `Selection`(selected, children) |
| `a_status.pion` | `StatusIcon`(status) · `SelectionIndicator`(selected, style) · `ToneDot`(tone) |
| `a_steady_words.pion` | `SteadyWords`(text) — `room` is the widest it says: words that change under a pointer (a read-out, a code, a figure) with nothing laid out |
| `a_step_mark.pion` | `StepMark`(number, d) |
| `a_surface.pion` | `Surface`(kind, children) |
| `a_swatch.pion` | `Swatch`(color) · `SwatchChip`(color) · `SwatchTrack`(stops, count) · `SwatchPlane`(hue) · `SwatchKnob`(color) |
| `a_tag.pion` | `Tag`() — `text` or `parts` (`TagPart`), `tone`, `size` (`TagSize`), `fill` (`TagFill`), `radius` (`TagRadius`), `role`, `max_width`: a compact face of a tone ("10 connected", "Exceeded limit 329%"), as wide as its parts, never given a width |
| `a_waterfall_bar.pion` | `WaterfallBar`(spec) — thousands of spans on one node, those in sight named; `zoom_wheel=false`: the wheel pans and never zooms, `follows=true`: it stands at `viewport` at once as another control turns it (a slider zooming it) |
| `a_work_mark.pion` | `WorkMark`(glyph, ink_by) — the mark of work that goes on and ends: the loader's arc closes into the tick, the cross or the like that comes after it |
| `ai_answer.pion` | `ResponseStream`(text) · `CitedAnswer`(parts, sources) · `ThinkingLoader`() · `ThinkingState`(thinking) · `ReasoningSummary`(title, steps, open, on_toggle) |
| `amount_field.pion` | `AmountField`(field, currency) · `AmountPair`(top, bottom, from, to, rate) |
| `breakdown_chart.pion` | `ShareBar`(items) · `CompactBreakdown`(items) · `MeteringChart`(data, quota) |
| `card.pion` | `CardHeader`(title) · `CardFooter`(children) · `WellGroup`(children) · `WellRow`(children) · `Section`(title, children) |
| `change_summary.pion` | `ReviewTag`(words, tone) · `SummarySection`(title, rows) |
| `chart.pion` | `FigureLabel`(value) · `NameLabel`(names, index) · `ChartContainer`(children) · `ChartLegend`(items: `chart_legend_items` or `chart_legend_item`(name, tone, mark)) · `ChartTooltip`(hover, data) · `RadialBarChart`(values) |
| `chat_composer.pion` | `AttachmentCard`(title) · `AttachmentStrip`(items) · `ComposerPlugins`(items, query, lit, on_pick) · `ChatComposer`(field, on_send) · `RichComposer`(field, on_send, plugins, on_plugin) |
| `chips.pion` | `Chip`(label) · `ChipRow`(label, children) |
| `choice_list.pion` | `ChoiceList`(label, items, selected, on_select) — one of several as ruled rows with a line of detail, the chosen one ticked; `on_row` hands out each row's node |
| `choice_tiles.pion` | `ChoiceTiles`(options, chosen, on_change, label) |
| `code_block.pion` | `CopyButton`(text) |
| `color_picker.pion` | `ColorWell`(color, on_press) |
| `command.pion` | `Command`(items, on_select) |
| `content_swap.pion` | `ContentSwap`(by, children) |
| `date_picker.pion` | `DateRangePicker`(label, value, on_change) |
| `dropzone.pion` | `Dropzone`(on_files, on_browse) |
| `field_label.pion` | `FieldLabel`(text) |
| `form.pion` | `FieldGroup`(children) |
| `image_viewer.pion` | `CoverGrid`(photos, on_open) · `PhotoStack`(photos) |
| `inline_diff.pion` | `DiffTimeline`(revisions, chosen, on_choose) |
| `item.pion` | `AvatarGroup`(names) |
| `m_agent.pion` | `AgentSwap`(at, line, faces) · `AgentStateTag`(state) · `AgentStateKey`(state) · `AgentRow`(children) · `AgentColumn`(children) · `AgentHead`(title) · `AgentTitle`(text) · `AgentNote`(text) · `AgentReveal`(near, label, children) · `AgentMeta`(parts) |
| `m_float.pion` | `FloatLayerHost`(layer) |
| `m_notice.pion` | `NoticeRow`(lead, title) |
| `markdown_editor.pion` | `MarkdownToolbar`(host) · `WritingAssistant`(suggestion, on_accept, on_dismiss) |
| `message.pion` | `Bubble`(role, text) · `MessageActions`() · `MessageGroup`(role, children) · `MessageScroller`(keys, row) |
| `menu_button.pion` | `MenuButton`(label, entries) — a button that opens a menu, the choice made (`value`) in quieter words after its name, `value_room` all it may be so another moves nothing |
| `metric_card.pion` | `StatCard`(label, value) |
| `model_picker.pion` | `ModelCascade`(models, state) · `ModelFit`(name, need_gb, have_gb) · `ModelPull`(name, size_gb, progress, state, on_cancel) · `ModelUsage`(used, limit) · `PromptHistory`(entries, on_pick) · `SmartRecommendation`(model, reason, on_accept, on_dismiss) |
| `month_calendar.pion` | `RangeCalendar`(value, on_change) |
| `number_input.pion` | `NumberInput`(value, on_change, label) |
| `question_card.pion` | `OptionFormCard`(title, options, chosen, on_toggle, on_submit) |
| `reaction_picker.pion` | `ReactionPicker`(open, on_pick, trigger) |
| `resizable.pion` | `ResizablePanel`(children) · `ResizableHandle`() |
| `review_center.pion` | `CommentThread`(thread, on_reply, on_resolve; reply) · `CommentsPanel`(threads, on_reply, on_resolve), scrolling in the room it is given |
| `select.pion` | `NativeSelect`(label, options, value, on_change) |
| `skeleton.pion` | `SkeletonCircle`() · `SkeletonText`() · `SkeletonCard`() · `SkeletonTable`() |
| `table.pion` | `TableHeader`(children) · `TableBody`(children) · `TableFooter`(children) · `TableRow`(children) · `TableHead`() · `TableCell`() · `TableCaption`(text) |
| `telemetry_meters.pion` | `UsageMeter`(label, used, limit) · `RangeBar`(low, high, value) · `TokenForecast`(used, forecast, budget) |
| `text.pion` | `Label`(text) · `Title`(text) · `Body`(text) · `Caption`(text) · `Footnote`(text) · `Glyph`(name) |
| `typography.pion` | `Blockquote`(text) · `Quote`(text) · `Em`(text) · `Strong`(text) · `InlineCode`(text) · `Link`(text, on_press) · `Inset`(children) |
| `voice_bubble.pion` | `VoiceBubble`(levels, seconds, played, playing, on_toggle) |

The atoms most pages reach for: `Label` / `Title` / `Body` / `Caption` / `Footnote` (every run of text), `Glyph`
(every icon that stays still; `optical=.Auto` for a directional glyph alone in a disc, a square or a capsule's end, `.Off` by default), `Surface` (every ground: `SurfaceKind`,
`SurfaceRadius`, `SurfaceLift`; `tone=` a `SurfaceTone`, `edge=` an `EdgeStyle` of its own), `Pressable` (every press), `Selection` (a chosen row's fill), `Separator`, `Gap`
(a step of the spacing ladder as a spacer), `FieldFrame` (a field's box round a custom control). `FigureLabel` takes
`weight_by` beside `weight` (a weight that follows the look: a metric's figures); a figure past its format's room is
never shown as another: it takes the digits it has (`whole` unsaid), or is written short (`12.4M`: `whole` said, or
past 15 digits). No number (NaN, infinite) is a dash in the same room, read out as no data.

## Data types and constructors

What the arrays and options above are made of. Positional arguments first, labelled ones (`name~`) after; `name?`
is optional.

```pion
// a_notice.pion
NoticeAction::new(label : () -> String, run : () -> Unit, kind~ : NoticeActionKind = NoticeActionKind::Secondary) -> NoticeAction

// accordion.pion
AccordionItem::new(id : String, title : String, disabled~ : Bool = false) -> AccordionItem

// ai_answer.pion
AnswerSource::new(title : String, site : String) -> AnswerSource

// billing_schedule.pion
billing_item(key : String, line : Int, start : Double, end : Double, status~ : BillingStatus = BillingStatus::Upcoming, label~ : String = "") -> BillingItem

// breakdown_chart.pion
breakdown_item(key : String, value : Double, label~ : String = "", tone? : ChartTone) -> BreakdownItem

// calendar.pion
CalendarPreset::new(label : () -> String, range : (headless_core::CalDate) -> headless_core::DateRange) -> CalendarPreset

// change_summary.pion
ChangeValue::new(title : String, detail~ : String = "", icon? : String) -> ChangeValue
ChangeEntry::new(key : String, label~ : String, before~ : ChangeValue, after~ : ChangeValue, on_edit? : () -> Unit) -> ChangeEntry
ChangeSummaryWords::en() -> ChangeSummaryWords
ChangeSummaryWords::zh() -> ChangeSummaryWords
SummaryRow::new(key : String, label~ : String, value~ : String, emphasized~ : Bool = false) -> SummaryRow
SummarySectionWords::en() -> SummarySectionWords
SummarySectionWords::zh() -> SummarySectionWords

// chart.pion
chart_data(key : String, values : Array[Double], label~ : String = "", tone? : ChartTone, stack~ : String = "", dashed~ : Bool = false) -> ChartSeries
figure_format(decimals~ : Int = 0, group~ : Bool = true, whole? : Int, prefix~ : String = "", suffix~ : String = "", signed~ : Bool = false) -> FigureFormat
figure_text(value : Double, f : FigureFormat) -> String

// chat_composer.pion
ComposerAttachment::new(key : String, title : String, subtitle~ : String = "", icon~ : String = "file") -> ComposerAttachment
ComposerPlugin::new(id : String, label : String, icon~ : String = "puzzle", hint~ : String = "") -> ComposerPlugin
ComposerMode::new(icon : String, label : String) -> ComposerMode

// checkbox_group.pion
CheckboxChoice::new(value : String, label : String, detail~ : String = "", disabled~ : Bool = false) -> CheckboxChoice

// choice_cards.pion
ChoiceCard::new(title : String, detail~ : String = "", glyph~ : String = "") -> ChoiceCard

// choice_tiles.pion
ChoiceTile::new(title : String, glyph~ : String, detail~ : String = "") -> ChoiceTile

// code_block.pion
CopyWords::en() -> CopyWords
CopyWords::zh() -> CopyWords

// command.pion
CommandItem::new(key : String, label : String, group~ : String = "", glyph~ : String = "", keywords~ : Array[String] = [], mods~ : Array[desktop_tokens::KeyMod] = [], shortcut~ : String = "", disabled~ : Bool = false, detail~ : String = "", mark~ : (String, String) = ("", "")) -> CommandItem
CommandScopes::new(names : () -> Array[String], selected~ : () -> Int, on_select~ : (Int) -> Unit, label? : () -> String) -> CommandScopes
CommandFoot::new(hints~ : () -> Array[(String, String)] = fn() { [] }, tally~ : (Int) -> String = fn(_n) { "" }) -> CommandFoot

// composer_extras.pion
PollDraft::new(question~ : String = "", options~ : Array[String] = [], multiple~ : Bool = false) -> PollDraft

// data_list.pion
DataItem::new(label : String, value : DataValue) -> DataItem

// data_table.pion
DataColumn::new(id : String, title : String, cell~ : (Int) -> String, align~ : TableAlign = TableAlign::Start, width? : Double, grow~ : Double = 1.0, sortable~ : Bool = true, hideable~ : Bool = true, compare? : (Int, Int) -> Int) -> DataColumn
DataTableAction::new(glyph : String, label : () -> String, on_press~ : (Int) -> Unit) -> DataTableAction

// decision_table.pion
DecisionRule::new(id : String, conditions~ : Array[String], actions~ : Array[String], confidence~ : Double = 1.0, hits~ : Int = 0) -> DecisionRule

// dialog.pion
DialogAction::new(label : () -> String, on_press~ : () -> Unit, kind~ : DialogActionKind = DialogActionKind::Secondary, style? : desktop_tokens::ButtonStyle, disabled~ : () -> Bool = fn() { false }) -> DialogAction

// dropzone.pion
MediaItem::new(id : String, name~ : String, src~ : String = "", progress~ : Double = -1.0) -> MediaItem

// edit_menu.pion
EditAction::new(label : String, on_press~ : () -> Unit, icon~ : String = "", destructive~ : Bool = false, disabled~ : () -> Bool = fn() { false }) -> EditAction

// filter_bar.pion
filter_item(id : String, label : String, value? : String, icon? : String) -> FilterItem

// filter_menu.pion
filter_choice(id : String, label : String, tag? : String) -> FilterChoice
FilterGroup::new(id : String, title : String, choices~ : Array[FilterChoice]) -> FilterGroup

// image_viewer.pion
ViewerPhoto::new(source : String, label : String) -> ViewerPhoto

// inline_diff.pion
DiffWords::en() -> DiffWords
DiffWords::zh() -> DiffWords
DiffRevision::new(key : String, title~ : String, author~ : String = "", when~ : String = "", added~ : Int = 0, removed~ : Int = 0) -> DiffRevision

// item.pion
ItemAction::new(glyph : String, label : () -> String, on_press : () -> Unit) -> ItemAction
Person::new(id : String, name : String, detail : String) -> Person

// m_agent.pion
agent_info(id : String, name : String, role~ : String = "", model~ : String = "", state~ : AgentState = AgentState::AgentIdle, task~ : String = "", load~ : Double = 0.0, beat~ : String = "", runs~ : Int = 0, lead~ : String = "") -> AgentInfo

// m_menu_entry.pion
MenuEntry::item(label : String, on_press~ : () -> Unit, icon~ : String = "", lead? : (view::View) -> Unit, lead_w~ : Double = desktop_tokens::menu_lead_w, mods~ : Array[desktop_tokens::KeyMod] = [], key~ : String = "", detail~ : String = "", destructive~ : Bool = false, disabled~ : () -> Bool = menu_entry_no, note~ : String = "") -> MenuEntry
MenuEntry::check(label : String, checked~ : () -> Bool, on_toggle~ : (Bool) -> Unit, mods~ : Array[desktop_tokens::KeyMod] = [], key~ : String = "", disabled~ : () -> Bool = menu_entry_no) -> MenuEntry
MenuEntry::radio(label : String, chosen~ : () -> Bool, on_choose~ : () -> Unit, lead? : (view::View) -> Unit, lead_w~ : Double = desktop_tokens::menu_lead_w, detail~ : String = "", mods~ : Array[desktop_tokens::KeyMod] = [], key~ : String = "", disabled~ : () -> Bool = menu_entry_no, note~ : String = "", face? : (view::View, () -> Bool, () -> Bool) -> Unit) -> MenuEntry
MenuEntry::sub(label : String, entries~ : Array[MenuEntry], icon~ : String = "", lead? : (view::View) -> Unit, lead_w~ : Double = desktop_tokens::menu_lead_w, mods~ : Array[desktop_tokens::KeyMod] = [], key~ : String = "", disabled~ : () -> Bool = menu_entry_no) -> MenuEntry
MenuEntry::header(title : String) -> MenuEntry
MenuEntry::rule() -> MenuEntry
MenuEntry::block(label : String, build~ : (view::View) -> Unit) -> MenuEntry

// mail_compose.pion
mail_person(id : String, name : String, address~ : String = "") -> MailPerson

// markdown_editor.pion
MentionPerson::new(handle : String, name~ : String = "") -> MentionPerson
MarkdownEditorWords::en() -> MarkdownEditorWords
MarkdownEditorWords::zh() -> MarkdownEditorWords
AssistantWords::en() -> AssistantWords
AssistantWords::zh() -> AssistantWords

// menubar.pion
MenubarMenu::new(title : String, entries~ : () -> Array[MenuEntry], disabled~ : () -> Bool = fn() { false }) -> MenubarMenu

// metric_card.pion
kpi_period(name : String, value : Double, change : Double, points : Array[Double], categories~ : Array[String] = []) -> KpiPeriod

// model_picker.pion
ModelInfo::new(id : String, name : String, provider~ : String = "", context~ : String = "", icon~ : String = "cpu") -> ModelInfo
ModelRoute::new(task : String, model : String, share~ : Double = 0.0) -> ModelRoute
PromptItem::new(id : String, title : String, body~ : String = "", tag~ : String = "") -> PromptItem
PromptEntry::new(id : String, text : String, when~ : String = "") -> PromptEntry

// month_calendar.pion
calendar_today() -> headless_core::CalDate

// navigation_menu.pion
NavLink::new(title : String, on_press~ : () -> Unit, line~ : String = "", icon~ : String = "") -> NavLink
NavMenuItem::menu(title : String, links~ : Array[NavLink], columns~ : Int = 1, id~ : String = "") -> NavMenuItem
NavMenuItem::link(title : String, on_press~ : () -> Unit, id~ : String = "") -> NavMenuItem

// profile_menu.pion
ProfileAccount::new(name : String, email~ : String, avatar? : AvatarContent) -> ProfileAccount

// promo.pion
Tip::new(title : String, text : String) -> Tip
SetupStep::new(id : String, title : String, text : String, action : String) -> SetupStep
WalkPage::new(glyph : String, title : String, text : String) -> WalkPage

// question_card.pion
Question::new(title : String, options~ : Array[String]) -> Question

// radio_group.pion
RadioChoice::new(value : String, label : String, detail~ : String = "", disabled~ : Bool = false) -> RadioChoice

// reaction_picker.pion
Reaction::new(emoji : String, count~ : Int = 1, mine~ : Bool = false) -> Reaction

// review_center.pion
Comment::new(key : String, author~ : String, when~ : String = "", words~ : String) -> Comment
ReviewThread::new(key : String, quote~ : String = "", comments~ : Array[Comment], resolved~ : Bool = false) -> ReviewThread
CommentWords::en() -> CommentWords
CommentWords::zh() -> CommentWords
ReviewItem::new(key : String, title~ : String, detail~ : String = "", icon~ : String = "file-text", status~ : ReviewStatus = ReviewStatus::Waiting) -> ReviewItem
ReviewWords::en() -> ReviewWords
ReviewWords::zh() -> ReviewWords
EmailWords::en() -> EmailWords
EmailWords::zh() -> EmailWords

// select.pion
SelectOption::new(value : String, label : String, icon~ : String = "", group~ : String = "", disabled~ : Bool = false) -> SelectOption

// share_dialog.pion
ShareAction::new(label : () -> String, icon~ : String, on_press~ : () -> Unit) -> ShareAction

// sidebar.pion
SidebarItem::new(id : String, label : String, icon~ : String = "", badge~ : String = "", items~ : Array[SidebarItem] = [], unread~ : Bool = false, avatar? : AvatarContent, avatar_shape~ : desktop_tokens::AvatarShape = desktop_tokens::AvatarShape::Rounded, folded~ : Bool = false, guide~ : Bool = false) -> SidebarItem
SidebarGroup::new(title : String, items~ : Array[SidebarItem], folds~ : Bool = false, disclosure~ : desktop_tokens::DisclosureSide = desktop_tokens::DisclosureSide::Trailing, caret~ : desktop_tokens::SidebarCaret = desktop_tokens::SidebarCaret::Chevron) -> SidebarGroup

// telemetry_meters.pion
latency_sample(label : String, p50 : Double, p95 : Double, p99 : Double) -> LatencySample

// time_picker.pion
TimeOfDay::new(hour : Int, minute : Int) -> TimeOfDay

// toggle_group.pion
toggle_item(value : String, label~ : String, icon? : String, text? : String, disabled~ : Bool = false, turned? : () -> Bool) -> ToggleItem

// toolbar.pion
toolbar_button(label~ : String, icon? : String, text? : String, on_press~ : () -> Unit, disabled~ : () -> Bool = fn() { false }) -> ToolbarItem
toolbar_toggle(label~ : String, icon? : String, text? : String, on~ : () -> Bool, on_change~ : (Bool) -> Unit, disabled~ : () -> Bool = fn() { false }, turned? : () -> Bool) -> ToolbarItem
toolbar_link(text~ : String, on_press~ : () -> Unit, disabled~ : () -> Bool = fn() { false }) -> ToolbarItem
toolbar_separator() -> ToolbarItem

// tree_view.pion
TreeNode::new(id : String, title : String, glyph~ : String = "", children~ : Array[TreeNode] = [], accent? : desktop_tokens::AccentColor) -> TreeNode

// words.pion
provide_words(v : view::View, words : () -> Words) -> Unit
words_here(v : view::View) -> Words
Words::en() -> Words
Words::zh() -> Words

// wizard_stepper.pion
WizardStep::new(id : String, title : String, detail~ : String = "") -> WizardStep
```

## Hosts

A modal or a stack is a pair: a host the caller keeps (made once, `X::new()`), and the component put once in the
window (`desktop_ui::Dialog(win, host~)`). The host opens it from any handler; the component draws in a layer of the
window's root wherever it is put, so nothing that clips its parent cuts it.

```pion
// alert_dialog.pion
AlertDialogHost::new() -> AlertDialogHost
AlertDialogHost::show(self : AlertDialogHost, title~ : () -> String, message~ : () -> String = fn() { "" }, confirm_label~ : () -> String, on_confirm~ : () -> Unit, cancel_label? : () -> String, on_cancel~ : () -> Unit = fn() { () }, destructive~ : Bool = true, icon? : String) -> Unit
AlertDialogHost::close(self : AlertDialogHost) -> Unit
AlertDialogHost::is_open(self : AlertDialogHost) -> Bool

// dialog.pion
DialogHost::new() -> DialogHost
DialogHost::show(self : DialogHost, title~ : () -> String, message~ : () -> String = fn() { "" }, detail~ : () -> Array[(String, String)] = fn() { [] }, actions~ : Array[DialogAction], close_label? : () -> String, body? : (view::View) -> Unit, size~ : desktop_tokens::DialogSize = desktop_tokens::DialogSize::Standard) -> Unit
DialogHost::set_message(self : DialogHost, message : () -> String) -> Unit
DialogHost::set_detail(self : DialogHost, detail : () -> Array[(String, String)]) -> Unit
DialogHost::close(self : DialogHost) -> Unit
DialogHost::is_open(self : DialogHost) -> Bool

// drawer.pion
DrawerHost::new() -> DrawerHost
DrawerHost::open(self : DrawerHost, full~ : Bool = false) -> Unit
DrawerHost::rest(self : DrawerHost, full : Bool) -> Unit
DrawerHost::close(self : DrawerHost) -> Unit
DrawerHost::is_open(self : DrawerHost) -> Bool
DrawerHost::is_full(self : DrawerHost) -> Bool

// m_float.pion
FloatLayer::new() -> FloatLayer
FloatLayer::holds(self : FloatLayer, owner : view::View, make : (view::View) -> Unit, shows~ : () -> Bool = fn() { true }) -> Unit

// markdown_editor.pion
MarkdownEditorHost::new(markdown~ : String = "", title~ : String = "", people~ : () -> Array[MentionPerson] = fn() { [] }, words? : () -> MarkdownEditorWords) -> MarkdownEditorHost
MarkdownEditorHost::markdown(self : MarkdownEditorHost) -> String

// message.pion
MessageScrollerHost::new() -> MessageScrollerHost
MessageScrollerHost::to_end(self : MessageScrollerHost, glide~ : Bool = true) -> Unit
MessageScrollerHost::bring(self : MessageScrollerHost, key : String, glide~ : Bool = true) -> Unit
MessageScrollerHost::at_end(self : MessageScrollerHost) -> Bool

// morph_tray.pion
TrayStep::new(key : String, title~ : () -> String, wide~ : Bool = false, answers~ : Array[DialogAction] = [], build~ : (view::View, TrayHost) -> Unit) -> TrayStep
TrayHost::new() -> TrayHost
TrayHost::open(self : TrayHost, first : TrayStep, close_label? : () -> String, back_label? : () -> String) -> Unit
TrayHost::push(self : TrayHost, step : TrayStep) -> Unit
TrayHost::replace(self : TrayHost, step : TrayStep) -> Unit
TrayHost::back(self : TrayHost) -> Unit
TrayHost::close(self : TrayHost) -> Unit
TrayHost::is_open(self : TrayHost) -> Bool
TrayHost::step(self : TrayHost) -> Option[String]

// share_dialog.pion
ShareDialogHost::new() -> ShareDialogHost
ShareDialogHost::show(self : ShareDialogHost, title? : () -> String, message~ : () -> String = fn() { "" }, link~ : () -> String, actions~ : Array[ShareAction] = [], copy_label? : () -> String) -> Unit
ShareDialogHost::close(self : ShareDialogHost) -> Unit
ShareDialogHost::is_open(self : ShareDialogHost) -> Bool
ShareDialogHost::copied(self : ShareDialogHost) -> Bool

// sheet.pion
SheetHost::new() -> SheetHost
SheetHost::open(self : SheetHost) -> Unit
SheetHost::close(self : SheetHost) -> Unit
SheetHost::is_open(self : SheetHost) -> Bool

// sonner.pion
SonnerHost::new(key~ : String = "sonner") -> SonnerHost
SonnerHost::show(self : SonnerHost, title : () -> String, kind~ : ToastKind = ToastKind::Plain, description~ : () -> String = fn() { "" }, action? : NoticeAction, ms? : Double, id~ : String = "") -> String
SonnerHost::dismiss(self : SonnerHost, id : String) -> Unit
SonnerHost::dismiss_all(self : SonnerHost) -> Unit
SonnerHost::all(self : SonnerHost) -> Array[ToastSpec]
SonnerHost::key(self : SonnerHost) -> String

// tooltip.pion
TipGroup::new(delay_ms~ : Double = desktop_tokens::tooltip_delay_ms) -> TipGroup
```

## Enums

Variants of the enums the arguments above take (`desktop_ui::` unless said). In a Pion-JSX tag a variant may be
written leading-dot: `kind={.Outline}`.

| Enum | Variants |
|---|---|
| `AvatarSize` | `Xxs` · `Xs18` · `Xs` · `S` · `S26` · `M` · `Ml` · `L` |
| `AvatarContent` | `Initials(String)` · `Glyph(String)` · `Image(String)` · `Face(Int)` |
| `AvatarTint` | `Accent` · `Neutral` · `Hue(Int)` |
| `BadgeKind` | `NoBadge` · `Dot` · `Count(String)` · `Text(String)` |
| `desktop_tokens::TagPart` | `Dot` · `Icon(String)` · `Words(String)` · `Strong(String)` · `Muted(String)` |
| `desktop_tokens::TagSize` | `Micro14` · `Small16` · `Regular20` |
| `desktop_tokens::TagFill` | `Solid` · `Soft` · `Outline` |
| `desktop_tokens::TagRadius` | `Micro2` · `Micro25` · `Small4` · `Pill` |
| `GapAxis` | `Vertical` · `Horizontal` |
| `NoticeTone` | `Neutral` · `Info` · `Positive` · `Warning` · `Danger` |
| `NoticeActionKind` | `Primary` · `Secondary` · `Quiet` · `Outline` |
| `PressFeel` | `Face` · `RowWash` · `Wash(SurfaceKind)` · `None` |
| `Haptic` | `None` · `Select` · `Tap` · `Rigid` · `Impact` · `Confirm` · `Reject` |
| `SelectSize` | `S1` · `S2` · `S3` · `Compact` |
| `SelectTriggerVariant` | `Classic` · `Surface` · `Soft` · `Ghost` |
| `SelectContentVariant` | `Solid` · `Soft` |
| `SelectionTone` | `Quiet` · `Tinted` · `Solid` · `Contrast` |
| `SeparatorInset` | `Full` · `Leading(Double)` · `Text` |
| `SeparatorTone` | `Rule` · `RuleHair` · `Cut` · `Hair` |
| `Status` | `Triage` · `Backlog` · `Todo` · `InProgress` · `Done` · `Canceled` |
| `SelectionStyle` | `Check` · `Circle` |
| `SurfaceKind` | `Canvas` · `Floating` · `Menu` · `Sheet` · `Well` · `Sidebar` · `Pill` · `Raised` · `Dialog` · `Knob` · `Field` · `InsetPage` |
| `SurfaceRadius` | `Auto` · `Capsule` · `R(Double)` · `Concentric(Double, Double)` · `Step(desktop_tokens::Radius)` · `StepIn(desktop_tokens::Radius, desktop_tokens::Spacing)` · `Control(Double)` · `ControlAt(desktop_tokens::ControlStep)` · `FieldAt(desktop_tokens::ControlStep)` · `InField(desktop_tokens::ControlStep)` · `Keep` |
| `SurfaceLift` | `Flat` · `Raised` · `Float` · `Overlay` · `Knob` · `Switch` · `Crisp` · `Step(desktop_tokens::ShadowStep)` |
| `SurfaceTone` | `Kind` · `Tinted(desktop_tokens::Tone)` · `Solid(desktop_tokens::Tone)` · `Wash(desktop_tokens::Tone)` |
| `SidebarLook` | `Recessed` · `Flush` · `Inverted` · `Branded` |
| `AnswerPart` | `Words(String)` · `Cite(Int)` |
| `BillingStatus` | `Upcoming` · `Current` · `Paid` · `Due` · `Overdue` · `Credited` |
| `BreadcrumbMark` | `Mark(String)` · `Words(String)` |
| `ButtonKind` | `Ink` · `Accent` · `Secondary` · `Outline` · `Ghost` · `Destructive` · `Link` · `Dashed` |
| `ButtonSize` | `Xs` · `S` · `M` · `L` |
| `CardStyle` | `CardFilled` · `CardRaised` |
| `ChartTone` | `C1` · `C2` · `C3` · `C4` · `C5` · `Accent` · `Positive` · `Warning` · `Danger` · `Neutral` |
| `ChartMark` | `Disc` (default) · `Stroke` · `Dashes` |
| `ColorMode` | `Sliders` · `Grid` |
| `ChatMarkerKind` | `Unread` · `Day` · `Session` |
| `DataValue` | `Words(String)` · `Tag(String, Ink)` · `Linked(String, () -> Unit)` · `Copy(String)` |
| `DialogActionKind` | `Primary` · `Secondary` · `Destructive` |
| `TextDirection` | `Ltr` · `Rtl` |
| `FormLayout` | `Vertical` · `Horizontal` |
| `IconButtonKind` | `Floating` · `Ink` · `Accent` · `Secondary` · `Outline` · `Ghost` |
| `IconButtonSize` | `Compact` · `Regular` · `Large` · `Xl` · `Hero` · `Small` |
| `IconButtonShape` | `Square` · `Round` |
| `ControlFlush` | `Inset` (default) · `Start` · `End` |
| `DiffLayout` | `Unified` · `Split` |
| `InputAddon` | `Text(() -> String)` · `Icon(String)` · `Unit(() -> String)` · `Button(() -> String, () -> Unit)` · `IconButton(String, () -> String, () -> Unit)` |
| `ItemLead` | `LeadNone` · `LeadGlyph(String)` · `LeadTile(String)` · `LeadAvatar(String)` · `LeadCustom((view::View) -> Unit)` |
| `AgentState` | `AgentIdle` · `AgentQueued` · `AgentRunning` · `AgentWaiting` · `AgentPaused` · `AgentDone` · `AgentFailed` |
| `NoticeLead` | `NoLead` · `Toned(NoticeTone)` · `Busy` |
| `MessageRole` | `User` · `Assistant` · `System` |
| `CascadeState` | `Waiting` · `Trying` · `Answered` · `Skipped` |
| `PullState` | `Fetching` · `Fetched` · `Failed` |
| `PanelsDirection` | `PanelsAcross` · `PanelsDown` |
| `ReviewStatus` | `Waiting` · `Approved` · `ChangesAsked` · `Rejected` |
| `ReviewDecision` | `Approve` · `AskChanges` · `Reject` |
| `ScrollAxis` | `ScrollY` · `ScrollX` |
| `SegmentedSize` | `Regular` · `Compact` · `Xs` · `FromSuite` |
| `SelectPosition` | `ItemAligned` · `Popper` |
| `SheetSide` | `End` · `Start` · `Top` · `Bottom` |
| `SonnerPosition` | `TopStart` · `TopCenter` · `TopEnd` · `BottomStart` · `BottomCenter` · `BottomEnd` |
| `TableAlign` | `Start` · `Middle` · `End` |
| `TabsLook` | `Underline` · `Pill` · `Text` · `Document` |
| `Ink` | `Primary` · `Secondary` · `Tertiary` · `Accent` · `Danger` · `Positive` · `Warning` · `OnAccent` · `OnDanger` · `OnPositive` · `OnWarning` · `OnMedia` · `OnChosen` · `OnAccentFill` · `OnInk` |
| `Lines` | `One` · `NoCut` · `Clip` · `Max(Int)` · `Wrap` |
| `ToastKind` | `Plain` · `Info` · `Success` · `Warning` · `Danger` · `Loading` |
| `ToggleVariant` | `Default` · `Outline` |
| `TooltipSide` | `Above` · `Below` · `After` |
| `VoiceState` | `Connecting` · `Listening` · `Speaking` · `Thinking` |
| `desktop_tokens::TextStyle` | `Micro9` · `Micro10` (a chrome role's alone) · `Caption` · `Footnote` · `Body` · `Callout` · `Subheadline` · `Headline` · `Title3` · `Title2` · `Title22` · `Title1` |
| `desktop_tokens::TextRole` | `Prose` (default) · `Badge` · `Tag` · `Kbd` · `RulerTick` · `CanvasLabel` · `AvatarInitials` · `Meta` |
| `desktop_tokens::FieldSize` | `Xs` · `S` · `M` · `L` |
| `desktop_tokens::SizeStep` | `S1` · `S2` · `S3` |
| `desktop_tokens::KeyMod` | `Command` · `Shift` · `Alt` · `Control` |
| `desktop_tokens::Motion` | `Micro` · `Small` · `Medium` · `Large` |
| `desktop_tokens::Radius` | `None` · `Xxs` · `Xs` · `Sm` · `Md` · `Ml` · `Lg` · `Xl` · `X2l` · `Full` |
| `desktop_tokens::Spacing` | `None` · `Xxs` · `Xs` · `Sm` · `Md` · `Ml` · `Lg` · `Xl` · `X2l` … `X11l` |
| `desktop_tokens::SurfaceMaterial` | `Solid` · `LiquidGlass` · `Frosted` |
| `desktop_tokens::Tone` | `Neutral` · `Ink` · `Accent` · `Danger` · `Positive` · `Warning` |
| `desktop_tokens::Emphasis` | `Solid` · `Tinted` · `Outline` · `Quiet` · `Plain` · `Dashed` |
| `desktop_tokens::ControlShape` | `Auto` · `Capsule` |
| `desktop_tokens::AvatarShape` | `Circle` · `Rounded` |
| `desktop_tokens::SliderLook` | `Standard` · `Scrubber` |
| `desktop_tokens::EdgeStyle` | `None` · `Hairline` · `Line` · `Bold` |
| `desktop_tokens::Finish` | `Flat` · `Keycap` · `Soft` · `Hard` · `Tactile` |
| `desktop_tokens::NeutralChroma` | `Whisper` · `Soft` · `Paper` |
| `desktop_tokens::CtaSource` | `Ink` · `Accent` |
| `desktop_tokens::MotionFeel` | `Instant` · `Restrained` · `Lively` · `Brisk` |
| `desktop_tokens::Contrast` | `Standard` · `High` |
| `desktop_tokens::CanvasTone` | `Standard` · `OledBlack` · `ElevatedDark` · `RecessedLight` · `Branded` · `TintedLight` · `InsetLight` |
| `desktop_tokens::RadiusOverride` | `Auto` · `None` · `Small` · `Medium` · `Large` |
| `desktop_tokens::MenuLook` | `Default` · `Inverted` · `Translucent` |
| `desktop_tokens::MenuAccent` | `Subtle` · `Bold` |
| `desktop_tokens::DisplayWeight` | `Semibold` · `Bold` · `Black` · `Regular` · `Light` |
| `desktop_tokens::FieldStyle` | `Outlined` · `Filled` |
| `desktop_tokens::FocusRingStyle` | `Ink` · `Accent` |
| `desktop_tokens::FontChoice` | `Inter` · `System` · `Mono` · `Brand` |
| `desktop_tokens::DesktopStyle` | `Vega` · `Nova` · `Maia` · `Lyra` · `Mira` · `Luma` · `Sera` · `Rhea` |
| `desktop_tokens::DesktopPlatform` | `Mac` · `Windows` · `Linux` · `Web` |
