import { useId, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { GitHubIcon } from './icons'
import { fadeUp, stagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validate(form) {
  const errors = {}

  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.subject.trim()) errors.subject = 'Subject is required.'
  if (!form.message.trim()) {
    errors.message = 'Message is required.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const formId = useId()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setStatus('')
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      setStatus('Please fix the highlighted fields.')
      return
    }

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject.trim(),
    )}&body=${encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )}`

    window.location.href = mailto
    setStatus(
      'Opening your email app to send the message. No backend is connected yet — this uses mailto.',
    )
    setForm(initialForm)
  }

  const fieldClass = (name) =>
    `w-full rounded-xl border bg-bg-secondary px-4 py-3 text-sm text-text placeholder:text-muted/65 transition focus:border-accent ${
      errors[name] ? 'border-red-400/70' : 'border-border'
    }`

  return (
    <section id="contact" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Have a project in mind or looking for a developer? Let's connect and build something great."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <motion.aside {...fadeUp} className="surface h-fit p-6 sm:p-7">
            <h3 className="font-display text-xl font-semibold text-text">Contact details</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Prefer email? Reach out directly and I&apos;ll get back to you as soon as possible.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-start gap-3 rounded-xl border border-border bg-bg-secondary/60 p-4 transition hover:border-accent/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/12 text-accent-cyan">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] tracking-wide text-muted uppercase">Email</span>
                  <span className="mt-1 block text-sm font-medium text-text">{profile.email}</span>
                </span>
              </a>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-bg-secondary/60 p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/12 text-accent-cyan">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] tracking-wide text-muted uppercase">Location</p>
                  <p className="mt-1 text-sm font-medium text-text">{profile.location}</p>
                </div>
              </div>

              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-xl border border-border bg-bg-secondary/60 p-4 transition hover:border-accent/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/12 text-accent-cyan">
                  <GitHubIcon size={18} />
                </span>
                <span>
                  <span className="block text-[11px] tracking-wide text-muted uppercase">GitHub</span>
                  <span className="mt-1 block text-sm font-medium text-text">github.com/udit0777</span>
                </span>
              </a>
            </div>
          </motion.aside>

          <motion.form
            onSubmit={onSubmit}
            noValidate
            {...stagger(1, 0.08)}
            className="surface p-6 sm:p-7"
            aria-describedby={`${formId}-status`}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-2 block font-medium text-text">Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  className={fieldClass('name')}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                />
                {errors.name ? (
                  <span id={`${formId}-name-error`} className="mt-1.5 block text-xs text-red-400">
                    {errors.name}
                  </span>
                ) : null}
              </label>

              <label className="block text-sm">
                <span className="mb-2 block font-medium text-text">Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  className={fieldClass('email')}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                />
                {errors.email ? (
                  <span id={`${formId}-email-error`} className="mt-1.5 block text-xs text-red-400">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            </div>

            <label className="mt-4 block text-sm">
              <span className="mb-2 block font-medium text-text">Subject</span>
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className={fieldClass('subject')}
                placeholder="How can I help?"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? `${formId}-subject-error` : undefined}
              />
              {errors.subject ? (
                <span id={`${formId}-subject-error`} className="mt-1.5 block text-xs text-red-400">
                  {errors.subject}
                </span>
              ) : null}
            </label>

            <label className="mt-4 block text-sm">
              <span className="mb-2 block font-medium text-text">Message</span>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                className={`${fieldClass('message')} min-h-32 resize-y`}
                placeholder="Tell me about your project or role..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${formId}-message-error` : undefined}
              />
              {errors.message ? (
                <span id={`${formId}-message-error`} className="mt-1.5 block text-xs text-red-400">
                  {errors.message}
                </span>
              ) : null}
            </label>

            <button type="submit" className="btn-primary mt-6">
              <Send size={16} aria-hidden="true" />
              Send Message
            </button>

            <p
              id={`${formId}-status`}
              role="status"
              aria-live="polite"
              className="mt-4 min-h-5 text-sm text-muted"
            >
              {status}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
