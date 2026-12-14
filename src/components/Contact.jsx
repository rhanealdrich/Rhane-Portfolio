import { useState } from 'react'
import { profile } from '../data/profile'

const empty = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email address, like name@example.com.'
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

const channels = [
  { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { id: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { id: 'linkedin', label: 'LinkedIn', value: 'Rhane Aldrich Alaysa', href: profile.linkedin },
  { id: 'github', label: 'GitHub', value: `@${profile.githubUser}`, href: profile.github },
]

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setSent(false)
  }

  // Interactive feature 3: controlled form with validation.
  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setForm(empty)
    setSent(true)
  }

  const field = 'mt-1 w-full rounded-xl border border-line bg-surface px-4 py-3'

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Contact</h1>
        <p className="mt-3 max-w-prose text-muted">
          Have a question or an opportunity? Send a message or reach me directly.
        </p>
        <ul className="mt-8 grid gap-3">
          {channels.map(({ id, label, value, href }) => (
            <li key={id}>
              <a href={href} target={id === 'linkedin' || id === 'github' ? '_blank' : undefined} rel="noreferrer" className="block rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-accent">
                <span className="block text-sm text-muted">{label}</span>
                <span className="font-medium">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-line bg-surface p-6">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Your name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} className={field} />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
        </div>
        <div className="mt-4">
          <label htmlFor="email" className="text-sm font-medium">Your email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} className={field} />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>
        <div className="mt-4">
          <label htmlFor="message" className="text-sm font-medium">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} aria-invalid={!!errors.message} className={field} />
          {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
        </div>
        <button type="submit" className="mt-6 w-full rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:opacity-90">
          Send message
        </button>
        {sent && (
          <p className="mt-4 text-sm text-muted" role="status">
            Your email app should open with the message ready to send.
          </p>
        )}
      </form>
    </section>
  )
}
