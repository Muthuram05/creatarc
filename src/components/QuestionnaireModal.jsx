import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useConfig } from '../flags.jsx'
import { WHATSAPP_NUMBER } from '../config/contact.js'
import './QuestionnaireModal.css'

// Build a readable WhatsApp message from the filled-in answers, grouped by
// section. Empty answers are skipped to keep the message tidy.
function buildWhatsAppMessage(title, steps, answers) {
  const lines = [`*CreatARC — ${title}*`, '']

  steps.forEach((step) => {
    const answered = step.fields.filter((f) => (answers[f.name] ?? '').toString().trim())
    if (answered.length === 0) return
    lines.push(`*${step.key}. ${step.section}*`)
    answered.forEach((f) => {
      lines.push(`${f.label} ${answers[f.name].toString().trim()}`)
    })
    lines.push('')
  })

  return lines.join('\n').trim()
}

// A required answer is "blank" when nothing has been picked / typed.
function isBlank(field, value) {
  if (field.type === 'multiselect') return !Array.isArray(value) || value.length === 0
  return !(value ?? '').toString().trim()
}

function FieldLabel({ field }) {
  return (
    <span className="qfield__label">
      {field.label}
      {field.required && (
        <span className="qfield__req" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </span>
  )
}

function Field({ field, value, error, onChange }) {
  const id = `q-${field.name}`
  const msg = error && <span className="qfield__error">This field is required.</span>

  // chip-style option pickers (single or multi choice)
  if (field.type === 'multiselect' || field.type === 'choice') {
    const multi = field.type === 'multiselect'
    const selected = multi ? (Array.isArray(value) ? value : []) : value
    const toggle = (o) => {
      if (multi) {
        onChange(
          field.name,
          selected.includes(o)
            ? selected.filter((x) => x !== o)
            : [...selected, o],
        )
      } else {
        onChange(field.name, value === o ? '' : o)
      }
    }
    return (
      <div className={`qfield ${error ? 'is-error' : ''}`}>
        <FieldLabel field={field} />
        <div className="qchips" role={multi ? 'group' : 'radiogroup'}>
          {field.options.map((o) => {
            const on = multi ? selected.includes(o) : value === o
            return (
              <button
                type="button"
                key={o}
                className={`qchip ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                onClick={() => toggle(o)}
              >
                {o}
              </button>
            )
          })}
        </div>
        {msg}
      </div>
    )
  }

  const common = {
    id,
    name: field.name,
    value: value ?? '',
    'aria-invalid': error ? 'true' : undefined,
    onChange: (e) => onChange(field.name, e.target.value),
  }

  return (
    <label className={`qfield ${error ? 'is-error' : ''}`} htmlFor={id}>
      <FieldLabel field={field} />
      {field.type === 'textarea' ? (
        <textarea {...common} rows="3" placeholder="Your answer…" />
      ) : field.type === 'select' ? (
        <select {...common} className="qfield__select">
          <option value="" disabled>
            Select…
          </option>
          {field.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={field.type} placeholder="Your answer…" />
      )}
      {msg}
    </label>
  )
}

export default function QuestionnaireModal({
  open,
  onClose,
  title,
  subtitle,
  steps,
  whatsappNumber,
}) {
  const waNumber = useConfig('whatsapp_number', whatsappNumber ?? WHATSAPP_NUMBER)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [waUrl, setWaUrl] = useState('')
  const dialogRef = useRef(null)
  const bodyRef = useRef(null)

  // reset each time the modal opens
  useEffect(() => {
    if (open) {
      setStep(0)
      setAnswers({})
      setErrors({})
      setSubmitted(false)
      setWaUrl('')
    }
  }, [open])

  // lock body scroll + Esc to close while open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const total = steps.length
  const current = steps[step]
  const isLast = step === total - 1
  const progress = ((step + 1) / total) * 100

  const setAnswer = (name, val) => {
    setAnswers((a) => ({ ...a, [name]: val }))
    // clear a field's error as soon as the user starts answering it
    setErrors((e) => {
      if (!e[name]) return e
      const next = { ...e }
      delete next[name]
      return next
    })
  }

  const goNext = () => {
    // block advancing until every required field in this step is answered
    const missing = current.fields.filter(
      (f) => f.required && isBlank(f, answers[f.name]),
    )
    if (missing.length) {
      setErrors(Object.fromEntries(missing.map((f) => [f.name, true])))
      const first = document.getElementById(`q-${missing[0].name}`)
      if (first) {
        first.scrollIntoView({ behavior: 'smooth', block: 'center' })
        first.focus?.()
      } else {
        bodyRef.current?.scrollTo({ top: 0 })
      }
      return
    }

    if (isLast) {
      const message = buildWhatsAppMessage(title, steps, answers)
      const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`
      setWaUrl(url)
      // Opened inside the click gesture so browsers don't block it.
      window.open(url, '_blank', 'noopener,noreferrer')
      setSubmitted(true)
      return
    }
    setStep((s) => Math.min(s + 1, total - 1))
    bodyRef.current?.scrollTo({ top: 0 })
  }
  const goBack = () => {
    setErrors({})
    setStep((s) => Math.max(s - 1, 0))
    bodyRef.current?.scrollTo({ top: 0 })
  }

  return createPortal(
    <div className="qmodal" onMouseDown={onClose}>
      <div
        className="qmodal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qmodal-title"
        tabIndex={-1}
        ref={dialogRef}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="qmodal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {submitted ? (
          <div className="qmodal__success">
            <div className="qmodal__success-icon">✓</div>
            <h3>Almost done!</h3>
            <p>
              We've opened WhatsApp with your details pre-filled — just hit{' '}
              <strong>send</strong> to submit to the CreatARC team. If WhatsApp
              didn't open, use the button below.
            </p>
            <a
              className="btn btn--green"
              href={waUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open WhatsApp →
            </a>
            <button className="btn btn--ghost qmodal__success-done" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <header className="qmodal__head">
              <div>
                <p className="qmodal__eyebrow" id="qmodal-title">
                  {title}
                </p>
                <h3 className="qmodal__section">
                  {current.key}. {current.section}
                </h3>
              </div>
              <span className="qmodal__step">
                Step {step + 1} / {total}
              </span>
            </header>

            <div className="qmodal__progress" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>

            <div className="qmodal__body" ref={bodyRef}>
              {subtitle && step === 0 && (
                <p className="qmodal__subtitle">{subtitle}</p>
              )}
              {current.fields.map((f) => (
                <Field
                  key={f.name}
                  field={f}
                  value={answers[f.name]}
                  error={errors[f.name]}
                  onChange={setAnswer}
                />
              ))}
            </div>

            <footer className="qmodal__foot">
              <button
                className="btn btn--ghost"
                onClick={goBack}
                disabled={step === 0}
              >
                ← Back
              </button>
              <div className="qmodal__dots" aria-hidden="true">
                {steps.map((s, i) => (
                  <span
                    key={s.key}
                    className={`qmodal__dot ${i === step ? 'is-active' : ''} ${
                      i < step ? 'is-done' : ''
                    }`}
                  />
                ))}
              </div>
              <button className="btn btn--primary" onClick={goNext}>
                {isLast ? 'Submit' : 'Next →'}
              </button>
            </footer>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
