# DESIGN.md: its sections and its length

DESIGN.md is this product's choices and their reasons, never the rules that hold for any product:
those stay in this skill. Front matter holds the tokens (`colors`, `typography`, `rounded`,
`spacing`, optionally `components`), every theme the product ships. The body, in this order:

```markdown
## Overview
What the product is, who uses it and for what, in two or three lines. The feel in the user's words. The dials in one line. The signature: what, where, why.

## Brand
The name and how it is set, the logo file, the mark's colours, where it appears.

## Colour
One bullet per role the product uses: `token`: for …; never for …
Status and category hues, each with what it means here. Dark theme: what changes.

## Type
The face and why this one over the two others considered; weights loaded. One bullet per style:
`token`: its uses.

## Shape, density, elevation, motion
One line each: radii by kind of thing; row and control heights; what floats; durations or
movement only where they differ from the skill.

## Content
Voice in two or three words, with one sample line. Glossary: term, never … Formats (dates,
numbers, units, currency). Words never used.

## Components
One line each: the component, its variants and what each is for. The product's own components
first.

## Exceptions
Each line names a product token, variant or thing, says what it does against the skill's default,
and why.
```

- A line that would hold for any product does not belong; the skill holds it.
- A value is a token in the front matter. The body names the token (`{colors.primary}`), not the
  value, except a size for a named thing ("rows 48px on the tablet").
- A choice carries its reason inline ("because …"), above all a choice the user did not make.
- A section the product has not decided says so in one line; it is not left out.

**Length**: a body of about 600 words (450 to 700), 800 at most, about 40 to 60 non-empty lines.
Components at most 15 lines; any other section over about 12 lines holds general rules, or a part
that belongs in its own file with a pointer from here.

## The specimen

One page made only of the system: the logo; the face at every text style with its name and size;
each colour role as a swatch with its name and the text it carries; each component in its states
(rest, hover, focus, disabled, error, selected); one sample screen of the product built from
them. Look at it at desktop and phone width, in light and dark: a role that reads wrong, a face
that did not load or a component that breaks in one scheme is fixed in the system, not on the
page.

## Check

| Fails | Fix |
| --- | --- |
| Body over 800 words | Cut the lines that hold for any product, then the values the tokens already say |
| A Do's and Don'ts section | Exceptions: only lines that name a product thing and a reason |
| A colour role without "never for" | Say what it is never used for |
| A face with no reason against the others considered | Name them and why this one |
