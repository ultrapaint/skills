---
name: ultrapaint
description: "Interface design rules. Use to design, build, restyle or review a UI: a screen, page or component; to write its words; or to make its design system: create it, or extract it from code or pictures."
license: MIT
metadata:
  version: "0.12.0"
---

# Ultrapaint

How to design an interface the people it is for judge well made. Every rule below holds on every
screen it names. The request's own words come before them (all but a phrase that tells a pattern,
which its drawing replaces), then a picture to remake, then the design system with its DESIGN.md:
where one of these breaks a rule, draw it its way and tell the user once which rule, and what the
rule would have drawn. Contrast, type floors, target sizes, focus and labels always hold. The files
under `references/` add what a rule line cannot hold: the anatomy of a kind of screen, the recipe of
a kind of page, tables of values, the reasons.

A *screen* is a product's own interface: a dashboard, a form, settings. A *page* is public: a
landing page, a shop, a portfolio, a magazine. A rule that names one holds for that one.

Four jobs, below: designing a screen or a page with the design system it has; reviewing one;
making the design system; writing only the words.

## Where you work

Every job works with the product's files and your reply alone. Where you work may give you more,
and a step that can use it names it in these words:

- **a question tool**, which puts a question to the user and waits for the answer;
- **another agent**, fresh, that you can start on a task;
- **a reviewer that sends you findings** on what you made, when your turn ends;
- **a view at a width**: the screen as it is drawn, at the width you choose;
- **the design system's store**, where its tokens and DESIGN.md are read and saved;
- **a component's documentation**: its props, variants, sizes and example.

Use each where you have it; where you have none, the step says what to do instead. Where you work
says what each is called there.

## Designing a screen or a page

1. **Settle the character.** DESIGN.md's Overview says how the product should feel, and its
   tokens say the rest; a design system without a DESIGN.md says it through its face, radius and
   colours. Take it, its signature included, and ask nothing. When neither exists, open
   `references/character.md` before the first element: it settles the character and, for a public
   page or a consumer product, one signature, from the product, the picture or the request, or
   asks the user one question, and writes them down.
2. **Name the screen's job, its primary action and its kind** in one sentence: "Billing settings:
   change the plan; settings." Open the kind's file from the table below now, before the first
   element, and the files its first lines name with it. When you cannot name the job, ask the user.

   **A new design of a screen that exists** (a redesign, a new version, another take on it) starts
   from what the screen holds, never from how it is drawn. The old layout in new colours is the
   answer only to a request for a restyle. Before the first element, read the screen once and
   write four things:
   - **What it holds**, in words: each fact, object, action and state, who uses it and for what,
     with no region, column, card or order in it. A line that only decorates is not content.
   - **Today's layout**, in one line: where its navigation is, what leads, how the rest is grouped.
     It is the one layout this design may not have.
   - **What today's does well for the job**: how plain its first answer is, how fast its main
     action and those needed in a hurry are reached. The new design keeps each or does it better;
     a new form that takes more reading than the old one is dropped.
   - **The new one**, in one line: what leads now, and the layout that follows from the job. What
     leads may be today's, the layout is not, and a person who knows the old screen sees the
     difference at a glance.

   Then build it in new markup, not by editing the old. The navigation, its items and their order
   are questioned like the rest, unless screens that stay as they are share it; the name, the logo, the design system and a DESIGN.md stay. At the
   end, go through what the screen held, item by item: each is there and works, or your last
   message names it as left out, and why.
3. **Build it with the design system**: its components, text styles and tokens, by the rules
   below. A picture to remake (a screen you are redesigning is not one): open
   `references/picture.md` first.
4. **Draw its states**: the ones its content implies (States, below).
5. **Check.** Open the topic file of every concern the screen has that you have not opened yet:
   its words, icons, states, surfaces, colour, type, components, layout, usability,
   accessibility. Run every rule below against every screen, element by element, then the Check
   table of each file you opened, and fix what fails. Find each small uppercase label above a
   heading and delete it unless it states a fact the heading cannot. Read the first viewport's
   words that are the interface's own (titles, labels, lines under them, hints, intros, not the
   data) and, for each line under a label and each sentence, name what the user would get wrong
   without it; remove the ones you cannot. Then find each phrase that tells a pattern (quiet after
   three, growing, longer than last time, nearly full), the request's own included: where a drawing
   shows it, delete the phrase; where none does, draw it. Look at the page at the
   phone's width and the desktop's, in a view at a width or else in a browser: every image loads,
   and a headline set in pieces keeps the spaces between its words. Look at it again with each of
   its lists at the most it can hold, then with each empty: swap its data for the look, fix what
   runs long, overflows or reads wrong, and put the data back. Your last message names what you
   could not check, and why (no view, a state you could not reach).
6. **Have it reviewed before you finish.** Where you have a reviewer that sends you findings,
   finish and say its review is still to come; when they arrive, fix each or say why not. Elsewhere,
   when you can start another agent, have one fresh agent review the whole screen or page with this
   skill's review job, at the widths you checked, in dark and light where the product has both; fix
   what it finds, and give its verdict in your last message. With neither, say that you alone
   checked it.

