import { useState } from 'react'
import { Clock, EnvelopeSimple, MapPin, Phone, ShieldCheck, ArrowRight } from '@phosphor-icons/react'
import { cta, firm, services } from '../../lib/content'
import { env } from '../../lib/env'
import { Reveal } from '../shared/Reveal'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d][\d\s]{7,15}$/
const initial = { name: '', email: '', phone: '', service: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter an email in the format name@example.com.'
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim())) errors.phone = 'Use digits only, with an optional + country code.'
  if (!values.service) errors.service = 'Choose the service you need.'
  if (values.message.length > 2000) errors.message = 'Keep the message under 2000 characters.'
  return errors
}

function Field({ id, label, error, optional, children }) {
  return (
    <div className="field">
      <label htmlFor={id} className="title-4">
        {label} {optional && <span className="caption-5 muted">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="field-error caption-5" role="alert">{error}</p>}
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const aria = (key) => ({
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  })

  async function onSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }

    const firstName = values.name.trim().split(' ')[0]

    if (!env.formEndpoint) {
      // No form service configured: fall back to the visitor's email app.
      const body = `Name: ${values.name}\nPhone: ${values.phone}\nService: ${values.service}\n\n${values.message}`
      window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(`Consultation request: ${values.service}`)}&body=${encodeURIComponent(body)}`
      setStatus({ state: 'success', message: `Your email app should open with the request filled in, ${firstName}.` })
      return
    }

    setStatus({ state: 'loading', message: '' })
    try {
      const res = await fetch(env.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setValues(initial)
      setStatus({ state: 'success', message: `Request sent. ${firstName}, expect a reply within ${firm.responseTime}.` })
    } catch {
      setStatus({ state: 'error', message: `Request could not be sent. Check your connection and try again, or email ${firm.email}.` })
    }
  }

  const loading = status.state === 'loading'

  return (
    <section id="contact" className="section" aria-labelledby="contact-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="contact">
          <div className="contact-copy">
            <p className="eyebrow caption-1">Contact</p>
            <h2 id="contact-title" className="heading-3">Talk to a CA before your next deadline</h2>
            <p className="body-3 muted">Share a few details and {firm.practitioner} will call you back to understand your requirement.</p>
            <ul className="contact-list body-5">
              <li><Phone size={20} aria-hidden="true" /> {firm.phone}</li>
              <li><EnvelopeSimple size={20} aria-hidden="true" /> {firm.email}</li>
              <li><MapPin size={20} aria-hidden="true" /> {firm.address}</li>
              <li><Clock size={20} aria-hidden="true" /> {firm.hours}</li>
            </ul>
            <p className="risk body-6">
              <ShieldCheck size={20} weight="fill" aria-hidden="true" style={{ flexShrink: 0 }} />
              {cta.riskReversal}
            </p>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-status">
            <div className="form-row">
              <Field id="name" label="Full name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" value={values.name} onChange={set('name')} {...aria('name')} />
              </Field>
              <Field id="phone" label="Phone" optional error={errors.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} {...aria('phone')} />
              </Field>
            </div>
            <Field id="email" label="Email" error={errors.email}>
              <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} {...aria('email')} />
            </Field>
            <Field id="service" label="What do you need help with?" error={errors.service}>
              <select id="service" name="service" value={values.service} onChange={set('service')} {...aria('service')}>
                <option value="">Select a service</option>
                {services.map((s) => <option key={s.title}>{s.title}</option>)}
                <option>Something else</option>
              </select>
            </Field>
            <Field id="message" label="Message" optional error={errors.message}>
              <textarea id="message" name="message" maxLength={2000} value={values.message} onChange={set('message')} {...aria('message')} />
            </Field>
            <button type="submit" className="btn btn-primary button-md" disabled={loading}>
              {loading ? 'Sending request' : cta.primary}
              {!loading && <ArrowRight size={18} weight="bold" aria-hidden="true" />}
            </button>
            <div id="form-status" aria-live="polite">
              {status.message && <p className={`form-status body-6 ${status.state === 'error' ? 'error' : ''}`}>{status.message}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
