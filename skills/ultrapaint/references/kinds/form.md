# Forms

The anatomy of sign-in, sign-up, reset and verify pages, onboarding steps and contact forms, and
the parts any form reaches for: field rows, a code, a password's rules, choice cards.

Open with it, before the first element: `references/components.md`, `references/states.md`,
`references/words/interface.md`.

Contents: The page; A form page in an app; Fields; Actions; A long form; The end of a flow; Password; One-time code; Onboarding; Choice cards; Choices the product makes; Check.

## The page

- **Split screen** (the default on a wide screen): the form column, about `360px` (`340–480px`),
  centred in its half; the logo pinned top left; the switch-flow line pinned to the bottom.
  The other half holds a photograph, one testimonial (a large quote, then name,
  role and company) or a live preview of the product.
- **Single column**: the same form column centred on the page, the logo above it.
- On a phone the second half goes.
- On a phone sign-in, sign-up or onboarding step, the top bar is bare, `44–56px`, on the screen's
  own ground: back (close when the flow is a modal) and at most one trailing text action (Skip,
  Help) or a compact language picker. No title, no divider, no shadow; the step's question is the
  heading in the content. The brand stays past the first step: the product's ground runs behind
  the bar and the question on every step, no taller than they need, or its small mark sits in the bar. Back is left out only where there is
  nothing to go back to (the app's first screen, the step after an account is created).
- Spacing: padding `32px`, fields `16px` apart, groups `32px`.
- A form in a side panel of a working screen (the properties of the selected item beside the
  document it belongs to) is compact: controls at the system's compact height, `32px` in a
  technical product, fields `8px` apart, padding `12–16px`. The spacing above is
  for a form that is the whole page.

## A form page in an app

A record's create or edit page, beside the app's navigation, is a working screen like the list it
opens from.

- It spans the same content column from the same left edge, at the width DESIGN.md, the code's page
  wrapper or the screens beside it use.
- The room goes to the form: section titles in a column at the left with the fields beside them,
  short fields two a row, sections side by side, or a preview of the result. A long text runs
  across; a postcode or a price stays short.
- One column below `md`.

## Fields

- What someone typed outlives the page: who leaves half way, by the navigation or the browser's Back,
  finds it when they open the form again, or is asked before they go. Only Cancel and a finished
  save clear it. "Saved" shows only once it is.

- Up to about six options show at once: radios, or a segmented control when the labels are
  short; a select from about seven (One choice from a handful, below). A toggle acts the moment it changes, so a choice saved
  with the form's button is a checkbox or radios, never a toggle.
- The options cover every true answer: "None of these" or "Not sure yet" where a person may honestly
  say so, and "Other" with its own field where the list can't be complete (a reason, a kind of
  work). A single choice that is optional can be taken back.
- Where one form asks the same of two people or two places, every label says whose: "Tenant's phone"
  and "Landlord's phone", "Billing postcode". The section's title doesn't say it for them.
- A field's width follows its expected length. Fields that share a row size by what they hold:
  town, region and postcode wide, narrow, narrow; expiry and CVC side by side.
- No helper text by default. It carries only a rule the user cannot guess before typing (a
  password's, a least or a most, a step, a date's first and last day, a name nobody else has:
  "30 to 70, in steps of 5"), an example of a format the person can't guess, or live data (an available
  balance), as a fragment; never how to use the field, what it is for, or a format everyone knows.
- A limit on free text shows as a count, "24 characters left". Where people often reach it (a text
  message, a sender name) the count is there from the start; where few do (a note of `200` or more)
  it appears at about three quarters. Over it, the count stays and the error says how many to cut.
- A form's fields start blank, with no placeholder, a contact form's message too; only a search field
  and a chat's message box keep theirs. A format the person can't guess (a registration, a tax
  or policy number) is an example in the muted hint under the field ("GB123456789"); none where
  everyone knows it (a name, an email, a phone), and never "Enter your email"; no underscores or
  sample inside.
- A value of one shape for everyone groups as it is typed: a card number in fours
  (`4000 1234 5678 9010`), an expiry `MM / YY`, a code in its cells. A shape that varies (a phone
  from any country, a postcode, a registration) stays as typed and is tidied after; a date is a
  picker or three fields.
