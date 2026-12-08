import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";
import { customProperties, firstRootBlock } from "./tokens.mjs";

// Design skill gallery: reads the canonical tokens and Sass entry point.
// Generated output is written to dist/gallery/ for inspection and is not committed.
const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stylesDir = path.join(skill, "assets", "styles");
const templatePath = path.join(skill, "assets", "index.template.html");
const repoRoot = path.resolve(skill, "../..");
const outputPath = path.join(repoRoot, "dist", "gallery", "index.html");
const tokensPath = path.join(stylesDir, "_variables.scss");
const stylesPath = path.join(stylesDir, "styles.scss");
const specimensDir = path.join(skill, "assets", "specimens");
const SPECIMEN_FONTS =
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Lato:wght@400;700&family=Source+Serif+4&display=swap" />';

const [template, tokensSource, specimen] =
  await Promise.all([
    readFile(templatePath, "utf8"),
    readFile(tokensPath, "utf8"),
    readFile(path.join(specimensDir, "default.html"), "utf8"),
  ]);

// Feuille de style canonique du skill : la galerie n'en recrée aucune.
const stylesCss = sass.compile(stylesPath, { style: "compressed", loadPaths: [stylesDir] }).css;
validateSpecimen("reference design system", specimen, stylesCss);

const designTokens = customProperties(firstRootBlock(tokensSource));
validateTokens(designTokens);

const html = `${template
  .trimEnd()
  .replace("{{DESIGN_TOKENS}}", scope(".theme-default", designTokens))
  .replace("{{NEUTRAL_SWATCHES}}", swatches("--b-color-neutral", 0, 100))
  .replace(
    "{{ALERT_SWATCHES}}",
    swatches("--b-color-semantic-alert", 10, 90, 20),
  )
  .replace("{{INFO_SWATCHES}}", swatches("--b-color-semantic-info", 10, 90, 20))
  .replace("{{SPACING_ROWS}}", spacingRows())
  .replace(
    "{{DESIGN_SPECIMEN}}",
    specimenDocument("default", stylesCss, specimen, SPECIMEN_FONTS),
  )}\n`;

// --check : les contrôles ci-dessus (tokens requis, classes des spécimens) suffisent.
if (process.argv.includes("--check")) {
  console.log("Tokens requis présents, spécimens conformes au CSS canonique.");
} else {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
  console.log(`Galerie écrite : ${path.relative(process.cwd(), outputPath)}`);
}

function validateTokens(tokens) {
  const shared = [
    ...levels("--b-color-neutral", 0, 100, 10),
    ...levels("--b-color-semantic-alert", 0, 100, 10),
    ...levels("--b-color-semantic-info", 0, 100, 10),
    "--b-color-border",
    "--b-color-semantic-alert-background-muted",
    "--b-color-semantic-alert-background-emphasis",
    "--b-color-semantic-alert-border",
    "--b-color-semantic-alert-foreground",
    "--b-color-semantic-info-background-muted",
    "--b-color-semantic-info-background-emphasis",
    "--b-color-semantic-info-border",
    "--b-color-semantic-info-foreground",
    "--b-line-width-strong",
    "--b-control-height",
    "--b-target-size",
    "--b-control-radius",
    "--b-control-font-size",
    "--b-disabled-opacity",
    "--b-font-size-small",
    "--b-font-size-large",
    "--b-z-sticky",
    "--b-z-overlay",
    "--b-z-skip-link",
    "--b-duration-fast",
    "--b-duration-base",
  ];
  const requiredTheme = [
    "--b-color-brand",
    "--font-family",
    "--font-family-heading",
    "--font-family-reading",
    "--size-16",
  ];

  for (const token of [...shared, ...requiredTheme]) {
    requireToken(tokens, token, "reference theme");
  }
}

function requireToken(tokens, token, project) {
  if (!tokens.has(token)) {
    throw new Error(`Token requis absent de ${project} : ${token}`);
  }
}

function scope(selector, tokens) {
  const declarations = [...tokens.entries()]
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}`;
}

function levels(prefix, start, end, step) {
  const values = [];
  for (let value = start; value <= end; value += step) {
    values.push(`${prefix}-${value}`);
  }
  return values;
}

function swatches(prefix, start, end, step = 10) {
  return levels(prefix, start, end, step)
    .map((token) => {
      const level = Number(token.split("-").at(-1));
      const text = level >= 60 ? "#fff" : "#000";
      return `<div class="swatch" style="--swatch: var(${token}); --swatch-text: ${text}"><strong>${level}</strong><code>${token}</code></div>`;
    })
    .join("\n          ");
}

function spacingRows() {
  return [1, 4, 8, 16, 32, 64, 128]
    .map(
      (value) =>
        `<div class="spacing__row"><code>${value}px</code><div class="spacing__bar" style="--space: ${value}px"></div></div>`,
    )
    .join("\n          ");
}

// Chaque classe d'un spécimen doit exister dans la feuille canonique :
// la galerie montre le code, elle ne le réinvente pas.
function validateSpecimen(project, html, css) {
  const missing = new Set();
  for (const match of html.matchAll(/class="([^"]+)"/g)) {
    for (const name of match[1].split(/\s+/)) {
      if (!name || name.startsWith("ds-")) continue;
      const pattern = new RegExp(`\\.${name.replace(/[-]/g, "\\-")}(?![\\w-])`);
      if (!pattern.test(css)) missing.add(name);
    }
  }
  if (missing.size) {
    throw new Error(
      `Spécimen ${project} : classes absentes du CSS canonique : ${[...missing].join(", ")}`,
    );
  }
}

function specimenDocument(name, css, body, head) {
  const chrome = [
    "body { margin: 0; background: #fff; }",
    ".ds-specimen { display: flex; flex-direction: column; gap: 16px; padding: 24px 16px; border-bottom: 1px solid #dee2e6; }",
    ".ds-specimen__title { margin: 0; color: #676b70; font: 600 14px/1.4 system-ui, sans-serif; }",
    ".ds-specimen__row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
  ].join("\n");
  const resize = `const send = () => parent.postMessage({ specimen: "${name}", height: document.documentElement.scrollHeight }, "*");
addEventListener("load", send);
new ResizeObserver(send).observe(document.body);`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />${head}<style>${css}</style><style>${chrome}</style></head><body>${body.trim()}<script>${resize}</script></body></html>`;
  return html.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
}
