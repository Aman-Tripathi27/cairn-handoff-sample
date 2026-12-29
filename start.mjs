// node start.mjs <new folder>: copies only the project, so an agent working in it can't read the walkthrough or the check.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), target = path.resolve(process.argv[2] ?? path.join(here, "..", "field-notes"));
if (target === here || target.startsWith(here + path.sep)) { console.error("Choose a folder outside this repository, for example ../field-notes"); process.exit(1); }
if (fs.existsSync(target)) { console.error(`${target} already exists. Choose a new folder.`); process.exit(1); }
fs.cpSync(path.join(here, "app"), target, { recursive: true });
const git = (...args) => execFileSync("git", ["-c", "user.name=Field Notes", "-c", "user.email=sample@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", ...args], { cwd: target, stdio: "ignore" });
git("init", "-b", "main"); git("add", "."); git("commit", "-m", "Start Field Notes");
console.log(`Field Notes is ready in ${target}\nOpen that folder in your first coding agent. The prompts are in walkthrough/README.md.`);