- A field takes a paste or autofill whole, any spaces, dashes or case; Backspace and edits in the
  middle keep the caret where it was; a character that can't belong stays and errs when the field
  is left, never dropped; no length cap, no jump to the next field.
- Digits bring the number pad (`inputmode="numeric"`, a phone `type="tel"`, never a number input)
  and name their autofill (`cc-number`, `cc-exp`, `one-time-code`); a value shown back is the
  person's digits regrouped, nothing added.
- An optional field says "(optional)" after its label; a required field carries no mark. A form
  whose fields are all required carries no mark and no line above it; cut an optional field before
  you mark it. Only where the product's own system marks required fields with an asterisk, or a
  long form mixes many required and optional fields and a miss would show only late (on a later
  step or after sending), each required field also takes an asterisk, with "* Required" once
  above the first field. A mark is words or an explained symbol, never colour alone.
- A stepper, unlike other fields, starts on the usual value. It can be typed into and moves with the up
  and down arrow keys, never with the wheel; the keys and its minus and plus stop at the limits.
- Repeated inputs of one kind (inviting several emails) share one label above the stack.
- A sensitive detail whose use the task doesn't make plain (a date of birth, an ID or tax number,
  a health detail) says why it is asked in its hint, and the why is this product's own reason,
  concrete enough to check: "To see if you get the half-price permit (65 and over)", not "We use
  this to personalise your experience" or "We keep it safe". A phone number or an email, a name or
  an address asked where the task needs it, carries none, unless the product does something with it
  the person would not expect (a text when their evidence is refused, a reminder to renew): then that,
  as a fragment; neither does a detail whose reason the
  form's title or step already gives. With no real reason to give, the field goes, not the hint.

## Actions

- On a short form the primary is full width, as wide as the fields, at the form's end.
- On any other form the buttons sit at the end edge, the primary last and the others before it
  (Back, Cancel), unless DESIGN.md or the product's pattern names the start edge (Choices, below).
- On a phone, a step with one job (an onboarding page, a permission primer, a single question, a
  sign-up page) pins one primary to the bottom: full width between the content's side margins,
  `50–56px` tall, `16–24px` above the bottom safe area (`calc(16px + env(safe-area-inset-bottom))`,
  the two added), riding on top of the keyboard when it is up. The space between the content and
  the button stays open; the button is never lifted up under the last field. It stands on a
  bar of the screen's own ground (a hairline on its top edge once content scrolls under it), and
  the content ends with room the bar's height, so no field or line ever sits behind the button.
  Skip, Not now and Sign in are a text link under it or in the top bar, never a half-width button
  sharing its row. A swipe, page dots or "tap to continue" is never the primary.
- On every form, short or long, in a page or in an app, the primary sits after the last field,
  never above the fields or in a panel beside the form; fixed to the bottom only on a phone. A
  form that is itself a side panel ends in its primary like any other. A draft saved
  on its own needs no Save draft button, only its line ("Draft saved 40 seconds ago").
- Other ways in follow it: one full-width outline button per provider stacked under it, or a
  row of equal logo-only buttons after an "or" set in a rule. A word in a rule ("or") stands in
  for a heading.
