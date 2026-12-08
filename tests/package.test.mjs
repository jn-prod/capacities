import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { packageSkills } from "../scripts/package.mjs";

test("packages validated skills and writes a deterministic manifest", async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "ai-factory-package-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "skills", "sample", "references"), { recursive: true });
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n");
  await writeFile(path.join(root, "skills", "sample", "references", "guide.md"), "# Guide\n");

  const output = path.join(root, "dist", "skills");
  const manifest = await packageSkills({ root, outputDir: output });
  assert.equal(await readFile(path.join(output, "sample", "references", "guide.md"), "utf8"), "# Guide\n");
  assert.deepEqual(manifest.skills.map((skill) => skill.name), ["sample"]);
  assert.equal(await readFile(path.join(output, ".export-manifest.json"), "utf8"),
    `${JSON.stringify(manifest, null, 2)}\n`);
});

test("refuses to package inside the source skills directory", async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "ai-factory-package-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "skills", "sample"), { recursive: true });
  await writeFile(path.join(root, "skills", "sample", "SKILL.md"),
    "---\nname: sample\ndescription: A portable sample skill.\n---\n");
  await assert.rejects(packageSkills({ root, outputDir: path.join(root, "skills", "out") }), /outside skills/);
});
