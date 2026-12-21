# The design skill

`skills/ultrapaint/` is the design skill, in the Agent Skills layout. It ships as the folder is,
through `npx skills add`, the Claude Code and Codex plugin and the Ultrapaint editor, so
everything inside it is for the agent that uses the skill, and everything about it is outside it.

## How it is written

- `SKILL.md`, the core, is the one file always read. It holds the steps of the four jobs, every
  rule that bears on most screens as one line with its value, and the table of kinds. Its front
  matter's `description` stays under 220 characters.
- A reference holds what a line cannot (anatomy, values, recipes, reasons), sits one level below
  `references/`, is named by the core, and never repeats a core line. It ends on a check table of
  what it adds. A kind's file names under its title the topic files it is opened with.
- A value that differs by character (technical, humanistic, expressive) is stated once for each,
  never as options to pick from. A public page's file ends with two short worked examples for each
  character its kind serves, values only.
- A rule holds for any product and describes the device. Faces, icon packages and tools the agent
  is told to use (Inter, Lucide) are instructions, and named.
- The skill speaks the web's terms and names nothing of the editor but its own name,
  `ultrapaint`. What an agent may have beyond files and a reply (a question tool, a reviewer that
  sends findings, a view at a width…) is a capability its "Where you work" names once, and each
  step uses it in those words.
- A reference only an editor task follows lives in the editor's repository, which adds it to its
  copy; nothing here names it.

## What the editor relies on

The [Ultrapaint editor](https://github.com/ultrapaint/ultrapaint) pins a release of this skill and
reads it as files. It relies on:

- the capabilities "Where you work" names, by their words (the editor says what it gives for each);
- the files it names by path: `SKILL.md` and the reference each review category is judged by
  (`references/review.md` and the topic files);
- the front matter: `name`, `description`, `license`, `metadata.version`.

So a change keeps a skill and an editor of different versions working together:

- **Add before remove.** A new capability's words or a new file the editor needs ships in the
  editor first; then the skill uses it.
- **Rename as an alias.** The editor takes the old and the new name; the skill moves to the new
  one; the release that drops the old one lists it under **Breaking**.

## Changing it

- One pull request per change. `node scripts/check.ts` runs what CI checks: the front matter, the
  version (in the package, the skill and both plugin manifests), every icon a manifest names, and
  that every `references/….md` a file names is there. `claude plugin validate .` checks the
  Claude Code plugin; CI does not run it.
- A release is its own pull request: it raises `version` in `package.json`, both plugin
  manifests (`.claude-plugin/plugin.json`, `plugin.json`) and `metadata.version` in `SKILL.md`
  together (the next 0.N.0, or 0.N.P for a fix to a release
  already out) and adds the version's section to `CHANGELOG.md`. Merging it tags the release.
- Commit messages are `type: ` and the behaviour as it now is, in one sentence:
  `feat: the design skill puts a destructive action at rest in its quiet variant`.