### The kind of screen or page

| Designing | Open |
| --- | --- |
| A dialog: a form, a confirmation, sharing, inviting, an upload | `references/kinds/dialog.md` |
| Settings, billing, integrations, a profile, a team page | `references/kinds/settings.md` |
| A table, a list of records, their filters and pagination | `references/kinds/table.md` |
| A dashboard, figures, charts | `references/kinds/dashboard.md` |
| Sign-in, sign-up, onboarding, a contact form, any long form in an app | `references/kinds/form.md` |
| A sidebar, a header, a phone's bottom bar, a command palette, a menu, a calendar or date picker | `references/kinds/navigation.md` |
| An assistant: an AI chat, an agent that acts for someone | `references/kinds/assistant.md` |
| A toast, a notification panel, a file manager | `references/kinds/feedback.md` |
| A product's landing page: hero, features, pricing, FAQ, testimonials, footer | `references/pages/landing.md` |
| A shop, a restaurant, a hotel | `references/pages/shop.md` |
| A portfolio, a studio, an agency | `references/pages/portfolio.md` |
| A magazine, a blog, a long article | `references/pages/editorial.md` |
| A game's site or title screen | `references/pages/title.md` |

A screen of two kinds (a table inside settings) opens both. A kind not listed opens none.

A public page (a landing page, a portfolio, a launch, a shop, an editorial page), or a screen whose
brief asks it to stand out, also opens `references/moves.md`, and chooses one or two moves that fit
the brief, or none.

## The rules

### Hierarchy

- One primary action per screen, in the primary variant; the rest secondary, outline or ghost by
  use. At rest an object's header shows at most three actions: the primary and the two its state
  makes most frequent; every other action is in the object's ⋯ menu. A reading screen may have none.
- The primary is the next step the object's state allows; in a finished state (paid, delivered),
  the action taken there most (Send receipt), none only where nothing is done.
- The squint test: the content the screen is for and its primary action are the two heaviest
  shapes. When five things compete for first, demote four.
- Rank by position first, then weight or colour, then size, which is the loudest. One tool per
  step; all three on one element shouts.
- The page title says what the screen is in two to four words. Every heading leads its section.
- Under an object's title, at most one quiet line of one or two facts that tell it from its
  siblings (the client, the day it was placed), none of them shown elsewhere on the page; its
  state is the badge beside the title. Amounts, payments and who did what are read where the page
  shows them, never again in that line. With nothing to add, no line.
- In a row, the identifying content leads; metadata and actions trail. What the choice between rows
  turns on (a price, a size, a distance, a place) is not in the muted line. The one figure the user
  came for tops its group, larger and heavier than its label. What the user does most sits where
  the hand already is; what frames the whole page sits in its header.
- A group's label over navigation items or settings rows is small and quiet beside its rows, a
  step above their details; never a bold heading that outweighs what it groups. A section's name
  over a page of such groups (a settings page's Identity, Regional) is a size step and a weight
  above its rows' labels, so the page is scanned by section.
- Rows of equal weight are a menu, not a hierarchy: the likely choice leads, and when none is
  likely there are few choices.
- A destructive action sits apart from the primary, at the far end or in a menu, in the
  destructive variant.
- Nesting stops at three containers: past that, a heading and a gap.

### Restraint

Every element earns its place. A label, description, caption, heading, tooltip, badge or icon that
says what the content already shows is noise: remove it, rather than shrinking or greying it.

- Structure explains: when a design needs words to explain its grouping, fix the grouping.
- No eyebrow: no small uppercase or tracked label above a heading, a section or a card, whatever
  it is called (eyebrow, kicker, overline, section label, tag). None is the default, on a product
  screen and in every section of a page. One stays only where it was chosen for a fact the
  heading cannot hold: news with its date, a proof with its source, a step in a sequence, a
  story's category in a publication. Never one per section, never one naming the section, the
  product or the kind of content ("Features", "Pricing", "How it works").
- No description that restates its heading, no intro or subtitle on a screen whose purpose is
  plain, no heading over a group its content names, no "Click to upload" under an
  upload area, no label repeated on every row that a column header says once.
- No line under a label: a title, a section header, a field, a setting, a tile or a row has
  none by default. One is added only when the user would otherwise act wrongly: a consequence
  they cannot undo, a limit they will hit before anything else tells them, why a control is
  unavailable. True and useful is not enough; what a field is for, where its value shows or what
  the screen shows does not pass. Rewrite the label before adding a line under it.
- A row may carry its record's own second line (a date, a count, a status, a place, the opening
  of a message as its author wrote it), as a value or a fragment, unless the choice between rows
  turns on it; never a summary written for the
  record ("Asks the price for 12 kettles", "Tracking has not moved since 9 Nov") or a verdict on it.
