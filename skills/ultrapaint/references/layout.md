# Layout

How one page reflows from a phone to a wide screen, in CSS terms, and how a public page's bands
are structured by its character.

Contents: Mobile-first, one tree; Collapse late; What moves at each width; The foot of a phone screen; What the phone is held up for; Moving between phone screens; A public page's structure; Check.

## Mobile-first, one tree

Write the smallest width as the base styles, then change what differs from a breakpoint up with
`min-width` media queries (Tailwind's `md:`, `lg:`). The markup is the same at every width: a
breakpoint changes direction, columns, gap, padding, `order` and `display`, never the content's
meaning. What only a wide screen has is hidden at the base and shown from its breakpoint up
(`hidden lg:block`); one element, never a copy for each width.

Use the design system's breakpoints; with none, Tailwind's: `sm 640`, `md 768`, `lg 1024`,
`xl 1280`, `2xl 1536`.

## Collapse late

Keep the wide layout as long as it genuinely fits; change it at the width where it starts to
crowd, not at the first breakpoint. Sizes that follow their content (text hugs, columns fill, a
box bounded by `min-width` and `max-width`) let strings grow when translated, and short labels
grow most.

## What moves at each width

| Region | Phone (base) | From `md` | From `lg` |
| --- | --- | --- | --- |
| Navigation | a menu button opening a sheet, or a bottom bar | a rail or a short top bar | the full sidebar or top bar |
| Side panel, inspector | a sheet from the bottom or side | a sheet | inline beside the main column |
| Columns, a split hero, a feature row | stacked, in reading order | two columns | the full grid |
| A table | a list of rows, the name and one or two values each | the table, fewer columns | every column |

What a narrower width takes out of view keeps another place there: a column's value in the item it
opens, its sort and its filter in the list's own menu, a header's facts in its sheet. Hidden with no
other place, it is lost to whoever has only a phone or a zoomed window.

The primary action sits at the end of a form, in the page header, or fixed to the bottom on a
phone when the screen is long; never against the bottom edge of a pane that resizing clips. A
full-width button on a phone keeps the page margins and its radius.

## The foot of a phone screen

- **The safe area is added to the padding**: `padding-bottom: calc(16px + env(safe-area-inset-bottom))`,
  so a button ends `16–24px` above the home indicator's zone. `max(16px, env(…))` puts it on the
  zone's line. `env()` reads `0` until the viewport meta tag has `viewport-fit=cover`.
- **A docked bar** (tabs, an action bar) runs its fill to the screen's edge, its labels and
  buttons above the zone. The legal line under a button is above it too.
- **A pinned action** stands on a bar of the screen's own ground. Where content scrolls under the
  bar, its top edge is drawn: a `1px` hairline, or a `40–48px` fade above it. Where everything
  fits, the bar shows no edge. A list whose length varies gets the edge.

## What the phone is held up for

- What the person shows, hands over or reads aloud (a ticket's code, a pass, a pickup number) is on
  the screen as it opens, large, never behind a button.
- What they look at from a distance or with busy hands (a cooking step, a workout, a timer) is the
  largest thing there, its controls few.
- A changed fact is carried into the ones that follow from it: a train `6` minutes late makes the
  change after it `44` minutes, not `38`, the old figure struck through.

## Moving between phone screens

- **Deeper** (a list to its item): pushed in from the right, Back at the top left; Back slides it
  out to the right.
- **The next step of a flow** (sign-up, setup, a set of questions): Back, the progress and the
  pinned button stay where they are, outside what moves. Only the step's own content slides, in
  from the right as the last one leaves to the left; Back reverses it, and the progress fills on
  to the new step. A screen outside the steps (the welcome, sign-in, whatever opens after the last
  one) pushes whole.
- **A task apart** (compose, an edit form): rises to full screen with Close, and drops on closing.
- **A short choice or an action list**: a sheet.
- **Between tabs**: no slide.

What arrives, a screen or a step, takes taps from its first frame: the two layers themselves move
with `transform`, the leaving one `inert`, and Back tapped halfway turns them round
from where they are: the one that returns takes taps again at once, the other becomes `inert`. A view transition takes no tap until it ends. A Back the browser has drawn itself
(the edge swipe: `popstate` with `hasUAVisualTransition`) changes the screen at once.

In an app, every screen, a list or a setup's step, scrolls in a box of its own, the window's height
(`100dvh`), and the page itself never scrolls, though the browser's bars then stay at full size.
Back finds the screen where it was left, and the edge swipe shows it under the finger; a page that
had scrolled shows black there.

## A public page's structure

A new section is a band of a new surface or a shared `1px` rule; the colour change or the rule
stands in for the gap and never sits on top of one. Sections keep one vertical rhythm, the same
distance apart all the way down; when vertical and horizontal spacing disagree, the vertical wins.

- **Technical**: a single centred column. The hero image is the product itself, a real
  screenshot. Features sit in alternating split rows, or in a bento of tiles a shade off the page.
- **Humanistic**: full-bleed bands under a photograph.
- **Expressive**: composed: freeform, editorial columns or asymmetric bands, not a bento of
  cards. The work may take the whole first screen.

On a phone every band stacks to one column; a split hero puts its words first and its image
after, and an image that bleeds keeps bleeding to the screen's edge.

## Check

| You see | Fix |
| --- | --- |
| Columns squeezed unreadable at `390` | One column at the base, the row from `md` up |
| A column, its sort or a fact gone at a narrow width, found nowhere else | In the item it opens, the list's menu or the sheet |
| An element written twice, one for the phone and one for wide screens | One element; hide or move it by breakpoint |
| The wide layout given up while it still fits | Change it where it starts to crowd |
| A phone app whose page itself scrolls: the swipe back uncovers a black screen | Every screen scrolls in its own box, the page never |
| A primary action pinned to the bottom of a resizable pane | In the flow, or in fixed chrome |
| A full-width phone button touching the screen's edges | The page margins and its radius |
| Sections divided by a heading in a box | A band of a new surface, or a hairline rule |
| A section gap with a rule across it as well | The gap or the rule |
| Section gaps that drift down the page | One vertical rhythm |
