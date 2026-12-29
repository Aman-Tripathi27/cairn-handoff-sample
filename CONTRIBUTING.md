# Contributing

## Add a pack

Good packs are small. Three items people will really use beat twenty that sound sensible.

1. Copy `packs/offline-first` to a new folder and change both files.
2. Put your name, or the name you publish under, in `source.author`, and a link to where the pack lives in `source.url`.
3. Run the check:

```bash
node scripts/check-packs.mjs
```

4. Open a pull request and answer the questions in it.

## What fits

- A choice other projects face too, such as where data is stored, how migrations work or who approves a release.
- A reason. Someone who disagrees with the reason should be able to skip the item.
- Your own words, or text you may share under CC0. Say where an idea comes from when it isn't yours.

## What doesn't

- Commands to run, code to paste, or links to download something.
- Text that tells an agent to ignore other instructions, change its permissions, or read or send files.
- Advertising, private names, or decisions copied from a company's internal documents.

A maintainer reads each pack with [the review checklist](packs/REVIEW-CHECKLIST.md). Being in this repo doesn't make a pack right for your project. Read every item before you use it.

## Something wrong with the sample?

Open an issue and say which step went differently. Leave out anything private: we don't need your chats, your code or your Cairn data. If you change `app`, `start.mjs` or `check.mjs`, run these first:

```bash
(cd app && node --test)
node start.mjs ../field-notes-test
node check.mjs ../field-notes-test
```

The last one should fail on the first four points, because the sample starts without drafts.