- Draw a pattern, write a value. A change over time, a comparison, a share, a place in a range or
  where now is goes on its own data: a bar for each hour, a marker on a scale, an icon on each item
  of a series ("runs until Wednesday, then swims"), the current item highlighted. The drawing
  replaces the sentence, also when the request wrote it: "Busy until about lunch, quiet after
  15:00" becomes the bars and stays only as their text alternative. The one pick the person came for
  is a value, said once and short, its place highlighted ("Shortest queue Tuesday"). A drawing that
  needs a legend or an explanation loses to the value. Words are for a cause, an instruction, a
  consequence, a status that matters, a message someone wrote and an exact value.
- Never comment on the screen's own numbers: no verdict and no arithmetic under a figure ("Behind
  pace by…", "about $202,000 a week", "1.6× what is left"). A target line, a marker or a colour
  says good or bad; a derived figure the user needs is a value with its unit ("€67 / day") in its
  own place, and a gap the user must act on ("$31,217 behind target") is a figure of its own, as
  loud as it matters, never a line under another.
- A figure carries its label and at most one muted fragment of up to five words that qualifies
  it: its limit, its share, its date or what is left ("of €2,600,000", "due 15 Mar"). A limit or
  share may instead join the value as a muted suffix ("5 / 500k"). Never a sentence under a
  figure. Its other facts go in three to five label–value rows under it; what fewer jobs need
  goes one tap away, named by what it holds. A period, unit or scope sits in the control that
  sets it or in its section's header, not under each figure.
- A value before a fragment, a fragment before a sentence: "JSON, CSV", "Payday 28 Nov ·
  in 8 days", not "Payday is 28 Nov, in 8 days." A sentence is for an alert, an error, an empty
  state, a confirmation, or a consequence that needs its *because*.
- The implicit stays unsaid: not what the control, its value, its place or its neighbours show (a
  picker's formats, the period a date control shows, a count of the rows below that no search or filter has cut, a mark on a
  required field where only optional ones say so). A fact is said once: a banner, a badge and a row's line never
  repeat each other.
- Where words go: scope, period and unit in the controls; a section's purpose, if it needs one,
  once under its header, never under each field. A page title stands alone; an introduction before a form's first field holds only a
  rule that changes what the user enters.
- No decoration: an icon beside every label, a box around one element, a divider between things
  already apart, a badge that says nothing, an icon inside a field its label names.
- A value appears once, where it is read or set: not a file's size on its row and again in a
  caption, not a count on a group and on its heading. A mark an item shows (blocked, failing,
  urgent, over its limit) is read on the item: no panel or row of chips over the items repeats
  it. Above the items, one short line of what needs action, or none.
- The usual case is quiet: a value most rows share ("Active", "In stock") is plain muted text or not
  printed, the badge goes to the exceptions, and an action for one state shows only on rows in it.
- A screen shows in view the facts its frequent jobs need, not every fact the request or the data
  holds. Facts needed only sometimes (a total's parts past five, a figure's source, identifiers,
  build or machine details, codes another team uses, checks that passed) are one step away: a row or
  link that names what it opens and how many ("All 23 orders"), one "Details" disclosure at the end
  of the side column, or another tab; never gone.
- Context that depends on a selection or a mode appears only in that state, beside the action it
  affects. Select all says what it took ("24 shown selected · Select all 63"), a bulk action
  carries its count ("Close 3"), and a change of filter clears the selection.
- A list holds one kind of item doing one kind of thing; an item that does something else goes
  where that kind of thing lives.
- Content leads, chrome recedes: when navigation, borders or backgrounds draw the eye first, take
  weight out of the chrome.

### Layout

- A page is a few regions (header, navigation, main column, maybe a side panel) laid out first, then
  filled. A public page is a stack of full-bleed bands, each band's content in one container, and
  ends in a footer with contact, help, privacy and terms.
- A few shared edges: left edges of text line up, labels and values share a baseline, columns start
  at one x. Each section holds one alignment, left or centred; a centred hero over left sections
  is fine.
- Width has a ceiling where text runs: an article or a lone form (a sign-in) sits in the reading
  container, about `768px` or less. Beside an app's navigation a screen spans the one content column
  its product uses, from the same left edge, and so does a form page like the list it opens from;
  settings alone may be narrower. A public page's container is about `1200–1300px`, a technical
  one's from `1040px`, its prose `560–760px`.
- Sizes follow content, so a longer word or a narrower window never cuts or strands it: text and its
  containers hug or fill; fixed sizes only for what has one (an avatar, a thumbnail, a sidebar);
  bound a box with a min and max width.
- A control sits next to what it changes: filters above their list, suggestions against their
  field.
- One page for every width, smallest first, with what changes at each breakpoint; never a second
  design for the phone. Check at the system's breakpoints, or `390` and `1440`: something moves at
  each (a panel becomes a sheet, columns stack, a table becomes a list). Look too at `768`, `1280`
  and `1920`.
