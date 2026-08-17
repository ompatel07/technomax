import { useState } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { ctaSection, quoteForm, company } from '../data/siteData'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  company: '',
  service: '',
  message: '',
}

// Single source of truth for the enquiry inbox — mirrors the address shown in
// the Hero / Footer, so the two can never drift apart.
const ENQUIRY_INBOX = company.email

const buildWhatsappMessage = (data) =>
  [
    'Hello Techno Max Enterprise, I would like to request a quote.',
    '',
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Company: ${data.company}`,
    `Service: ${data.service}`,
    `Requirement: ${data.message}`,
  ].join('\n')

const buildWhatsappUrl = (data) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(buildWhatsappMessage(data))}`

export default function CTAContact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  // Kept so the enquiry is never lost when a popup blocker swallows window.open
  // (async handlers lose the user-gesture that makes window.open reliable).
  const [whatsappUrl, setWhatsappUrl] = useState('')

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required'
    if (!form.phone.trim()) next.phone = 'Phone number is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.message.trim()) next.message = 'Tell us a little about your requirement'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(false)
    setSubmitError('')
    setWhatsappUrl('')
    if (!validate()) return

    setSubmitting(true)

    const cleanForm = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim() || 'Not provided',
      service: form.service || 'Not specified',
      message: form.message.trim(),
    }

    const emailPayload = new URLSearchParams({
      _subject: `New Website Enquiry - ${cleanForm.fullName}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: cleanForm.email,
      name: cleanForm.fullName,
      phone: cleanForm.phone,
      email: cleanForm.email,
      company: cleanForm.company,
      service: cleanForm.service,
      message: cleanForm.message,
    })

    const waUrl = buildWhatsappUrl(cleanForm)
    setWhatsappUrl(waUrl)

    try {
      // FormSubmit delivers the enquiry to the business inbox without exposing
      // SMTP/API credentials in this public frontend. The recipient must
      // activate the FormSubmit endpoint once from the activation email.
      const response = await fetch(`https://formsubmit.co/ajax/${ENQUIRY_INBOX}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: emailPayload.toString(),
      })

      if (!response.ok) throw new Error('Email service returned an error')

      window.open(waUrl, '_blank', 'noopener,noreferrer')
      setSubmitted(true)
      setForm(initialForm)
    } catch (error) {
      console.error('Enquiry email failed:', error)
      setSubmitError('We could not send the email right now. Please try again, or send the same details straight to us on WhatsApp using the link below.')
      // Still provide the customer with the WhatsApp fallback so the enquiry
      // is not lost when the email service is temporarily unavailable.
      window.open(waUrl, '_blank', 'noopener,noreferrer')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-base py-20 sm:py-28">
      <div className="container-px grid lg:grid-cols-2 gap-14 lg:gap-16">
        {/* Left: specialist / talk copy */}
        <div data-reveal className="flex flex-col justify-center">
          <p className="eyebrow mb-6">{ctaSection.eyebrow}</p>
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl leading-[1.03] mb-7">
            {ctaSection.headline}
          </h2>
          <p className="text-ink-muted text-base sm:text-lg leading-relaxed max-w-md mb-10">
            {ctaSection.paragraph}
          </p>

          <div className="flex items-center gap-3 text-white">
            <Phone size={20} className="text-brand-orange" />
            <div className="font-heading text-xl sm:text-2xl">
              <a href={`tel:${company.phonePrimary.replace(/\s/g, '')}`} className="hover:text-brand-orange transition-colors">
                {company.phonePrimary}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 text-white/70 mt-1">
            <Phone size={16} className="text-transparent" />
            <a href={`tel:${company.phoneSecondary.replace(/\s/g, '')}`} className="font-heading text-lg hover:text-brand-orange transition-colors">
              {company.phoneSecondary}
            </a>
          </div>
        </div>

        {/* Right: form card */}
        <div data-reveal data-reveal-delay="120" className="card-surface p-7 sm:p-10">
          <p className="eyebrow mb-4">{quoteForm.eyebrow}</p>
          <h3 className="font-heading font-bold uppercase text-2xl sm:text-3xl mb-8">
            {quoteForm.headline}
          </h3>

          {submitted && (
            <div className="flex items-start gap-2 bg-brand-orange/10 border border-brand-orange/40 text-brand-orangeLight text-sm px-4 py-3 mb-7">
              <MessageCircle size={18} className="shrink-0 mt-0.5" />
              <span>
                Your enquiry has been sent to our team.{' '}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  Send it on WhatsApp too
                </a>{' '}
                for the fastest response.
              </span>
            </div>
          )}

          {submitError && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-300 text-sm px-4 py-3 mb-7">
              {submitError}{' '}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                Open WhatsApp
              </a>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field
                label="Full Name"
                required
                value={form.fullName}
                onChange={update('fullName')}
                placeholder="John Doe"
                error={errors.fullName}
              />
              <Field
                label="Phone"
                required
                type="tel"
                value={form.phone}
                onChange={update('phone')}
                placeholder="+91 9XXXXXXXXX"
                error={errors.phone}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Field
                label="Email"
                required
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@company.com"
                error={errors.email}
              />
              <Field
                label="Company"
                value={form.company}
                onChange={update('company')}
                placeholder="Your organisation"
              />
            </div>

            <div>
              <label className="block text-xs font-heading uppercase tracking-wider text-ink-muted mb-2">
                Service of Interest
              </label>
              <select
                value={form.service}
                onChange={update('service')}
                className="w-full bg-base border border-base-border focus:border-brand-orange outline-none text-white px-4 py-3.5 text-sm transition-colors"
              >
                <option value="">Select a service</option>
                {quoteForm.services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-heading uppercase tracking-wider text-ink-muted mb-2">
                Message <span className="text-brand-orange">*</span>
              </label>
              <textarea
                value={form.message}
                onChange={update('message')}
                rows={4}
                placeholder="Tell us about your fire safety requirements..."
                className={`w-full bg-base border outline-none text-white px-4 py-3.5 text-sm transition-colors resize-none ${
                  errors.message ? 'border-red-500' : 'border-base-border focus:border-brand-orange'
                }`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>}
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
              {submitting ? 'Sending…' : 'Send Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, required, value, onChange, placeholder, type = 'text', error }) {
  return (
    <div>
      <label className="block text-xs font-heading uppercase tracking-wider text-ink-muted mb-2">
        {label} {required && <span className="text-brand-orange">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-base border outline-none text-white px-4 py-3.5 text-sm transition-colors ${
          error ? 'border-red-500' : 'border-base-border focus:border-brand-orange'
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
    </div>
  )
}
