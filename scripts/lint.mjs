import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = ["README.md", "AGENTS.md", "ARCHITECTURE.md", "docs", "templates"];
const files = [];

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(absolute);
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(absolute);
  }
}

for (const target of targets) {
  const absolute = path.join(root, target);
  try {
    if ((await stat(absolute)).isDirectory()) await collect(absolute);
    else files.push(absolute);
  } catch {
    // A missing optional documentation directory is harmless.
  }
}

const skillEntries = await readdir(path.join(root, "skills"), { withFileTypes: true });
for (const skill of skillEntries.filter((entry) => entry.isDirectory())) {
  files.push(path.join(root, "skills", skill.name, "SKILL.md"));
}

const errors = [];
for (const file of files.sort()) {
  const content = await readFile(file, "utf8");
  const relative = path.relative(root, file).split(path.sep).join("/");
  if (!content.endsWith("\n")) errors.push(`${relative}: missing final newline`);
  content.split("\n").forEach((line, index) => {
    if (/[\t ]+$/.test(line)) errors.push(`${relative}:${index + 1}: trailing whitespace`);
  });
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Linted ${files.length} Markdown file(s).`);
}
