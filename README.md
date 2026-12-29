# Cairn handoff sample

Settle a decision with one coding agent. Then ask a different agent for a change that depends on it, in a new chat, without repeating yourself.

This repo has a small made-up app to try that on, called Field Notes. It has two places to save things: a folder on the device and a shared notebook on a server. Someone has to decide where drafts go, and the code doesn't say.

[See one recorded example, step by step](https://cairnforcode.site/demo)

## Read it now

You don't need Cairn, an account or an agent for this part. In about five minutes you can read:

1. [`app/src/notes.mjs`](app/src/notes.mjs), the code an agent starts from.
2. [`walkthrough/README.md`](walkthrough/README.md), the two prompts and what should happen after each one.
3. [`check.mjs`](check.mjs), which decides whether the finished code does what was decided.
4. [`packs/`](packs), three short examples of decisions and rules.

## Run it without Cairn

You need Node 20 or newer, and Git. Nothing else is installed. To get your own copy, sign in to GitHub and choose **Use this template**. Or clone this repo, which needs no account:

```bash
git clone https://github.com/Aman-Tripathi27/cairn-handoff-sample
```

Then run this inside it:

```bash
node start.mjs ../field-notes
```

This makes a separate project next to this repo. It leaves out the walkthrough and the check, so an agent can't find the answer in a file.

```bash
node check.mjs ../field-notes
```

The check should fail now, because nobody has added drafts yet. Give the second prompt from the walkthrough to any coding agent and run the check again. That shows you what an agent does when nobody told it where drafts belong.

## Run the whole handoff

For this you need:

- **A Mac with macOS 26.**
- **An activated copy of [Cairn for Code](https://cairnforcode.site/demo).** Cairn isn't out yet and has no public download. This repo doesn't include it or give access to it. You can join the waitlist on that page.
- **Two coding agents connected to Cairn.** Choose **Connect agent** on Cairn's Home. The walkthrough uses Claude Code and Codex, with your own accounts for both. Cairn also connects to Gemini CLI, Grok Build, Devin Desktop, VS Code with Copilot, OpenCode and Antigravity, but this walkthrough hasn't been tested with those.

Then:

1. Open `../field-notes` in your first agent and settle the decision. The words are in [walkthrough/README.md](walkthrough/README.md).
2. Open Cairn, go to **Review**, read the card and its quote, and accept it if it's right.
3. Open the same folder in your second agent, in a new chat, and ask for the change.
4. Run the check again and see whether the result does what you decided.

## Rule packs

[`packs/`](packs) holds example decisions and rules that could fit other projects too. They're text to read and reuse. Cairn can't open the pack files yet, so take what fits and say it to your agent in your own words.

Want to add one? Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is [MIT](LICENSE). The packs are [CC0](packs/LICENSE), so you can reuse them without asking.
