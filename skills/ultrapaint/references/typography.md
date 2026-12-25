# Typography

Choosing a face and loading it, the type of a public page, and the few text details a screen's
text styles leave open.

Contents: Choosing a face; Loading it; A public page's type; Details in running text; One line, one size; Check.

## Choosing a face

The character picks it when the product has none. On a screen people work in (a table, a board, an
inbox, settings, an editor) Inter or Geist is the plain, right choice when nothing names a face; on
a public page or a consumer product it is chosen as follows. First see which faces the project can load:
the ones it installs (font packages in `package.json`, a face list such as `fonts.json`, files
under `fonts/`) or already links. A face it cannot load is no choice. Among those, the type voice
narrows the kind and the feel the user named picks the face: read each candidate's letterforms
(the `a`, `g`, `R`, `1`, its width and x-height) against the character's words, and say in
DESIGN.md why this one, against two other faces of the same voice you considered. There, no
face is the default: the first face listed, or the one that fits every voice, is not a reason, and a
face that reads as software's default (Inter) is chosen only when the product should say nothing
through its type.

- **Technical**: a neo-grotesque or a plain grotesque with tabular figures (Geist, Inter, Hanken
  Grotesk, IBM Plex Sans, Public Sans, Schibsted Grotesk). A mono only for code (IBM Plex Mono,
  Geist Mono, JetBrains Mono): a code block, a command, a key or a token the reader copies. Ids,
  times, figures, labels, tabs, buttons, captions and table cells stay in the sans, its tabular
  figures where numbers line up in a column. A public page whose chosen move sets mono labels or
  captions keeps them (`references/moves.md`), and so do the titles and main figures of a product whose
  signature is a mono face (`references/character.md`).
- **Humanistic**: a friendly geometric or humanist sans for the interface (Figtree, DM Sans,
  Onest, Manrope, Lexend, Nunito, Sora); a rounded face (Fredoka) for a playful product's
  headings. Headlines may take a serif display or a friendly display face over that plain sans
  body.
