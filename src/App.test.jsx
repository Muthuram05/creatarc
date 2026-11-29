import { describe, expect, it } from 'vitest'
import { fireEvent } from '@testing-library/react'
import App from './App.jsx'
import { WHATSAPP_NUMBER } from './config/contact.js'
import { configValue, isOn, renderWithFlags } from './test/flag-state.jsx'

// `fb test <pr>` runs this suite once per flag state, exporting the PR
// environment's real flags into FB_FLAG_STATE. Each expectation is written from
// the flag's state in the current run, so the same test checks ON and OFF.
// Plain `npm test` has no state file, so every flag uses its in-code fallback.
describe('CreatARC site', () => {
  it('always renders the sections that are not behind a flag', () => {
    const { container } = renderWithFlags(<App />)
    for (const id of ['top', 'services', 'work', 'studio', 'contact']) {
      expect(container.querySelector(`section#${id}`), `section #${id}`).toBeInTheDocument()
    }
  })

  it('for_businesses shows or hides the Business section and its nav link', () => {
    const { container } = renderWithFlags(<App />)
    const on = isOn('for_businesses', true)
    expect(Boolean(container.querySelector('section#business'))).toBe(on)
    expect(Boolean(container.querySelector('.nav__links a[href="#business"]'))).toBe(on)
  })

  it('for_freelancers shows or hides the Careers section and its nav link', () => {
    const { container } = renderWithFlags(<App />)
    const on = isOn('for_freelancers', true)
    expect(Boolean(container.querySelector('section#careers'))).toBe(on)
    expect(Boolean(container.querySelector('.nav__links a[href="#careers"]'))).toBe(on)
  })

  it('post_task_opens_questionnaire controls what a Post a Task button does', () => {
    const { container } = renderWithFlags(<App />)
    const on = isOn('post_task_opens_questionnaire', false)

    // No questionnaire is open until a button is clicked.
    expect(document.querySelector('.qmodal [role="dialog"]')).toBeNull()

    const postTask = [...container.querySelectorAll('a.btn--primary')].find((a) =>
      a.textContent.includes('Post a Task'),
    )
    expect(postTask, 'a Post a Task button').toBeTruthy()
    // OFF: it stays an in-page anchor to the Contact section.
    expect(postTask.getAttribute('href')).toBe('#contact')

    fireEvent.click(postTask)

    // ON: clicking opens the business questionnaire; OFF: it does not.
    expect(Boolean(document.querySelector('.qmodal [role="dialog"]'))).toBe(on)
  })

  it('whatsapp_number drives every WhatsApp link', () => {
    const { container } = renderWithFlags(<App />)
    const n = configValue('whatsapp_number', WHATSAPP_NUMBER)
    const links = [...container.querySelectorAll('a[href*="wa.me/"]')]
    expect(links.length).toBeGreaterThan(0)
    for (const a of links) {
      expect(a.getAttribute('href')).toMatch(new RegExp(`wa\\.me/${n}(\\?|$)`))
    }
  })
})
