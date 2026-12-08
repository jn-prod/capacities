import { lstat, readFile, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FORBIDDEN = new Set(["agents.md", "claude.md", "codex.md", "gemini.md", "scratchpad.md"]);
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function inside(parent, target) {
  const relative = path.relative(parent, target);
  return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

async function listFiles(directory, relative = "") {
  const files = [];
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((a, b) => compare(a.name, b.name));

  for (const entry of entries) {
    const child = relative ? path.join(relative, entry.name) : entry.name;
    if (FORBIDDEN.has(entry.name.toLowerCase())) throw new Error(`Forbidden file in skill: ${child}`);
    const absolute = path.join(directory, entry.name);
    const info = await lstat(absolute);
    if (info.isSymbolicLink()) throw new Error(`Symbolic links are not allowed in skills: ${child}`);
    if (info.isDirectory()) files.push(...await listFiles(absolute, child));
    else if (info.isFile()) files.push(child.split(path.sep).join("/"));
    else throw new Error(`Unsupported filesystem entry: ${child}`);
  }
  return files.sort(compare);
}

function parseFrontmatter(content, name) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error(`Missing YAML frontmatter: ${name}/SKILL.md`);
  const lines = match[1].split(/\r?\n/);
  const field = (key) => lines.find((line) => new RegExp(`^${key}\\s*:`).test(line))
    ?.replace(new RegExp(`^${key}\\s*:\\s*`), "").trim().replace(/^['"]|['"]$/g, "");
  const declaredName = field("name");
  const description = field("description");
  if (!declaredName || declaredName !== name) throw new Error(`name must match directory "${name}" (got "${declaredName ?? "missing"}")`);
  if (declaredName.length > 64 || !SLUG.test(declaredName)) throw new Error(`Invalid skill name: ${declaredName}`);
  if (!description || description.length > 1024) throw new Error(`description must contain 1–1024 characters: ${name}`);
  if (/^\s*last_used\s*:/m.test(match[1])) throw new Error(`Usage metadata is not allowed in skill frontmatter: ${name}`);
  return { name: declaredName, description };
}

async function validateLinks(skillDir, files, name) {
  const fileSet = new Set(files);
  for (const relative of files.filter((file) => file.endsWith(".md"))) {
    const content = await readFile(path.join(skillDir, relative), "utf8");
    const referenceDefinitions = new Map(
      [...content.matchAll(/^\s{0,3}\[([^\]]+)\]:\s*(?:<([^>]+)>|(\S+))/gm)]
        .map(([, label, bracketed, plain]) => [label.trim().replace(/\s+/g, " ").toLowerCase(), bracketed ?? plain]),
    );
    const links = [
      ...[...content.matchAll(/\[[^\]]*\]\(([^)#]+)(?:#[^)]*)?\)/g)].map(([, target]) => target),
    ];
    for (const [, label, reference] of content.matchAll(/\[([^\]]+)\]\[([^\]]*)\]/g)) {
      const key = (reference || label).trim().replace(/\s+/g, " ").toLowerCase();
      const target = referenceDefinitions.get(key);
      if (!target) throw new Error("Missing Markdown link reference in " + name + ": " + relative + " -> [" + key + "]");
      links.push(target);
    }

    for (const raw of links) {
      const destination = raw.trim();
      if (/^(?:https?:|mailto:|tel:|#)/i.test(destination)) continue;
      const target = decodeURIComponent(destination.split(/[?#]/, 1)[0]);
      if (!target) continue;
      const resolved = path.resolve(skillDir, path.dirname(relative), target);
      if (!inside(skillDir, resolved)) throw new Error("Link escapes skill " + name + ": " + relative + " -> " + raw);
      const local = path.relative(skillDir, resolved).split(path.sep).join("/");
      if (!fileSet.has(local)) throw new Error("Missing local resource in " + name + ": " + relative + " -> " + raw);
    }
  }
}

export async function validateSkills(root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")) {
  const repositoryRoot = await realpath(root);
  const skillsRoot = path.join(repositoryRoot, "skills");
  const rootInfo = await lstat(skillsRoot);
  if (!rootInfo.isDirectory() || rootInfo.isSymbolicLink()) throw new Error("skills/ must be a real directory");

  const entries = await readdir(skillsRoot, { withFileTypes: true });
  const skills = [];
  for (const entry of entries.sort((a, b) => compare(a.name, b.name))) {
    if (!entry.isDirectory()) throw new Error(`Only skill directories are allowed in skills/: ${entry.name}`);
    if (!SLUG.test(entry.name) || entry.name.length > 64) throw new Error(`Invalid skill directory name: ${entry.name}`);
    const directory = path.join(skillsRoot, entry.name);
    const info = await lstat(directory);
    if (info.isSymbolicLink()) throw new Error(`Skill directory cannot be a symlink: ${entry.name}`);
    const skillRoot = await realpath(directory);
    if (!inside(skillsRoot, skillRoot)) throw new Error(`Skill directory escapes skills/: ${entry.name}`);
    const files = await listFiles(skillRoot);
    if (!files.includes("SKILL.md")) throw new Error(`Missing SKILL.md: ${entry.name}`);
    const metadata = parseFrontmatter(await readFile(path.join(skillRoot, "SKILL.md"), "utf8"), entry.name);
    await validateLinks(skillRoot, files, entry.name);
    skills.push({ ...metadata, files });
  }
  if (skills.length === 0) throw new Error("No skills found in skills/");
  return skills;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const skills = await validateSkills();
    console.log(`Validated ${skills.length} skill(s).`);
  } catch (error) {
    console.error(`Skill validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}
