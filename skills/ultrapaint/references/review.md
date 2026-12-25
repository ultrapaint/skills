# Review

How a review judges a finished screen or page, and what it runs against it, row by row. Each row
is something you can see in the picture or read in the code, and what fixes it. The rules behind
the rows are the core's (`SKILL.md`); the kind's file and each concern's file add their own Check
tables.

Contents: Judging; Severity and sign-off; A second look; The rows; Words, and what is shown twice; Hierarchy; Character; States; Usability; Icons; Type; Colour; Surfaces, borders and radius; Spacing; Layout; Components; Accessibility; Motion.

## Judging

- **What takes judgement first**: the hierarchy (what is seen first, second, third), restraint
  (what could go), the character (whether it looks made for this product rather than any), the
  states the request needs (empty, loading, error, long content) and the words (what the person
  gets, in their language). Then the rest a careful designer would fix: layout, spacing, type,
  colour, surfaces and borders, icons, motion, components, usability, accessibility, and how it
  keeps to a picture it was given.
- **Within the request.** Its own words are used as written: a word, a label or a line of copy it
  gives is not a finding, except a sentence or a phrase that tells a pattern (W32). A picture it gave decides
  the look. A component of the design system draws itself as the system draws it. Report only what
  the designer can change within the request.
- **Within its scope.** Judge the screens that are there. A state that an action or the data on the
  screen implies (the error after a submit, a search with no result, a conflict on save) belongs to
  them, asked for or not: its lack is major when without it the person can lose data, money or their
  place, or cannot tell whether it worked, and minor otherwise. A screen or flow the request did not
  ask for is a minor finding at most: asking for more makes the design bigger, not better. A fix
  never adds an element the picture does not have, save what such a state needs to show (the
  submit's error), and never undoes a fix asked for before.
- **One finding per problem**: what is wrong and where, the rule it breaks (its file and its
  words, or none where no rule here holds it), its severity and its fix. A problem the states of
  one screen share is one finding, given once on the first that has it, naming the others. Leave
  out what is fine.

## Severity and sign-off

| Severity | Means |
| --- | --- |
| Blocker | It fails at its job: unreadable, cannot be used, broken |
| Major | A careful designer would not ship what is drawn |
| Minor | Noticeable, worth fixing |
| Nit | Polish |

Each row below names its default severity. A match takes it, moved one step at most, with the reason
in the finding, where this design makes it cost the person more or less; what meets the blocker's
definition is a blocker whatever its row says. A failure no row names is graded by the table above.
The same failure has one severity throughout a review.

A design is done, for what was asked, when no blocker or major is left: minor findings and nits are
worth fixing and do not hold it back. Hold a product screen to a high bar, and a quick sketch the
request asks for to a lower one; say in a sentence what has to change first when it is not done.

## A second look

Looking again after the designer answered, give back three things only:

- each finding sent before that the design does not fix, as it was titled;
- any blocker;
- any major **a fix caused**: on what it touched or moved, or broke elsewhere (a fill that drops its
  text under `4.5:1`, a row that now overflows the phone's width, a label or a control gone). Look
  for these where each fix was made, against the design as it was.

A major that was there before and went unreported is let go, and so are new minor findings and nits.
With nothing given back, it is done.

## The rows

Go through every row against every element of the section: each text, each icon, each control,
each gap. A row that matches is a finding: report where it is, the row's id and words, its severity
and its fix.

A finding rests on evidence you have, and each kind shows different things:

- **The picture**: what is seen: order, weight, alignment, wording, a gap, a cut text.
- **The code**: a token or a raw value, a contrast computed from the values, a label, an `alt`, a
  heading's level, a target's size, a state the picture does not show.
- **A walk** through the running page: Tab and Escape, focus, motion, text at `200%`, `320px` wide.

A row whose evidence you do not have is neither a finding nor passed: after the findings, "Not
verified" lists each in a few words with what would settle it ("the fields' labels: the code").

## Words, and what is shown twice

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| W1 | A heading, caption, description or first paragraph that repeats the title or what is beside it | Minor | Remove it |
| W2 | A hint about a selection or mode shown when there is none | Minor | Show it only in that state, beside the action it affects |
| W3 | An item doing another kind of thing in a list, or in a group of one | Minor | Move it where that kind of thing lives |
| W4 | A sentence explaining how to use a control whose label already says it | Minor | Remove it; keep a requirement the label can't carry (a password's rule) |
| W5 | An intro or subtitle on a screen whose purpose is plain; a small label above a heading ("Features", "Studio · Lakeside") | Minor | Remove it; what it adds goes below the heading or in the page header. An eyebrow stays only for a fact the heading cannot hold (SKILL.md, Restraint) |
| W6 | A heading over a group its content already names | Minor | Remove it; a surface or space holds the group |
| W7 | An icon on every label, a box around one element, a divider between separated groups | Minor | Remove the decoration |
| W8 | Navigation or borders heavier than the content | Minor | Lighter chrome |
| W9 | An item under a group starting at another column | Minor | One column for the group's items |
| W10 | A value the window already shows elsewhere (a file's size on its row and in a caption, a count on its group, a title its nav item names) | Minor | Once, where it is read or set |
| W11 | Lorem ipsum, "Title", "Item 1" | Major | Real copy |
| W12 | A legend on a chart whose series are labelled on it, a title over a block its tabs already name | Minor | Delete it; shrinking is not enough |
| W13 | "vs last year" after each change when the period is stated once above them, "Enabled" beside a switch, "17 rows" under a table, "5 of 5" over a stepper, a line under each step of a stepper listing its fields, a title over a toolbar | Minor | Remove it: the thing beside it already says so |
| W14 | A badge on every card, or one thing marked three ways (tab, fill, border) | Minor | One badge, only for a state nothing else shows |
| W15 | "Thousands of happy customers" | Minor | The number |
| W16 | Title Case On Buttons | Nit | Sentence case |
| W17 | "Submit", "OK" or "Yes" on a consequential action | Minor | Verb and object: "Send invoice" |
| W18 | "Click here", "Learn more" alone | Minor | Name the destination, or make the card the link |
| W19 | Labels of one list in different forms (nouns beside a sentence fragment) | Minor | One form |
| W20 | One fact formatted two ways in two lists (a day here, a time there) | Minor | One format |
| W21 | A line under an object's title holding a sentence of data, or a fact the page shows elsewhere (the total, the payment, the customer's name again) | Minor | One or two facts that tell the object apart, none repeated; or no line |
| W22 | Facts a task needs only sometimes (an ID, the build machine, sizes, a job code, a passed check) in view at rest | Minor | One "Details" disclosure at the end of the side column, or another tab |
| W23 | More than three actions in an object's header at rest | Minor | The primary and the two its state makes most frequent; the rest in its ⋯ menu |
| W24 | A line under a label that the user would not act wrongly without; most rows, fields or tiles with a line is the sign | Minor | Remove it; keep only a consequence they cannot undo, a limit they will hit first, or why it is unavailable |
| W25 | A line that comments on the screen's own numbers: a verdict, a pace, a sum or a ratio written under a figure | Minor | Remove it; a target line, a marker or a colour; a needed derived figure, or a gap the user must act on, as a value in its own place |
| W26 | A fact written as a sentence where a value or fragment holds it ("Payday is 28 Nov, in 8 days.") | Minor | The fragment: "Payday 28 Nov · in 8 days" |
| W27 | An intro or subtitle under a page title, or a period, scope or count written there that a control shows | Minor | Remove it; the period and scope in their controls |
| W28 | More lines under labels or sentences of the interface's own in the first viewport than its kind allows (`references/words/interface.md`, Lines under labels); data is not counted | Minor | Cut to the limits, the lines that fail the test first |
| W29 | A reason given for a personal detail that is vague or not the product's own ("to personalise your experience"), or a reason under a phone or email that only says what the task already needs it for | Minor | The concrete reason; none where the task gives it, a line only for a use the person would not expect; no field where there is none |
| W30 | A row's second line written for the record (a summary of a message, a reason as a sentence) | Minor | The record's own text or a short fact |
| W31 | Under a figure, a fragment past five words, a sentence, or two or more muted lines | Minor | Its label and one fragment of five words at most (its limit, share or date); other facts as 3–5 label–value rows or one tap away; period and scope in the control |
| W32 | A sentence or a phrase telling a pattern in the data (the busy days, slower than last month, near the limit, open until two and again after six), with times in it or not, over its drawing, cut into labels on it, or with no drawing; the request having written it does not keep it | Minor | The drawing alone, the sentence its text alternative; a status that matters keeps its word, and the one pick the person came for stays as a short value |
| W33 | A badge or a word most rows share, on every row | Minor | Plain muted text or nothing; badges on the exceptions |

## Hierarchy

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| H1 | Two buttons in the primary variant on one screen | Major | Keep the one the screen is for; the other becomes secondary |
| H4 | A group of navigation items or settings rows under a bold heading | Minor | A small label: the group's name, quiet beside its rows, a step above their details (`references/typography.md`) |
| H5 | A list of choices all set alike, none leading | Minor | The likely one leads; the rest fewer, or behind search |
| H6 | The key figure below its metadata | Major | Move it to the top of its group |
| H7 | A card in a card in a card | Minor | Replace the inner containers with a heading and a gap |
| H9 | What the brief says must not be missed set as a Badge or small text under a bigger figure | Major | In the first screen beside the answer it qualifies: words at a heading's size, the status's text colour and icon |
| H10 | Something to act on now (a sign-in to confirm, a failure) drawn like the content cards, or a red button on an amber notice | Major | The system's Notice, one status hue, its protective action first |
| H11 | A status's tint filling a box taller than two lines | Minor | The notice's solid icon or inverted form |
| H13 | A display figure inside a card's or list's header, or one line mixing sizes beyond a figure and its unit | Minor | The count in the title at the title's size, muted; the display figure only in a block of its own, its label muted |
| H14 | Every fact of the request in view, each list in full | Minor | What frequent jobs need; the rest one tap away behind a row that names it ("12 payments due") |
| H15 | Section names at the size and weight of their rows' labels | Minor | A size step and a weight above them |
| H16 | Money, an account or safety in danger now told below other content, in a notice that closes, or in a sheet over the screen | Major | The notice, first on the screen the product opens to, until it is answered |

## Character

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| W60 | A public page or a consumer screen that could be any product's: a default sans on white or off-white, grey hairlines, one accent on one button (nothing on a screen people work in) | Major on a public page, minor on a consumer screen, nothing on a screen people work in | The signature DESIGN.md names, seen in the first viewport; choose one if it names none (`references/character.md`) |
| W61 | A public page of a centred hero, three icon cards and a row of logos | Major | Compose it by its kind and its character |

## States

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| S1 | Only the loaded state of a screen with data | Minor; major where a failure strands the person (Within its scope) | Draw empty, loading and error |
| S2 | A spinner in place of the whole page | Minor | Skeletons in the page's layout |
| S3 | A banner at the top for one field's error | Minor | The error under the field |
| S4 | A disabled submit with no reason given | Major | Enabled; say what is missing on submit |
| S5 | A name that only ever fits | Minor | One that wraps or truncates, drawn |
| S6 | More than four suggestions in an empty state | Nit | Three or four for the moment; the rest in search or a command |
| S7 | A loading state that only success ends | Major | The error in its place, with a retry |
| S8 | A field that saves on blur with nothing shown | Major | Saving and saved beside it, its error under it |
| S9 | An empty state that doesn't say it is empty | Minor | "None yet" and the action that fills it |
| S10 | A destructive action beside safe ones, in their style (Delete beside Save) | Major | Apart: the row's menu or the destructive variant, with its undo |
| S11 | A confirm for what can be undone | Minor | Act, and offer the undo; a confirm's title names what is lost |
| S12 | A list drawn at its sample's count, nothing for what it really reaches; or pages, search or "See all" on a list that stays small | Major | Its range held against its place: the way past what fits where it can outgrow it, its empty state; a list that stays small drawn whole |

## Usability

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| U1 | A dialog, step or mode left only by finishing it | Major | Cancel, Back, Escape, a visible exit |
| U2 | The same action named, styled or placed two ways across screens | Minor | One label, one variant, one place |
| U3 | Free text where the valid set is known, other than day, month and year fields for a date far back that the person knows or copies | Minor | A picker, a select, a stepper |
| U4 | A format rejected that could be read | Major | Accept it, normalise it |
| U5 | A decision whose facts are on another screen | Major | Bring them beside it |
| U6 | A daily tool's frequent action with no shortcut; several shortcuts and no list of them; a board or an editor with no Undo and Redo in its bar | Minor | One, shown in its menu item; "Keyboard shortcuts" in a menu and on `?`; both, many steps |
| U7 | Rows that look alike and do different things on click | Major | One click, one meaning; what differs gets its own control |
| U8 | A row's actions shown only under the pointer | Major | The one it is for in view at rest; the rest in its menu |
| U9 | An action that moves or changes form once used (a button when empty, a + once not) | Minor | One place and one form, empty or not |
| U10 | A name, figure, row or tile that opens something and looks like plain text at rest (a table's name column is told by its weight), outside a list where every row opens | Major | The link style, a chevron or arrow, or a control |
| U12 | What waits on the person sorted among the rest | Major | First in its list, marked; then by due date |
| U13 | A costly, policy-breaking or others-reaching decision taken in one click, or answered Yes or OK | Major | The outcome and cost on the button, a confirmation or an undo |
| U14 | Chart values only on hover; a mark named neither on the chart nor in a legend; a partial period unmarked | Minor | Label what matters, name every mark, the period called partial |
| U15 | A figure worked out from others whose label doesn't say what it counts | Minor | What it includes, in its label |
| U16 | Something put in order, or moved to another place, only by dragging | Major | Move up, Move down and "Move to" in its menu |
| U17 | Select all that doesn't say what it took, or a bulk action with no count | Major | "24 shown selected · Select all 63"; "Close 3" |
| U18 | A success and a failure told in one notice | Major | Each outcome on its own line with its icon, the fix beside the failure |
| U19 | One object's screen with no way back to its list | Major | A named way back ("Jobs") at its start |

## Icons

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| I1 | Icons from two packages on one screen | Minor | The design system's set only |
| I2 | Emoji standing in for icons | Minor | The set's glyph, or the word |
| I3 | A brand mark redrawn or tinted to the accent | Minor | Its official form |
| I4 | An accent-coloured icon beside a neutral label | Nit | The label's colour |
| I5 | An icon-only button without a tooltip | Major | Add the tooltip and the accessible name |
| I7 | Icons on headings, eyebrows, child rows, names or plain links | Minor | Remove them |
| I8 | An icon before every bullet of a list | Nit | Remove them; checks only where the list compares |
| I9 | A folder before every item of a file tree | Nit | The chevron alone |
| I10 | Icons on some rows of a menu and not others | Nit | All or none |
| I11 | Icons on several buttons of a page header | Nit | Text only; an icon stays on at most one |
| I12 | An icon the window uses elsewhere for another action (undo, for a restore) | Minor | One icon per meaning across the window |
| I13 | An icon and its tooltip that say different things (a back arrow named Close) | Minor | One meaning: change the icon or the name |

## Type

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| T1 | A text sized or weighted by a raw number | Minor | A text style of the system |
| T2 | Text in the machine's fallback face | Major | Load the product's face |
| T3 | A serif in navigation, labels, controls or tables the user did not ask for | Major | The product's sans |
| T4 | On a product screen, four sizes without a display figure, or five or more | Minor | Merge to the nearest of three |
| T5 | A level 3 heading larger than its level 2 | Major | A smaller style for the lower level |
| T6 | A `28px` bold title in a top bar or over a small form | Minor | Body size, one weight up |
| T7 | A display headline lighter than its character (a thin face for a playful brand, `400` for a technical product whose brand is not set light) | Minor | The weight `references/typography.md` gives its character |
| T22 | A slashed zero in a consumer product's prices, times or dates | Minor | A face with a plain zero |
| T23 | Paths, file names or ids cut at their end into rows that read the same; a cut amount | Major | The ellipsis in the middle; the amount whole |
| T8 | Control text in bold, or navigation all in the foreground colour | Minor | Medium, muted; the current one in the foreground |
| T9 | A field label at the same weight as its description, or muted | Minor | Semibold, the foreground |
| T10 | Field labels of fields, checkboxes, groups and table rows in different styles | Minor | One field-label style for all |
| T11 | A paragraph wider than about 75 characters | Minor | A max width on it or its column, about `65ch` |
| T12 | A three-line description at line height `1.1` | Minor | `1.4` or the body style |
| T13 | A light weight at `14px` | Minor | `400` or heavier |
| T14 | Uppercase display of `40px` and up tracked wide | Nit | `0` or tighter |
| T15 | A description under a heading in the foreground colour | Minor | Muted |
| T16 | Group labels in the same small muted style as the counts or descriptions under them | Minor | Weight or space above the label; a text level plays at most two roles in a region |
| T21 | A timestamp, a count or an id in the same grey as the description beside it | Minor | Faint for what is found only when looked for; muted for what is read in passing |
| T17 | `...` or straight quotes in prose | Nit | `…` and curly quotes |
| T18 | Capitals typed into the text | Nit | Sentence case, uppercase from the style |
| T19 | Names in a list in the body weight, as light as their metadata | Minor | The label style |
| T20 | Tabular figures on a number read alone (a size, a date) in a face whose 1 is narrow | Nit | Proportional; tabular only in columns compared down |

## Colour

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| C1 | A hex or `rgb()` value on a surface, a text or a border | Minor | The semantic token for that role |
| C2 | In a system that names tokens by property, one property's token on another (a `background-color-*` on text) | Minor | The token of that property, the same meaning |
| C3 | A palette token in a component's colours | Minor | The semantic token it stands for |
| C4 | A blue-grey neutral the character does not ask for | Minor | A neutral or warm one; if the system's own is blue-grey, tell the user |
| C5 | The accent on headings, icons or dividers, unless a public page's chosen move or treatment sets it | Minor | Neutral; the accent stays on the action and the selection |
| C6 | Any second hue in a product's own screens but a status's, on what reports that status; on a public page, one with no fixed job | Minor | Remove it |
| C7 | A state shown as a neutral Badge with a coloured dot outside presence, a live state or a dense table's status column; or tints and solid fills mixed | Minor | The Badge's variant of that meaning: the whole badge in its hue, the word in its hue; a system's Badge with dots alone gets the variants first |
| C8 | A selected item on a pale tint of the accent | Minor | The system's selected style: neutral, or solid brand |
| C9 | A gradient on navigation, cards, buttons or a state | Minor | A solid fill; a gradient lights a public page or draws a picture with nothing on it (a swatch, an artwork) |
| C10 | A foreground ink below `15:1`; on a public page in one ink, body under `7:1`, or its display or a tint of the ink under `4.5:1` | Minor | The foreground token, or the ink darkened or lightened until it computes; if the token itself is below, tell the user |
| C12 | A status colour as decoration or a chart series | Minor | Neutral, or the chart colours |
| C13 | Hard-coded white or grey text on a coloured fill | Minor | The fill's foreground pair |
| C14 | A selected tab, page or chip told from the rest only by a faint fill | Major | `3:1` against its neighbours, or a weight, an indicator or a check |

## Surfaces, borders and radius

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| F1 | A shadow on a surface of another level | Minor | The level's own surface and shadow |
| F2 | A shadow on every card in a list | Minor | Flat cards with a border |
| F3 | A popover floating apart from its trigger | Minor | Attach it, `4px` off the edge |
| F4 | A surface inside another of nearly the same tone, in either theme | Minor | One tone step apart, flush, an edge only where they meet |
| F5 | A card's chrome and its content panel on one tone, split by a hairline | Nit | The chrome a step down, the panel a step up inside it |
| F6 | A card and the button inside it with the same radius | Nit | Outer radius less the padding |
| F7 | A border colour as hex | Nit | The border token for its role |
| F8 | Buttons and fields with different radii | Minor | The default radius for both |
| F9 | Rounded corners on a full-bleed image or a bare table | Nit | Square |
| F10 | A guide or rule drawn across a selected row's fill | Nit | It stops at the fill |

## Spacing

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| G1 | A raw pixel value in a gap or a padding where a spacing token exists | Nit | The nearest step of the scale |
| G2 | A gap between groups under twice the gap within them, measured between the text; under three times between stacked groups of rows in a panel or a sidebar | Minor | Widen it to twice or more; three times in a panel or a sidebar |
| G3 | A divider between the groups of a form | Nit | Drop it; space separates them |
| G4 | Two jobs split only by a bold heading and a divider | Minor | A quiet surface for each |
| G5 | A card or dividers around a short list of toggles | Minor | Bare rows |
| G6 | A rule under a breadcrumb, above a copyright line, or a box around a table already on a surface | Nit | Remove it |
| G7 | Every section of a page boxed in a card | Minor | Remove the boxes; type, image and position group |
| G8 | A card padded `16` on a public page | Nit | `24–32` |
| G9 | Siblings spaced by their own margins | Nit | The parent's `gap` |
| G10 | A card padded `24` on top and `16` on the sides | Nit | One value on every side |
| G11 | One relationship at two distances (the gap after a chevron, a dialog's padding against DESIGN.md) | Nit | One step |

## Layout

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| L1 | Text touching the edge at `390` | Major | Page padding of `16px` or more |
| L2 | A paragraph stretched across `1440`; a form page or a working screen in an app narrower than the screens beside it | Major | About `65ch` for the paragraph; the product's one content column for the screen |
| L3 | A public page squeezed into the prose container | Major | A page container of about `1200–1300px`; the prose container only for prose and forms |
| L4 | Centred and left edges inside one section | Minor | One alignment per section; only the hero may differ |
| L5 | A button or label with a fixed pixel width | Minor | Let it hug its text, with padding from the component |
| L6 | A row of cards ending exactly at the scroller's edge | Minor | Size them so the next one peeks |
| L7 | Two nested regions that both scroll | Major | One scroll region |
| L8 | Suggestions or filters away from the field or list they change | Minor | Against it: starters above the composer, filters above the list |

## Components

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| K1 | A row with a fill, a radius and a text that looks like a button | Minor | A Button instance |
| K2 | A system component restyled by its fill, radius or border | Minor | A variant or a prop |
| K3 | "Button" or "Label" left from an example | Major | A real label |
| K4 | An outlined select inside a table row or a sentence | Minor | Text and a chevron |
| K5 | A "Copy" button beside a link field | Nit | The copy action inside the field's end |
| K6 | A switch in front of its label | Minor | Label left, switch at the right edge |
| K7 | A field's hint as text in a box, or an icon laid over a field | Minor | A muted hint under the field; the icon in the field's icon slot |
| K9 | A solid destructive button at rest, the loudest control on its screen | Major | The quiet destructive; the solid one in the confirmation |
| K10 | An action as bare text beside a bordered one ("Remove" by "Replace") | Minor | Both outlined, or one primary and one outlined |
| K8 | A change badge under its value, or captioned "vs last year" | Nit | Small, at the row's far right, no caption |

## Accessibility

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| A1 | Muted text at `12–14px` on a tinted surface that computes below `4.5:1` | Major | The foreground colour |
| A2 | Status shown by colour alone | Major | Add an icon or a word |
| A3 | An icon button under `24px` square | Major | Pad it to the target size |
| A4 | A field with only a placeholder, other than a search with its magnifier or a chat or row field, each with an accessible name | Major | A visible label |
| A5 | Heading levels jumping from 1 to 3 | Minor | Levels in order |
| A6 | An informative image with no `alt` | Major | Describe its meaning |
| A7 | A fixed height on a box of text | Minor | Let it hug its text, or a minimum height |
| A8 | A checkbox or chevron whose target is its `16px` box; on touch, a text link or a lone glyph tappable only on its ink | Major | `24×24` by padding, `44×44` on touch |
| A9 | No skip link before a navigation of several links | Major | "Skip to …", first in the Tab order, shown on focus |

## Motion

| Id | You see | Default | Fix |
| --- | --- | --- | --- |
| M1 | An element appearing from `scale(0)` | Minor | Start at `scale(0.95)`, opacity `0` |
| M2 | An element entering on `ease-in` | Nit | An ease-out: `cubic-bezier(0.23, 1, 0.32, 1)` |
| M3 | A menu or popover taking more than `300ms` | Minor | `150–250ms` |
| M4 | A keyboard shortcut that animates its result | Minor | Show the result at once |
| M5 | A popover opening out of its own centre | Nit | Open it out of its trigger |
