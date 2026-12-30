import { useRef, useState } from 'react'
import { ArrowRightIcon } from '../../components/icons/Icons'
import { ROUTES } from '../../utils/router'
import './AuthPage.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/

const EDITORIAL_PERKS = [
  'Track international orders and bag selections across sessions once backend accounts connect.',
  'Faster checkout with saved customer contact details and preferred delivery addresses.',
  'Early previews on limited VELORA capsule drops and seasonal restocks.',
]

function validateAuthFields(fields, values) {
  const nextErrors = {}

  for (const field of fields) {
    const rawValue = values[field.id] ?? ''
    const trimmed = rawValue.trim()

    if (!trimmed) {
      nextErrors[field.id] = `${field.label} is required.`
      continue
    }

    if (field.id === 'email' && !EMAIL_PATTERN.test(trimmed)) {
      nextErrors[field.id] = 'Please enter a valid email address.'
      continue
    }

    if (
      field.id === 'confirmPassword' &&
      rawValue !== (values.password ?? '')
    ) {
      nextErrors[field.id] = 'Passwords do not match.'
    }
  }

  return nextErrors
}

function AuthPage({
  mode,
  breadcrumbLabel,
  eyebrow,
  title,
  metaLabel,
  editorialKicker,
  editorialHeading,
  editorialCopy,
  formHeading,
  formSubcopy,
  fields,
  submitLabel,
  switchPrompt,
  switchLinkLabel,
  switchTarget,
  buildSuccessMessage,
  onNavigate,
  onValidationSuccess,
}) {
  const initialValues = Object.fromEntries(fields.map((field) => [field.id, '']))
  const [formValues, setFormValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [confirmedState, setConfirmedState] = useState(null)
  const inputRefs = useRef({})

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleFieldChange = (fieldId, value) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }))

    if (errors[fieldId] || (fieldId === 'password' && errors.confirmPassword)) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        if (fieldId === 'password') {
          delete updated.confirmPassword
        }
        return updated
      })
    }

    if (confirmedState) {
      setConfirmedState(null)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateAuthFields(fields, formValues)
    setErrors(nextErrors)

    const firstInvalidField = fields.find((field) => nextErrors[field.id])
    if (firstInvalidField) {
      setConfirmedState(null)
      inputRefs.current[firstInvalidField.id]?.focus()
      return
    }

    const submittedData = Object.fromEntries(
      fields.map((field) => [
        field.id,
        field.type === 'password'
          ? formValues[field.id]
          : formValues[field.id].trim(),
      ]),
    )
    const feedback = buildSuccessMessage(submittedData)
    setConfirmedState(feedback)
    onValidationSuccess?.(feedback.notice)
  }

  return (
    <div className="auth-page">
      <section className="auth-section" aria-labelledby="auth-page-heading">
        <div className="auth-container">
          <nav className="auth-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="auth-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="auth-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="auth-breadcrumb__current">
              {breadcrumbLabel}
            </span>
          </nav>

          <header className="auth-header">
            <div className="auth-header__main">
              <div className="auth-eyebrow">
                <span className="auth-eyebrow__accent" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
              <h1 id="auth-page-heading" className="auth-title">
                {title}
              </h1>
            </div>

            <div className="auth-header__meta">
              <span className="auth-header__dot" aria-hidden="true" />
              <span>{metaLabel}</span>
            </div>
          </header>

          <div className="auth-layout">
            <aside className="auth-editorial" aria-label="VELORA account overview">
              <div className="auth-editorial__top-rule" aria-hidden="true" />

              <div>
                <p className="auth-editorial__kicker">{editorialKicker}</p>
                <h2 className="auth-editorial__heading">{editorialHeading}</h2>
                <p className="auth-editorial__copy">{editorialCopy}</p>
              </div>

              <ul className="auth-perks">
                {EDITORIAL_PERKS.map((perk, index) => (
                  <li key={perk} className="auth-perks__item">
                    <span className="auth-perks__index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="auth-perks__text">{perk}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="auth-card">
              <div className="auth-card__top-rule" aria-hidden="true" />

              <nav className="auth-tabs" aria-label="Account mode switch">
                <a
                  href={ROUTES.login}
                  className={`auth-tabs__link${
                    mode === 'login' ? ' is-active' : ''
                  }`}
                  aria-current={mode === 'login' ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, 'login')}
                >
                  LOG IN
                </a>
                <a
                  href={ROUTES.signup}
                  className={`auth-tabs__link${
                    mode === 'signup' ? ' is-active' : ''
                  }`}
                  aria-current={mode === 'signup' ? 'page' : undefined}
                  onClick={(event) => handleNavClick(event, 'signup')}
                >
                  SIGN UP
                </a>
              </nav>

              <div className="auth-card__intro">
                <h2 className="auth-card__heading">{formHeading}</h2>
                <p className="auth-card__subcopy">{formSubcopy}</p>
              </div>

              <form
                className="auth-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label={formHeading}
              >
                {fields.map((field) => {
                  const errorMessage = errors[field.id]
                  const inputId = `${mode}-${field.id}`
                  const errorId = `${inputId}-error`

                  return (
                    <div key={field.id} className="auth-field">
                      <label htmlFor={inputId} className="auth-field__label">
                        <span>{field.label}</span>
                        <span
                          className="auth-field__required"
                          aria-hidden="true"
                        >
                          *
                        </span>
                        <span className="sr-only"> (required)</span>
                      </label>

                      <input
                        ref={(node) => {
                          inputRefs.current[field.id] = node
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
                        aria-describedby={errorMessage ? errorId : undefined}
                        className={`auth-field__input${
                          errorMessage ? ' is-invalid' : ''
                        }`}
                      />

                      {errorMessage && (
                        <p
                          id={errorId}
                          className="auth-field__error"
                          role="alert"
                        >
                          {errorMessage}
                        </p>
                      )}
                    </div>
                  )
                })}

                <button type="submit" className="auth-submit">
                  <span>{submitLabel}</span>
                  <ArrowRightIcon className="auth-submit__icon" />
                </button>
              </form>

              <p className="auth-preview-note">
                Frontend preview — inputs are validated locally with no live
                authentication yet.
              </p>

              {confirmedState && (
                <div className="auth-success" role="status" aria-live="polite">
                  <span className="auth-success__dot" aria-hidden="true" />
                  <div className="auth-success__body">
                    <p className="auth-success__title">
                      {confirmedState.title}
                    </p>
                    <p className="auth-success__copy">{confirmedState.copy}</p>
                  </div>
                </div>
              )}

              <div className="auth-switch">
                <span>{switchPrompt}</span>
                <a
                  href={ROUTES[switchTarget]}
                  className="auth-switch__link"
                  onClick={(event) => handleNavClick(event, switchTarget)}
                >
                  {switchLinkLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AuthPage
