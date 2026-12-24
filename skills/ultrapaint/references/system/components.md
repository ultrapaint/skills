# Making components

Making or changing the design system's components in code: their anatomy, variants, sizes,
states and props, in whatever framework the product's code uses. A component is made once, in
its own file, with its variants as one map from a variant to its styles (in React, `cva` or a
`variants` object) and typed props; screens compose with it and never restyle it, so whatever a
screen needs to say is a variant or a prop.

Contents: The product's anatomy; Variants, sizes and states; Props a screen can fill; Quiet versions for rows and sentences; The components a job names; Components reuse each other; Surfaces and radius by default; Check.

## The product's anatomy

Each component keeps the anatomy the product draws, under the name of what it is. A workspace
switcher is an avatar, a name and a chevron, without a border; a view or model select in a toolbar is a quiet button
with its value; a stat card is a quiet label, a big number and its change. A card is its data,
and the whole card is the click target: not a title, a line of grey text and a button.

## Variants, sizes and states

Every component that acts has three axes, and the system fills every cell:

- **Variants** say what the action is: primary, secondary, outline, ghost, destructive, quiet
  destructive, link. The secondary is a light grey fill of the primary's height; the outline a
  hairline. The destructive is solid, for the confirmation that commits; the quiet destructive is
  the outline's form in the destructive text colour, for the action at rest (a danger zone, a
  row's delete). A screen
  that needs to say something the variants cannot gets a new variant, not an override.
- **Sizes**: small, default, large. Controls are about `32–36px` high in a technical product,
  `40–48px` in a humanistic one; buttons and fields of one size share a height.
- **States**: default, hover, pressed, focused, selected, disabled; a field adds filled, error and
  read-only, at the values `references/system/foundations.md` sets for each.

Icon to label is the scale's small step, the same in every button, menu item and field.

## Props a screen can fill

- Props take plain values: text, numbers, true or false, one of a list. Text inside a component is
  its text prop or its children; a slot is named for what goes in it (`icon`, `end`, `actions`).
- An icon prop takes the icon's name from the system's set (`icon="search"`), drawn by the
  system's one icon component at the component's size and colour, so every icon comes from one
  set at one size per control.
- A component that wraps an element (a field with an icon, a select with its trigger) puts the
  styling a screen passes (`className` and `style` in React, `class` elsewhere) on its outer
  element and the element's own attributes on the inner one: a size set from outside then
  reaches the box that also holds the icon, which stays centred.

## Quiet versions for rows and sentences

A select has a quiet variant: its value and a small chevron, no border, no fill, no fixed width.
A field has an end slot for an action such as copy, and an icon slot at its start whose icon takes
the placeholder's colour while the field is empty.

## The components a job names

Make what screens reach for, so they never assemble it from boxes: a button group with shared
borders, a segmented control, tabs, a timeline, a search field with its magnifier, a switch row,
choice cards (`references/components.md` has their anatomy). A product with a dropdown menu and no
select gets the menu.

Every system has a **Notice**, for what the user must act on or know now: one status (info, success,
warning, destructive), its icon, a title, a body and an actions slot whose buttons are never the
destructive one; inline in a page and full width above it. A Card is content; a Notice is never
drawn as one. A system that has a Notice keeps its form; a new one takes one form as its own:

| Form | Values | The character it suits |
| --- | --- | --- |
| Solid icon, the default | The raised surface and its border; a `24px` icon filled in the status colour, its mark in that colour's foreground pair; title and body in the foreground and muted; outline buttons | Calm, plain, or nothing chosen |
| Slim | One or two lines, `48–72px` high, growing when its text wraps further; the status's hue at about `oklch(0.97 0.015 h)` (amber `0.98 0.02`) with a border at `oklch(0.89 0.05 h)`, in dark themes `0.26 0.03` and `0.38 0.05`; the icon and words at `4.5:1`; its one action a link on the line, or a chevron when the whole row opens | Dense, a tool used all day |
| Inverted | The foreground colour as the surface, the background colour for the words; the icon alone in the status's light step (its dark step in a dark theme); the first action filled in the background colour where the screen has no primary of its own, else outlined in it | Bold, high contrast |

A notice with two actions is never slim: both stay in view. A system whose form is slim draws that
one in the solid icon form. A brand with a strong colour of its own may give the inverted form that
colour, when it is not a status's.

## Components reuse each other

A table's status cell is the Badge, its people the Avatar. The Badge takes the product's case and
radius and has five variants by meaning: neutral (the default), info, success, warning and danger.
Each coloured variant is its hue's soft tint (the hue at about 10–15% over the card, or its 50–100
step) with the word in the hue's dark step at `4.5:1`; in dark themes the tint is deeper and the
word lighter. A system that lacks the tint and word pair for a hue adds it. The dot is a separate
small mark: an Avatar's presence, a live state, or a dense table's status column, where the Badge
stays neutral and the dot is its only colour. An avatar group is
all photos or all initials, one size, ending in "+N"; a person in data never gets an empty grey
disc.

## Surfaces and radius by default

Where the product has not chosen:

- A group that needs a surface takes a fill one step off the page first, a `1px` border second, a
  shadow last; most content needs none.
- Buttons, cards and fields share one radius per family; when buttons are pills, they are pills
  everywhere. Their values by character: `references/system/foundations.md`, Radius.

## Check

| You see | Fix |
| --- | --- |
| A card made of a title, grey text and a button | The product's card: its data, clickable whole |
| A select where the product shows a menu | The menu |
| A table drawing its own badges or avatars | The Badge and the Avatar |
| A variant, size or state left undrawn | Every cell |
| Buttons and fields of one size at different heights | One height per size |
| No Notice, or one variant of destructive | The Notice in each status; destructive and quiet destructive |
| A selected state a reader has to look for | `3:1` against its neighbours, or a second cue |
| An icon prop that takes an element | The icon's name, drawn by the system's icon component |
| A wrapping component passing the screen's styling to its inner element | That styling on the outer one |
| A shadow where a fill or a border would hold the group | The fill, then the border |
| Pills beside rounded buttons | One radius per family |
