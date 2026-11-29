#!/usr/bin/env node
// fb — Flag Branches. Gives every pull request its own Flagsmith environment,
// tests each flag ON and OFF against it, reports on the PR and cleans up.
// Every Flagsmith read and write goes through the Flagsmith CLI (v2).
//
//   fb init                     add flags.json, the React flag hooks and test helper
//   fb check                    preflight: CLI, project, environments, manifest, expired flags
//   fb plan                     what `apply` would create in Flagsmith (prints PLAN <hash>)
//   fb apply --confirm <hash>   create the planned features (project-wide, safe defaults)
//   fb up <pr>                  clone the base environment into pr-<n>, turn on the PR's flags
//   fb set <pr> name=value...   set a value (or name=on / name=off) in pr-<n> only
//   fb test <pr> [flag...]      run the test suite with each flag ON and OFF in pr-<n>
//   fb collide <pr>             other open PRs that touch the same flags
//   fb report <pr>              markdown summary for the pull request
//   fb down <pr> [--merged]     delete pr-<n> (and, if not merged, the PR's new flags)
//   fb reap [--apply]           find pr-* environments whose PR is closed (dry run by default)
//
// Safety: fb writes flag states ONLY in environments named pr-<n> that it created
// (description contains "flag-branches"). It never changes Staging or Production
// flag states. Creating a feature is project-wide, so `apply` needs the plan hash.

import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const ROOT = process.cwd()
const SKILL_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const MANIFEST = path.join(ROOT, 'flags.json')
const MARK = 'flag-branches'
const NAME_RE = /^[a-z][a-z0-9_]{2,49}$/
const today = () => new Date().toISOString().slice(0, 10)

loadEnvFile(process.env.FB_ENV_FILE || path.join(ROOT, 'flagsmith/.env.local'))

const [cmd, ...rest] = process.argv.slice(2)
const args = rest.filter((a) => !a.startsWith('--'))
const opt = (k) => {
  const i = rest.indexOf(`--${k}`)
  if (i < 0) return undefined
  const v = rest[i + 1]
  return v && !v.startsWith('--') ? v : true
}

// ---------- helpers ----------

function loadEnvFile(file) {
  if (!fs.existsSync(file)) return
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2]
  }
}

function fail(msg, code = 1) {
  const e = new Error(msg)
  e.code = code
  throw e
}

// Run the Flagsmith CLI. With `jq`, returns the parsed result.
function cli(argv, { jq, env, allowFail = false } = {}) {
  const full = [...argv, '--no-input']
  if (jq) full.push('--jq', jq)
  let r
  for (let attempt = 1; attempt <= 3; attempt++) {
    r = spawnSync('flagsmith', full, { encoding: 'utf8', env: { ...process.env, ...env } })
    if (r.status === 0 || !/timeout|connection refused|EOF|502|503/i.test(r.stderr || '')) break
    spawnSync('sleep', [String(attempt * 2)]) // transient server hiccup: retry
  }
  if (r.error) fail(`cannot run the Flagsmith CLI (${r.error.code}); install it and log in`)
  if (r.status !== 0) {
    if (allowFail) return null
    fail(`flagsmith ${argv.slice(0, 3).join(' ')}: ${(r.stderr || r.stdout).trim().split('\n')[0]}`)
  }
  const out = r.stdout.trim()
  if (!jq) return out
  try {
    return JSON.parse(out)
  } catch {
    return out
  }
}

function manifest() {
  if (!fs.existsSync(MANIFEST)) fail('no flags.json here: run `fb init` first')
  const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
  m.base ||= 'Staging'
  m.production ||= 'Production'
  m.test ||= 'npm test --silent'
  m.flags ||= []
  return m
}