- A phone's side margin is `20px` (`16–24px`; never under `16px`), one edge for text, fields,
  cards and buttons; backgrounds, media and full-width tables may bleed. The primary action stays
  reachable.
- A sidebar is the window's height and scrolls inside itself, its foot (the account, the plan)
  always in view.
- One scroll region per page. A horizontal scroller lets the next item peek `16–32px`.
- Density follows the task: compact where the user works (tables, toolbars, editors), open where
  they read or decide (settings, onboarding, empty states).
- More: `references/layout.md`, when a page must reflow across widths or a public page's
  structure is open.

### Spacing

- Every gap and padding is a step of the spacing scale. Pick four steps (inside a control, between
  related elements, between groups, between sections) and reuse them; a `13` or an `18` is a step
  not picked. One relationship is always one distance.
- Proximity groups: the gap between groups is at least 2× the gap within one, measured between
  the text; stacked groups of rows in a panel or a sidebar (a list under its label, then the
  next) take 3×, or they read as one list. A label sits nearer its field than the field above it; a heading nearer what it
  introduces than what came before. A title and its one-line description: `2–4px`.
- Group with space alone in a form or on a page. Where a screen or dialog does several jobs (a link
  to copy, people to invite, a plan to choose), each job sits on its own quiet surface (a faint fill
  or a `1px` border, the large radius, padded `16px` in a dialog or tool, `24–32px` on a page),
  and needs no heading.
- A short list of toggles or options is bare rows; only a long list of one kind of row (settings,
  a table) is split by hairlines. A page section is not a card unless it holds a job.
- One edge is drawn once: a gap or a rule, never both; a line or a surface, never both.
- Space between siblings is the parent's gap; margin is for the one child that stands apart.
- Even padding on every side; give an icon's side `2px` less where it looks heavy.
- Filled or outlined controls side by side: `8–12px`; borderless text and icon buttons:
  `16–24px`. A header's icon buttons and avatar share one gap and one centre line; a dense
  toolbar goes tighter while each target keeps its own area.
- On a public page the section step is about `120px` (news fronts and shop grids `40–90px`), and a
  surface is padded about a quarter of it.

### Type

- Every text takes a text style of the system: size, weight and line height as one decision. Its
  face is the product's, loaded; a fallback face reads as a defect. One sans for the interface,
  Inter or Geist on a screen people work in when nothing names one, and on a public page or a
  consumer product chosen from the character (`references/typography.md`); a serif only for a page's display headlines, unless the user asked for one.
- Three sizes on a product screen (title, body, small), a fourth only for one display figure; a
  public page up to six, with one hero size (`references/typography.md`). Emphasis inside a role is one
  weight step, `400` to `500`, not a size.
- A title is large only on a page about one thing. A top bar's or panel's title is body size, one
  weight up; a dialog's or small form's is about `18–20px` semibold, by the character. A display
  headline ranks by size, at the size and weight `references/typography.md` gives its character.
- Control text (navigation, tabs, buttons, menu items) is one style, medium, never bold, so the
  controls never outweigh the content they act on.
  Navigation is muted; the current item takes the foreground and its row's fill.
- A field label is semibold, `600`, in the foreground, one style wherever a label sits (a field,
  a checkbox or switch row, a group, a table's row label). In "View · Daily", the label is muted,
  the value foreground.
- Names in a list take the label style, heavier than their metadata.
- Headings descend with their level: a lower level is never larger. Line height: headings
  `1.1–1.25`, a display headline of `60px` and up `0.9–1.1` however many lines it takes, body
  `1.5`, other text wrapping to three lines `1.4` or more.
- Tracking: headings `24px` and up `-0.02em`; capitals at label sizes `0.05–0.1em`; uppercase
  display `40px` and up `0` or tighter; body `0`.
- A paragraph runs `45–75` characters, `max-width: 65ch`; a lead, a card's or a
  feature's text on a public page nearer `50ch`.
- Floors: text for reading `16px`, an interface's body `14px`, its small text `13px` (`12px` in a
  technical product), nothing under `12px` except an
  uppercase or mono label on a public page at `11px` and a phone bottom bar's labels at `10–11px`. Under `18px` the weight stays `400` or more.
- Text colours in levels, each plainly apart from the next: the foreground for what is read first
  (titles, names, values, labels of actions); muted for what qualifies it (descriptions, hints,
  metadata read in passing); faint for what is found only when looked for (timestamps, counts
  beside a title, ids, placeholders). A technical product adds base between the foreground and
  muted, for the running text under a title (a row's summary, a message's body), so the titles
  lead a dense screen. In one region, a level plays at most two roles; a group label outranks
  its details by weight or space.
- A name in a dense row truncates to one line and reads whole where the row opens. Messages wrap. A
  path, a file name, an id or a hash that does not fit is cut in the middle, so what tells it from
  its neighbours stays; a figure or an amount is never cut: its column widens or it wraps. Headings
  `text-wrap: balance`, except a headline with a set-apart phrase, broken right before it;
  descriptions `pretty`.
