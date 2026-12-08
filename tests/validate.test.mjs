import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { validateSkills } from "../scripts/validate.mjs";

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "ai-factory-validate-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "skills", "sample"), { recursive: true });
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n# Sample\n");
  return root;
}

test("validates a minimal skill", async (t) => {
  const root = await fixture(t);
  const skills = await validateSkills(root);
  assert.equal(skills.length, 1);
  assert.equal(skills[0].name, "sample");
});

test("rejects a name that does not match the directory", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: other\ndescription: A portable sample skill.\n---\n");
  await assert.rejects(validateSkills(root), /name must match directory/);
});

test("rejects missing local resources and links escaping the skill", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n[Outside](../outside.md)\n");
  await assert.rejects(validateSkills(root), /Link escapes skill/);
});

test("rejects a missing local reference", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n[Missing](references/missing.md)\n");
  await assert.rejects(validateSkills(root), /Missing local resource/);
});

test("rejects personal usage metadata", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\nmetadata:\n  last_used: \"2026-01-01\"\n---\n");
  await assert.rejects(validateSkills(root), /Usage metadata is not allowed/);
});

test("validates reference-style links", async (t) => {
  const root = await fixture(t);
  const skill = path.join(root, "skills", "sample");
  await mkdir(path.join(skill, "references"), { recursive: true });
  await writeFile(path.join(skill, "references", "guide.md"), "# Guide\n");
  await writeFile(path.join(skill, "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n[Guide][guide]\n\n[guide]: references/guide.md\n");
  const skills = await validateSkills(root);
  assert.equal(skills.length, 1);
});

test("rejects reference-style links that escape the skill", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n[Outside][outside]\n\n[outside]: ../outside.md\n");
  await assert.rejects(validateSkills(root), /Link escapes skill/);
});

test("rejects undefined Markdown link references", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n\n[Missing][missing]\n");
  await assert.rejects(validateSkills(root), /Missing Markdown link reference/);
});
