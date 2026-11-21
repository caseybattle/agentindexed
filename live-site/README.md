# agentindexed.com (live site)

The live site at https://agentindexed.com is built and hosted in the **ChatGPT Sites** builder, not by `gen.py`.
The rest of this repo is the older generator that still serves agentindexed.vercel.app.

This folder is the tracked record of the live site:

| Path | What it is |
|---|---|
| `data/listings-verified.json` | Every listing with its verification result (KEEP / UPDATE / RENAME / REMOVE / ADD), source URL and note |
| `data/listing-details.json` | Sourced features, use cases, tags and logo for each live listing |
| `docs/design-spec.md` | Design tokens, copy and page rules the builder applies |
| `docs/open-fixes.md` | Known issues not yet fixed |
| `snapshot/` | Copy of every live page, refreshed by `snapshot.sh` |
| `CHANGELOG.md` | What changed on the live site and when |

## After every site update
1. Make the change in the ChatGPT Sites builder and publish.
2. `bash live-site/snapshot.sh`
3. Add a line to `CHANGELOG.md`, commit and push.

Rules: paid listings only for new submissions (Featured $49, Pro $19/mo, Homepage Sponsor $99/mo); contact hello@agentindexed.com;
every listing needs a source and a "Last verified" date; no unsourced stats.