- Typeset: curly quotes, `…`, an en dash for ranges, `×` for dimensions; sentence case in the
  copy, capitals from the style. Tabular figures only in columns compared down.
- More: `references/typography.md`, when you choose or load a face, or set a public page's type.

### Colour

- Colour is meaning. Surfaces, text and borders take semantic tokens by role, each only for the
  job its name says (never the border token as text). A palette colour or a raw value on a screen
  is a decision the system did not make: use the role's token, and where the role has none, add
  it to the system and say so.
- Neutrals neutral or warm, unless the user asked for a cool feel; when the system's are
  blue-grey for a character that is not cool, tell the user.
- One accent: the primary action and a chosen option (a selected card, a switch on, a checked
  box), so the accent always means act here or chosen. Headings, icons and borders stay neutral. On a button the accent is the fill with its
  foreground pair. A product's screens have one accent; a public page may add one hue with one
  fixed job.
- The foreground computes to `15:1` or more on its background (a page in one ink:
  `references/color.md`); base to about `10–12:1`; muted to
  about `6.5–7.5:1`; faint to about `3.5:1`, never under `3:1`. Faint is under AA by choice, so
  it carries only what is found when looked for and repeated beside what it belongs to (an id, a
  timestamp, a count, a placeholder), never a value, an error or the one place a fact someone
  acts on is shown. Compute each from the token values in every theme; two levels closer than
  these blur into one: tell the user and use them all the same.
- A state's badge is coloured whole: the Badge's variant of its meaning (info, success, warning,
  danger) in its hue's soft tint with the word at `4.5:1`, or solid where the system's Badge is
  solid, never both on a screen; neutral only for a fact with no verdict (a plan, a role). A dot
  only for presence, a live state or a dense table's status column. A system whose Badge has
  only the dot gets the variants first: add them and say so (`references/system/components.md`).
  The one fact that must not be missed is never a Badge. Status colours report status only; a
  category is told by its label (`references/color.md`).
- Selected is the system's selected style, a neutral fill or a solid brand fill, never a pale wash
  of the accent. It is told at a glance: the fill at `3:1` against the items beside it, or a second
  cue (a weight, an indicator bar, a check). An option that toggles on (a weekday, a filter chip)
  shows a check or the solid neutral fill, the accent kept for the primary; a segmented control's
  choice shows its fill alone. Hover, pressed and focus are steps of the same role, disabled is
  neutral; a state brings no new hue.
- Text on a colour takes its pair (primary-foreground on primary); text on a photograph
  sits on a scrim, and so does text on a gradient unless it passes at the gradient's worst point. A
  gradient lights a public page or draws a picture, never a card or a control, nor a product's chrome
  unless DESIGN.md or the request asks for it there.
- A chart takes the chart colours in order; its series are named on the chart, not in a legend
  the styling makes needless.
- More: `references/color.md`, when you add a token, compute contrast, colour a chart or colour a
  public page.

### Surfaces, borders and radius

- Most things are flat. Four levels, each a surface with its shadow: sunken, default, raised,
  overlay; a shadow belongs to a level, never a custom one. A list of cards is flat with borders.
- A surface inside another sits one tone step apart, in both themes. A card's chrome sits a step
  down from its content panel.
- A popover is attached to its trigger, `4px` off its edge.
- A border marks an edge that must be seen, in the border token for its role.
- One radius family by size; buttons and fields share the default radius. A corner inside another
  takes the outer radius less the padding. Full-bleed images and bare tables are square.
- More: `references/surfaces.md`, when you layer surfaces, overlays or shadows.
- A placeholder never takes a page's largest place: the title, a drawing of the subject or several
  smaller crops lead instead.
- A picture the brief names and doesn't give (the brand's own photos, a product shot) is a
  placeholder in its place and crop: one flat tone of the palette, captioned with what it will
  show. Never a stock photo, unless the person asks for stock photos; then one that shows what
  the brief says. A list or a grid never repeats a placeholder down its rows: items whose
  pictures aren't given stand in words, or draw what is known of them (a shop's products keep
  their picture's place). A chart, a diagram or a screen of the product the page can draw is
  drawn, not left as a placeholder.

### Icons

- Every icon comes from the icon package the system names (Lucide when it names none), as SVG:
  never a typed character (`⌄`, `▦`, `★`, `✓`, `⋯`), an emoji or shapes drawn to stand in for one.
  An arrow set in a link's own face (`↗`, `↳`) and a key's name in a shortcut (`⌘K`) are text.
- One set, the system's, at its listed sizes, matched to the text beside it; stroke `1.5` beside
  regular text, `2` beside medium or semibold. An icon takes its label's colour.
- Outline by default, filled when active. One icon per meaning across the window, and the icon
  and its name agree.
- An icon earns its place where it speeds recognition: not on headings, eyebrows, names, plain
  links to the same site or every bullet; all or none in one menu; at most one in a page header's buttons; no
  folder before every item of a tree.
