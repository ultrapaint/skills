# Ultrapaint design skill

[![skills.sh](https://skills.sh/b/ultrapaint/skills)](https://skills.sh/ultrapaint/skills)

Interface design rules for coding agents. With the skill installed, an agent designs, builds,
restyles or reviews a web interface the way a designer would: a screen, a page or a component,
its words, and the design system it is made with, created from scratch or extracted from code or
pictures.

It is the skill [Ultrapaint](https://github.com/ultrapaint/ultrapaint), the design editor, tells
its own agents, and it works on its own with any agent that reads skills: Claude Code, Codex,
Cursor and others.

## Install

### Any agent

```bash
npx skills add ultrapaint/skills
```

The [skills installer](https://github.com/vercel-labs/skills) asks which agents to install it for:
Claude Code, Codex, Cursor and others. Add `-g` to install it for every repository instead of
this one.

- **A version of your choice:** `npx skills add ultrapaint/skills@v<version>`, such as `@v0.2.0`.
  The versions are the [releases](https://github.com/ultrapaint/skills/releases).
- **Update:** `npx skills update`.

### Claude Code plugin

In Claude Code:

```text
/plugin marketplace add ultrapaint/skills
/plugin install ultrapaint@ultrapaint
```

### Codex plugin

```bash
codex plugin marketplace add ultrapaint/skills
codex plugin add ultrapaint@ultrapaint
```

### Ultrapaint

Ultrapaint, the editor, has the skill built in: nothing to install there.

## What it does

`skills/ultrapaint/SKILL.md` is the core an agent always reads: the steps of its four jobs
(design a screen, review one, write its words, make a design system), every rule that bears on
most screens with its value, and the kinds of screen and page. `references/` holds what a line
cannot (anatomy, values, recipes), and the agent reads a reference when the core sends it there.

## Versions

Each release raises the middle number: 0.1.0, 0.2.0, 0.3.0. A fix to a release already out
raises the last (0.2.1). The [changelog](CHANGELOG.md) says what each release changes, and lists
under **Breaking** anything a tool built on the skill has to follow.

## Something wrong, or a rule to add

[Open an issue](https://github.com/ultrapaint/skills/issues/new/choose): a design the skill got
wrong, with what you asked for and a picture of what came out, or a rule you would change. Pull
requests are welcome; [AGENTS.md](AGENTS.md) says how the skill is written.

## Licence

[MIT](LICENSE).
