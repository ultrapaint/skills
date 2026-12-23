# Title screen

A game's site or title screen, or any entry gate to an experience: one fixed scene, one way in.
Past the gate, a game's site is a landing page (`references/pages/landing.md`).

Open with it, before the first element: `references/typography.md`, `references/motion.md`.

## One screen

- One fixed full-bleed scene, in 3D, flat illustration or what the game itself draws; photographs
  almost never.
- Nothing scrolls until the player starts. No navigation bar.
- The scene carries the title, one start control, a sound toggle, a pause and nothing else; an optional
  thin chevron when the page does scroll below.

## The title

- The headline is the title itself: `1–4` words, a lockup more often drawn than set (pixel or
  bitmap letters, extruded 3D letters, a swashed serif). No subhead.
- Menu items are small pixel or mono words, set like a console menu.
- The game's own interface text (settings, a store, an account) stays in the product's sans.

## The way in

- One large button with one word: "Play", "Begin", "Start", "Enter".
- If sound matters, one small line by the button or in a hairline strip: "Sound on for this one".
- The only second action is an escape: "Skip intro", "Enter without sound".
- The sound toggle is a small outlined square or a word ("Sound: on") in a bottom corner, and beside
  it, in the same form, the pause that stops the scene's loops ("Motion: on").
- Store badges keep their official form.

## Colour

The character picks the ground, and the start button may be the one fill on it. **Technical:** near-black,
one accent used as light. **Humanistic:** the scene's own daylight or dusk, the ink its deepest hue.
**Expressive:** one saturated flat, black, or a render lit from one side. Celebration lives in the scene's colour and motion where something is
won, never in added badges.

## Motion

The scene lives through slow loops, out of step by duration:

- `Always · scene layers (clouds, hills) · translateX drift · 20000–90000ms each · linear · negative delays so it is mid-drift on load`
- `Always · small figures, badges · gentle bob or breathe · 2000–5000ms each, alternating, out of sync`
- Under reduced motion every loop stops and the scene stays as it was drawn. An intro is short
  and skippable; the start button is on screen at once.

## Examples by character

- **Technical:** a black ground, a `48px` mono title in off-white, left-aligned at a `64px` inset, a
  blinking `8×16px` block cursor after it; "Start" and "Skip intro" as `14px` mono words, the selected one
  prefixed "›" in the one lime accent; corners `0`; "Sound: off" in `12px` mono, bottom right; no
  scene but a `1px` dot grid at `8%` ink.
- **Technical:** a near-black ground under a flat isometric scene of grey line art in `1.5px`
  strokes; the title a centred `64px` neo-grotesque, `600`, tracked `-0.02em`; one `40px` start
  button, `4px` corners, cyan with black ink; a hairline strip at the foot with the version and the
  sound line in `12px`; set apart by the button's fill alone.
- **Humanistic:** an illustrated meadow at dusk, hills drifting in three layers; the title a drawn
  rounded lockup in cream, `96px` high, with a hard `0 4px 0` shadow in the hills' deep plum; one
  `56px` pill "Play" in warm yellow with plum ink; the sound toggle a `40px` outlined square,
  bottom left; corners `20px`.
- **Humanistic:** a pale sky-blue ground, a small drawn figure breathing at the centre over a soft
  ellipse shadow; above it the title, a `72px` geometric sans, `700`, in deep navy; "Begin" a `52px`
  white pill with a `2px` navy border; "Skip intro" a `14px` text link under it; corners `16px`.
- **Expressive:** a full-bleed render of a monolith in fog; the title two stacked words of extruded
  chrome, `160px`, tight; "Enter" a `14px` uppercase word tracked `0.2em` in a `1px` white box,
  corners `0`; "Enter without sound" `12px` beside it; set apart by the render's light alone.
- **Expressive:** a flat saturated red ground, the title in `200px` black pixel letters cropped by
  the right edge; one black square button "Start", `64px` tall, white pixel type; the sound toggle a
  black outlined `32px` square, bottom right; large pixel clouds in a darker red drift behind.

## Check

| You see | Fix |
| --- | --- |
| Photographs and a scrolling list of features | One scene, one start button, a sound toggle |
| Two or more buttons of equal weight | One start; an escape at most |
| A navigation bar over the title screen | None; the scene and the start |
| Loops still running under reduced motion | Stop them |
| Loops with no pause beside the sound toggle | One, in the toggle's form |
