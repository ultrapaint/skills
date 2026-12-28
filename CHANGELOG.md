# Changelog

Each release raises the middle number (0.4.0, 0.5.0…); a fix to a release already out raises the
last (0.4.1). A release that renames or drops something an agent or a tool relies on (a
capability the skill names, a file's path) lists it under **Breaking**.

## v0.12.1

A swipe back on a phone shows the screen it goes back to.

- **Phone apps.** Every screen scrolls in a box of its own and the page never does, in a list and in a
  setup's steps. On an iPhone, a swipe back over a page that had scrolled showed an empty screen under
  the finger. The browser's bars stay at full size while a screen scrolls.

## v0.12.0

A wrong address says so, a table keeps its selection, and a file on its way shows how far it is.

- **Addresses.** An address that finds nothing opens a page that says what can't be found and why it may
  be, with the way to its list. It never opens the home or the list as if nothing had happened.
- **Tables.** Running a bulk action keeps the rows still in the list selected, ready for the next one. A
  table whose rows hold controls has a link, shown on focus, that goes past it.
- **Lists.** A count that says it is a part ("9 of 1,904") has the way to the rest beside it, on a phone too.
- **Files.** An upload or a download shows a bar and how much has gone, and past a minute the time left.
- **Tooltips.** Escape closes a tooltip, and the pointer can cross to it; CSS alone doesn't draw one.
- **Forms.** Where one form asks the same of two people or two places, every label says whose: "Tenant's
  phone" and "Landlord's phone".
- **Totals.** A total whose digits are still rolling changes at once when the next press comes.

## v0.11.0

An assistant answers first, and says why it suggests what it suggests.

- **Assistants.** An AI chat or an agent has a page of its own, `references/kinds/assistant.md`: a labelled
  way in, the answer in the first sentence, a button for whatever the person can answer or ask next, and
  a view that starts at the top of a new answer. Several options come as low rows, each with why it fits.
  The chat panel's anatomy moved there from `references/kinds/feedback.md`.
- **Costs.** In a shop, delivery and every fee stand by the price and in the basket, before checkout.
- **Totals.** A total or a price changed by a tap or a click rolls its changed digits; by a key, or in a tool
  used all day, it changes at once.

## v0.10.0

Controls are large enough to touch wherever they are, and a set of segments keeps its shape.

- **Touch targets.** On a touch screen of any width, 44px holds in a dialog, a table's rows and a
  segmented control too.
- **Segmented controls.** Segments are equal in width and stay on one line. Where they don't fit, the
  control becomes a menu showing the current choice. A table with more than four saved views has
  underlined tabs, and a select on a phone.
- **Errors.** An error in a dialog, on a discount code, a note too long or a message box has the same icon
  as the main form's.

## v0.9.0

What can be pressed does something, and a form's trouble shows in more than its colour.

- **Links.** Everything drawn to be pressed does what it says. Only the navigation's other sections and
  the way back to a list outside the request may wait, listed in the agent's last message; any other
  link with nowhere to go isn't drawn.
- **Errors.** A field's error message opens with a small error icon, and the summary takes the same one.
- **Tab titles.** A form that comes back with errors puts "Error: " first in the tab's title, and a flow
  says its step.
- **Disabled buttons.** One muted neutral look for every variant, a stepper's end included, with a label
  that can still be read. Never the enabled button faded.

## v0.8.0

What a person has to know is said before they need it, and what they carry elsewhere can be copied.

- **Limits.** A field says its least and its most, its step, or its first and last day before anything is
  typed, not only in the error. Where some days can't be picked, the hint says which can and why.
- **Copying.** An order number, an id or an address has a copy action beside it.
- **Tab titles.** Each view, and each thing opened at its own address, sets the browser tab's title: its
  own name, then the product's.
- **Steppers.** A stepper starts on the usual value, can be typed into, follows the arrow keys and
  never the wheel, and stops at its limits.
- **Screen readers.** A table is named by its title. A wrong field is marked as invalid until it is
  right, and its error is announced when it shows on leaving the field.

## v0.7.0

The small behaviours of a screen are settled: where focus lands, what Enter, Escape and the arrow
keys do, and what is a link.

- **Links.** What goes somewhere is a link with an address, opened in the same tab unless leaving
  would lose work. A notification or a teaser of one thing opens that thing, never its list.
- **Keyboard.** A dialog opens on its first field, or on its title when it has none, never on the ×;
  one confirming what can't be undone still opens on Cancel.
  Options drawn for one choice are one Tab stop and the arrow keys move between them. A region that
  only scrolls takes Tab.
- **Fields.** Enter in a one-line field does what its button does. A search that holds text has one ×
  that empties it, and Escape does the same outside a menu or a dialog. A date picker's field also takes a typed date, and days
  that can't be picked say why. Nothing is preselected that costs more, overwrites something or gives
  consent.
- **Lists and tables.** A long list ends in the way to the rest, with its count. A table opens sorted
  for its main task, with that column marked. What a change moved is marked where it landed.
- **Dates and words.** A date people plan around has its weekday, and one they act on is exact, never
  only "3 weeks ago". A warning says what may go wrong, by when and what to do. A button with two
  states shows the change in its pressed state or in its label, not both.
- **Files.** An attached file shows its thumbnail or icon, and its name opens it.
- **Public pages** end in a footer with contact, help, privacy and terms.
- **Widths.** A screen is also checked at `768`, `1280` and `1920`.

## v0.6.0

A redesign starts from the job, not from the old layout, and nothing a person entered or did is lost
in silence.

- **Redesigns.** A new design of a screen that exists starts from what the screen holds and what it is
  for. Its layout is not today's, what the old one did well is kept, and at the end
  every fact and action is accounted for.
- **Closing and going back.** The close X and Escape never drop what was typed without asking or keeping it.
  A dialog stays open until its action has worked, its title and buttons stay in view when it is tall,
  and on a phone a form fills the screen. Back returns to the same scroll, filters and tab.
- **Errors and lost connections.** Empty, incomplete and wrong have their own words, and an error goes
  as soon as the value is right. A failure stays until it is dealt with. Losing the connection is a
  state that says whether the work is kept, and what fails to send names another way through.
- **Toasts.** Only a short success leaves by itself. A toast is never the only place for a fact or an
  undo, and nothing that acts stays stuck under it.
- **Commitments.** A booking, an order or a payment says until when it can be changed or cancelled, at
  what cost and how, where the person commits and on the confirmation.
- **Lists and search.** What a choice turns on, such as the price or the place, is never in the muted
  line. The number of matches is in view, search forgives case, accents, spacing and small typos, and
  what a narrow width hides has another place.
- **The person's own settings.** Forced colours, more contrast, light or dark, larger text and `400%`
  zoom are answered.
- **Motion.** The mark of the current tab or segment slides to the new one, and a menu grows from the corner
  its trigger is at.
- **Headings and links.** A section's heading names what it holds and shares its menu item's word. A
  link to another site or a new tab says so.

## v0.5.0

A bold page's headline is lettered like its subject, and a warning stays on the page.

- **Display faces.** On an expressive page the headline's face follows lettering the subject already
  lives with, such as a jar's label or a workshop's plate: its build is described first, then the
  nearest face the project can load is taken. The faces are listed by build. A face is not chosen
  for being safe, flexible or able to set the body too. The body keeps its own plain sans, unless
  the page is for long reading, and a serif headline keeps its own weight.
- **Notices.** Money, an account or safety in danger is told by the notice, first on the screen the
  product opens to and there until it is answered. No sheet or dialog opens over that screen, and a
  review counts one that can be closed as a major problem.

## v0.4.0

The skill is better at the screens people work in: what is in view, what stands out, what can be
undone and what a review checks.

- **Facts in view.** A screen shows what its frequent jobs need and puts the rest one named step
  away; a figure carries one short fragment, not a sentence. The usual case is plain text and the
  badge goes to the exception, with the fact that makes it one. What waits on the person looking
  comes first.
- **Notices.** How loud a notice is follows what missing it costs, from one line to a sheet as the
  product opens. The larger it is, the less colour it takes, and its form is the design system's
  own, else the one the character asks for.
- **Actions.** What can be opened shows it at rest. Actions side by side share a container, a filter
  holding a value takes the field's box, and a selected item is told by more than a faint fill. A
  screen for one object has a named way back to its list.
- **Undo and selection.** A board or an editor has Undo and Redo in its bar, whatever is dragged can
  also be moved without dragging, and shortcuts are listed in one place. Select all says what it
  took, and a bulk action carries its count.
- **Forms and settings.** A form page in an app spans the same column as the list it opens from.
  Among fields that wait for Save, a choice is a checkbox, not a switch. A one-time code is one
  input drawn as cells.
- **Long text and touch.** Paths, file names and ids are cut in the middle, and amounts are never
  cut. A text link or a lone icon on a phone has a `44px` target.
- **Pictures not given.** A placeholder never leads a page: a drawing of the subject or the title
  does.
- **Reviews.** One fresh reviewer looks at the whole screen. Each row of the review has a default
  severity, a finding rests on evidence, and what could not be checked is listed. A second look
  also reports what a fix broke.
- **Design systems.** `references/system/design-md.md` gives DESIGN.md its sections and length and
  asks for a specimen, one page made only of the system, before the first screen.
- **Order of authority.** The request comes first, then a picture to remake, then the design system,
  then the skill; contrast, type floors, target sizes, focus and labels always hold.

## v0.3.0

The skill gives a product a character of its own, draws a pattern instead of describing it, and
knows more about phones, forms and notices.

- **Character.** A public page or a consumer product gets one signature (a form, a face, an edge or
  a ground) drawn from what it is about; a screen people work in gets none for its own sake. The
  face, the headline's size and weight, corners and spacing follow the character, with worked
  examples for each kind of page.
- **Draw a pattern, write a value.** A change over time, a comparison or a place in a range is drawn
  on its own data, and the sentence that told it goes, also when the request wrote it. A new review
  row checks it.
- **Notices.** What the user must act on now is a Notice in one status hue: neutral with the hue on
  its icon, or one tint. Red never sits on another status's tint, and the destructive tint is for a
  failure.
- **Badges.** A state's badge is coloured whole by its meaning; a dot marks presence, a live state or
  a dense table's status column.
- **Forms.** Fields start blank and a format nobody could guess is in the hint; values of one shape
  group as they are typed and take a paste whole; an optional field says "(optional)" and a required
  one carries no mark. The primary closes the form at the end edge, or is pinned on a phone's
  one-job step. A long form is one page for staff who fill it in many times a day, and steps for
  someone who fills it in now and then.
- **Phones.** Screens push, rise or stay still by where they lead, and a flow's step slides under
  its header; the foot of the screen clears the safe area; what the phone is held up for (a ticket's
  code, a cooking step) is large on the screen as it opens.
- **Pictures not given.** A list never repeats a placeholder down its rows: its items stand in words
  or draw what is known of them.
- **Design systems.** A new system gets a Notice, a quiet destructive button, badge variants by
  meaning, and text colours for each status.

## v0.2.0

The skill writes far fewer words of its own on a screen, and the repository is a plugin ready to
submit to the Claude and the ChatGPT/Codex plugin directories.

- No line under a label unless the user would act wrongly without it: a consequence they cannot
  undo, a limit they will hit first, or why a control is unavailable.
- No commentary on the screen's own numbers; a gap the user must act on is a figure of its own.
- Values and fragments before sentences, and a row's second line is the record's own text.
- `references/words/interface.md` limits, per kind, the lines under labels and the interface's
  own sentences in the first viewport, data not counted; review rows W25–W30 check them.

- `.claude-plugin/plugin.json` describes the Claude Code plugin `ultrapaint`; the marketplace
  entry points at it. The plugin's name and its skill stay the same, so an installed plugin
  updates as before.
- The root `plugin.json` describes the same plugin for ChatGPT and Codex, with its listing and
  icon.
- Codex reads the same marketplace: `codex plugin marketplace add ultrapaint/skills`, then
  `codex plugin add ultrapaint@ultrapaint`.

## v0.1.0

The design skill's first release as a repository of its own.

- One skill, `ultrapaint`: `SKILL.md` holds every rule that bears on most screens, the steps of its
  four jobs (design, review, words, design system) and the table of kinds; `references/` holds
  what a line cannot, read when the core names it.
- Installs with `npx skills add ultrapaint/skills`, or as the Claude Code plugin `ultrapaint`.
