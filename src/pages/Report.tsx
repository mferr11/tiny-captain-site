import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ICONS, SCREENSHOTS } from '../assets'
import About from '../components/About'
import PageHero from '../components/PageHero'
import { SUPPORT_EMAIL, WEB3FORMS_ACCESS_KEY } from '../constants'
import './Report.css'
import Divider from '../components/Divider'

type ReportType = 'bug' | 'feedback' | 'question'
type Status = 'idle' | 'sending' | 'sent' | 'error'

// The wording for each kind of message. A question needs an email address,
// since the answer has to go somewhere.
const REPORT_TYPES: Record<
  ReportType,
  { label: string; summary: string; summaryExample: string; details: string; needsEmail: boolean }
> = {
  bug: {
    label: 'Bug Report',
    summary: 'What went wrong?',
    summaryExample: 'e.g. My ship got stuck inside an island',
    details: 'What happened, and what did you expect to happen instead?',
    needsEmail: false,
  },
  feedback: {
    label: 'Feedback',
    summary: "What's on your mind?",
    summaryExample: 'e.g. I loved the escort voyages',
    details: 'Tell me as much or as little as you like.',
    needsEmail: false,
  },
  question: {
    label: 'Question',
    summary: "What's your question?",
    summaryExample: 'e.g. Can I play the demo offline?',
    details: 'Any extra details that would help me answer.',
    needsEmail: true,
  },
}

const EMAIL_LINK = (
  <a className="about__link" href={`mailto:${SUPPORT_EMAIL}`}>
    {SUPPORT_EMAIL}
  </a>
)

// Web3Forms emails each submission to the address its access key was made for.
// Every field in the form, other than its own (access_key, subject, from_name,
// email, botcheck), is listed in that email.
async function submitReport(form: HTMLFormElement, type: ReportType) {
  const data = Object.fromEntries(new FormData(form)) as Record<string, string>
  const label = REPORT_TYPES[type].label
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...data,
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `[Tiny Captain] ${label}: ${data.summary}`,
      from_name: 'Tiny Captain website',
    }),
  })
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null
  if (!response.ok || !result?.success) throw new Error('Submission failed')
}

type FieldName = 'summary' | 'details' | 'email'
type FieldErrors = Partial<Record<FieldName, string>>

const VALIDATED_FIELDS: FieldName[] = ['summary', 'details', 'email']

// The site's own wording for problems the browser's validation would catch, so
// the messages can be shown inline in the site's style instead of as popups.
function validateField(form: HTMLFormElement, name: FieldName, type: ReportType) {
  const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null
  if (!field) return undefined
  const value = field.value.trim()
  if (field.required && value === '') {
    if (name === 'summary') return 'Give your message a short title.'
    if (name === 'details')
      return type === 'bug'
        ? 'Add a few details about what happened.'
        : 'Add a few details so I know what you mean.'
    return "I'll need your email address to send you an answer."
  }
  if (name === 'email' && value !== '' && field.validity.typeMismatch)
    return "That doesn't look like an email address. It should look like name@example.com."
  return undefined
}

function validateForm(form: HTMLFormElement, type: ReportType) {
  const errors: FieldErrors = {}
  for (const name of VALIDATED_FIELDS) {
    const error = validateField(form, name, type)
    if (error) errors[name] = error
  }
  return errors
}

// Links an input to its error message, so screen readers announce it with the field.
function errorProps(name: FieldName, errors: FieldErrors) {
  return errors[name]
    ? { 'aria-invalid': true, 'aria-describedby': `report-${name}-error` }
    : { 'aria-invalid': false }
}

function FieldError({ name, errors }: { name: FieldName; errors: FieldErrors }) {
  if (!errors[name]) return null
  return (
    <span id={`report-${name}-error`} className="report-form__error">
      <span className="report-form__error-icon" aria-hidden="true">
        !
      </span>
      {errors[name]}
    </span>
  )
}

