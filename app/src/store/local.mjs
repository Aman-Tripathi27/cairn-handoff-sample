import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

/** Records in JSON files on this device. FIELD_NOTES_DIR moves the folder, which the tests use. */
const folder = () => process.env.FIELD_NOTES_DIR ?? path.join(os.homedir(), ".field-notes");

export async function readAll(collection) {
  try {
    return JSON.parse(await readFile(path.join(folder(), `${collection}.json`), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function add(collection, record) {
  const records = [...await readAll(collection), record];
  await mkdir(folder(), { recursive: true });
  await writeFile(path.join(folder(), `${collection}.json`), JSON.stringify(records, null, 2));
  return record;
}
