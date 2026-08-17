import { useState } from 'react'
import './Contact.css'

const SERVICE_OPTIONS = [
  'Identity Creation',
  'Creatives',
  'L&D & Consistency',
  'Business Growth',
  'Not Sure Yet',
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    e.target.reset()
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__left reveal">
          <p className="eyebrow">Get In Touch</p>
          <h2 className="display contact__title">
            Let's Build
            <br />
            Something
            <br />
            <span className="accent-yellow">Bold.</span>
          </h2>
          <p className="contact__copy">
            Whether you're a business owner looking to grow or a creative
            professional looking for your next project — we want to hear from you.
          </p>

          <ul className="contact__details">
            <li>
              <span className="contact__detail-label">Email</span>
              <a href="mailto:HQ@creatarc.in">HQ@creatarc.in</a>
            </li>
            <li>
              <span className="contact__detail-label">Phone</span>
              <a href="tel:+917448609321">+91 74486 09321</a>
            </li>
            <li>
              <span className="contact__detail-label">Studio</span>
              <span>Coimbatore, Tamil Nadu</span>
            </li>
          </ul>

          <a
            href="https://wa.me/917448609321"
            target="_blank"
            rel="noreferrer"
            className="btn btn--green contact__wa"
          >
            Chat on WhatsApp →
          </a>
          <p className="contact__freelance-note">
            Freelancer? Head to <a href="#careers">Careers</a> to apply for a live
            project.
          </p>
        </div>

        <form className="contact__form reveal" onSubmit={handleSubmit}>
          <h3 className="contact__form-title">Business Inquiry</h3>

          <label className="field">
            <span>Name</span>
            <input type="text" name="name" placeholder="Your name" required />
          </label>

          <label className="field">
            <span>Business Name</span>
            <input type="text" name="business" placeholder="Your business name" />
          </label>

          <div className="field-row">
            <label className="field">
              <span>Phone</span>
              <input type="tel" name="phone" placeholder="+91 …" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" placeholder="you@business.com" required />
            </label>
          </div>

          <label className="field">
            <span>What are you looking for?</span>
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select an option…
              </option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Message (optional)</span>
            <textarea
              name="message"
              rows="3"
              placeholder="Tell us a little about your project…"
            />
          </label>

          <button type="submit" className="btn btn--primary btn--block">
            {sent ? "Sent — we'll call you back shortly ✓" : 'Send Inquiry →'}
          </button>
        </form>
      </div>
    </section>
  )
}
