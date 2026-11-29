---
name: flag-branches
description: Put code behind Flagsmith flags and prove it works with each flag ON and OFF, in the pull request's own Flagsmith environment, using the Flagsmith CLI. Use to move hardcoded settings or homegrown toggles to Flagsmith, put a new feature behind a flag, or test, hand off or clean up a PR's flags.
license: MIT
compatibility: Flagsmith CLI v2 (Cloud or self-hosted), Node 18+, a React/Vite app with `npm test`, gh for PR comments.
metadata:
  author: muthuram05
  version: "1.0"
allowed-tools: Bash(node:*) Bash(npm:*) Bash(git:*) Bash(gh:*) Read Edit Write
---

# Flag Branches

`fb` = `node <this skill dir>/scripts/fb.mjs`, run from the repo root. Its output is already compact: don't call the Flagsmith API or print raw JSON yourself.

## Rules
- Flag states change only in the PR's `pr-<n>` environment, through `fb`. Never change Staging or Production flags.
- A request is not an approval. `fb apply` creates features in every environment: show `fb plan`, ask, and pass `--confirm <hash>` only after a yes in a later message.
- Every flag's in-code fallback is today's behaviour, so the app is unchanged if Flagsmith is down. A flag added by a PR defaults to off.

## 1. Preflight
`fb check`. Missing flags.json: `fb init`, then `npm install flagsmith` if told. Fix any MISSING or manifest problem before going on.

## 2. Agree the flags (wait for yes)
- Moving to Flagsmith: follow `references/migrate.md`. Show one table: name, type, current value, where it lives, and migrate / leave in code / delete.
- New feature: one toggle named for the behaviour, `"pr": <n>`, `"default": false`.
Then write `flags.json` (schema in `references/migrate.md`).

## 3. Wire the code and write the tests
Read `references/react.md`. Replace each hardcoded value with `useConfig`, gate each behaviour with `useFlag`, and wrap the app in `<FlagsProvider>`. For every flag, add a test whose expectation follows the flag's state in that run (`isOn` / `configValue`). `npm test` must pass with the fallbacks.

## 4. Create the flags (approval)
`fb plan` → show it → yes → `fb apply --confirm <hash>`.

## 5. PR environment and the ON/OFF run
Commit on a branch and open a draft PR (`gh pr create --draft --fill`); `<pr>` is its number.
`fb up <pr>` clones Staging into `pr-<pr>` and turns on the PR's flags. Give config flags a test value: `fb set <pr> name=value`.
`fb test <pr>` runs the suite with each flag ON and OFF. On FAIL, read only the `.log` it names, fix, rerun.

## 6. Hand off
`fb collide <pr>`, then `fb report <pr> | gh pr comment <pr> --body-file -` (no PR: show the report). Tell the human what changed, the ON/OFF table, any collision, and that Production is unchanged: launching a flag there is their decision.

## 7. Clean up
Merged: `fb down <pr> --merged`. Closed unmerged: `fb down <pr>` (also deletes its new flags if off in Production). Leftovers: `fb reap`, and `fb reap --apply` after a yes.

## Troubleshooting
`refusing ... pr-<n>`: by design, fb never writes elsewhere. `not in Flagsmith yet`: run step 4. Self-hosted: credentials load from `flagsmith/.env.local`.
