import { useRef, useState } from 'react'
import { ArrowRightIcon } from '../../components/icons/Icons'
import { CONTACT_NEWSLETTER_CONTENT } from '../../data/contact'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/

function ContactNewsletter({ onDemoSubscribe }) {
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
      nextEmailError = CONTACT_NEWSLETTER_CONTENT.errors.emailRequired
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextEmailError = CONTACT_NEWSLETTER_CONTENT.errors.emailInvalid
    }

    if (!hasConsent) {
      nextConsentError = CONTACT_NEWSLETTER_CONTENT.errors.consentRequired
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
    onDemoSubscribe?.(
      `Demo newsletter preview validated for ${trimmedEmail}. No email or subscriber record was saved.`,
    )
  }

  return (
    <section
      className="contact-newsletter"
      aria-labelledby="contact-newsletter-heading"
    >
      <div className="contact-newsletter__rule" aria-hidden="true" />

      <div className="contact-newsletter__inner">
        <div className="contact-newsletter__intro">
          <div className="contact-newsletter__eyebrow">
            <span
              className="contact-newsletter__eyebrow-accent"
              aria-hidden="true"
            />
            <span>{CONTACT_NEWSLETTER_CONTENT.eyebrow}</span>
          </div>

          <h2
            id="contact-newsletter-heading"
            className="contact-newsletter__heading"
          >
            {CONTACT_NEWSLETTER_CONTENT.heading}
          </h2>

          <p className="contact-newsletter__description">
            {CONTACT_NEWSLETTER_CONTENT.description}
          </p>
        </div>

        <form
          className="contact-newsletter__form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact page newsletter subscription"
        >
          <div className="contact-newsletter__field-group">
            <div className="contact-newsletter__input-row">
              <label htmlFor="contact-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="contact-newsletter-email"
                name="newsletterEmail"
                type="email"
                required
                autoComplete="email"
                placeholder={CONTACT_NEWSLETTER_CONTENT.emailPlaceholder}
                value={email}
                onChange={handleEmailChange}
                aria-required="true"
                aria-invalid={Boolean(emailError)}
                aria-describedby={
                  emailError ? 'contact-newsletter-email-error' : undefined
                }
                className={`contact-newsletter__input${
                  emailError ? ' is-invalid' : ''
                }`}
              />

              <button type="submit" className="contact-newsletter__submit">
                <span>{CONTACT_NEWSLETTER_CONTENT.ctaLabel}</span>
                <ArrowRightIcon className="contact-newsletter__submit-icon" />
              </button>
            </div>

            {emailError && (
              <p
                id="contact-newsletter-email-error"
                className="contact-newsletter__error"
                role="alert"
              >
                {emailError}
              </p>
            )}
          </div>

          <div className="contact-newsletter__consent-group">
            <label
              htmlFor="contact-newsletter-consent"
              className="contact-newsletter__consent-label"
            >
              <input
                ref={consentInputRef}
                id="contact-newsletter-consent"
                name="newsletterMarketingConsent"
                type="checkbox"
                checked={hasConsent}
                onChange={handleConsentChange}
                aria-required="true"
                aria-invalid={Boolean(consentError)}
                aria-describedby={
                  consentError ? 'contact-newsletter-consent-error' : undefined
                }
                className={`contact-newsletter__checkbox${
                  consentError ? ' is-invalid' : ''
                }`}
              />
              <span
                className="contact-newsletter__checkbox-box"
                aria-hidden="true"
              />
              <span className="contact-newsletter__consent-text">
                {CONTACT_NEWSLETTER_CONTENT.consentLabel}
              </span>
            </label>

            {consentError && (
              <p
                id="contact-newsletter-consent-error"
                className="contact-newsletter__error"
                role="alert"
              >
                {consentError}
              </p>
            )}
          </div>

          {subscribedEmail && (
            <div
              className="contact-newsletter__success"
              role="status"
              aria-live="polite"
            >
              <span
                className="contact-newsletter__success-dot"
                aria-hidden="true"
              />
              <p className="contact-newsletter__success-text">
                Demo preview confirmed: <strong>{subscribedEmail}</strong>{' '}
                passed newsletter validation. No emails are sent and no
                subscriber data is stored yet.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default ContactNewsletter