function validate(m) {
  const problems = []
  const seen = new Set()
  for (const f of m.flags) {
    const at = `flag "${f.name}"`
    if (!NAME_RE.test(f.name || '')) problems.push(`${at}: name must be snake_case, 3-50 chars`)
    if (seen.has(f.name)) problems.push(`${at}: listed twice`)
    seen.add(f.name)
    if (!['toggle', 'config'].includes(f.type)) problems.push(`${at}: type must be "toggle" or "config"`)
    if (!f.owner) problems.push(`${at}: needs an owner`)
    if (!(f.expires === 'never' || /^\d{4}-\d{2}-\d{2}$/.test(f.expires || ''))) problems.push(`${at}: expires must be YYYY-MM-DD or "never"`)
    if (f.type === 'toggle' && typeof f.default !== 'boolean') problems.push(`${at}: toggle needs "default": true|false`)
    if (f.type === 'config' && (typeof f.value !== 'string' || f.value === '')) problems.push(`${at}: config needs a non-empty string "value"`)
    if (f.pr !== undefined && f.type === 'toggle' && f.default !== false) problems.push(`${at}: a flag added by a PR must default to false`)
  }
  return problems
}

const environments = () => cli(['environment', 'list', '--json'], { jq: '[.[] | {name, key: .api_key, description}]' })

function env(name, { required = true } = {}) {
  const e = environments().find((x) => x.name === name)
  if (!e && required) fail(`environment "${name}" not found in this project`)
  return e
}

const prName = (pr) => {
  if (!/^\d+$/.test(String(pr || ''))) fail('pass the pull request number, e.g. `fb up 12`')
  return `pr-${pr}`
}

// The only gate for flag writes: a pr-<n> environment that fb created.
function guard(e) {
  if (!/^pr-\d+$/.test(e.name) || !(e.description || '').includes(MARK)) {
    fail(`refusing to change "${e.name}": fb only writes to pr-<n> environments it created`, 3)
  }
}

const flagState = (key, name) => cli(['flag', 'get', name, '-e', key, '--json'], { jq: '{enabled, value}', allowFail: true })

function setFlag(e, name, enabled) {
  guard(e)
  cli(['flag', 'update', name, enabled ? '--enable' : '--disable', '-e', e.key, '--yes'])
}

const fbDir = (pr) => {
  const d = path.join(ROOT, '.fb', prName(pr))
  fs.mkdirSync(d, { recursive: true })
  return d
}

function planLines(m) {
  const existing = new Set(cli(['feature', 'list', '--json'], { jq: '[.[].name]' }) || [])
  const create = m.flags
    .filter((f) => !existing.has(f.name))
    .map((f) => (f.type === 'config' ? `+ ${f.name} config value=${JSON.stringify(f.value)} on` : `+ ${f.name} toggle ${f.default ? 'on' : 'off'}`))
  const untracked = [...existing].filter((n) => !m.flags.some((f) => f.name === n))
  return { create, untracked }
}

const hash = (lines) => crypto.createHash('sha256').update(lines.join('\n')).digest('hex').slice(0, 8)

// ---------- commands ----------

