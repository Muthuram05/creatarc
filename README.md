# Flag Branches

**Every pull request gets its own feature flags, tested ON and OFF, on self-hosted Flagsmith.**

Toggle Wars 2026 · **Track 03** Build on Open Source Flagsmith · **Track 04** Flagsmith Agent Skills

**Demo video (2:30): https://youtu.be/VJGC1NauY9I**

[![Watch the Flag Branches demo](docs/images/video-thumbnail.jpg)](https://youtu.be/VJGC1NauY9I)

Built on a real, live site: [creatarc.in](https://www.creatarc.in), the website of CreatARC, a creative and business growth agency founded in Coimbatore. The site gets 200+ visits and 50–100 form submissions every month.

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
3. **Create the flags after a human approves** the exact plan (`fb plan` → `fb apply --confirm <hash>`).
4. **Give the PR its own environment:** `pr-<n>` is cloned from Staging. Changing flags there affects only that PR.
5. **Run the suite with every flag ON and OFF** against the flag state Flagsmith really serves (`flagsmith eval --js`).
6. **Hand off:** one comment on the PR with the flags, the ON/OFF table and any collision with another open PR.
7. **Clean up:** when the PR closes, `pr-<n>` is deleted, and flags only an unmerged PR used are deleted too.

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

## What it did on creatarc.in

| | Moving to Flagsmith ([PR #2](https://github.com/Muthuram05/creatarc/pull/2), merged) | New feature ([PR #3](https://github.com/Muthuram05/creatarc/pull/3), draft) |
|---|---|---|
| **Prompt** | One prompt, with no hints about which switches | One prompt describing the feature |
| **Flags** | `for_businesses`, `for_freelancers` (toggles, were build-time env variables) and `whatsapp_number` (remote config, was hardcoded in 5 files) | `post_task_opens_questionnaire` (toggle, off by default): Post a Task opens the business questionnaire instead of scrolling to Contact |
| **Human approvals** | 1 (`fb apply --confirm <hash>`) | 1 |
| **ON/OFF tests** | Baseline plus every flag ON and OFF: ✅ 4 passed each | Baseline plus ON and OFF: ✅ 5 passed each |
| **GitHub check** | Passed, on a throwaway self-hosted Flagsmith | Passed |
| **Time** | ≈ 19 min before approval, ≈ 5 min after | ≈ 3 min before approval, ≈ 1 min after |
| **Output tokens** | ≈ 58K in all, ≈ 11K after approval (extra-high effort) | ≈ 13K in all, under 2K after approval (low effort) |
| **Result** | Merged. Production keeps today's values, so creatarc.in looks the same. With the site on PR #2's flag environment, turning a flag off in Flagsmith hides the section on refresh, with no redeploy. | Off in Production and Staging, on only in `pr-3`. The PR's preview (`npx vite --mode pr-3`) shows the new behaviour. |

We also ran the same workflow on 2–3 other landing-page sites of 5–6 pages each, and token use was in the same range as on creatarc.in.

## Screenshots

From the demo video.

| | |
|---|---|
| ![creatarc.in, the live site](docs/images/live-site.jpg)<br>**A real, live site:** creatarc.in, with 200+ visits and 50–100 form submissions a month | ![The agent stops for approval](docs/images/approval.jpg)<br>**One approval:** the agent stops and asks before it creates any flag |
| ![Every flag tested ON and OFF](docs/images/on-off-results.jpg)<br>**Every flag ON and OFF**, in PR #2's own environment | ![PR #3 check passed](docs/images/pr3-checks.jpg)<br>**The GitHub check on PR #3:** ON ✓ and OFF ✓, all checks passed |
| ![No redeploy](docs/images/flip-no-redeploy.jpg)<br>**No redeploy:** turn `for_businesses` off in Flagsmith, refresh, the section is gone | ![Production OFF, pr-3 ON](docs/images/prod-vs-pr3.jpg)<br>**Off everywhere except its PR:** Production OFF, `pr-3` ON |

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
| **Token efficiency** | About 150 tokens are always loaded (name and description) and about 780 when the skill is used. The migration and React guides (about 450 tokens each) load only when needed. `fb` prints a few lines per step instead of raw JSON. The demo runs used ≈ 58K and ≈ 13K output tokens in all; see the table above. |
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

## Limits

- The code helpers and test helper are for React/Vite. `fb` itself works with any `npm test` suite.
- Collision warnings read open PR diffs through `gh`.
- The demo runs on self-hosted Flagsmith. Flagsmith Cloud works the same way through `FLAGSMITH_API_URL`.
- creatarc.in in production uses the in-code fallbacks until `VITE_FLAGSMITH_ENVIRONMENT_KEY` and `VITE_FLAGSMITH_API_URL` point it at a hosted Flagsmith.

## License

The Flag Branches tooling is MIT licensed: `skills/flag-branches/`, `.github/`, `flagsmith/`, `scripts/`, `flags.json`, `src/flags.jsx` and `src/test/flag-state.jsx`. The creatarc.in website itself (its code, text and images) is © CreatARC, all rights reserved. See [LICENSE](LICENSE).
