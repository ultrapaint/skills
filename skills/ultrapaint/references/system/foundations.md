# Foundations

Choosing the values a design system's tokens hold: the face, colour by role, the text styles,
spacing, radius, elevation, motion, icons and widths. The character sets five dials here (the
face, the warmth of the neutrals, the radius, the density, the accent's strength); what the user
said of the feel wins over every default below.

Contents: The face; Colour by role; The text styles; Spacing; Radius; Borders; Elevation; Motion; Icons; Widths; Check.

## The face

Choose and load it as `references/typography.md` says. The system names up to three families as
tokens (`font-sans` for the interface, `font-mono` for code where the product shows code,
`font-display` for a page's headlines when the brand asks for one) and loads only the weights its
text styles use. DESIGN.md says why this face, in the character's words.

## Colour by role

The roles to define, each with its pair, in the naming the system uses (`references/color.md`):
`background` and `foreground`, `card`, `popover`, `muted` and `muted-foreground`,
`faint-foreground`, `base-foreground` on a technical product, `border`,
`input`, `ring`, `primary` and `primary-foreground`, `secondary`, `destructive` and
`destructive-foreground`, the status colours, the chart colours. Beneath them
sit the colour scales (`stone-50` to `stone-950`): each role points at a step, and the step holds
the value.

- **The neutral scale** follows the temperature: warm, a warm off-white over stone; neutral,
  white over a true grey; cool, slate or zinc.
- **The accent's strength** follows the character: restrained for a technical product, livelier
  for a humanistic one, the brand's own for an expressive page.
- **States**: hover and pressed are the hover tokens or the fill at `90%`; focus is the ring
  colour; disabled is `50%` opacity on the label and the fill, never on the focus ring, or its own tokens where that takes the label under `3:1`. Selected (`selected`, its foreground pair) holds `3:1` against
  the rest fill beside it, or the components that use it add a second cue.
- **Text levels**: the foreground, base (a technical product only), muted and faint, steps of the
  neutral scale at `15:1`, `10–12:1`, `6.5–7.5:1` and about `3.5:1` (never under `3:1`) on the
  background, in every theme.
- **Status**: success, warning and destructive, each with its foreground pair, and a text colour of each
  for status words on the background (`success-text`, `warning-text`, `destructive-text`) that holds
  `4.5:1` in every theme: a status fill's own colour is rarely dark enough for text.
- **Charts**: an ordered set of series colours (`chart-1` to `chart-5`) that stay apart in every
  theme.
- **Themes**: every role has a value in every theme the product ships, light and dark unless the user
  asked for one: a product that is dark first still gets its light values.

Every role above gets a token even when the sample screen does not use it (charts, status text): a
screen made later finds it in the system rather than inventing it.

## The text styles

Each style is a size, a weight, a line height and tracking, named by role. Define these, and only
the ones the product uses:

| Style | Size | Weight | Line height |
| --- | --- | --- | --- |
| Display (pages) | by character, the table in `references/typography.md` | the same table | `0.9–1.1` |
| Heading 1–3 | each level smaller than or equal to the one above | `600` | `1.1–1.25` |
| Title (a dialog, a small form) | `18–20px` | `600` | `1.25–1.4` |
| Title (a panel, a card, a top bar) | body size | `600` | `1.25–1.4` |
| Body | `14px` in a product, `16px` on a page | `400` | `1.5` |
| Field label | body size | `600`, foreground | `1.4` |
| Control (navigation, tabs, buttons, menu items) | body size | `500` | `1.25` |
| Small (metadata, captions) | `13px`, `12px` in a technical product | `400–500` | `1.4` |
| Mono (code only) | body size or a step down | `400` | `1.5` |

A humanistic product sets every level a step larger.

## Spacing

A `4px` base and the steps `4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 120`, as tokens (`6` for compact
grids: a calendar, dense chips), and `160` and `200` between a public page's sections; the scale
needs no step between them. Density follows the character: rows and navigation items `32–40px` high in a
technical product, `40–48px` in a humanistic one.

## Radius

The shape gives the values; the family by size is `references/surfaces.md`'s:

| Shape | Buttons and fields | Character | On a public page |
| --- | --- | --- | --- |
| Sharp | `0–6px` | expressive, where the brand draws none | the same, controls square |
| Soft | `4–8px` technical, else `6–10px` | technical | cards `16px`, controls `8px` |
| Round | `12–20px` | humanistic | cards `24px`, controls in one family |
| The brand's | as the brand draws it | expressive | the same |

## Borders

Two width tokens, `1px` and `2px`; colour tokens by role: `border`, `input`, `ring`, and
`destructive` for a field in error. The focus ring's width and offset are
`references/accessibility.md`'s.

A field's edge is a choice the product makes:

- **Every way**: a field is findable at a glance: a border, a fill or both mark its edge, and a
  focused field has the `3:1` ring.
- **The ways**: (a) the quiet line, `1.3–1.6:1`, beside a fill or a value; (b) the strict
  reading: whatever alone marks the field, border or fill, is `3:1` against the page.
- **The default**: (a); (b) for a product bound to conform (public services, education, health,
  anyone audited) whatever its design system names, and wherever DESIGN.md names it.

## Elevation

Four levels, each a surface token and a shadow token named together (sunken, default, raised,
overlay), and a z-index token per layer (navigation, popovers and menus, dialogs, tooltips and
toasts). A technical product keeps shadows for menus and dialogs; a humanistic one may lift with
fills instead of borders.

## Motion

Curves and durations as tokens, or the product's own, written exactly (a named curve is not
`ease-out`):

- entering and leaving, sheets and drawers included: `cubic-bezier(0.23, 1, 0.32, 1)`;
- moving on screen: `cubic-bezier(0.77, 0, 0.175, 1)`;
- durations `150`, `200` and `300ms`; a phone app adds `350` and `500ms` for its steps and screens.

## Icons

One set, named as a token, in the style the product draws: outline at the stroke its icons show,
or filled where they are filled (Phosphor's fill weight, Remix's `-fill` icons). Sizes `16px`
beside small text and in dense controls, `20px` beside body text and in buttons, `24px` and up for
empty states and feature tiles.

## Widths

Container tokens for the core's widths (with Tailwind: `container-3xl` at `768px` for an article,
`container-md` or `container-lg` for a lone form such as a sign-in, one content width for every
screen beside an app's navigation, the one its code's pages use, `container-7xl` at `1280px` for a
page's bands, `65ch` for prose) and the breakpoints the product supports, smallest first.

## Check

| You see | Fix |
| --- | --- |
| A role holding a raw value | Point it at a step of the scales |
| A token in one theme and missing from another | A value in every theme |
| Text styles for sizes the product never uses | Remove them |
| A radius that contradicts the shape | The shape's value |
| Shadows on cards in a technical product | Flat cards with a border |
| Motion written as `ease-out` or a loose duration | The named curve and duration |
| An icon size the scale does not list | `16`, `20` or `24px` and up |
