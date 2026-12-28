# Dashboards

The anatomy of a dashboard: its header and time range, the figure cards, the sections and the
charts.

Open with it, before the first element: `references/color.md`, `references/typography.md`,
`references/layout.md`.

## Header

- A breadcrumb above the title when the dashboard sits under something; the actions on the
  title's row, right-aligned, no rule under either.
- The title is modest (the screen is about several things), and may carry its context muted at
  the same size: "Analytics example.com".
- The time range sits at the header's right, the one control that changes every figure below: a
  segmented control, or text toggles ("1y 90d 30d 7d") with the active one in the foreground.

## Figure cards

- A row of cards of equal width, each: a small muted label (it may itself be a select, its text
  and a chevron), the figure, and the change badge on the figure's baseline at the card's right.
  A sparkline or the card's menu may follow; nothing else.
- The figure is the screen's one display size, about `30px`, regular or medium. Its unit is
  small and muted on its baseline ("€12.4k", "84 ms").
- A figure worked out from others (safe to spend, net, forecast) says in its label what it
  counts, short enough to check ("after rent and 3 bills"); a live balance says when it was last
  updated. That is the label, not a comment on the figure.
- A screen built around one figure (a balance, revenue) gives that figure the display size,
  about `36px`, and the other figures the title style.
- When a card drives the chart below, the chosen card takes the system's selected style (a
  neutral fill or an underline), and the chart's title names what it shows.

## Sections

- Under the figure row, the widgets sit in a grid of `2` columns, `3` at most; a table takes the
  full width.
- Each widget sits in its own bordered card on the page, or no cards at all: a section title
  over a hairline, the content under it. One screen picks one of the two.
- A section title may carry its one figure inline, muted after it: "Visitors +38%",
  "Customers 91".
- A card's title row: the title at the left, its range or menu at the right; never a tinted
  title strip over an inset panel.
- Cards `12px` radius; buttons, inputs and badges inside them `6px`.
- Spacing: padding `24px`, `12px` within a group, `32px` between groups.

## Charts

- One series compared with its past is one colour: the current period solid, the previous
  dashed or dotted, a forecast hatched.
- A chart read for its numbers labels the values that matter on the chart (the latest, the ones
  missed) or has its table beside it; hover only adds, and on the focused chart the arrow keys show the same. A target is a line, and the bars short of it
  differ from those past it. Every mark that differs (hatching, a dashed line, a tick) is named on
  the chart, or in a legend where it cannot be, and a period not yet over is labelled as partial.
- The tooltip closes on Escape. It is dark or the overlay surface, rounded, rows of label and value, the value in
  the foreground.

## Check

| You see | Fix |
| --- | --- |
| A title of `36px` over a dashboard | The title style; the size goes to the figure |
| Two display sizes (a `36px` balance and `30px` cards) | One display size; the rest the title style |
| A tinted title strip over an inset white panel | One surface, the title inside it |
| The previous period in a second hue | The same hue, dashed |
| The values people read only in a tooltip | Label the ones that matter, or a table beside |
| A derived figure whose label doesn't say what it counts | What it includes, in the label |