- "Keep me signed in" and "Forgot password" share one row, one at each end.
- The terms line sits against the action that accepts them: `8–16px` under the button, or under the
  whole group when several ways in share it, with nothing between (the switch-flow line, Restore
  and Skip come after it). It names that act ("By creating an account, you accept…", "By
  subscribing…"), at `12px` or more in the muted colour, the documents as links.
- The switch between flows ("Already have an account? Log in") is one centred muted line with
  the link underlined.
- On a long form on a phone, the primary stays reachable, fixed to the bottom on the same bar; a
  full-width button keeps the page's margins and its radius. The bar is the button and `12px` above
  it, no taller; on an error the first wrong field scrolls into view with its message clear of the
  bar (`scroll-padding-bottom`).
- Fields that belong to a choice (the address of "Posted to you") open inside that choice, under
  its label, before the next option; never after the whole group.

## A long form

How a form of more than about twelve fields is laid out follows who fills it in.

- **Staff who fill it in many times a day** (a clerk's orders by phone, a receptionist's new
  patients): one page, so they can type in the order the answers come and see every field at once.
  Titled sections in the order they are usually asked, on a wide screen an index of them beside the
  form that marks each one with answers still missing; Tab goes through every field; the primary
  follows the last field, checks them all, marks each problem and moves to the first.
- **Someone who fills it in once or now and then** (a sign-up, an application, a public service): in
  steps, one or two sections each. A vertical stepper beside the form names every step and marks
  each step with answers still missing (a count or an error mark), so nothing missing is hidden; a
  step still to come is its name alone, never a line listing its fields, and a finished one shows
  its answer under the name as the way back to it, its check and name muted, quieter than the
  current step, which is the strongest; Back and Continue follow each step's last field, so Tab
  reaches Continue and Enter opens the next step with its first field focused; any step reopens from
  the stepper. The last step ends in the primary, which checks every step and opens the first with
  a problem.

Before what can't be undone, a review shows every answer with Change beside it; Change opens its
step and Continue returns to the review.

Each step has its own address, so the browser's Back is the flow's Back and keeps every answer.
Once a payment, booking or submission is made, its earlier steps say so and offer nothing to do
again. A flow longer than a sitting keeps its answers across a reload.

## The end of a flow

A payment, order, booking or application ends on its own page: the outcome as the heading, its
reference, what happens next and when, how to get help and its hours, a way to change what was given while it
still can be, and a way to keep it. How to cancel is
never only "cancel any time". Help keeps one place on every step before it, not only here. One primary leads on; the page is never a dead end. Its
address still shows it later.

## Password

- Every password field has Show, the password hidden at first; no maximum length, and no
  reminder hint to recall it by.
- Its rules as a checklist under the field, each check filling as it is met, or a meter of four
  segments with one word ("Strong"); not both.

## One-time code

- Four or six square cells, the six split three and three by a dash. Digits in the foreground;
  the active cell takes the focus ring and a caret; an empty cell is blank.
- The cells are one input: a paste or the code the keyboard offers fills them all, Backspace steps
  back a cell, `345-678` and `3 4 5 6 7 8` are taken.
- A line above says where the code went; the resend link sits under the cells.

## Onboarding

- Progress on a phone is in words, "Step 2 of 4", alone or over one thin bar; never a row of dots
  or cut segments a person has to count. Beside the form on a wide screen it is a quiet vertical
  stepper: small numbered circles joined by a hairline, the current one filled, its name the
  strongest; never a ruled table of large numerals.
- A side panel beside a step holds what helps this step's answer: the stepper, the product with an
  example in it, or the facts a wary person looks for (the price, the trial's end, what the product
  can't do). Never an empty table, a zero or a bare pattern.
- The last screen's primary leads into the product ("Go to my account"), and what was just entered
  has its way to be changed, and help keeps its place with its hours. What happens next is a numbered list: an empty circle reads as a radio.
- "Skip for now" is a ghost or outline button stacked under the primary.
- A step that sets up the product shows its live preview beside the choices.
- A device permission (notifications, location, camera) is asked by the product's own step or sheet
  first, when the feature needs it. Its heading is what the person gets ("Know when your
  table is ready", "Scan a receipt instead of typing it"), with a picture of it; the permission is
  named only in the line under the heading, which says the phone will ask, with none of the
  system's buttons named. One primary, "Continue", brings up the system's prompt, whose refusal is
  the way to decline. Once refused, the primary is "Open Settings", and the product works without
  it.

## Choice cards

- For a few options that need a line each (a plan, a workspace type, a role). Each card: the
  name in the label style, at most one muted line, a radio mark at the top right.
- Selected: a `2px` border in the accent and a filled check in that corner; the card's fill
  stays. Unselected: the system's border and an empty circle in the same spot. Nothing else
  changes: no tint, no coloured text.
- One option likely: it leads, and is preselected only when it is a setting, not an answer about
  the person, and never when it costs more, overwrites something, gives consent or carries legal weight.

## Choices the product makes

Each choice below has ways that are all right for the same people; DESIGN.md (a value, the voice)
or the product's pattern for its forms names one, and the default holds where neither does.

### Which side the buttons sit on

- **Every way**: the buttons come after the last field. The primary is at the outer edge of its
  group, the secondaries go inward in the order of use, and a destructive action sits apart. On a
  phone the primary is full width.
- **The ways**: (a) the group aligned to the fields' start edge, the primary first, where the eye
  runs down the fields (long page forms, public services); (b) the group aligned to the end edge,
  the primary last, as dialogs and most apps do. A right-to-left locale mirrors both.
- **The default**: (b), the end edge, for every form the product does not name; a short form's
  full-width primary stays.

### Progress through the steps

- **Every way**: progress shows only what is true (a total that can change is not shown as
  fixed), and a step list never takes more of the screen than the step.
- **The ways**: (a) the stepper beside a form of sections; (b) a count or a thin bar ("3 of 9")
  for a run of single questions; (c) nothing, for a short public flow of single questions.
- **The default**: (a) for a form of sections, (b) for a run of single questions.

### One choice from a handful

- **Every way**: from about seven options, a select; past what fits a menu, a combobox. Options a
  person must compare stay in view.
- **The ways**, for one choice of up to about six with the room: (a) radios, or a segmented
  control for two or three short ones; (b) a select.
- **The default**: (a), as people pick faster from options in view.

### How an error is worded

- **Every way**: a missing answer is an instruction that names what is missing; a broken limit
  states the limit with its number; empty, incomplete and wrong are different errors in different
  words ("Enter your card number", "This card number is 2 digits short"), one at a time for each field; one form across the product; never a generic message,
  jargon, a plea, a joke, a code or blame.
- **The ways**: (a) terse: the instruction or the limit alone ("Enter your date of birth"); (b)
  explained: what is wrong and the rule, with an example only for a format the person can't
  guess (never one for an email, a name or a phone number).
- **The default**: (b). The voice in DESIGN.md picks.

## Check

| You see | Fix |
| --- | --- |
| A field drawn as an underline only | The system's field, its label above |
| A form of more than about twelve fields on one page, filled in once or now and then | In steps, a stepper beside marking each step with answers still missing |
| A long form staff fill in many times a day, cut into steps | One page in titled sections, an index beside marking what is missing |
| A long form's primary in a bar fixed to a desktop window, above the fields or in a panel beside the form | After the last field |
| A selected card tinted, bordered, coloured and checked | The border and the check only |
| Code digits or the active step in the accent | Digits in the foreground; the ring marks the active cell |
| A password checklist and a meter together | One |
| Buttons at the start edge, the primary first, with nothing naming it | The end edge, the primary last |
| A phone step's primary under its last field, mid-screen | Pinned to the bottom, full width, the space above it open |
| A pinned bar cutting through a card or a question of a step longer than the screen | Two steps, or the primary after the last field, unpinned |
| An error message under the pinned bar | Scrolled clear of it |
| A choice's fields after the last option | Inside the choice they belong to |
| Hollow circles beside the steps still to come | Numbers |
| Dots or cut segments for progress on a phone | "Step 2 of 4", with at most one thin bar |
| A last screen with nothing to press | The primary that leads into the product, and a way to change the details |
| A side panel with an empty ledger, a zero or a pattern | The product with an example in it, or the facts that reassure |
| A pinned button over a field or a line, with nothing behind it | A bar of the screen's ground under it; the content ends clear of the bar |
| A title or a divider in a phone sign-up step's top bar | Bare: back and at most one text action, on the product's ground or beside its small mark |
| "Allow notifications" as a permission step's heading or button | The benefit as the heading, "Continue" as the button |
| A link or button between the terms line and the button it belongs to | The terms line first, right under the button |
| Finished steps as loud as the current one, or louder | A muted check and muted name |
| "0 / 200" under an empty note | No count until about three quarters of the limit, then "N characters left" |
| A form page narrower than the list it opens from | The same content column, the room given to the form |
| A sample value or `___-___` inside an empty field | The field blank; the grouping appears as it is typed, an example in the hint only where the format can't be guessed |
| An asterisk on every field of an all-required form, or "Required" beside each label | No mark; "(optional)" on the optional ones |
| A half-filled form empty again after a look at another screen | What was typed kept until Cancel or the save, or a question before leaving |
| Two fields called "Phone" or "Name" in one form | Whose it is, in each label |
| A phone or postcode field forcing one shape | A plain field taking any format, tidied after |
| Code cells that take one digit each and refuse a paste | One input drawn as cells, a paste filling them all |
| A form in a side panel spaced like a whole page | Controls at the compact height, fields `8px` apart, padding `12–16px` |
