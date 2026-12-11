// Contact.jsx
import { useState } from 'react'
import useReveal from './useReveal'
import styles from './Contact.module.scss'

// Web3Forms access key (public by design). Get yours at https://web3forms.com
// by entering ralvare89@gmail.com — the key is emailed to you.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'f6ccd80f-4ca8-4f9d-b6d7-61f30c2e616d'

export default function Contact() {
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('botcheck')) return // honeypot: bots only

    const { name, email, message } = form
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      setStatus('invalid')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New message from ${name} — CV website`,
          from_name: 'CV Website',
          name,
          email,
          message,
        }),
      })
      const json = await res.json()
      setStatus(json.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" ref={ref}>
      <div className="wrapper">
        <p className={styles.label}>07 — Contact</p>

        <div className={styles.grid}>
          <div className={styles.intro}>
            <h2 className={styles.heading}>
              Let's talk about<br />
              <span className={styles.accent}>your next project</span>
            </h2>
            <p className={styles.body}>
              I'm open to freelance opportunities, full-time roles, or simply a conversation about front-end. Reach out and I'll get back to you soon.
            </p>
            <ul className={styles.details}>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:ralvare89@gmail.com">ralvare89@gmail.com</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                Grecia, Costa Rica — available remotely
              </li>
            </ul>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
                disabled={status === 'sent'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={handleChange}
                required
                disabled={status === 'sent'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
                required
                disabled={status === 'sent'}
              />
            </div>

            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
            />

            {status === 'invalid' && (
              <p className={styles.error} role="alert">
                Please fill in your name, a valid email and a message.
              </p>
            )}
            {status === 'error' && (
              <p className={styles.error} role="alert">
                Something went wrong. Please try again or email me directly.
              </p>
            )}

            {status === 'sent' ? (
              <p className={styles.success}>
                Message sent! I'll get back to you soon.
              </p>
            ) : (
              <button
                type="submit"
                className={styles.btn}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
