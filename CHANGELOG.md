# Changelog

Each release raises the middle number (0.4.0, 0.5.0…); a fix to a release already out raises the
last (0.4.1). A release that renames or drops something an agent or a tool relies on (a
capability the skill names, a file's path) lists it under **Breaking**.

## v0.1.0

The design skill's first release as a repository of its own.

- One skill, `ultrapaint`: `SKILL.md` holds every rule that bears on most screens, the steps of its
  four jobs (design, review, words, design system) and the table of kinds; `references/` holds
  what a line cannot, read when the core names it.
- Installs with `npx skills add ultrapaint/skills`, or as the Claude Code plugin `ultrapaint`.
