import { cp, lstat, mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateSkills } from "./validate.mjs";

function inside(parent, target) {
  const relative = path.relative(parent, target);
  return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

export async function packageSkills({ root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), outputDir } = {}) {
  const repositoryRoot = path.resolve(root);
  const skillsRoot = path.join(repositoryRoot, "skills");
  const destination = path.resolve(outputDir ?? path.join(repositoryRoot, "dist", "skills"));
  if (!inside(repositoryRoot, destination) || destination === repositoryRoot || inside(skillsRoot, destination)) {
    throw new Error("Package destination must be inside the repository and outside skills/");
  }

  const skills = await validateSkills(repositoryRoot);
  const existing = await lstat(destination).catch(() => null);
  if (existing?.isSymbolicLink() || (existing && !existing.isDirectory())) {
    throw new Error("Package destination must be a real directory");
  }

  const parent = path.dirname(destination);
  await mkdir(parent, { recursive: true });
  const staging = path.join(parent, `.${path.basename(destination)}-${process.pid}-staging`);
  const backup = path.join(parent, `.${path.basename(destination)}-${process.pid}-backup`);
  await rm(staging, { recursive: true, force: true });
  await rm(backup, { recursive: true, force: true });
  await mkdir(staging, { recursive: true });

  try {
    for (const skill of skills) {
      const source = path.join(skillsRoot, skill.name);
      await cp(source, path.join(staging, skill.name), { recursive: true, errorOnExist: true, force: false });
    }
    const manifest = {
      version: 1,
      skills: skills.map(({ name, files }) => ({ name, files })),
    };
    await writeFile(path.join(staging, ".export-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
    if (existing) await rename(destination, backup);
    try {
      await rename(staging, destination);
    } catch (error) {
      if (existing) await rename(backup, destination);
      throw error;
    }
    await rm(backup, { recursive: true, force: true });
    return manifest;
  } catch (error) {
    await rm(staging, { recursive: true, force: true });
    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const output = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : undefined;
    const manifest = await packageSkills({ outputDir: output });
    console.log(`Packaged ${manifest.skills.length} skill(s).`);
  } catch (error) {
    console.error(`Skill packaging failed: ${error.message}`);
    process.exitCode = 1;
  }
}
