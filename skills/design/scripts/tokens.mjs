// Read design tokens from the first :root block in a stylesheet.
export function firstRootBlock(source) {
  const start = source.indexOf(":root");
  if (start === -1) {
    throw new Error("Bloc :root introuvable dans une source de tokens.");
  }
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") depth -= 1;
    if (depth === 0) return source.slice(open + 1, index);
  }
  throw new Error("Bloc :root non fermé dans une source de tokens.");
}

export function customProperties(block) {
  return new Map(
    [...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [
      match[1],
      match[2]
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .trim(),
    ]),
  );
}
