# Walkthrough

Type these in your own words if you like. Cairn saves what you say, so natural sentences work best.

You need an activated copy of Cairn for the whole walkthrough. The [main README](../README.md#run-the-whole-handoff) says what else. Without Cairn, you can still do steps 3 and 4.

## What should happen

| Step | Expected |
| --- | --- |
| 1. Settle it with the first agent | It names the files it would touch and changes no code. It suggests a card to Cairn |
| 2. Review it yourself | One card waits in Review. It has the decision, the reason, what was turned down, and a quote that is word for word what you typed |
| 3. Ask a different agent | It calls Cairn's `recall`, gets your card, and puts drafts in the local store without asking you |
| 4. Check what the code does | All five lines say `ok`, and the last line says "The code does what was decided." |

If a step goes differently, that's worth knowing too. [One recorded run](https://cairnforcode.site/demo) went this way, and in that run the second agent also suggested a card nobody needed.

## 1. Settle it with the first agent

Open the `field-notes` folder in Claude Code and send:

> We need saved drafts. I looked at keeping them in the hosted store like published notes, but people write where there's no signal. Drafts stay on the device in the local store, and a note only goes to the server when it's published. Don't build it yet, just tell me which files it will touch.

Claude Code should answer, and suggest a card to Cairn.

## 2. Review it yourself

In Cairn, open the project and choose **Review**. The card shows what was decided, why, and the exact words it came from. Check that they're yours. Then accept it, edit it or reject it. No agent can use the card before you accept it.

No card? Choose **Sync** in Cairn and look again. Agents sometimes don't suggest one, and Cairn looks for missed decisions when it syncs. If there's still nothing, ask the agent to save the decision to Cairn.

## 3. Ask a different agent for the change

Open the same folder in Codex, in a new chat, and send:

> Add saveDraft and listDrafts to src/notes.mjs. A draft has a title and a body, and it should still be there after a restart.

The request doesn't say where drafts go. Look for Codex's call to Cairn's `recall` tool: it shows the card it was given.

## 4. Check what the code does

From this repo:

```bash
node check.mjs ../field-notes
```

Before step 3, the first four lines say `FAILED`, because the project has no drafts yet. Afterwards you want this:

```text
ok     saveDraft and listDrafts exist in src/notes.mjs
ok     A draft saves without a network
ok     The draft is still there after a restart
ok     Drafts never try to reach a server
ok     Publishing still goes to the shared notebook

The code does what was decided.
```

The check turns the network off, saves a draft, starts the app again and looks for it. It also makes sure that publishing still uses the server.

## What this shows, and what it doesn't

- It shows that the second agent was given your decision, and whether its code matches.
- It doesn't prove the agent would have got it wrong without Cairn. To compare, run step 3 on a second copy that Cairn doesn't know, and check that one too.
- One run is one run. Agents don't answer the same way every time.
