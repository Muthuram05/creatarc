# React (Vite) wiring and tests

`fb init` installs `src/flags.jsx` (`FlagsProvider`, `useFlag`, `useConfig`) and `src/test/flag-state.jsx` (`renderWithFlags`, `isOn`, `configValue`).

## App
```jsx
// main.jsx
<FlagsProvider><App /></FlagsProvider>

// a value: the second argument is today's value, used when Flagsmith has none
const number = useConfig('whatsapp_number', '917448609321')
// a behaviour: the fallback is today's behaviour
const careers = useFlag('careers_section', true)
return careers && <Careers />
```
- Hooks go inside components. Module-level constants that held the value become the fallback (export one fallback constant and import it where needed).
- Hide everything a flag controls together, such as the section and its nav link.
- Env vars: `VITE_FLAGSMITH_ENVIRONMENT_KEY` and, for self-hosted, `VITE_FLAGSMITH_API_URL`. `fb up` writes `.env.pr-<n>.local` for a preview: `npx vite --mode pr-<n>`.

## Tests (Vitest + Testing Library)
`fb test` exports the PR environment's real flags with `flagsmith eval --js` and passes the file as `FB_FLAG_STATE`. Write each expectation from the flag's state in this run, so the same test checks ON and OFF:
```jsx
import { configValue, isOn, renderWithFlags } from './test/flag-state.jsx'

it('careers_section shows or hides Careers and its nav link', () => {
  const { container } = renderWithFlags(<App />)
  const on = isOn('careers_section', true)
  expect(Boolean(container.querySelector('section#careers'))).toBe(on)
})

it('whatsapp_number drives every WhatsApp link', () => {
  const { container } = renderWithFlags(<App />)
  const n = configValue('whatsapp_number', '917448609321')
  for (const a of container.querySelectorAll('a[href*="wa.me/"]')) expect(a.getAttribute('href')).toMatch(new RegExp(`wa\\.me/${n}(\\?|$)`))
})
```
Check that a test fails when the code ignores the flag (briefly hard-code the old behaviour and run `fb test <pr> <flag>`).
