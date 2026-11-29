import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import App from './App.jsx'

describe('CreatARC site', () => {
  it('renders every main section', () => {
    const { container } = render(<App />)
    for (const id of ['top', 'business', 'services', 'work', 'studio', 'careers', 'contact']) {
      expect(container.querySelector(`section#${id}`), `section #${id}`).toBeInTheDocument()
    }
  })

  it('sends every WhatsApp link to the business number', () => {
    const { container } = render(<App />)
    const links = [...container.querySelectorAll('a[href*="wa.me/"]')]
    expect(links.length).toBeGreaterThan(0)
    for (const a of links) expect(a.getAttribute('href')).toMatch(/wa\.me\/917448609321/)
  })
})
