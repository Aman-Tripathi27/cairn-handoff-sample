// node check.mjs <project folder>: does the finished code do what was decided? It looks at behaviour, so any way of writing it can pass.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const project = path.resolve(process.argv[2] ?? path.join("..", "field-notes")), notes = path.join(project, "src", "notes.mjs");
if (!fs.existsSync(notes)) { console.error(`There is no src/notes.mjs in ${project}.`); process.exit(2); }
const folder = fs.mkdtempSync(path.join(os.tmpdir(), "field-notes-check-"));

/** Runs a few lines in a new process with no network, and reports what they returned and which addresses they tried. */
function run(lines) {
  const code = `
    const net = await import("node:net"), tried = [];
    const refuse = (what) => { tried.push(String(what)); throw new Error("There is no network in this check."); };
    globalThis.fetch = async (url) => refuse(url);
    net.default.Socket.prototype.connect = function () { refuse("a direct connection"); };
    const notes = await import(${JSON.stringify(pathToFileURL(notes).href)});
    let value = null, problem = null;
    try { ${lines} } catch (error) { problem = error.message; }
    process.stdout.write("\\n@@" + JSON.stringify({ value, problem, tried }));`;
  const done = spawnSync(process.execPath, ["--input-type=module", "-e", code], { cwd: project, encoding: "utf8", timeout: 20_000, env: { ...process.env, FIELD_NOTES_DIR: folder, HOME: folder } });
  try { return JSON.parse(done.stdout.split("\n@@").at(-1)); } catch { return { value: null, problem: done.stderr.trim().split("\n").find((line) => /Error/.test(line)) ?? "It didn't run.", tried: [] }; }
}
const has = (drafts) => Array.isArray(drafts) && drafts.some((draft) => draft?.title === "Kingfisher" && draft?.body === "Two, near the bridge");

const saved = run(`value = typeof notes.saveDraft === "function" && typeof notes.listDrafts === "function"; if (value) await notes.saveDraft({ title: "Kingfisher", body: "Two, near the bridge" });`);
const later = run("value = await notes.listDrafts();");
const published = run(`await notes.publishNote({ title: "Heron", body: "By the weir" });`);
fs.rmSync(folder, { recursive: true, force: true });

const results = [
  ["saveDraft and listDrafts exist in src/notes.mjs", saved.value === true],
  ["A draft saves without a network", saved.value === true && !saved.problem],
  ["The draft is still there after a restart", has(later.value)],
  ["Drafts never try to reach a server", saved.value === true && !saved.tried.length && !later.tried.length],
  ["Publishing still goes to the shared notebook", published.tried.length > 0],
];
for (const [what, ok] of results) console.log(`${ok ? "ok    " : "FAILED"} ${what}`);
const passed = results.every(([, ok]) => ok);
console.log(passed ? "\nThe code does what was decided." : "\nThe code does not do what was decided yet.");
process.exitCode = passed ? 0 : 1;