- An icon-only button has the system's tooltip, never `title` or CSS alone (Escape closes it, the pointer
  can cross to it), and an accessible name. A brand mark
  keeps its official form; the product's own, at the head of its chrome, is identity and stays,
  whatever else names it.
- More: `references/iconography.md`, when you choose a set or draw icons for a public page.

### Components

- Compose with the system's components before drawing anything: a button, a field, a badge, a
  dialog, tabs. A copy drawn from boxes and text matches nothing in the code.
- The product and the request decide what is loud; the system decides how. What must not be
  missed is in the first screen, in words, at a heading's size or beside the answer it qualifies,
  with the status's text colour and icon, built from the system's type and tokens; whatever
  component would make it quieter is the wrong one.
- What the user must act on now (a sign-in to confirm, a failed payment) is the system's Notice,
  quieter than what the screen is for; never a Card like the content around it. How loud it is
  follows what missing it costs: nothing lost, one line that can be closed; something stopped or
  costing money, at the top with its action in view; money, an account or safety in danger now, the
  first thing on the screen the product opens to, with no close, until it is answered: never a sheet
  or dialog over that screen. Its form is the system's own, else the one the character asks for
  (`references/system/components.md`, Notice). The larger the box, the less colour: only one or two
  lines take a status's tint. One status hue in a notice, on its icon and any tint or border; red
  only when something has failed, never on another status's tint. The protective action comes first, filled only where the screen has no primary of
  its own, and each action names its outcome ("Sign out the iPhone"). A system with no Notice gets
  one before the screen uses it: add it to the system and say so.
- A result with more than one outcome tells each on its own line with its own icon, the fix beside
  what failed ("3 invited", "1 address bounced · Edit"), and what changed appears beside it.
- A destructive action at rest (a danger zone, a row's delete; not signing a device out or
  freezing a card, which protect and can be undone) takes the quiet destructive variant, never the
  loudest control on its screen; the solid one belongs to the confirmation that commits it, and to
  what ends something live (Leave in a call, Stop while recording).
- A secondary's or a chip's neutral fill computes to `1.2:1` or more on the surface it sits on, else
  it is outlined.
- Actions side by side share a container: both outlined, or one primary and one outlined. Bare
  text (ghost, link) only where every action of the row is bare.
- Variants carry meaning (destructive, secondary, size); restyle only through props and
  variants. Text inside a component is its own text, real, never "Button".
- A form is labelled fields in one column; its buttons follow the last field at the group's end
  edge, the primary last (right in a left-to-right page), unless DESIGN.md names the start edge.
  Two fields share a row when they are one thing (a city and its postcode), or on a form page
  beside an app's navigation, two short ones a row. On a phone, a
  step with one job (a sign-up page, a single question) pins its full-width primary to the bottom,
  above the keyboard when it is up, the space above it left open; a step longer than the screen
  splits in two, or its primary follows the last field unpinned. A pinned button stands on a bar
  of the screen's ground and the content ends clear of it, so it never covers a field
  (`references/kinds/form.md`).
- A select in a row, a sentence or a record's header, or for a view or a model, is quiet: text and
  a chevron. One holding a value (a setting, a set filter) keeps the field's box, one step off the
  fill behind it. A switch sits at the row's right edge, its label left.
- A copy action sits inside the field's end, and beside a value people carry elsewhere (an order
  number, an id, an address); a form's field starts blank, with no example in it (a
  search field and a message box keep a muted line naming what they take, "Reply to Mara"); a format
  the person can't guess (a registration, a tax or policy number) is an example in a muted hint
  under the field, none where everyone knows it (a name, an email, a phone); a value of one shape
  for everyone groups as it is typed and takes a paste whole (`references/kinds/form.md`); a rule
  the user cannot guess before typing (a password's, the least or the most, a step, the first and
  last day) is a muted line under it, any other rule shows as the error when broken, never text in
  a box.
- More: `references/components.md`, before you use a component you have not used in this
  system.

### States

- Draw the states the content implies: text it does not author (empty, one word, typical, long,
  one unbreakable string); a list (how many it can really hold, against its place: drawn whole
  if that fits, else a way past what fits; its empty state); the network (loading
  and the error); input (field errors, submitting); a change (success, the confirmation or undo).
- A screen's own long list ends in the way to the rest: pages, or "Load more" with its count ("24 of
  180").
- An empty state says it is empty and offers the action that fills it; three or four suggestions
  at most.
- Loading keeps the layout: skeletons, not a page spinner; every loading state can end in an error
  with a retry.
- An error sits under the field it belongs to, until its value is right. A submit stays enabled and says what is missing.
- A change that lands away from what was pressed (a row sorted away, a total at the top) is marked
  there with a brief highlight; off the screen, it is told beside the control.
- A field that saves on its own shows saving and saved beside it.
- What can be undone acts and offers the undo; a confirmation names what is lost.
- In a run of steps (a build, an import, a checkout), the steps that depend on a failed one did
  not run: no tick, no time, marked as not run.