- **Expressive**: the brand's face, and its build comes from the subject. Before opening the list
  of faces, name two letterings the subject already lives with, from different parts of it: what it
  makes, where it stands, how its people write, what it is sold in (a workshop's stamped plate, a
  jar's label, a jersey's number, a baker's painted window, a record sleeve). Take the one fewer
  products could claim and describe its build: serif or not, thick against thin, narrow or wide,
  round or square, sharp or soft. Then take the face the project can load whose large letters are
  nearest to it. The builds: a sharp, high-contrast serif (Playfair, Bodoni Moda, Instrument
  Serif); a soft old-style serif (Fraunces, Young Serif, Newsreader); a slab (Roboto Slab); tall and
  narrow (Big Shoulders); squarish (Anybody); wide and round (Unbounded, Syne); a grotesque
  (Bricolage Grotesque, Archivo, Space Grotesk). In DESIGN.md the two faces it was chosen against
  are of two other builds, where the project can load them. A heavy sans is the usual answer: take one only when the lettering you
  named is a heavy sans. That a face also sets the body, is the safest or can change its width is
  not a reason, and letters that stretch are no signature unless the subject's own lettering
  stretches. The body takes its own plain sans, unless the page is for long reading.

Look at the zero: a face that slashes or dots it by default (Atkinson Hyperlegible Next) makes
prices, times and phone numbers read as code. Keep it to technical products; anywhere else choose
another face, or turn the slash off where the face can.

One family, two at most. A text serif is for long-form editorial reading only. Under a serif
display headline the product's own screenshots keep their sans.

A face is free (SIL Open Font License, as on Google Fonts and Fontsource) or paid. A paid face is
used only where the product already loads it or the user holds its licence; otherwise take the
nearest free face of the same geometry, x-height and width and tell the user which. Free serifs
for display: Instrument Serif, Newsreader, Source Serif 4, Fraunces.

## Loading it

Name the face in the tokens and load it in the stylesheet (Google Fonts, Fontsource, the foundry's
CSS, or the framework's font loader), every weight the text styles use, with
`font-display: swap` and a fallback stack of the same kind after it (`ui-sans-serif,
system-ui, sans-serif`). Check that the face renders, not only that it is named. Fields stay `16px` on phones, or iOS zooms
the page. Weights under `300` are for display sizes, `28px` and up.

## A public page's type

The hero's headline, one size on the page, by the first row that fits:

| Headline | Desktop | Weight | Words |
| --- | --- | --- | --- |
| A portfolio's giant name | `150–400px` | regular or bold | the name |
| A technical shop's headline or product name | `40–56px` | `600` | the name, or `3–5` |
| A shop's serif, humanistic | `48–80px` | regular or light | `3–5` |
| A shop's serif, expressive | `64–120px` | regular or light | `2–4` |
| A brand's home that is not a shop's | `96–190px` | the brand's | `1–3` |
| An editorial front, technical | `76px` | `600` | about `4` |
| An editorial front, expressive | `120px` | the display face's | about `3` |
| **Technical** | `56–84px`, about `64px` | `600` | `4–8` |
| **Humanistic** | `60–110px`, about `76px` | `500` | `4–8` |
| **Expressive** | `90–170px`, about `120px` | `800` in a sans or a slab, less where the lettering is lighter; a serif's own, `400–700` | `2–5`, often the name |

On a phone, `36–44px`. A brand set light and friendly keeps `400–500`; one whose wordmark is heavier
goes heavier. Tracked `-0.02em` to `-0.03em`; sentence case: uppercase headlines are a character's
choice (a restaurant, a brand page), not a default.

- **Sizes**: about five across the page; everything but the hero is plainly smaller, so the
  headline carries the rank alone.
- **The subhead**: one line in muted, `18–20px` under the hero's headline, `16–18px` under a
  section's heading.
- **Small labels**: `11–12px` uppercase, tracked `0.05em` in a technical sans, `0.1em` and up
  for a humanistic or brand page. Wide tracking belongs to small capitals and spaced wordmarks,
  never to a running headline.
- **One device in a headline, or none**: the second sentence in muted at the same size and
  weight; one word a weight step apart; one word in the accent; a highlighter bar. A serif italic
  comes only with a chosen move (`references/moves.md`) or the brand's own face.
- **No eyebrow** by default: no small uppercase label above a heading. One stays only when it
  states a fact the heading cannot: a step in a sequence, a date, a story's category, a release.

## Details in running text

- A link inside a sentence stays in it, at its weight, underlined, in the foreground or muted;
  the accent in bold reads as a button.
- A form's field starts blank. A search field and a message box keep a muted placeholder naming what
  they take ("Search orders", "Reply to Mara"), never a real value (a default, a fallback): one set
  in the foreground or holding a value makes the field look filled. A format's example goes in the
  muted hint under the field.
- An inline edit takes the text's own style and place, so nothing moves when it opens.
- A price is a large figure at regular weight beside a small muted unit; an old price sits above
  it, struck through, muted, at about half its size.

## One line, one size

- A line holds one size, apart from a figure and its unit. Words that continue a figure ("5 to
  send today") are its label, in the muted colour, or the whole line is one size.
- A header row with controls centres its text on the controls; a state on it ("1 late") is a
  status in its own colour at the line's size, never a third size.

## Check

| You see | Fix |
| --- | --- |
| A face named in the tokens and not loaded, or rendered in the fallback | Load it, or the nearest free face, and say which |
| A slashed zero in a consumer product's prices, times or dates | A face with a plain zero |
| A paid face the product does not load and the user holds no licence for | The nearest free face of its kind |
| An expressive page's headline in a heavy grotesque because it is flexible, safe, stretches or sets the body too | The face whose build is nearest the subject's own lettering, over a plain sans, or a text serif where the page is for long reading |
| Three or more families | One, two at most |
| The mono on anything but code: a heading, body, an id, a time, a figure, a label, a tab, a button, a cell | The sans, tabular figures in a column; the mono for code and what is copied as code, or where a public page chose a move that sets it (`references/moves.md`) or the product's signature is a mono face |
| A public page with two hero sizes | One hero size; the rest plainly smaller |
| A headline with two or more accents | One, or none |
| A small uppercase label above a heading | Remove it, unless it states a fact the heading cannot |
| A running headline tracked wide | Tight; wide tracking only for small capitals |
| A headline tracked tighter than `-0.03em`, its word spaces closing | `-0.02em` to `-0.03em` |
| A link bold, in the accent, or on its own line after its sentence | In the sentence, at its weight, underlined |
| A placeholder holding an example or a real value, or in the foreground | Blank; a format the person can't guess as a muted hint under the field |
| An inline edit that moves the text or changes its weight | The field takes the text's style and place |
