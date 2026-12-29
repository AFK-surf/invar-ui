// What `npm run site` left in site/dist: every file a page asks for is named by what is in it, and is there under that name.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";

const dist = new URL("../site/dist/", import.meta.url);
const read = (name) => readFileSync(new URL(name, dist));
// (the page itself, what is not of the page, and the picture other sites keep the address of)
const kept = ["index.html", "manifest.json", "og.png"];
const own = readdirSync(dist).filter((name) => !kept.includes(name));
for (const name of own) {
  const hash = name.match(/^[\w-]+\.([0-9a-f]{12})\.\w+$/)?.[1];
  assert.equal(hash, createHash("sha256").update(read(name)).digest("hex").slice(0, 12), `${name} is not named by what is in it`);
}
assert.deepEqual(Object.values(JSON.parse(read("manifest.json"))).map(({ u }) => u.slice(2)).sort(), own.sort());

const asked = new Set();
for (const name of ["index.html", ...own.filter((name) => /^(app|rest)\./.test(name))]) {
  const text = read(name).toString();
  for (const [file] of text.matchAll(/(?<![\w./-])[\w-]+\.[0-9a-f]{12}\.\w+/g)) asked.add(file);
  assert.doesNotMatch(text, /["'(](app|set|acts|logos|gsap|turns|rest|mono|zh-CN|zh-TW|ja|ko|es|fr|de)\.(js|css|woff2)\b/, `${name} asks for a file by a name that every version has`);
}
assert.deepEqual([...asked].sort(), own.sort());
console.log("Site", own.length, "files, each asked for by what is in it");
