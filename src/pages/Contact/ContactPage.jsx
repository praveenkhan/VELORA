import { useRef, useState } from 'react'
import { ArrowRightIcon } from '../../components/icons/Icons'
import {
  CONTACT_FORM_FIELDS,
  CONTACT_PAGE_CONTENT,
  DEMO_CONTACT_INFO,
} from '../../data/contact'
import { ROUTES } from '../../utils/router'
import ContactNewsletter from './ContactNewsletter'
import './ContactPage.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/

const INITIAL_FORM_VALUES = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

function validateContactValues(values) {
  const nextErrors = {}

  for (const field of CONTACT_FORM_FIELDS) {
    const trimmed = (values[field.id] ?? '').trim()
    if (!trimmed) {
      nextErrors[field.id] = `${field.label} is required.`
      continue
    }

    if (field.id === 'email' && !EMAIL_PATTERN.test(trimmed)) {
      nextErrors[field.id] = 'Please enter a valid email address.'
    }
  }

  return nextErrors
}

function ContactPage({ onNavigate, onDemoSubmit }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES)
  const [errors, setErrors] = useState({})
  const [submittedPreview, setSubmittedPreview] = useState(null)
  const fieldRefs = useRef({})

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleFieldChange = (fieldId, value) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }))
    if (errors[fieldId]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        return updated
      })
    }
    if (submittedPreview) {
      setSubmittedPreview(null)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateContactValues(formValues)
    setErrors(nextErrors)

    const firstInvalid = CONTACT_FORM_FIELDS.find((f) => nextErrors[f.id])
    if (firstInvalid) {
      setSubmittedPreview(null)
      fieldRefs.current[firstInvalid.id]?.focus()
      return
    }

    const cleaned = {
      fullName: formValues.fullName.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    }

    setSubmittedPreview(cleaned)
    setFormValues(INITIAL_FORM_VALUES)
    onDemoSubmit?.(
      `Demo contact form validated for ${cleaned.fullName}. No email was sent in this frontend preview.`,
    )
  }

  return (
    <div className="contact-page">
      <section
        className="contact-section"
        aria-labelledby="contact-page-heading"
      >
        <div className="contact-container">
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="contact-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="contact-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="contact-breadcrumb__current">
              Contact Us
            </span>
          </nav>

          <header className="contact-header">
            <div className="contact-header__main">
              <div className="contact-eyebrow">
                <span className="contact-eyebrow__accent" aria-hidden="true" />
                <span>{CONTACT_PAGE_CONTENT.eyebrow}</span>
              </div>
              <h1 id="contact-page-heading" className="contact-title">
                {CONTACT_PAGE_CONTENT.title}
              </h1>
              <p className="contact-intro">{CONTACT_PAGE_CONTENT.intro}</p>
            </div>

            <div className="contact-header__right">
              <div className="contact-header__meta">
                <span className="contact-header__dot" aria-hidden="true" />
                <span>{CONTACT_PAGE_CONTENT.metaLabel}</span>
              </div>

              <a
                href={ROUTES.home}
                className="contact-return-link"
                onClick={(event) => handleNavClick(event, 'home')}
              >
                <span>{CONTACT_PAGE_CONTENT.returnShoppingLabel}</span>
                <ArrowRightIcon className="contact-return-link__icon" />
              </a>
            </div>
          </header>

          <div className="contact-layout">
            {/* Demo Contact Information Panel */}
            <aside
              className="contact-info-card"
              aria-labelledby="contact-info-heading"
            >
              <div className="contact-info-card__rule" aria-hidden="true" />

              <div>
                <span className="contact-demo-pill">
                  {DEMO_CONTACT_INFO.pill}
                </span>
                <h2 id="contact-info-heading" className="contact-info-card__title">
                  {DEMO_CONTACT_INFO.heading}
                </h2>
                <p className="contact-info-card__desc">
                  {DEMO_CONTACT_INFO.description}
                </p>
              </div>

              <dl className="contact-info-list">
                {DEMO_CONTACT_INFO.items.map((item) => (
                  <div key={item.label} className="contact-info-item">
                    <dt className="contact-info-item__label">{item.label}</dt>
                    <dd className="contact-info-item__value">{item.value}</dd>
                    <dd className="contact-info-item__note">{item.note}</dd>
                  </div>
                ))}
              </dl>

              <div className="contact-info-card__footer">
                <a
                  href={ROUTES.men}
                  className="contact-info-card__shop-btn"
                  onClick={(event) => handleNavClick(event, 'men')}
                >
                  <span>SHOP MEN</span>
                </a>
                <a
                  href={ROUTES.women}
                  className="contact-info-card__shop-btn"
                  onClick={(event) => handleNavClick(event, 'women')}
                >
                  <span>SHOP WOMEN</span>
                </a>
              </div>
            </aside>

            {/* Contact Form Panel */}
            <div className="contact-form-card">
              <div className="contact-form-card__rule" aria-hidden="true" />

              <div className="contact-form-card__head">
                <h2 className="contact-form-card__title">SEND A MESSAGE</h2>
                <p className="contact-form-card__subcopy">
                  All fields are required. This frontend form validates your
                  message locally without sending emails or writing to a
                  database.
                </p>
              </div>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact us demo form"
              >
                <div className="contact-form__grid">
                  {CONTACT_FORM_FIELDS.map((field) => {
                    const errorMessage = errors[field.id]
                    const inputId = `contact-${field.id}`
                    const errorId = `${inputId}-error`

                    return (
                      <div
                        key={field.id}
                        className={`contact-field${
                          field.span === 'full' ? ' contact-field--full' : ''
                        }`}
                      >
                        <label
                          htmlFor={inputId}
                          className="contact-field__label"
                        >
                          <span>{field.label}</span>
                          <span
                            className="contact-field__required"
                            aria-hidden="true"
                          >
                            *
                          </span>
                          <span className="sr-only"> (required)</span>
                        </label>

                        {field.control === 'textarea' ? (
                          <textarea
                            ref={(node) => {
                              fieldRefs.current[field.id] = node
                            }}
                            id={inputId}
                            name={field.id}
                            rows={5}
                            required
                            placeholder={field.placeholder}
                            value={formValues[field.id]}
                            onChange={(event) =>
                              handleFieldChange(field.id, event.target.value)
                            }
                            aria-required="true"
                            aria-invalid={Boolean(errorMessage)}
                            aria-describedby={
                              errorMessage ? errorId : undefined
                            }
                            className={`contact-field__textarea${
                              errorMessage ? ' is-invalid' : ''
                            }`}
                          />
                        ) : (
                          <input
                            ref={(node) => {
                              fieldRefs.current[field.id] = node
                            }}
                            id={inputId}
                            name={field.id}
                            type={field.type}
                            required
                            autoComplete={field.autoComplete}
                            placeholder={field.placeholder}
                            value={formValues[field.id]}
                            onChange={(event) =>
                              handleFieldChange(field.id, event.target.value)
                            }
                            aria-required="true"
                            aria-invalid={Boolean(errorMessage)}
                            aria-describedby={
                              errorMessage ? errorId : undefined
                            }
                            className={`contact-field__input${
                              errorMessage ? ' is-invalid' : ''
                            }`}
                          />
                        )}

                        {errorMessage && (
                          <p
                            id={errorId}
                            className="contact-field__error"
                            role="alert"
                          >
                            {errorMessage}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="contact-form__actions">
                  <button type="submit" className="contact-submit-btn">
                    <span>SUBMIT MESSAGE</span>
                    <ArrowRightIcon className="contact-submit-btn__icon" />
                  </button>

                  <a
                    href={ROUTES.home}
                    className="contact-back-shop-btn"
                    onClick={(event) => handleNavClick(event, 'home')}
                  >
                    RETURN TO SHOPPING
                  </a>
                </div>

                <p className="contact-preview-note">
                  Demo preview only — inquiries are checked in your browser and
                  are not sent or saved anywhere.
                </p>

                {submittedPreview && (
                  <div
                    className="contact-success"
                    role="status"
                    aria-live="polite"
                  >
                    <span
                      className="contact-success__dot"
                      aria-hidden="true"
                    />
                    <div className="contact-success__body">
                      <p className="contact-success__title">
                        DEMO MESSAGE VALIDATED FOR{' '}
                        {submittedPreview.fullName.toUpperCase()}
                      </p>
                      <p className="contact-success__copy">
                        Your inquiry (&ldquo;{submittedPreview.subject}&rdquo;)
                        passed frontend validation. No email was sent and no
                        submission was saved because backend services are not
                        connected yet.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          <ContactNewsletter onDemoSubscribe={onDemoSubmit} />
        </div>
      </section>
    </div>
  )
}

export default ContactPage