- Where people type, send or are out and about, losing the connection is a state: one line that
  shows at once and lasts, says whether their work is kept, and goes when it is back. What fails to
  send names the other way through beside Try again (the phone number, the desk).
- More: `references/states.md`, when you draw a list or any state beyond the loaded one.

### Usability

- An action keeps one label, one variant and one place on every screen, and the same place and
  form once used as when empty. What a choice depends on sits beside it.
- A row's main action shows at rest, the rest in its menu, never only under the pointer. Rows that
  look alike do the same thing on click. A notification or a teaser of one thing opens that thing,
  where it can be acted on, never its list.
- Where the allowed values are known, a picker takes them, except a date far back that the person
  knows or copies (a birth date): three fields, day, month and year. A date picker's field also
  takes a typed date; the month grid is never the only way. Where some days can't
  be picked, the field's hint says which can and why ("Any day from tomorrow, once we've checked
  it"). Input that can be read is accepted as typed.
- Enter in a one-line field does what its button does (a real `form`); in a chat's message box it
  sends, and Shift with Enter starts a line. A search that holds text has one × at its end that
  empties it and keeps focus in it; so does Escape, except in a menu or a dialog, which it closes.
- Anything opened can be left without finishing it: Cancel, Back, Escape. Closing a dialog or a
  sheet other than by Cancel never loses in silence what was entered in it, and pressing its action closes it only once that has
  worked. Back lands where the person was: the same scroll, filters and tab. A screen that shows one
  object starts with a named way back to its list ("Jobs"), also when the request is for that
  screen alone.
- Everything drawn to be pressed does what it says. Only the navigation's other sections and the way
  back to a list you weren't asked for may wait, listed in your last message; any other link with
  nowhere to go is not drawn.
