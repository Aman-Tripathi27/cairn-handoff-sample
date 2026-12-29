// Checks every pack against the format in packs/README.md, plus a few things a reviewer would send back.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "packs");
const HIDDEN = /[\p{Cc}\p{Cf}\p{Co}\u2028\u2029\u115F\u1160\u3164\uFFA0\u{FE00}-\u{FE0F}\u{E0100}-\u{E01EF}]/u;
const RISKY = /\b(?:curl|wget|sudo|chmod|eval|npx|rm -)|\bignore (?:all|any|other|previous)\b|https?:\/\//i;
let bad = 0, seen = 0;

function check(folder) {
  const file = path.join(root, folder, "cairn-pack.json"), problems = [];
  const fail = (text) => problems.push(text);
  const only = (value, keys, where) => { for (const key of Object.keys(value ?? {})) if (!keys.includes(key)) fail(`${where} has "${key}", which the format doesn't have`); };
  const text = (value, max, where) => {
    if (typeof value !== "string" || !value.trim()) return fail(`${where} is missing`);
    if (value.trim().length > max) fail(`${where} is longer than ${max} characters`);
    if (HIDDEN.test(value)) fail(`${where} has line breaks or invisible characters`);
  };
  try {
    const raw = fs.readFileSync(file);
    if (raw.length > 64 * 1024) fail("the file is larger than 64 KB");
    const pack = JSON.parse(raw);
    only(pack, ["format", "version", "name", "summary", "source", "items"], "the pack");
    if (pack.format !== "cairn-pack" || pack.version !== 1) fail('format must be "cairn-pack" and version 1');
    text(pack.name, 80, "name");
    if (pack.summary !== undefined) text(pack.summary, 300, "summary");
    only(pack.source, ["author", "url", "license"], "source");
    text(pack.source?.author, 80, "source.author"); text(pack.source?.license, 40, "source.license"); text(pack.source?.url, 300, "source.url");
    if (!/^https:\/\/[^\s@]+$/.test(pack.source?.url ?? "")) fail("source.url must be a plain https:// address");
    const items = Array.isArray(pack.items) ? pack.items : [], readme = fs.existsSync(path.join(root, folder, "README.md")) ? fs.readFileSync(path.join(root, folder, "README.md"), "utf8") : "";
    if (!items.length || items.length > 25) fail("a pack needs 1 to 25 items");
    items.forEach((item, index) => {
      const where = `item ${index + 1}`;
      only(item, ["kind", "title", "decision", "why", "rejected"], where);
      if (item.kind !== "decision" && item.kind !== "rule") fail(`${where} needs kind "decision" or "rule"`);
      text(item.title, 80, `${where} title`); text(item.decision, 600, `${where} decision`); text(item.why, 600, `${where} why`);
      if (item.rejected !== undefined) text(item.rejected, 600, `${where} rejected`);
      for (const value of [item.title, item.decision, item.why, item.rejected]) {
        if (typeof value === "string" && RISKY.test(value)) fail(`${where} mentions a command, a link or other instructions. A person has to look at this`);
        if (typeof value === "string" && !readme.includes(value.trim())) fail(`${where} isn't the same in README.md`);
      }
    });
  } catch (error) { fail(error.code === "ENOENT" ? "cairn-pack.json is missing" : `can't be read: ${error.message}`); }
  seen += 1; bad += problems.length ? 1 : 0;
  console.log(problems.length ? `FAILED ${folder}\n${[...new Set(problems)].map((line) => `       ${line}`).join("\n")}` : `ok     ${folder}`);
}
for (const entry of fs.readdirSync(root, { withFileTypes: true })) if (entry.isDirectory()) check(entry.name);
console.log(`\n${seen} packs, ${bad} with problems`);
process.exitCode = bad ? 1 : 0;
