/**
 * Checks the skills in `skills/` before they are merged or released:
 * - each `SKILL.md` has the front matter agents choose it by (`name`, the folder's; `description`,
 *   at most 220 characters), `license: MIT` and `metadata.version`;
 * - that version is this package's, written 0.N.0 (a release) or 0.N.P (a hotfix of 0.N.0),
 *   with its section in CHANGELOG.md;
 * - every `references/….md` a skill's file names is a file of that skill;
 * - the plugin manifests (`.claude-plugin/plugin.json` for Claude Code, the root `plugin.json`
 *   for ChatGPT and Codex) carry that version, and every icon they name is a file here.
 *
 * `node scripts/check.ts --base <ref>` also checks a version change against `<ref>`: the next
 * release raises N and resets P (0.4.0 → 0.5.0); a hotfix keeps N and raises P (0.4.0 → 0.4.1).
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const skillsDir = path.join(root, "skills");
const problems: string[] = [];
const fail = (problem: string) => problems.push(problem);

const VERSION_RE = /^0\.(\d+)\.(\d+)$/;
const FRONT_MATTER_RE = /^---\n([\s\S]*?)\n---\n/;
const MENTION_RE = /references\/[A-Za-z0-9_./-]+?\.md/g;
const MAX_DESCRIPTION = 220;
const MANIFESTS = [".claude-plugin/plugin.json", "plugin.json"];
const ICON_FIELDS = ["composerIcon", "logo"];

/** The fields of a plugin manifest this check reads. */
type Manifest = {
  version?: string;
  extensions?: { "com.openai"?: { interface?: Record<string, unknown> } };
};

/** The front matter's top-level fields and `metadata`'s, as strings, quotes removed. */
const frontMatter = (text: string) => {
  const block = FRONT_MATTER_RE.exec(text)?.[1];
  if (block === undefined) {
    return undefined;
  }
  const fields = new Map<string, string>();
  let parent = "";
  for (const line of block.split("\n")) {
    const field = /^(\s*)([A-Za-z_-]+):\s*(.*)$/.exec(line);
    if (field === null) {
      continue;
    }
    const [, indent = "", key = "", raw = ""] = field;
    const value = raw.trim().replace(/^(["'])(.*)\1$/, "$2");
    if (indent === "") {
      parent = key;
      fields.set(key, value);
    } else {
      fields.set(`${parent}.${key}`, value);
    }
  }
  return fields;
};

const markdownUnder = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) {
      return markdownUnder(file);
    }
    return name.endsWith(".md") ? [file] : [];
  });

const packageVersion: string = JSON.parse(
  readFileSync(path.join(root, "package.json"), "utf8")
).version;
const changelog = readFileSync(path.join(root, "CHANGELOG.md"), "utf8");

if (!VERSION_RE.test(packageVersion)) {
  fail(`package.json: version ${packageVersion} is not 0.N.0 or 0.N.P`);
}
if (!changelog.includes(`\n## v${packageVersion}\n`)) {
  fail(`CHANGELOG.md: no section "## v${packageVersion}"`);
}

const skills = readdirSync(skillsDir).filter((name) =>
  existsSync(path.join(skillsDir, name, "SKILL.md"))
);
if (skills.length === 0) {
  fail("skills/: no skill folder with a SKILL.md");
}

for (const skill of skills) {
  const dir = path.join(skillsDir, skill);
  const where = `skills/${skill}/SKILL.md`;
  const fields = frontMatter(readFileSync(path.join(dir, "SKILL.md"), "utf8"));
  if (fields === undefined) {
    fail(`${where}: no front matter`);
    continue;
  }
  if (fields.get("name") !== skill) {
    fail(`${where}: name is "${fields.get("name") ?? ""}", not its folder's "${skill}"`);
  }
  const description = fields.get("description") ?? "";
  if (description === "") {
    fail(`${where}: no description`);
  } else if (description.length > MAX_DESCRIPTION) {
    fail(`${where}: description is ${description.length} characters, over ${MAX_DESCRIPTION}`);
  }
  if (fields.get("license") !== "MIT") {
    fail(`${where}: license is not MIT`);
  }
  if (fields.get("metadata.version") !== packageVersion) {
    fail(
      `${where}: metadata.version is "${fields.get("metadata.version") ?? ""}", not package.json's ${packageVersion}`
    );
  }
  for (const file of markdownUnder(dir)) {
    const text = readFileSync(file, "utf8");
    for (const mention of new Set(text.match(MENTION_RE) ?? [])) {
      if (!existsSync(path.join(dir, mention))) {
        fail(`${path.relative(root, file)}: names ${mention}, which skills/${skill} lacks`);
      }
    }
  }
}

for (const manifest of MANIFESTS) {
  const file = path.join(root, manifest);
  if (!existsSync(file)) {
    fail(`${manifest}: missing`);
    continue;
  }
  let parsed: Manifest;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    fail(`${manifest}: not JSON (${(error as Error).message})`);
    continue;
  }
  const { version, extensions } = parsed;
  if (version !== packageVersion) {
    fail(`${manifest}: version is "${version ?? ""}", not package.json's ${packageVersion}`);
  }
  const listing = extensions?.["com.openai"]?.interface ?? {};
  for (const field of ICON_FIELDS) {
    const icon = listing[field];
    if (typeof icon === "string" && !existsSync(path.join(root, icon))) {
      fail(`${manifest}: ${field} names ${icon}, which is not here`);
    }
  }
}

const baseFlag = process.argv.indexOf("--base");
if (baseFlag !== -1) {
  const base = process.argv[baseFlag + 1] ?? "";
  const before: string = JSON.parse(
    execFileSync("git", ["show", `${base}:package.json`], { cwd: root, encoding: "utf8" })
  ).version;
  const [, n0 = "", p0 = ""] = VERSION_RE.exec(before) ?? [];
  const [, n1 = "", p1 = ""] = VERSION_RE.exec(packageVersion) ?? [];
  const release = Number(n1) === Number(n0) + 1 && Number(p1) === 0;
  const hotfix = Number(n1) === Number(n0) && Number(p1) === Number(p0) + 1;
  if (packageVersion !== before && !(release || hotfix)) {
    fail(
      `package.json: ${before} → ${packageVersion}; the next is 0.${Number(n0) + 1}.0 (a release) or 0.${n0}.${Number(p0) + 1} (a hotfix)`
    );
  }
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `✗ ${problem}`).join("\n"));
  process.exit(1);
}
console.log(`✓ ${skills.join(", ")} at v${packageVersion}`);
