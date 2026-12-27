# Components

How to find what a component of the design system takes, and the anatomy of the controls screens
most often get wrong.

Contents: Look before you use it; Buttons; Fields; Selects and menus; Switches and checkboxes; Badges; Notices; Tabs and segmented controls; Choice cards; Details and events; New pieces are named; Check.

## Look before you use it

Read a component's documentation where you have it, else its source or the list of components
you were given:
its props, its variants, its sizes and its slots. Start from its example and replace every
placeholder with real content. Its size comes from outside: the room its parent gives it, its size
prop. When no variant says what the screen needs, take another component or ask the user.

## Buttons

- The primary pairs with a quieter partner of the same height: the secondary (a light grey fill, or
  outlined), the outline (a hairline border) or a text link with a chevron. A second action is never
  a second colour.
- A filter button is its word and, once set, its value ("Status: Open"); no icon in front.
- Previous, Today and Next are one button group with shared borders, not three buttons.
- A helper action over a column ("Disable all") is a muted link, underlined.
- **Disabled**, whatever the variant, a stepper's minus and an arrow at its end too: a muted fill or
  none, the label or icon in the faint text colour (`3:1`), no accent, no red, no hover or press
  change. Never the enabled button at a lower opacity. One busy with its own action keeps its look.

## Fields

- Whatever a field holds, it is the system's field: its icon in the field's icon slot, its chips
  the field's own, its action in its end slot. Text in a box of your own reads as typed; an icon
  laid over a field drifts off its line.
- Only what the user types into gets a field's box. A value the user reads is text.
- Search is a field with its magnifier and a placeholder wherever there is room; an icon button
  that opens one is for a toolbar too narrow for the field. Where search is the page's task (a
  help centre, a job board, a marketplace), the field is the hero.

## Selects and menus

- A quiet select ("Can view" in a row, a view, a model, a filter with nothing set, a property in
  its record's header) has no fill and no fixed width either: it
  sizes to its text, and a fill shows on hover and while its menu is open.
- A select holding a value takes the field's box: in a form, a settings page, an inspector, a tray
  under a composer; and a filter once it is set. A tray's own fill is never the box's fill again.
- A badge that only shows a value never opens a menu: no chevron on it.

## Switches and checkboxes

A switch row's description, when it needs one, is one muted line under its label. An unchecked
box has a light border; the checked box carries the weight.

## Badges

- A status or plan badge ("Popular", "High risk") sits in its card's top-right corner, opposite
  the title. On a public page a badge on an image ("New") takes one corner, the same on every tile.
- A card carries one badge. A recommended plan is marked once: a tab on its top edge, or the only
  filled button; a border, a tab and a colour together say it three times.
- A count beside a navigation item sits quiet at the row's right end: a plain muted number, or the
  system's small grey count badge; never an outlined or coloured pill.
- A state's badge says the state in its word, so it reads without its colour; an icon before the
  word may repeat it for warning and danger. A dot is never added to every badge: it marks
  presence and a live state (online, running, syncing), or a dense table's status column where
  the badge stays neutral and the dot is its one colour.

## Notices

- What the user must act on now (a sign-in to confirm, a failed payment) is the system's Notice: the
  words at a heading's size, its icon, and one status, as loud as missing it is costly (the core's
  Notice rule), in one hue: no red button on an amber notice. Never a Card like the content around
  it; whatever component would make it quieter is the wrong one. Its buttons are outlined or quietly
  filled where the screen has a primary of its own: one filled button leads.
- What must not be missed is built from the system's type and tokens, beside the answer it
  qualifies, never a line of small text under another figure.

## Tabs and segmented controls

- Tabs switch the views of one thing: an underline under the current tab, a segmented track with
  a raised chip, or plain text with a fill on the current one.
- The modes of one dialog or panel are a segmented control across its full width.
- Segments are equal in width, set by the longest label, on one line. Where they don't fit, the
  control becomes a menu showing the current choice, never a second row or a sideways scroll.

## Choice cards

For a few options that each need a line of description (a plan, a role, a template): one card
per option, its name in the label style and its line muted. The selected card takes a `2px`
accent border and a filled check in its top-right corner; an unselected card keeps an empty circle
in the same spot. The fill stays as it is: a tint, coloured text, a border and a check together
mark one thing four times.

## Details and events

A short list of details reads inline, a muted label and its value after it ("Phone (415)
555-0142"); columns are for many rows scanned down. Events in time are a timeline, points on a
vertical line, not rows split by dividers.

## New pieces are named

What the system truly lacks is built from its tokens and named for what it is ("Plan card"). Tell
the user it is new: it needs making as a component (`references/system/components.md`).

## Check

| You see | Fix |
| --- | --- |
| A setting, a set filter or a value sent with a message drawn as bare text and a chevron | The field's box at rest, one step off the fill behind it |
| A secondary button's fill that fades into its card or page | A fill at `1.2:1` on that surface, or the outline |
| An icon or chips laid over a field | The field's own icon slot and chips |
| A value the user only reads, in a field's box | Text |
| An icon button for search where the field fits | The search field |
| Prev, Today and Next as three buttons | One button group |
| An icon inside a filter button | The word, and its value once set |
| A chevron on a badge that only shows a value | No chevron |
| A navigation count as an outlined or coloured pill | A muted number or the small grey count badge |
| A plan or choice marked by tint, border and colour at once | One mark: the `2px` border and its check, or the tab |
| A disabled button that is the enabled one faded, or that still fills on hover | A muted fill or none, the label in the faint text colour (`3:1`), no change on hover |
| Segments as wide as their own word, or scrolling sideways on a phone | Equal widths on one line, else a menu showing the current choice |
| A secondary action in a second colour | The secondary, outline or a text link |
