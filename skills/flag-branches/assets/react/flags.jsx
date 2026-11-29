// Feature flags and remote config from Flagsmith, installed by the flag-branches skill.
//
//   const showCareers = useFlag('careers_section', true)        // toggle, with the in-code fallback
//   const whatsapp = useConfig('whatsapp_number', '917448609321') // remote config, with fallback
//
// The fallback is today's behaviour. It is used when Flagsmith is not configured,
// unreachable, the flag does not exist, or (for config) the flag is disabled.
// So the site never breaks because of Flagsmith.
import { createContext, useContext, useEffect, useState } from 'react'
import flagsmith from 'flagsmith'

const FlagsContext = createContext(null)
const KEY = import.meta.env.VITE_FLAGSMITH_ENVIRONMENT_KEY
const API = import.meta.env.VITE_FLAGSMITH_API_URL

// `state` hydrates flags without a network call (tests, server rendering).
export function FlagsProvider({ children, state }) {
  const [flags, setFlags] = useState(state?.flags ?? null)

  useEffect(() => {
    if (state || !KEY) return
    flagsmith
      .init({
        environmentID: KEY,
        ...(API ? { api: API } : {}),
        cacheFlags: true,
        onChange: () => setFlags({ ...flagsmith.getAllFlags() }),
      })
      .catch(() => {}) // offline or blocked: keep the fallbacks
  }, [state])

  return <FlagsContext.Provider value={flags}>{children}</FlagsContext.Provider>
}

export function useFlag(name, fallback = false) {
  const flag = useContext(FlagsContext)?.[name]
  return flag ? Boolean(flag.enabled) : fallback
}

export function useConfig(name, fallback) {
  const flag = useContext(FlagsContext)?.[name]
  if (!flag || !flag.enabled || flag.value === null || flag.value === undefined || flag.value === '') return fallback
  return String(flag.value)
}