async function init() {
  const copy = (from, to) => {
    const dest = path.join(ROOT, to)
    if (fs.existsSync(dest)) return console.log(`= ${to} exists`)
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(path.join(SKILL_DIR, 'assets', from), dest)
    console.log(`+ ${to}`)
  }
  if (!fs.existsSync(MANIFEST)) {
    fs.writeFileSync(MANIFEST, JSON.stringify({ base: 'Staging', production: 'Production', test: 'npm test --silent', flags: [] }, null, 2) + '\n')
    console.log('+ flags.json')
  } else console.log('= flags.json exists')
  copy('react/flags.jsx', 'src/flags.jsx')
  copy('react/flag-state.jsx', 'src/test/flag-state.jsx')
  const gi = path.join(ROOT, '.gitignore')
  const lines = fs.existsSync(gi) ? fs.readFileSync(gi, 'utf8') : ''
  const add = ['.fb/', '.env.pr-*.local'].filter((l) => !lines.split('\n').includes(l))
  if (add.length) {
    fs.appendFileSync(gi, (lines.endsWith('\n') || !lines ? '' : '\n') + add.join('\n') + '\n')
    console.log(`+ .gitignore: ${add.join(' ')}`)
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  if (!pkg.dependencies?.flagsmith) console.log('next: npm install flagsmith')
}

async function check() {
  const m = manifest()
  const st = cli(['auth', 'status', '--json'], { jq: '.', allowFail: true })
  if (!st) fail('Flagsmith CLI is not authenticated for this instance (see flagsmith/.env.local or `flagsmith login`)')
  console.log(`instance ${process.env.FLAGSMITH_API_URL || 'https://api.flagsmith.com'}`)
  const envs = environments()
  for (const n of [m.base, m.production]) console.log(`${envs.some((e) => e.name === n) ? 'ok' : 'MISSING'} environment ${n}`)
  const prs = envs.filter((e) => /^pr-\d+$/.test(e.name)).map((e) => e.name)
  console.log(`pr environments: ${prs.length ? prs.join(', ') : 'none'}`)
  const problems = validate(m)
  console.log(problems.length ? `manifest: ${problems.length} problem(s)\n  ${problems.join('\n  ')}` : `manifest: ${m.flags.length} flag(s) ok`)
  const expired = m.flags.filter((f) => f.expires !== 'never' && f.expires < today())
  if (expired.length) console.log(`expired (flag debt): ${expired.map((f) => `${f.name} (owner ${f.owner}, ${f.expires})`).join(', ')}`)
  if (problems.length) process.exit(2)
}

async function plan() {
  const m = manifest()
  const problems = validate(m)
  if (problems.length) fail(`fix flags.json first:\n  ${problems.join('\n  ')}`, 2)
  const { create, untracked } = planLines(m)
  if (!create.length) console.log('nothing to create: every flag in flags.json exists in Flagsmith')
  else console.log(`creates ${create.length} feature(s) in EVERY environment, including ${m.production}:\n${create.join('\n')}`)
  if (untracked.length) console.log(`in Flagsmith but not in flags.json: ${untracked.join(', ')}`)
  if (create.length) console.log(`PLAN ${hash(create)}  (after a human approves: fb apply --confirm ${hash(create)})`)
}

async function apply() {
  const m = manifest()
  const problems = validate(m)
  if (problems.length) fail(`fix flags.json first:\n  ${problems.join('\n  ')}`, 2)
  const { create } = planLines(m)
  if (!create.length) return console.log('nothing to create')
  const want = hash(create)
  if (opt('confirm') !== want) fail(`refusing: run \`fb plan\`, get a human's approval, then pass --confirm ${want}`, 3)
  for (const f of m.flags.filter((x) => create.some((l) => l.startsWith(`+ ${x.name} `)))) {
    const desc = `${f.why || ''} [owner ${f.owner}; expires ${f.expires}; managed by flags.json]`.trim()
    const a = ['feature', 'create', f.name, '--description', desc]
    if (f.type === 'config') a.push('--value', f.value, '--enabled')
    else if (f.default) a.push('--enabled')
    cli(a)
    console.log(`created ${f.name}`)
  }
}

async function up() {
  const m = manifest()
  const name = prName(args[0])
  let e = env(name, { required: false })
  if (!e) {
    const base = env(m.base)
    cli(['environment', 'clone', base.name, name, '--json'], { jq: '.api_key' })
    cli(['environment', 'update', name, '--description', `${MARK}: preview flags for PR #${args[0]} (cloned from ${base.name} on ${today()})`])
    e = env(name)
    console.log(`created ${name} from ${base.name}`)
  } else {
    guard(e)
    console.log(`${name} exists`)
  }
  const on = m.flags.filter((f) => String(f.pr) === String(args[0])).map((f) => f.name)
  const extraOn = typeof opt('on') === 'string' ? opt('on').split(',') : []
  const extraOff = typeof opt('off') === 'string' ? opt('off').split(',') : []
  for (const n of [...on, ...extraOn]) setFlag(e, n, true)
  for (const n of extraOff) setFlag(e, n, false)
  const api = `${(process.env.FLAGSMITH_SDK_API_URL || process.env.FLAGSMITH_API_URL || 'https://edge.api.flagsmith.com').replace(/\/$/, '')}/api/v1/`
  fs.writeFileSync(path.join(ROOT, `.env.${name}.local`), `VITE_FLAGSMITH_ENVIRONMENT_KEY=${e.key}\nVITE_FLAGSMITH_API_URL=${api}\n`)
  console.log(`on in ${name}: ${[...on, ...extraOn].join(', ') || 'none (same as ' + m.base + ')'}${extraOff.length ? `; off: ${extraOff.join(', ')}` : ''}`)
  console.log(`preview: npx vite --mode ${name}   (uses .env.${name}.local)`)
}

async function set() {
  const name = prName(args[0])
  const e = env(name)
  guard(e)
  const pairs = args.slice(1)
  if (!pairs.length) fail('usage: fb set <pr> name=value [name=on|off]...')
  for (const p of pairs) {
    const i = p.indexOf('=')
    if (i < 1) fail(`expected name=value, got "${p}"`)
    const [flag, value] = [p.slice(0, i), p.slice(i + 1)]
    if (value === 'on' || value === 'off') setFlag(e, flag, value === 'on')
    else {
      guard(e)
      cli(['flag', 'update', flag, '--value', value, '--type', 'string', '--enable', '-e', e.key, '--yes'])
    }
    console.log(`${name}: ${flag} = ${value}`)
  }
}

function runTests(m, stateFile, flag, enabled, log) {
  const r = spawnSync(m.test, {
    shell: true,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0', FB_FLAG_STATE: stateFile, FB_FLAG: flag || '', FB_FLAG_ENABLED: enabled === undefined ? '' : enabled ? '1' : '0', CI: '1' },
  })
  const out = `${r.stdout}\n${r.stderr}`.replace(/\x1b\[[0-9;]*m/g, '')
  fs.writeFileSync(log, out)
  const count = (re) => Number((out.match(re) || [])[1] || 0)
  return { pass: r.status === 0, passed: count(/Tests\s+(?:\d+ failed \| )?(\d+) passed/), failed: count(/Tests\s+(\d+) failed/) }
}

async function test() {
  const m = manifest()
  const pr = args[0]
  const name = prName(pr)
  const e = env(name)
  guard(e)
  const dir = fbDir(pr)
  const wanted = args.slice(1)
  let targets = wanted.length ? m.flags.filter((f) => wanted.includes(f.name)) : m.flags.filter((f) => String(f.pr) === String(pr))
  if (!targets.length) targets = m.flags
  const exportState = (file) => fs.writeFileSync(file, cli(['eval', '--js', '-e', e.key]))
  const results = { pr: Number(pr), env: name, at: new Date().toISOString(), runs: [] }

  const baseFile = path.join(dir, 'baseline.json')
  exportState(baseFile)
  const base = runTests(m, baseFile, '', undefined, path.join(dir, 'baseline.log'))
  results.runs.push({ flag: null, state: 'as is', ...base })
  console.log(`${name} baseline  ${base.pass ? 'pass' : 'FAIL'} (${base.passed} passed${base.failed ? `, ${base.failed} failed` : ''})`)

  for (const f of targets) {
    const before = flagState(e.key, f.name)
    if (!before) {
      console.log(`${f.name}: not in Flagsmith yet (run fb plan / fb apply)`)
      continue
    }
    const line = [f.name.padEnd(22)]
    try {
      for (const enabled of [true, false]) {
        setFlag(e, f.name, enabled)
        const tag = enabled ? 'on' : 'off'
        const file = path.join(dir, `${f.name}.${tag}.json`)
        exportState(file)
        const r = runTests(m, file, f.name, enabled, path.join(dir, `${f.name}.${tag}.log`))
        results.runs.push({ flag: f.name, state: tag.toUpperCase(), ...r })
        line.push(`${tag.toUpperCase()} ${r.pass ? 'pass' : `FAIL (${r.failed} failed, see .fb/${name}/${f.name}.${tag}.log)`}`)
      }
    } finally {
      setFlag(e, f.name, before.enabled) // always put the PR environment back as it was
    }
    console.log(line.join('  '))
  }
  fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify(results, null, 2))
  if (results.runs.some((r) => !r.pass)) process.exit(4)
}

function prFlagNames(diff) {
  const names = new Set()
  for (const line of diff.split('\n')) {
    if (!line.startsWith('+') || line.startsWith('+++')) continue
    for (const m of line.matchAll(/use(?:Flag|Config)\(\s*['"]([a-z][a-z0-9_]+)['"]/g)) names.add(m[1])
    const j = line.match(/"name"\s*:\s*"([a-z][a-z0-9_]+)"/)
    if (j) names.add(j[1])
  }
  return names
}

function gh(argv) {
  const r = spawnSync('gh', argv, { encoding: 'utf8' })
  return r.status === 0 ? r.stdout : null
}

async function collide({ quiet = false } = {}) {
  const pr = String(args[0] || '')
  prName(pr)
  const list = gh(['pr', 'list', '--state', 'open', '--json', 'number,title', '--limit', '50'])
  if (list === null) {
    if (!quiet) console.log('collide: gh not available or no GitHub remote; skipped')
    return []
  }
  const mine = prFlagNames(gh(['pr', 'diff', pr]) || '')
  const hits = []
  for (const p of JSON.parse(list)) {
    if (String(p.number) === pr) continue
    const theirs = prFlagNames(gh(['pr', 'diff', String(p.number)]) || '')
    const both = [...mine].filter((n) => theirs.has(n))
    if (both.length) hits.push({ number: p.number, title: p.title, flags: both })
  }
  if (!quiet) console.log(hits.length ? hits.map((h) => `collision: ${h.flags.join(', ')} also changed in #${h.number} "${h.title}"`).join('\n') : `collide: no other open PR touches the flags in #${pr}`)
  return hits
}

async function report() {
  const m = manifest()
  const pr = args[0]
  const name = prName(pr)
  const e = env(name)
  const prod = env(m.production)
  const resFile = path.join(ROOT, '.fb', name, 'results.json')
  const res = fs.existsSync(resFile) ? JSON.parse(fs.readFileSync(resFile, 'utf8')) : null
  const prFlags = m.flags.filter((f) => String(f.pr) === String(pr))
  const shown = prFlags.length ? prFlags : m.flags
  const fmt = (s) => (s ? `${s.enabled ? 'on' : 'off'}${s.value != null && s.value !== '' ? ` \`${String(s.value).slice(0, 24)}\`` : ''}` : 'missing')
  const dash = `${(process.env.FLAGSMITH_API_URL || 'https://app.flagsmith.com').replace(/\/$/, '')}/project/${process.env.FLAGSMITH_PROJECT || ''}/environment/${e.key}/features`
  const out = [`### Flag Branches: \`${name}\``, '', `This PR has its own flag environment, cloned from **${m.base}**. Changing flags there affects only this PR. ${process.env.FB_EPHEMERAL ? 'Tested against a throwaway self-hosted flag server started for this CI run.' : `[Open ${name} in the flag dashboard](${dash})`}`, '']
  out.push('| Flag | Type | Owner | Expires | This PR | Production |', '|---|---|---|---|---|---|')
  for (const f of shown) out.push(`| \`${f.name}\` | ${f.type} | ${f.owner} | ${f.expires} | ${fmt(flagState(e.key, f.name))} | ${fmt(flagState(prod.key, f.name))} |`)
  if (res) {
    out.push('', '**Tests with each flag ON and OFF**', '', '| Flag | ON | OFF |', '|---|---|---|')
    const base = res.runs.find((r) => !r.flag)
    if (base) out.push(`| _baseline_ | ${base.pass ? '✅' : '❌'} ${base.passed} passed | |`)
    for (const f of [...new Set(res.runs.filter((r) => r.flag).map((r) => r.flag))]) {
      const cell = (s) => {
        const r = res.runs.find((x) => x.flag === f && x.state === s)
        return r ? `${r.pass ? '✅' : '❌'} ${r.passed} passed${r.failed ? `, ${r.failed} failed` : ''}` : '-'
      }
      out.push(`| \`${f}\` | ${cell('ON')} | ${cell('OFF')} |`)
    }
  } else out.push('', '_No test run yet: `fb test ' + pr + '`_')
  const hits = await collide({ quiet: true })
  if (hits.length) out.push('', ...hits.map((h) => `⚠️ **Collision:** ${h.flags.map((n) => `\`${n}\``).join(', ')} also changed in #${h.number} (${h.title}). Agree on the flag's behaviour before both merge.`))
  out.push('', `Production is untouched: fb never writes flag states outside \`pr-*\`. ${prFlags.length ? `After merge, ${prFlags.map((f) => `\`${f.name}\``).join(', ')} stay **off** in ${m.production} until someone turns them on.` : ''}`)
  out.push(`When this PR closes, \`${name}\` is deleted.`)
  console.log(out.join('\n'))
}

async function down() {
  const m = manifest()
  const pr = args[0]
  const name = prName(pr)
  const merged = opt('merged') === true
  const e = env(name, { required: false })
  if (e) {
    guard(e)
    cli(['environment', 'delete', name, '--yes'])
    console.log(`deleted ${name}`)
  } else console.log(`${name} already gone`)
  const prFlags = m.flags.filter((f) => String(f.pr) === String(pr))
  if (merged) {
    if (prFlags.length) console.log(`kept ${prFlags.map((f) => f.name).join(', ')} (off in ${m.production}). To launch, a human runs: flagsmith flag update <flag> --enable -e <${m.production} key>`)
  } else {
    const prod = env(m.production)
    for (const f of prFlags) {
      const s = flagState(prod.key, f.name)
      if (!s) continue
      if (s.enabled) {
        console.log(`kept ${f.name}: it is ON in ${m.production}`)
        continue
      }
      cli(['feature', 'delete', f.name, '--yes'])
      console.log(`deleted feature ${f.name} (only this unmerged PR used it)`)
    }
  }
  fs.rmSync(path.join(ROOT, '.fb', name), { recursive: true, force: true })
  fs.rmSync(path.join(ROOT, `.env.${name}.local`), { force: true })
}

async function reap() {
  const stale = []
  for (const e of environments().filter((x) => /^pr-\d+$/.test(x.name) && (x.description || '').includes(MARK))) {
    const n = e.name.slice(3)
    const state = (gh(['pr', 'view', n, '--json', 'state', '--jq', '.state']) || '').trim()
    if (state && state !== 'OPEN') stale.push({ e, state })
  }
  if (!stale.length) return console.log('reap: no pr-* environments with a closed PR')
  for (const { e, state } of stale) {
    if (opt('apply') === true) {
      cli(['environment', 'delete', e.name, '--yes'])
      console.log(`deleted ${e.name} (PR ${state.toLowerCase()})`)
    } else console.log(`would delete ${e.name} (PR ${state.toLowerCase()})`)
  }
  if (opt('apply') !== true) console.log('dry run: pass --apply to delete')
}

// ---------- dispatch ----------

const commands = { init, check, plan, apply, up, set, test, collide, report, down, reap }
if (!commands[cmd]) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(4, 16).map((l) => l.slice(3)).join('\n'))
  process.exit(cmd ? 1 : 0)
}
try {
  await commands[cmd]()
} catch (e) {
  console.error(`fb ${cmd}: ${e.message}`)
  process.exit(e.code || 1)
}
