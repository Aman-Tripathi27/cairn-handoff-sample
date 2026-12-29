import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { listSettings, publishNote, saveSetting } from "../src/notes.mjs";

test("settings stay on this device", async (t) => {
  const folder = await mkdtemp(path.join(os.tmpdir(), "field-notes-"));
  process.env.FIELD_NOTES_DIR = folder;
  t.after(() => rm(folder, { recursive: true, force: true }));
  await saveSetting("font size", 16);
  assert.deepEqual(await listSettings(), [{ name: "font size", value: 16 }]);
});

test("a published note goes to the shared notebook", async (t) => {
  const real = globalThis.fetch, sent = [];
  t.after(() => { globalThis.fetch = real; });
  globalThis.fetch = async (url, options) => { sent.push([url, JSON.parse(options.body).title]); return new Response("{}"); };
  await publishNote({ title: " Heron ", body: "By the weir" });
  assert.deepEqual(sent, [["https://notebook.example.invalid/notes", "Heron"]]);
});

test("a note needs a title", () => { assert.throws(() => publishNote({ title: " " }), /title/); });
