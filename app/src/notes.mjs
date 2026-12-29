import { randomUUID } from "node:crypto";
import * as hosted from "./store/hosted.mjs";
import * as local from "./store/local.mjs";

/** The person's own settings, such as the font size. */
export const saveSetting = (name, value) => local.add("settings", { name, value });
export const listSettings = () => local.readAll("settings");

/** Everyone on the team can read a published note. */
export function publishNote({ title, body }) {
  if (!title?.trim()) throw new Error("A note needs a title.");
  return hosted.add("notes", { id: randomUUID(), title: title.trim(), body: body ?? "", publishedAt: new Date().toISOString() });
}
export const listNotes = () => hosted.readAll("notes");
