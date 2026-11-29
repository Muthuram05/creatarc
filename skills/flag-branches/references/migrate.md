# Moving settings and homegrown toggles to Flagsmith

## Find candidates
`grep -rnE "import\.meta\.env\.|process\.env\.|const [A-Z_]+ = (true|false)|['\"][0-9+]{10,}['\"]" src` and look for the same literal (phone number, email, URL, price) repeated across files.

## Decide each one
| Migrate | Leave in code | Delete (flag debt) |
|---|---|---|
| A value someone outside engineering changes: contact number, email, banner text, price, a link | Design constants, content lists that change together with code, anything nobody has changed in a year | A toggle that is always on (or off) everywhere, or that no code reads: remove it and its dead branch instead of moving it |
| A section or feature someone needs to switch off without a deploy (hiring closed, seasonal offer) | | |

Fewer flags is the goal. A migration that moves debt into Flagsmith is not done.

## flags.json
```json
{
  "base": "Staging",
  "production": "Production",
  "test": "npm test --silent",
  "flags": [
    { "name": "whatsapp_number", "type": "config", "value": "917448609321", "owner": "ops", "expires": "never", "why": "Was hardcoded in 5 files" },
    { "name": "careers_section", "type": "toggle", "default": true, "owner": "hr", "expires": "2027-06-30", "why": "Hide Careers when not hiring" },
    { "name": "hero_whatsapp_cta", "type": "toggle", "default": false, "owner": "growth", "expires": "2026-12-31", "pr": 3, "why": "New hero button" }
  ]
}
```
- `name`: snake_case. `type`: `toggle` (on/off) or `config` (a string value).
- `default` / `value`: today's behaviour, which becomes the default in every environment.
- `owner` and `expires` (`YYYY-MM-DD` or `never`) are required: `fb check` lists expired flags as debt.
- `pr`: only for a flag a pull request adds. It must default to `false`.
