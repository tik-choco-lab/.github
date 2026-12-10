// Checks that profile/README.md matches what is published on npm.
// - The current `latest` and `beta` dist-tags of @tik-choco/mistlib are named
//   in every language section (peers must run the same engine version).
// - Every backticked version such as `0.8.0-beta.6` is a published mistlib version.
// - Every @tik-choco/<name> package the page names exists on npm.
// Usage: node scripts/check-profile.mjs [path/to/README.md]
import { readFile } from "node:fs/promises";

const file = process.argv[2] ?? new URL("../profile/README.md", import.meta.url);
const text = await readFile(file, "utf8");
const errors = [];

async function packument(name) {
  const res = await fetch(`https://registry.npmjs.org/${name.replace("/", "%2f")}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`npm registry: ${name}: HTTP ${res.status}`);
  return res.json();
}

const sections = {
  en: text.slice(0, text.indexOf("\n## 日本語")),
  ja: text.slice(text.indexOf("\n## 日本語"), text.indexOf("\n## 简体中文")),
  zh: text.slice(text.indexOf("\n## 简体中文"), text.indexOf("\n## Vision")),
};
for (const [lang, body] of Object.entries(sections)) {
  if (!body || body.length < 100) errors.push(`section ${lang} not found (headings changed?)`);
}

const engine = await packument("@tik-choco/mistlib");
const tags = engine["dist-tags"];
console.log(`@tik-choco/mistlib dist-tags: ${JSON.stringify(tags)}`);
for (const tag of ["latest", "beta"]) {
  const version = tags[tag];
  if (!version) continue;
  for (const [lang, body] of Object.entries(sections)) {
    if (!body.includes(`\`${version}\``)) {
      errors.push(`${lang}: npm ${tag} of @tik-choco/mistlib is ${version}, but the section does not name \`${version}\``);
    }
  }
}

for (const [, version] of text.matchAll(/`(\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)`/g)) {
  if (!engine.versions[version]) errors.push(`\`${version}\` is not a published @tik-choco/mistlib version`);
}

const names = new Set([...text.matchAll(/@tik-choco\/([a-z0-9-]+)(?![a-z0-9-])/g)].map((m) => m[1]));
names.delete("<name>");
for (const name of [...names].sort()) {
  if (!(await packument(`@tik-choco/${name}`))) errors.push(`@tik-choco/${name} is not on npm`);
}

if (errors.length) {
  console.error([...new Set(errors)].map((e) => `- ${e}`).join("\n"));
  console.error("\nUpdate profile/README.md (all three languages) to match the published versions.");
  process.exit(1);
}
console.log(`OK: ${[...names].length} packages, versions match npm.`);
