import { TwoTone } from './TwoTone'
import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { PUBLIC_CONTACT_EMAIL, PUBLIC_CONTACT_MAILTO } from '../../content/site-contact'
import { submitDemoRequest } from '../../lib/api'

const TOPICS = ['Sales', 'Support', 'Partnerships', 'Press']
const VOLUMES = ['Under 100', '100-500', '500-2,000', '2,000+']

type Field = 'name' | 'company' | 'email'
type Errors = Partial<Record<Field, string>>

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState('')
  const [sentTo, setSentTo] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const data = new FormData(event.currentTarget)
    const text = (key: string) => String(data.get(key) ?? '').trim()

    const found: Errors = {}
    if (text('name').length < 2) found.name = 'Enter your name.'
    if (text('company').length < 2) found.company = 'Enter your company name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text('email')))
      found.email = 'Enter an email address, such as you@company.com.'
    setErrors(found)
    setFailed('')
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
      return
    }

    setSending(true)
    try {
      // The server has one list for extra details, so volume and topic go there.
      await submitDemoRequest({
        name: text('name'),
        company: text('company'),
        email: text('email'),
        modes: [text('volume'), text('topic')],
        note: text('note') || undefined,
      })
      setSentTo(text('email'))
    } catch (error) {
      setFailed(error instanceof Error ? error.message : 'Your message was not sent.')
    } finally {
      setSending(false)
    }
  }

  const input = (name: Field, label: string, type: string, autoComplete: string, wide?: boolean) => (
    <div className={wide ? 'kf-field is-wide' : 'kf-field'}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      <input
        id={`contact-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={200}
        required
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
      />
      {errors[name] ? (
        <p className="kf-error" id={`contact-${name}-error`}>
          {errors[name]}
        </p>
      ) : null}
    </div>
  )

  const select = (name: string, label: string, options: string[]) => (
    <div className="kf-field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      <select id={`contact-${name}`} name={name}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )

  return (
    <div className="kf-demo" id="contact-form">
      {sentTo ? (
        <div role="status">
          <h2><TwoTone>Message sent</TwoTone></h2>
          <p>We will reply to {sentTo}.</p>
          <button type="button" className="kf-btn kf-btn-edge" onClick={() => setSentTo('')}>
            Send another message
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contact-title">
          <h2 id="contact-title"><TwoTone>Send us a message</TwoTone></h2>
          <div className="kf-fields">
            {input('name', 'Your name', 'text', 'name')}
            {input('company', 'Company', 'text', 'organization')}
            {input('email', 'Work email', 'email', 'email', true)}
            {select('topic', 'What is it about?', TOPICS)}
            {select('volume', 'Jobs each month', VOLUMES)}
            <div className="kf-field is-wide">
              <label htmlFor="contact-note">How can we help? (optional)</label>
              <textarea id="contact-note" name="note" rows={4} maxLength={2000} />
            </div>
          </div>
          {failed ? (
            <p className="kf-error" role="alert">
              {failed} You can also email <a href={PUBLIC_CONTACT_MAILTO}>{PUBLIC_CONTACT_EMAIL}</a>.
            </p>
          ) : null}
          <button type="submit" className="kf-btn kf-btn-main" aria-disabled={sending}>
            {sending ? 'Sending' : 'Send message'}
          </button>
          <p className="kf-small">
            We use these details to reply to you. See our <Link to="/legal/privacy-policy">privacy policy</Link>.
          </p>
        </form>
      )}
    </div>
  )
}
