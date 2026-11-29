// Test helper installed by the flag-branches skill.
//
// `fb test <pr>` runs the suite once per flag state. Before each run it exports the
// PR environment's real flags with `flagsmith eval --js` and passes the file in
// FB_FLAG_STATE. Plain `npm test` has no file, so every flag uses its fallback.
//
//   import { renderWithFlags, isOn, configValue } from './test/flag-state.jsx'
//   renderWithFlags(<App />)
//   expect(careersSection).toBe(isOn('careers_section', true) ? present : absent)
import fs from 'node:fs'
import { render } from '@testing-library/react'
import { FlagsProvider } from '../flags.jsx'

let cached
export function flagState() {
  if (cached) return cached
  const file = process.env.FB_FLAG_STATE
  cached = file && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null
  return cached
}

// What the app should do for this flag in the current run.
export function isOn(name, fallback) {
  const flag = flagState()?.flags?.[name]
  return flag ? Boolean(flag.enabled) : fallback
}

export function configValue(name, fallback) {
  const flag = flagState()?.flags?.[name]
  if (!flag || !flag.enabled || flag.value === null || flag.value === undefined || flag.value === '') return fallback
  return String(flag.value)
}

export function renderWithFlags(ui) {
  const state = flagState()
  return render(state ? <FlagsProvider state={state}>{ui}</FlagsProvider> : ui)
}