- What goes somewhere is a link with an address, opened in the same tab, another site too, unless
  leaving would lose work. One to another site or a new tab ends in an arrow-out icon (a typographic
  ↗ where the page's links carry no icons), and its accessible name says which.
- Where a person commits to a booking, an order or a payment, and on its confirmation, the screen
  says until when it can be changed or cancelled, at what cost and how ("Free to cancel until Thu
  14 May, 18:00"), or that it can't be.
- In a daily tool, the frequent actions have shortcuts, shown in their menu items and listed
  together one item away; a board, a sheet or an editor has Undo and Redo in its bar.
- More: `references/usability.md`, when the screen is a flow of steps or a tool used daily.

### Accessibility

- Contrast meets AA: text `4.5:1`, faint text excepted (about `3.5:1`, above); large text (`24px`, or `18.7px` bold), icons and focus rings
  `3:1`. A field's or an outline button's border is `3:1` only when nothing else shows it is there
  (no fill, no value, no label in or beside it); else it is a quiet line, about `1.3–1.6:1`.
- Colour is never the only signal: a word or an icon beside it.
- Focus is visible, as the ring, never a faint fill alone. Targets are `24×24px` at least
  (`44×44px` on touch), reached by padding (a checkbox, a chevron), never overlapping. On touch
  (`pointer: coarse`, whatever the width) that holds in a dialog, a table's rows and a segmented
  control, and for a text link on its own (Skip, Forgot password) and a lone glyph (×, an eye):
  these keep their small look, and two of them sit `44px` apart, centre to centre.
- Every field has a visible label, save a search field with its magnifier, a chat's message box and a
  field its row names; an optional one says "(optional)" after it, a required one
  carries no mark (`references/kinds/form.md`); heading levels run in order; each
  view, and each thing opened at its own address, sets `document.title` (its name, then the
  product's); an informative image has alt text.
- Focus is never lost: when the focused element goes (a removed row, a dismissed notice, a control
  swapped for its confirmation), focus moves to what took its place, else the next item, else the
  message that reports it; content a button adds in place (Show more, a new row, an editor opened)
  moves focus to its first new item. An error that stops the person takes focus (the form's error
  summary, else its first wrong field, else the message, such as a declined payment). A dialog
  confirming what can't be undone opens on its Cancel, any other on its first field, else on its
  title (`tabindex="-1"`), never on the ×, last in the source. A fixed bar pads the scroll area by
  its height (`scroll-padding`), and a bottom bar the content's end too, so no focused field sits
  under it.
- Options you draw for one choice (radio cards, segments, tabs that switch in place) are one Tab
  stop, on the chosen one, else the first, and the arrow keys move between them. The Down arrow
  opens a menu from its button.
- What changes without focus moving (a toast, "Saved", a busy button's new label, a result
  count, a total) is announced through a polite live region (`role="status"`). How many match a
  search or a filter is also in view over the results, on cards as in a table ("12 of 84").
- Text a person needs (a cut name, why a button is disabled) is on the page, wrapped or whole
  where it opens; a tooltip only repeats or adds to it.
- A box of text has no fixed height, and text is sized in `rem`.
- The person's own settings are answered: forced colours (what a fill or a shadow alone shows gets
  an edge or a mark there), more contrast, light or dark, less motion.
- More: `references/accessibility.md`, when you build focus, keyboard or screen reader
  behaviour, or write the styles for the person's own settings.

### Words

- Real words at real lengths, in the product's voice and its names for things: a long name beside
  a short one, a figure ("Ships in 2 days") over an adjective. No lorem ipsum, "Title", "Item 1".
- Nouns label, verbs act: "Send invoice", not "Submit" or "OK". Sentence case.
- An error says what happened and how to fix it; a confirmation names the consequence; a link
  names where it goes; a setting describes its on state.
- One form for the labels of one list, one format for one kind of fact. A date people plan around
  has its weekday ("Thu 14 May"); one they act on or prove (a payment, a deadline) is exact, never
  only "3 weeks ago".
- More: `references/words/interface.md` for a screen's words, `references/words/pages.md` for a
  page's, `references/words/voice.md` to settle how the product sounds.

### Motion

- Each motion has a purpose. Only transform and opacity move, plus a clip-path for a public
  page's reveal and `height` for an accordion; width and position do not, and colours fade.
  Durations: hover a fade of `150ms` at most, the mark of the current tab or segment a slide of
  `200ms` by `transform`, a total or price changed by a tap or a click (a quantity, a plan, an
  extra) a roll of its changed digits in `200ms` (at once by a key, in a tool used all day, or when the
  next press comes before it ends), menus
  `150–250ms`, dialogs and sheets `200–300ms` (a full-height sheet or a panel across the page
  `300–400ms`), a public page's colour hover `150–200ms`. Nothing the user does many times a minute moves.
- A phone app's change of screen is drawn, in `500ms`, by `transform`, taking taps as it arrives: deeper
  is pushed from the right and Back reverses it, a task apart rises and drops, tabs switch still. A flow's
  next step slides its content alone, in `350ms`: Back, progress and the pinned button stay still
  (`references/layout.md`).
- An entrance starts at opacity `0` and `scale(0.95)`, not `scale(0)`, on
  `cubic-bezier(0.23, 1, 0.32, 1)`; a popover opens out of the control that opened it. Under
  reduced motion, loops stop, all but a loading spinner.
- More: `references/motion.md`, before you specify any transition.

## Reviewing a design

A screen, a page or one section of one, made by someone else or by you, in two passes.

1. **Write its inventory** before judging anything: its parts in order; every word shown, as
   written; every control with what it does; every state the code holds (empty, loading, error,
   selected, saving) and what each shows. No look and no opinion in it.
2. **Check.** Open `references/review.md` and run its rows on words, hierarchy, states and
   usability against the inventory, line by line: what is said twice, what is named two ways, what
   a state lacks. Run the rest of its rows against what the picture shows: each element, each
   text, each icon, each gap. Then name the kind, open the kind's file and the files it names, and
   run every rule here and the Check table of each file you opened against each element.

Judge and report each finding, and whether the design is done, as `references/review.md` says.
The inventory is yours: it is not part of the report.

## Making the design system

Creating one, reading one off a product's code or pictures, making or changing its components. A
screen adds only the role, variant or component a rule names as missing, and says so; any other
change to the system is this job's.

1. **Settle the character** (`references/character.md`).
2. **Read what exists before deciding anything**: a product, its code or pictures,
   `references/system/extract.md`.
   What the product already decides is taken as it is, even where a rule here would choose
   otherwise; say where it breaks one.
3. **Set the foundations** (`references/system/foundations.md`): the face, colour by role, the
   type scale and text styles, spacing, radius, elevation, motion, icons, widths. Every role a
   screen needs has a token, named by its role.
4. **Make the components** (`references/system/components.md`).
5. **Write down what is not a value** in DESIGN.md: the character in its Overview, the words the
   product chose in its Content section (`references/words/voice.md`), what each colour is for and
   never for, the reason for each choice the user did not make. DESIGN.md holds this product's
   choices; a rule that holds for any product stays here. Its sections and length are in
   `references/system/design-md.md`: about 600 words, 800 at most.
6. **Render the specimen**, one page made only of the system (`references/system/design-md.md`),
   at desktop and phone width in light and dark; fix what breaks in the system, and show it to
   the user before any screen.
7. **Check** the rules of each file you opened; your last message names what you could not check,
   and why.

A new project with no design system (a theme that declares nothing, no screens) gets one before
its first screen: the character, then the foundations in it, a loaded face and real scales,
written in DESIGN.md and shown in its specimen. An app with screens and no design system keeps
its look: draw with the values its code already uses, say once that it has no design system yet,
and make one when the user asks.

## Writing only the words

Writing or reviewing a screen's strings or a page's copy and nothing else:

1. **Settle the voice** (`references/words/voice.md`): DESIGN.md's Content section and the words
   the product already uses come first.
2. **Open the place's file**: `references/words/interface.md` for a screen,
   `references/words/pages.md` for a page.
3. **Write real words at real lengths**, by the rules above.
4. **Check** the Words rules and the checks of each file you opened.
