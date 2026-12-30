import { useRef, useState } from 'react'
import { NEWSLETTER_CONTENT } from '../../data/newsletter'
import { ArrowRightIcon } from '../icons/Icons'
import './Newsletter.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/

function Newsletter() {
  const [email, setEmail] = useState('')
  const [hasConsent, setHasConsent] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [consentError, setConsentError] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')

  const emailInputRef = useRef(null)
  const consentInputRef = useRef(null)

  const handleEmailChange = (event) => {
    setEmail(event.target.value)
    if (emailError) {
      setEmailError('')
    }
    if (subscribedEmail) {
      setSubscribedEmail('')
    }
  }

  const handleConsentChange = (event) => {
    setHasConsent(event.target.checked)
    if (consentError) {
      setConsentError('')
    }
    if (subscribedEmail) {
      setSubscribedEmail('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim()
    let nextEmailError = ''
    let nextConsentError = ''

    if (!trimmedEmail) {
      nextEmailError = NEWSLETTER_CONTENT.errors.emailRequired
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextEmailError = NEWSLETTER_CONTENT.errors.emailInvalid
    }

    if (!hasConsent) {
      nextConsentError = NEWSLETTER_CONTENT.errors.consentRequired
    }

    setEmailError(nextEmailError)
    setConsentError(nextConsentError)

    if (nextEmailError) {
      setSubscribedEmail('')
      emailInputRef.current?.focus()
      return
    }

    if (nextConsentError) {
      setSubscribedEmail('')
      consentInputRef.current?.focus()
      return
    }

    setSubscribedEmail(trimmedEmail)
    setEmail('')
    setHasConsent(false)
  }

  return (
    <section
      id="newsletter"
      className="newsletter"
      aria-labelledby="newsletter-heading"
    >
      <div className="newsletter__container">
        <div className="newsletter__intro">
          <div className="newsletter__eyebrow">
            <span className="newsletter__eyebrow-accent" aria-hidden="true" />
            <span>{NEWSLETTER_CONTENT.label}</span>
          </div>

          <h2 id="newsletter-heading" className="newsletter__heading">
            {NEWSLETTER_CONTENT.headingLead}{' '}
            <span className="newsletter__heading-accent">
              {NEWSLETTER_CONTENT.headingAccent}
            </span>
          </h2>

          <p className="newsletter__description">
            {NEWSLETTER_CONTENT.description}
          </p>
        </div>

        <form
          className="newsletter__form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Newsletter subscription"
        >
          <div className="newsletter__field-group">
            <div className="newsletter__input-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={NEWSLETTER_CONTENT.emailPlaceholder}
                value={email}
                onChange={handleEmailChange}
                aria-required="true"
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'newsletter-email-error' : undefined}
                className={`newsletter__input${emailError ? ' is-invalid' : ''}`}
              />

              <button type="submit" className="newsletter__submit">
                <span>{NEWSLETTER_CONTENT.ctaLabel}</span>
                <ArrowRightIcon className="newsletter__submit-icon" />
              </button>
            </div>

            {emailError && (
              <p
                id="newsletter-email-error"
                className="newsletter__error"
                role="alert"
              >
                {emailError}
              </p>
            )}
          </div>

          <div className="newsletter__consent-group">
            <label
              htmlFor="newsletter-consent"
              className="newsletter__consent-label"
            >
              <input
                ref={consentInputRef}
                id="newsletter-consent"
                name="marketingConsent"
                type="checkbox"
                checked={hasConsent}
                onChange={handleConsentChange}
                aria-required="true"
                aria-invalid={Boolean(consentError)}
                aria-describedby={
                  consentError ? 'newsletter-consent-error' : undefined
                }
                className={`newsletter__checkbox${
                  consentError ? ' is-invalid' : ''
                }`}
              />
              <span className="newsletter__checkbox-box" aria-hidden="true" />
              <span className="newsletter__consent-text">
                {NEWSLETTER_CONTENT.consentLabel}
              </span>
            </label>

            {consentError && (
              <p
                id="newsletter-consent-error"
                className="newsletter__error"
                role="alert"
              >
                {consentError}
              </p>
            )}
          </div>

          {subscribedEmail && (
            <div className="newsletter__success" role="status" aria-live="polite">
              <span className="newsletter__success-dot" aria-hidden="true" />
              <p className="newsletter__success-text">
                You&apos;re in. <strong>{subscribedEmail}</strong> is now
                subscribed for early access and VELORA updates.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default Newsletter
