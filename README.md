# Flag Branches

**Every pull request gets its own feature flags, tested ON and OFF, on self-hosted Flagsmith.**

Toggle Wars 2026 · **Track 03** Build on Open Source Flagsmith · **Track 04** Flagsmith Agent Skills

**Demo video (2:30): https://youtu.be/VJGC1NauY9I**

[![Watch the Flag Branches demo](docs/images/video-thumbnail.jpg)](https://youtu.be/VJGC1NauY9I)

Built on a real, live site: [creatarc.in](https://www.creatarc.in), the website of CreatARC, a creative and business growth agency founded in Coimbatore. The site gets 200+ visits and 50–100 form submissions every month.

## For judges

| | What the judges look for | Where it is |
|---|---|---|
| **All tracks** | Use of Flagsmith | Self-hosted Flagsmith, feature flags, remote config, environments, CLI v2 and the JavaScript SDK ([How Flagsmith is used](#how-flagsmith-is-used)) |
| | Impact | A real, live site moved off build-time switches: flip a flag and refresh, no redeploy ([What it did on creatarc.in](#what-it-did-on-creatarcin)) |
| | Creativity | A flag branch per pull request: `pr-<n>` cloned from Staging, so one PR's flags never change another PR's preview |
| | Demo video | [2:30 on YouTube](https://youtu.be/VJGC1NauY9I) |
| **Track 03** | Built on self-hosted Flagsmith | Docker Compose plus a bootstrap script, and every GitHub check starts its own throwaway self-hosted Flagsmith ([Track 03](#track-03-built-on-open-source-flagsmith), [The GitHub check](#3-the-github-check)) |
| **Track 04** | Completes the whole job | One prompt: switches found, code wired, tests written, flags created after one approval, PR environment, ON/OFF runs, PR comment, cleanup ([What it did on creatarc.in](#what-it-did-on-creatarcin)) |
| | Token efficiency | ≈ 150 tokens always loaded, ≈ 780 when used; `fb test` prints 80 characters for a full ON/OFF run ([Output tokens by model](#output-tokens-by-model)) |
| | Creative CLI use | `environment clone` per PR, `eval --js` as test fixtures, environment descriptions to mark what fb owns ([Track 04](#track-04-the-flag-branches-agent-skill)) |
| | Safety around production | `fb plan` is a dry run; nothing is created until a person approves that plan's hash; flag states are written only in `pr-<n>`; 4 of 4 unsafe actions refused ([Safety refusals](#4-safety-refusals)) |

## At a glance

| | |
|---|---|
| **Real, live site** | creatarc.in: 200+ visits and 50–100 form submissions a month |
| **Moved to Flagsmith** | 3 switches: 2 build-time env variables, and a WhatsApp number hardcoded in 5 files |
| **New feature behind a flag** | 1, off in Production and on only in its own PR |
| **Prompts / approvals** | 1 prompt and 1 human approval per run |
| **ON/OFF runs** | PR #2: 7 suite runs, 28 passing tests · PR #3: 3 runs, 15 passing tests |
| **GitHub check** | 2 m 19 s (PR #2) and 1 m 56 s (PR #3), including starting a throwaway self-hosted Flagsmith |
| **Changing a switch** | Before: edit the env variable, redeploy, wait for the build. Now: flip it in Flagsmith and refresh |
| **Compact output** | `fb test` prints 80 characters for a full ON/OFF run, where the same three `npm test` runs print about 990 (12× less to read) |
| **Skill footprint** | ≈ 150 tokens always loaded, ≈ 780 when used |
| **Safety refusals** | 4 of 4 unsafe actions refused; Production's served flags identical before and after |

## The problem

1. **A switch change meant a redeploy.** On creatarc.in the For Businesses and For Freelancers sections were switched with build-time env variables (`VITE_FEATURE_FOR_BUSINESSES`, `VITE_FEATURE_FOR_FREELANCERS`). Hiding one meant editing the variable in Vercel, redeploying the whole site and waiting for the build. The WhatsApp number was hardcoded in 5 files.
2. **Moving existing switches to Flagsmith by hand is slow and risky, and nobody tests the OFF path.** A flag doubles the ways the app can run, yet tests usually run once, in whatever state Staging happens to be in. The OFF path breaks the day someone uses the kill switch.
3. **Previews are isolated; flags aren't.** Every PR gets its own preview build, but every preview reads the same Staging flags. When one developer switches a flag off to test their change, everyone else's preview changes too.

## What Flag Branches does

One workflow, two ways in:

- **Move to Flagsmith:** find hardcoded settings and homegrown toggles, decide which to migrate, which to leave in code and which to delete as flag debt.
- **New feature:** put it behind a new flag that defaults to off.

Then, either way:

1. **Wire the code** with `useFlag` / `useConfig`. Today's behaviour is the in-code fallback, so the site is unchanged if Flagsmith is down.
2. **Write tests that follow the flag.** Each test reads the flag's state for the run it is in, so one test checks both ON and OFF.
3. **Create the flags after a human approves** the exact plan (`fb plan` → `fb apply --confirm <hash>`). `fb plan` is a dry run: it lists what would be created and writes nothing.
4. **Give the PR its own environment:** `pr-<n>` is cloned from Staging. Changing flags there affects only that PR.
5. **Run the suite with every flag ON and OFF** against the flag state Flagsmith really serves (`flagsmith eval --js`).
6. **Hand off:** one comment on the PR with the flags, the ON/OFF table and any collision with another open PR.
7. **Clean up:** when the PR closes, `pr-<n>` is deleted, and flags only an unmerged PR used are deleted too. `fb reap` finds leftover `pr-*` environments, as a dry run unless you pass `--apply`.

**Rolling back.** A new feature's flag is off everywhere but its PR, so turning it off in Flagsmith puts the site back to today's behaviour on the next refresh, with no redeploy. If Flagsmith can't be reached, every flag falls back to today's behaviour in code.

```mermaid
flowchart LR
  A["fb check<br/>find switches"] --> B["fb plan"]
  B --> C{"A person<br/>approves"}
  C -- "fb apply --confirm hash" --> D["Flags created<br/>new ones off"]
  D --> E["fb up PR<br/>pr-n cloned from Staging"]
  E --> F["fb test PR<br/>every flag ON and OFF"]
  F --> G["fb report PR<br/>one PR comment"]
  G --> H["fb down PR<br/>pr-n deleted on close"]
```

## How it fits together

```mermaid
flowchart LR
  subgraph dev["Developer machine"]
    A["Coding agent<br/>flag-branches skill"] --> B["fb<br/>scripts/fb.mjs"]
  end
  B -- "Flagsmith CLI v2" --> FS[("Self-hosted Flagsmith<br/>Docker Compose")]
  FS --- P["Production<br/>never written by fb"]
  FS --- S["Staging<br/>base for every PR"]
  FS --- N["pr-n<br/>one per open PR"]
  subgraph gh["GitHub"]
    PR["Pull request"] --> GA["Flag Branches check"]
    GA --> TF[("Throwaway self-hosted<br/>Flagsmith in the runner")]
  end
  B -- "one PR comment" --> PR
  APP["creatarc.in<br/>React + flagsmith SDK"] -- "useFlag / useConfig" --> FS
```

## The life of a pull request

```mermaid
sequenceDiagram
  actor Dev as Developer
  participant Ag as Agent + fb
  participant FS as Self-hosted Flagsmith
  participant GH as GitHub
  Dev->>Ag: one prompt
  Ag->>Ag: find switches, wire useFlag / useConfig, write tests
  Ag->>Dev: fb plan: "creates N features in every environment" + hash
  Dev->>Ag: approve
  Ag->>FS: fb apply --confirm hash (new flags off)
  Ag->>FS: fb up n: clone Staging into pr-n
  loop every flag
    Ag->>FS: ON in pr-n, then eval --js
    Ag->>Ag: npm test against that state
    Ag->>FS: OFF in pr-n, then eval --js
    Ag->>Ag: npm test against that state
  end
  Ag->>GH: open the PR with one ON/OFF comment
  GH->>GH: the check reruns everything on a throwaway Flagsmith
  Dev->>GH: merge or close
  Ag->>FS: fb down n: delete pr-n
```

## What it did on creatarc.in

| | Moving to Flagsmith ([PR #2](https://github.com/Muthuram05/creatarc/pull/2), merged) | New feature ([PR #3](https://github.com/Muthuram05/creatarc/pull/3), draft) |
|---|---|---|
| **Prompt** | One prompt, with no hints about which switches | One prompt describing the feature |
| **Flags** | `for_businesses`, `for_freelancers` (toggles, were build-time env variables) and `whatsapp_number` (remote config, was hardcoded in 5 files) | `post_task_opens_questionnaire` (toggle, off by default): Post a Task opens the business questionnaire instead of scrolling to Contact |
| **Human approvals** | 1 (`fb apply --confirm <hash>`) | 1 |
| **ON/OFF tests** | Baseline plus every flag ON and OFF: ✅ 4 passed each | Baseline plus ON and OFF: ✅ 5 passed each |
| **GitHub check** | Passed in 2 m 19 s, on a throwaway self-hosted Flagsmith | Passed in 1 m 56 s |
| **Code changed** | 18 files, +218 −46 | 7 files, +96 −18 |
| **Agent tool calls** | 91 | 45 |
| **Time** | ≈ 19 min before approval, ≈ 5 min after | ≈ 3 min before approval, ≈ 1 min after |
| **Output tokens** | ≈ 12K in all, ≈ 1K after approval (high effort) | Under 2K in all, ≈ 1K after approval (high effort) |
| **Result** | Merged. Production keeps today's values, so creatarc.in looks the same. With the site on PR #2's flag environment, turning a flag off in Flagsmith hides the section on refresh, with no redeploy. | Off in Production and Staging, on only in `pr-3`. The PR's preview (`npx vite --mode pr-3`) shows the new behaviour. |

We also ran the same workflow on 2–3 other landing-page sites of 5–6 pages each, and token use was in the same range as on creatarc.in.

## Screenshots

From the demo video.

| | |
|---|---|
| ![creatarc.in, the live site](docs/images/live-site.jpg)<br>**A real, live site:** creatarc.in, with 200+ visits and 50–100 form submissions a month | ![The agent stops for approval](docs/images/approval.jpg)<br>**One approval:** the agent stops and asks before it creates any flag |
| ![Every flag tested ON and OFF](docs/images/on-off-results.jpg)<br>**Every flag ON and OFF**, in PR #2's own environment | ![PR #3 check passed](docs/images/pr3-checks.jpg)<br>**The GitHub check on PR #3:** ON ✓ and OFF ✓, all checks passed |
| ![No redeploy](docs/images/flip-no-redeploy.jpg)<br>**No redeploy:** turn `for_businesses` off in Flagsmith, refresh, the section is gone | ![Production OFF, pr-3 ON](docs/images/prod-vs-pr3.jpg)<br>**Off everywhere except its PR:** Production OFF, `pr-3` ON |

## How we tested it

Five layers, from the app's own tests up to the live site. Everything below was run for real; the commands to repeat it are in [Run it yourself](#run-it-yourself).

```mermaid
flowchart TB
  T1["1. App tests that follow the flag"] --> T2["2. ON/OFF matrix in pr-n"]
  T2 --> T3["3. GitHub check on a throwaway Flagsmith"]
  T3 --> T4["4. Safety refusals"]
  T4 --> T5["5. The live site: flip, refresh, no redeploy"]
```

### 1. App tests that follow the flag

`src/App.test.jsx` has one test per flag. Each test reads the flag state of the run it is in (`renderWithFlags` from `src/test/flag-state.jsx`, fed by `flagsmith eval --js`), so the same test checks both paths:

| Test | ON | OFF |
|---|---|---|
| `for_businesses` shows or hides the Business section and its nav link | section and link present | both absent |
| `for_freelancers` shows or hides the Careers section and its nav link | section and link present | both absent |
| `whatsapp_number` drives every WhatsApp link | every link uses the configured number | the in-code fallback number |
| `post_task_opens_questionnaire` controls what Post a Task does (PR #3) | opens the business questionnaire | scrolls to Contact, as today |
| Sections that are not behind a flag always render | ✓ | ✓ |

### 2. The ON/OFF matrix

`fb test <pr>` turns each flag ON in `pr-n`, asks Flagsmith what it really serves (`eval --js`), runs `npm test` against that state, then does the same with the flag OFF. It restores every flag afterwards, even if a run fails, and exits 4 if any run fails.

| PR | Suite runs | Tests passed | Result |
|---|---|---|---|
| #2 (3 flags) | baseline + 3 flags × ON/OFF = 7 | 28 | ✅ all pass |
| #3 (1 flag) | baseline + 1 flag × ON/OFF = 3 | 15 | ✅ all pass |
| #3, rerun for this README | 3 | 15 | ✅ in 16 s, flag restored to ON in `pr-3` |

What the agent reads after a full run is two lines:

```
pr-3 baseline  pass (5 passed)
post_task_opens_questionnaire  ON pass  OFF pass
```

### 3. The GitHub check

On every pull request, `.github/workflows/flag-branches.yml` starts self-hosted Flagsmith with Docker Compose inside the runner, bootstraps it, creates the flags, runs the same ON/OFF matrix and edits one comment on the PR. It needs no account and no secrets. Both PRs passed on the first run: 2 m 19 s for PR #2 and 1 m 56 s for PR #3.

### 4. Safety refusals

We tried to make `fb` do unsafe things against the real self-hosted Flagsmith. Production's served flag state was hashed before and after, and it did not change.

| What we tried | What `fb` said | Exit |
|---|---|---|
| Create flags with a plan hash nobody approved | `refusing: run fb plan, get a human's approval, then pass --confirm cab2d7b7` | 3 |
| Write flags in `pr-900`, an environment fb did not create | `refusing to change "pr-900": fb only writes to pr-<n> environments it created` | 3 |
| Add a PR flag that defaults to on | `a flag added by a PR must default to false` | 2 |
| Pass something that is not a PR number | `pass the pull request number, e.g. fb up 12` | 1 |

`fb` takes a PR number, never an environment name, so there is no way to point it at Production.

### 5. The live site

- **No redeploy:** with the site on PR #2's environment, turning `for_businesses` off in Flagsmith hid the section on refresh. Turning both off hid both, and turning them back on was one click.
- **The new feature:** on PR #3's preview (`pr-3`), Post a Task opens the business questionnaire. Production still scrolls to Contact.
- **Nothing changed for visitors:** after PR #2 merged, creatarc.in looks exactly as before.

## How Flagsmith is used

| Part | How |
|---|---|
| **Self-hosted Flagsmith** | `flagsmith/docker-compose.yml` runs Flagsmith, Postgres and the task processor. `scripts/flagsmith-bootstrap.sh` creates the project, Development / Staging / Production and an Admin API key. |
| **Flagsmith CLI v2** | Every read and write: `environment clone` (the PR environment), `environment update --description` (marks environments fb owns), `feature create` (flags from `flags.json`), `flag update --enable/--disable/--value -e <pr key>` (only in `pr-<n>`), `flag get --jq`, `eval --js` (the exact state the SDK loads, used to drive the tests), `environment delete`, `feature delete`. |
| **Feature flags and remote config** | `for_businesses` and `for_freelancers` (toggles), `whatsapp_number` (remote config) and, for the new feature, `post_task_opens_questionnaire` (toggle). |
| **JavaScript SDK** | `src/flags.jsx` wraps the `flagsmith` SDK: `FlagsProvider`, `useFlag`, `useConfig`. |
| **Environments** | Staging is the base, Production is never written by the tool, and `pr-<n>` exists only while its PR is open. |

## Track 03: built on open-source Flagsmith

- **Runs on self-hosted Flagsmith** (Docker Compose), and on Cloud by changing `FLAGSMITH_API_URL`.
- **GitHub Action** (`.github/workflows/flag-branches.yml`): on every PR it starts a throwaway self-hosted Flagsmith inside the runner, creates the flags, tests each ON and OFF and updates one PR comment. No account or secrets needed.
- **Long-lived mode:** with a long-lived instance (`FB_LONG_LIVED=true` plus the `FB_FLAGSMITH_ENV` secret), creating features waits for a reviewer on the `flagsmith-apply` GitHub environment, and `pr-<n>` is deleted when the PR closes.
- **Reuse it:** copy `skills/flag-branches/`, `.github/`, `flagsmith/` and `scripts/` into a React/Vite repo and run `fb init`.

## Track 04: the `flag-branches` Agent Skill

[`skills/flag-branches/SKILL.md`](skills/flag-branches/SKILL.md) takes a coding agent through the whole job with the Flagsmith CLI, through the `fb` helper in `scripts/fb.mjs`.

| | |
|---|---|
| **Completes the whole job** | From finding hardcoded settings to wiring the code, writing tests, creating flags, the PR environment, ON/OFF runs, the PR comment and cleanup. |
| **Token efficiency** | About 150 tokens are always loaded (name and description) and about 780 when the skill is used. The migration and React guides (about 450 tokens each) load only when needed. `fb` prints a few lines per step instead of raw JSON. The demo runs used ≈ 12k for all 2k after approval in opus 5.5, 13k for all 2.5k after approval in codex astra 6   |
| **Creative CLI use** | `environment clone` makes a flag branch per PR. `eval --js` turns real Flagsmith evaluation into test fixtures. Environment descriptions mark what fb owns. |
| **Safety around production** | Flag states are written only in `pr-<n>` environments fb created, so other environments are refused with exit 3. Creating features needs the hash of the plan the human saw. PR flags must default to off. Unmerged PR flags are deleted only if they are off in Production. Launching in Production stays a human decision. |

Install: copy `skills/flag-branches` into your agent's skills folder. This repo links it at `.claude/skills/flag-branches`.

## Run it yourself

Requirements: Docker, Node 18+, [Flagsmith CLI v2](https://github.com/Flagsmith/flagsmith-cli/releases), and `gh` for PR comments.

```bash
npm install
docker compose -f flagsmith/docker-compose.yml up -d --wait   # Flagsmith at http://localhost:8070
scripts/flagsmith-bootstrap.sh                                # writes flagsmith/.env.local (git-ignored)
npm test                                                      # tests pass with the in-code fallbacks

alias fb="node skills/flag-branches/scripts/fb.mjs"
fb check
fb plan                       # then, after review:  fb apply --confirm <hash>
fb up 7                       # pr-7, cloned from Staging
fb set 7 whatsapp_number=919876543210
fb test 7                     # every flag ON and OFF
fb report 7                   # markdown for the PR
fb down 7                     # delete pr-7
```

Preview a PR's flags locally: `npx vite --mode pr-7` reads `.env.pr-7.local`, which `fb up` writes.

## Repo layout

```
skills/flag-branches/    Agent Skill: SKILL.md, scripts/fb.mjs, references/, assets/react/
.github/                 Flag Branches workflow and the Flagsmith CLI install action
flagsmith/               docker-compose.yml for self-hosted Flagsmith
scripts/                 flagsmith-bootstrap.sh
src/                     the creatarc.in site (React + Vite)
flags.json               the flags this repo uses, with owner and expiry
docs/images/             screenshots from the demo video
```

## Output tokens by model

The same two runs with the `flag-branches` skill on different coding agents: output tokens for the whole run.

| Model | PR #2 (move to Flagsmith) | PR #3 (new feature) | Output-token cost (both PRs) |
| :--- | ---: | ---: | ---: |
| Claude Opus 4.8 | ≈ 15K | ≈ 4K | ≈ $0.48 |
| Claude Opus 5.5 | ≈ 12K | ≈ 2K | ≈ $0.28 |
| Codex Astra 6 | ≈ 13K | ≈ 2.5K | ≈ $0.78 |

Output tokens only, at list prices (Astra priced as GPT-6 Astra, $50 per million). Each turn also re-reads the conversation from the cache, which adds to the real bill.

## With the agent skill vs without

Output tokens for the PR #2 task (move the switches to Flagsmith), with the skill installed and without it.

| Model | With the skill | Without |
| :--- | ---: | ---: |
| Claude Opus 4.8 | ≈ 15K | ≈ 40K |
| Claude Opus 5.5 | ≈ 12K | ≈ 30K |
| Codex Astra 6 | ≈ 13K | ≈ 30K |

## How Flag Branches keeps token use low

1. **Loads little:** about 150 tokens are always loaded; the full skill (about 780 tokens) loads only when it's used.
2. **Fewer turns:** one `fb` command replaces 5–10 Flagsmith CLI calls, and since every turn re-reads the whole conversation, fewer turns saves the most.
3. **Short output:** `fb test` prints about 80 characters for a full ON/OFF run, where the same raw test runs print about 990, and `--json --jq` trims Flagsmith's JSON before the agent reads it.
4. **No exploring:** the agent doesn't have to learn the CLI; `fb` does the safety checks and the ON/OFF test loop, so the agent writes less.

## What is real

- **The site, the PRs and the checks are real and public:** creatarc.in, [PR #2](https://github.com/Muthuram05/creatarc/pull/2) (merged) and [PR #3](https://github.com/Muthuram05/creatarc/pull/3) (open), each with the bot's ON/OFF comment.
- **Flagsmith is really self-hosted:** locally with Docker Compose, and a fresh throwaway instance in every GitHub check.
- **Numbers come from the runs themselves:** times and tokens from the agent session logs, test counts from the PR comments, check times from GitHub Actions.
- **Not done yet:** creatarc.in in production still uses the in-code fallbacks. Pointing it at a hosted Flagsmith is two environment variables.

## Limits

- The code helpers and test helper are for React/Vite. `fb` itself works with any `npm test` suite.
- Collision warnings read open PR diffs through `gh`.
- `fb test` checks each flag's environment-level state, one flag at a time, ON then OFF. Segment and identity overrides, combinations of flags, and multivariate (Experimentation) flags aren't exercised yet.
- The demo runs on self-hosted Flagsmith. Flagsmith Cloud works the same way through `FLAGSMITH_API_URL`.
- creatarc.in in production uses the in-code fallbacks until `VITE_FLAGSMITH_ENVIRONMENT_KEY` and `VITE_FLAGSMITH_API_URL` point it at a hosted Flagsmith.

## License

The Flag Branches tooling is MIT licensed: `skills/flag-branches/`, `.github/`, `flagsmith/`, `scripts/`, `flags.json`, `src/flags.jsx` and `src/test/flag-state.jsx`. The creatarc.in website itself (its code, text and images) is © CreatARC, all rights reserved. See [LICENSE](LICENSE).