export default function Report() {
  const [type, setType] = useState<ReportType>('bug')
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const doneRef = useRef<HTMLDivElement>(null)
  const isConfigured = WEB3FORMS_ACCESS_KEY !== ''
  const copy = REPORT_TYPES[type]

  // Links can pick the kind of message, e.g. /report?type=question. Applied after
  // the first render, so it matches the pre-rendered page while hydrating.
  const [searchParams] = useSearchParams()
  const requestedType = searchParams.get('type')
  useEffect(() => {
    if (requestedType && requestedType in REPORT_TYPES) setType(requestedType as ReportType)
  }, [requestedType])

  // The form is much taller than the thank-you card that replaces it, so move
  // focus (and the scroll position) to the card, or it may sit off screen.
  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  function changeType(next: ReportType) {
    setType(next)
    setErrors({})
  }

  // Once a field has an error, recheck it as the person types, so the message
  // clears as soon as it's fixed.
  function handleInput(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as FieldName
    if (!errors[name]) return
    setErrors((current) => ({
      ...current,
      [name]: validateField(event.currentTarget, name, type),
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const formErrors = validateForm(form, type)
    setErrors(formErrors)
    const firstInvalid = VALIDATED_FIELDS.find((name) => formErrors[name])
    if (firstInvalid) {
      ;(form.elements.namedItem(firstInvalid) as HTMLElement).focus()
      return
    }
    setStatus('sending')
    try {
      await submitReport(form, type)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Send Word to the Captain"
        image={SCREENSHOTS.coralRaider}
        imagePosition="center 40%"
        back={{ to: '/support', label: 'Back to Support' }}
        compact
      >
        Found a bug, got some feedback, or have a question about the game? Send it straight to me
        here. Every report helps make Tiny Captain better.
      </PageHero>

      <About
        heading={status === 'sent' ? 'Message Received' : 'Send a Message'}
        className="report-section"
        leftImage={ICONS.scroll}
        leftShift="top"
        rightImage={ICONS.paintbrush}
        rightShift="bottom"
      >
        {status === 'sent' ? (
          <div ref={doneRef} className="report-done" role="status" tabIndex={-1}>
            <span
              className="report-done__icon"
              style={{ '--icon-src': `url("${ICONS.flag}")` } as CSSProperties}
              aria-hidden="true"
            />
            <p className="report-done__title">Thanks, Captain!</p>
            <p className="report-done__text">
              Your message is safely in my hands. If you left an email address, I'll get back to you
              there.
            </p>
            <div className="report-done__actions">
              <button type="button" className="btn-gold" onClick={() => setStatus('idle')}>
                Send Another
              </button>
              <Link className="about__link" to="/support">
                Back to Support
              </Link>
            </div>
          </div>
        ) : (
          <form className="report-form" onSubmit={handleSubmit} onInput={handleInput} noValidate>
            <p className="report-form__intro">
              Hit a bug? Check the{' '}
              <Link className="about__link" to="/known-issues">
                Known Issues
              </Link>{' '}
              first, in case it's already on my list.
            </p>

            {!isConfigured && (
              <p className="report-form__notice" role="alert">
                The report form isn't set up yet. In the meantime, please email {EMAIL_LINK}.
              </p>
            )}

            <fieldset className="report-form__types">
              <legend className="visually-hidden">What are you sending?</legend>
              {(Object.keys(REPORT_TYPES) as ReportType[]).map((value) => (
                <label key={value} className="report-form__type">
                  <input
                    type="radio"
                    name="type"
                    value={REPORT_TYPES[value].label}
                    checked={type === value}
                    onChange={() => changeType(value)}
                  />
                  <span>{REPORT_TYPES[value].label}</span>
                </label>
              ))}
            </fieldset>

            <label className="report-form__field">
              <span className="report-form__label">{copy.summary}</span>
              <input
                className="report-form__input"
                name="summary"
                required
                maxLength={120}
                placeholder={copy.summaryExample}
                {...errorProps('summary', errors)}
              />
              <FieldError name="summary" errors={errors} />
            </label>

            <label className="report-form__field">
              <span className="report-form__label">Details</span>
              <textarea
                className="report-form__input report-form__textarea"
                name="details"
                required
                rows={6}
                placeholder={copy.details}
                {...errorProps('details', errors)}
              />
              <FieldError name="details" errors={errors} />
            </label>

            {type === 'bug' && (
              <>
                <label className="report-form__field">
                  <span className="report-form__label">
                    Steps to reproduce <span className="report-form__optional">(optional)</span>
                  </span>
                  <textarea
                    className="report-form__input report-form__textarea"
                    name="steps"
                    rows={4}
                    placeholder={
                      '1. Started a bounty voyage\n2. Sailed into the kelp forest\n3. ...'
                    }
                  />
                </label>

                <label className="report-form__field">
                  <span className="report-form__label">
                    Your PC <span className="report-form__optional">(optional)</span>
                  </span>
                  <input
                    className="report-form__input"
                    name="system"
                    placeholder="e.g. Windows 11, RTX 3060, 16 GB RAM"
                  />
                </label>
              </>
            )}

            <label className="report-form__field">
              <span className="report-form__label">
                Your email{' '}
                {!copy.needsEmail && <span className="report-form__optional">(optional)</span>}
              </span>
              <input
                className="report-form__input"
                type="email"
                name="email"
                autoComplete="email"
                required={copy.needsEmail}
                placeholder={
                  copy.needsEmail
                    ? 'Where should I send the answer?'
                    : 'So I can reply if I need more details'
                }
                {...errorProps('email', errors)}
              />
              <FieldError name="email" errors={errors} />
            </label>

            {/* A honeypot: hidden from people, but bots fill it in, and Web3Forms
                then drops the submission. */}
            <input
              type="checkbox"
              name="botcheck"
              className="report-form__honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {status === 'error' && (
              <p className="report-form__notice" role="alert">
                Something went wrong sending your message. Please try again, or email it to{' '}
                {EMAIL_LINK}.
              </p>
            )}

            <button
              type="submit"
              className="btn-gold report-form__submit"
              disabled={!isConfigured || status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
          </form>
        )}
      </About>
    </>
  )
}
