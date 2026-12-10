import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageIntro } from '../components/public/PageIntro'
import { profile } from '../data/publicContent'
import { usePageTitle } from '../hooks/usePageTitle'

type FieldName = 'name' | 'email' | 'subject' | 'message'
type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  usePageTitle('Contact')
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<Errors>({})
  const [mailtoHref, setMailtoHref] = useState('')

  const updateField = (field: FieldName, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setMailtoHref('')
    if (field !== 'subject') {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: Errors = {}
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setMailtoHref('')
      return
    }

    setErrors({})
    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    setMailtoHref(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    )
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact / Start a conversation"
        title={
          <>
            Good work starts with a <span className="accent">question.</span>
          </>
        }
        lede="Tell me what you are working on, what is getting in the way, or what you want to build next. I read every message."
      />

      <section className="section section--tight">
        <div className="container contact-grid">
          <aside className="contact-panel" data-reveal>
            <span className="card-label">Direct lines</span>
            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  CODE-SAURABH <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <span>Based in</span>
                <p>{profile.location}</p>
              </li>
              <li>
                <span>Availability</span>
                <p>{profile.availability}</p>
              </li>
            </ul>
            <p className="contact-note">
              <i className="status-dot" /> Best for AI engineering, backend, and product-minded
              software conversations.
            </p>
          </aside>

          <form className="contact-form" data-reveal onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name ? (
                  <p className="form-error" id="contact-name-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email ? (
                  <p className="form-error" id="contact-email-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(event) => updateField('subject', event.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={7}
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message ? (
                <p className="form-error" id="contact-message-error">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="contact-form-foot">
              <button className="button button--primary" type="submit">
                Send message <span className="arrow" aria-hidden="true">→</span>
              </button>
              <p>This preview prepares an email in your mail app. Backend delivery comes next.</p>
            </div>

            {mailtoHref ? (
              <div className="form-status" role="status">
                <strong>Your message is ready.</strong>
                <p>
                  Open it in your email app to send it, or write to{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
                </p>
                <a className="text-link text-link--small" href={mailtoHref}>
                  Open email app <span aria-hidden="true">→</span>
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </section>
    </>
  )
}
