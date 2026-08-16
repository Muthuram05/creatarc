import { useState } from 'react'
import './Contact.css'

const SERVICES = [
  'Identity Creation',
  'Creative Production',
  'L&D Team Formation',
  'Business Growth & Sales',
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
              <span className="contact__detail-label">Web</span>
              <a href="https://www.creatarc.in">www.creatarc.in</a>
            </li>
          </ul>

          <a href="https://wa.me/917448609321" className="btn btn--green contact__wa">
            Chat on WhatsApp →
          </a>
        </div>

        <form className="contact__form reveal" onSubmit={handleSubmit}>
          <h3 className="contact__form-title">Business Inquiry</h3>

          <label className="field">
            <span>Full Name</span>
            <input type="text" name="name" placeholder="Jane Okafor" required />
          </label>

          <label className="field">
            <span>Email Address</span>
            <input type="email" name="email" placeholder="jane@company.com" required />
          </label>

          <label className="field">
            <span>Company / Brand</span>
            <input type="text" name="company" placeholder="Your company name" />
          </label>

          <label className="field">
            <span>Service</span>
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select a service…
              </option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Tell Us About Your Project</span>
            <textarea
              name="message"
              rows="4"
              placeholder="Brief description of your goals…"
            />
          </label>

          <button type="submit" className="btn btn--primary btn--block">
            {sent ? 'Sent — we\'ll be in touch ✓' : 'Send Inquiry →'}
          </button>
        </form>
      </div>
    </section>
  )
}
