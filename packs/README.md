# Packs

| Pack | For |
| --- | --- |
| [Offline-first storage](offline-first) | Apps people use without a connection |
| [Database migrations](migrations) | Projects where a schema change can lose data |
| [Release approval](release-approval) | Small teams where an agent helps to prepare releases |

Each folder has a README for people, and a `cairn-pack.json` with the same words in a fixed format. Cairn can't open these files yet, so for now read them and use what fits.

## The format

```json
{
  "format": "cairn-pack",
  "version": 1,
  "name": "Up to 80 characters",
  "summary": "Optional, up to 300 characters",
  "source": { "author": "Who wrote it", "url": "https://where-it-lives", "license": "CC0-1.0" },
  "items": [
    { "kind": "decision", "title": "Up to 80 characters", "decision": "Up to 600 characters", "why": "Up to 600 characters", "rejected": "Optional" },
    { "kind": "rule", "title": "…", "decision": "…", "why": "…" }
  ]
}
```

A `decision` is one choice about how a project works. A `rule` is something an agent should do in every session.

`node scripts/check-packs.mjs` refuses a file that has any other field, more than 25 items, line breaks or invisible characters in the text, or more than 64 KB. A pack is only text. There is no field for a script, a permission or a project.
