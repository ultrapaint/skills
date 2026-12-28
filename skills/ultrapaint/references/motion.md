# Motion

Whether a change moves, and when it does, the curve, duration, stagger and gating to write down
for it. Curves and durations are the design system's motion tokens, or the values below, used
exactly as written. A public page's file (`pages/`) gives its own recipes for that page's
entrances and reveals: there they are used as that file writes them, and the values below hold
for everything else.

Contents: Writing it down; Should it move; What moves; Curves; Durations; Stagger and loops; Transitions and springs; Reduced and gated; Check.

## Writing it down

A static design shows the end state of each transition. Write each one as a line beside the
design: trigger · what moves · duration · curve ("Open · menu · opacity 0→1, scale(0.95)→1 ·
`200ms` · `cubic-bezier(0.23, 1, 0.32, 1)`"). In code it ships as written.

## Should it move

Motion is drawn when it tells the user something they would otherwise miss. How much a change
gets depends on how often the user sets it off:

| The change | Its motion |
| --- | --- |
| Once in a while: a first run, a first finished task, a public page's sections arriving | The most it gets: a stagger, a longer entrance |
| A surface the user opens (a menu, a dialog, a sheet, a toast) | The curves and durations below |
| A phone app going to another screen | Pushed from the right with Back reversing it, or risen and dropped, by what the screen is (`layout.md`, Moving between phone screens); a flow's next step slides its content alone; none between tabs |
| An icon tapped to keep something (favourite, save, follow) | It fills and pulses once on the tap, `scale(1)→1.15→1` in `200ms`; already kept when the screen opens, or undone, it does not move |
| The mark of the current choice inside one track (a segmented control's chip, the underline of a tab row) | It slides to the new choice, `200ms` on the moving curve, at once when moved with the keys; what it switches changes at once |
| A small state under the pointer (a hover, a list row), or a chip that stands apart | A colour or opacity change, or none |
| Many times a minute: typing, a shortcut, the command menu, a selection moved with the keys | None |

Keyboard input shows its result on the next frame, a keyboard-moved selection and a total changed by
a key included. The content shows without waiting: no intro holds it back and no preloader runs unless
a 3D scene must load. Smooth-scroll libraries and scroll-linked motion only when the brief asks for
them.

Each motion names its purpose: feedback, origin (where it came from or went), state, continuity
(content that would otherwise jump), explanation (onboarding and marketing only) or delight (a moment
that happens once only). Data the user is reading stays still, with no loop behind it.

## What moves

`height` is animated only for an accordion. A menu or popover grows from the
corner its trigger is at (`transform-origin`) and goes back to it, a dialog from the centre; a sheet
slides from its edge, a toast from its corner. Content entering a public page rises from `translateY(16–24px)`
with opacity `0`, once, as it scrolls into view, never replaying on the way back up. Bigger moves
further and longer: small items `16px` in `400ms`, blocks `24px` in `500ms`, hero lines `40px` in
`800ms`. A hover names each property (`color`, `background-color`, `opacity`); `transform` only on
a card or a pressed button.

## Curves

| Situation | Curve |
| --- | --- |
| Entering or leaving, a sheet or drawer included | `cubic-bezier(0.23, 1, 0.32, 1)` |
| Moving or morphing on screen | `cubic-bezier(0.77, 0, 0.175, 1)` |
| Hover and colour | `ease` |
| Spinners, progress, marquees | `linear` |

The keywords are other curves: `ease-out` is `cubic-bezier(0, 0, 0.58, 1)`, `ease` is
`cubic-bezier(0.25, 0.1, 0.25, 1)`, `ease-in` `cubic-bezier(0.42, 0, 1, 1)`. An interface element
never enters on `ease-in`, which starts slowly just when the eye looks for it. A system that names one house curve uses it for every entrance and
hover.

## Durations

| Element | Duration |
| --- | --- |
| Press, hover, toggle in a product | `100–150ms` |
| Colour hover on a public page | `150–200ms` |
| Tooltip, small popover | `125–200ms` |
| Menu, select | `150–250ms` |
| Dialog, sheet | `200–300ms` |
| A full-height sheet, a panel across the page, a shared element to a new view | `300–400ms` |
| A phone screen pushed or risen | `500ms` on the entering curve, which is all but done at `0.6` of it, so it reads as `300ms` |
| A flow's step sliding under its header | `350ms` on the moving curve |
| Content entering a public page on scroll | `500–800ms` |
| A spinner's turn | `1000ms`, `linear` |

Only a phone's screens, the full-height moves, a shared element and content entering a public page pass `300ms`; nothing in a product
passes `500ms`. Exits retrace the path they came in on and run
shorter: `150ms` where the entrance took `200–250ms`.

## Stagger and loops

- **Stagger** only on a moment that happens once (a scroll reveal is one): `80ms` between
  blocks, `20ms` between the words of a display headline, at most six steps, the last of them
  starting within `500ms` (the delays add up to it; each step then takes its own duration).
- **A marquee or ambient drift**: `linear`, `20000ms` or more per cycle, slow enough to read; on a
  public page only, one per screen, paused off screen. Loops side by side fall out of step by
  duration, not delay; a negative delay starts them mid-cycle on first paint.
- **Whatever moves on its own past `5s`**, CSS or canvas, has a pause a person can reach: a button in
  view while it moves, the title screen's included, that holds the scene as it stands.

## Transitions and springs

A change the user can set off again before it ends (a toggle, a toast, a hover) is written as a
CSS transition, so a second trigger reverses it from where it is. Keyframe animations are kept
for sequences that run once and for loaders. A drag or a gesture follows a spring; only
drag-to-dismiss bounces.

## Reduced and gated

Under `prefers-reduced-motion: reduce`, movement becomes a short opacity fade and what aids
comprehension stays; opacity-only fades may stay. A loading spinner keeps turning, its wait also said
in words; a skeleton holds still. Hover motion runs only under
`@media (hover: hover)`. Every state a motion shows is also visible without it, as a colour, an
icon or a label. Nothing flashes more than three times a second.

## Check

| You see | Fix |
| --- | --- |
| A designed transition with no line written for it | Trigger · what moves · duration · curve |
| `transition: all` | Name each property |
| `ease-out` written where the entering curve was meant | `cubic-bezier(0.23, 1, 0.32, 1)` |
| `width`, `height`, `top` or `left` animated | `transform`; `height` only for an accordion |
| A phone app's screens swapping with no motion, or all with the same one | Deeper pushes and Back reverses it; a task apart rises and drops; tabs stay still |
| A segmented control's chip that vanishes here and appears there | One mark that slides |
| A basket's total that swaps in one frame when a stepper or a plan is tapped or clicked | Its changed digits roll in `200ms`; at once by a key, in a tool used all day, and when the next press comes before the roll ends |
| An intro or preloader holding the content back | Show the content at once |
| Back, the progress or the pinned button sliding away with a flow's step | They stay still; the step's content slides |
| A phone screen or step that takes no tap until it has arrived, as in a view transition | Two layers moved with `transform`, the leaving one `inert`, and live again at once when Back turns it round |
| A selection fill that fades as the keyboard moves it | Instant; a fade only on hover |
| A cascade whose last step starts after `500ms`, or a stagger in a product's daily screen | Shorter delays or fewer steps; none in a product's daily screen |
| A scroll reveal that replays on scrolling up | Once |
| A loop past `5s` with no way to stop it | A pause button in view |
| Movement still running under reduced motion | An opacity fade |
| A spinner stopped under reduced motion | It keeps turning |
| Hover motion on a touch device | Gate it on `(hover: hover)` |
