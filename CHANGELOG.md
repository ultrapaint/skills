# Changelog

Each release raises the middle number (0.4.0, 0.5.0…); a fix to a release already out raises the
last (0.4.1). A release that renames or drops something an agent or a tool relies on (a
capability the skill names, a file's path) lists it under **Breaking**.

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
