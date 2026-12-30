import { useRef, useState } from 'react'
import { AccountIcon, ArrowRightIcon } from '../../components/icons/Icons'
import { ROUTES } from '../../utils/router'
import './ProfilePage.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/
const PHONE_ALLOWED_PATTERN = /^[+]?[\d\s().-]+$/

const DEMO_PROFILE_INITIAL = {
  fullName: 'Alex Mercer',
  email: 'alex.mercer@velora-demo.com',
  phone: '+1 555 014 8920',
}

const PROFILE_FIELDS = [
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'text',
    autoComplete: 'name',
    placeholder: 'Alex Mercer',
    span: 'full',
  },
  {
    id: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'alex.mercer@velora-demo.com',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: '+1 555 014 8920',
  },
]

const ACCOUNT_NAV_ITEMS = [
  { id: 'profile', label: 'My Profile', index: '01' },
  { id: 'orders', label: 'My Orders', index: '02' },
  { id: 'settings', label: 'Account Settings', index: '03' },
  { id: 'logout', label: 'Logout', index: '04' },
]

const NAV_ROUTE_MAP = {
  orders: { targetId: 'orders', href: ROUTES.orders },
  settings: { targetId: 'account-settings', href: ROUTES.accountSettings },
}

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'VL'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function validateProfileValues(values) {
  const nextErrors = {}

  for (const field of PROFILE_FIELDS) {
    const trimmed = (values[field.id] ?? '').trim()
    if (!trimmed) {
      nextErrors[field.id] = `${field.label} is required.`
      continue
    }

    if (field.id === 'email' && !EMAIL_PATTERN.test(trimmed)) {
      nextErrors[field.id] = 'Please enter a valid email address.'
      continue
    }

    if (field.id === 'phone') {
      const digitCount = trimmed.replace(/\D/g, '').length
      if (!PHONE_ALLOWED_PATTERN.test(trimmed) || digitCount < 7) {
        nextErrors[field.id] = 'Please enter a valid phone number.'
      }
    }
  }

  return nextErrors
}

function ProfilePage({ onNavigate, onDemoAction }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState(DEMO_PROFILE_INITIAL)
  const [draft, setDraft] = useState(DEMO_PROFILE_INITIAL)
  const [errors, setErrors] = useState({})
  const [demoFeedback, setDemoFeedback] = useState('')
  const inputRefs = useRef({})

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleAccountNavSelect = (itemId) => {
    if (itemId === 'logout') {
      onDemoAction?.(
        'Demo logout preview — no real session is active. Your shopping bag stays intact.',
      )
      onNavigate?.('login')
      return
    }
    setActiveTab(itemId)
  }

  const handleJumpToEdit = () => {
    setActiveTab('profile')
    inputRefs.current.fullName?.focus()
  }

  const handleFieldChange = (fieldId, value) => {
    setDraft((prev) => ({ ...prev, [fieldId]: value }))
    if (errors[fieldId]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        return updated
      })
    }
    if (demoFeedback) {
      setDemoFeedback('')
    }
  }

  const handleResetDemo = () => {
    setDraft(profile)
    setErrors({})
    setDemoFeedback(
      'Demo preview reset to displayed values. No backend data was modified.',
    )
  }

  const handleSaveChanges = (event) => {
    event.preventDefault()

    const nextErrors = validateProfileValues(draft)
    setErrors(nextErrors)

    const firstInvalid = PROFILE_FIELDS.find((field) => nextErrors[field.id])
    if (firstInvalid) {
      setDemoFeedback('')
      inputRefs.current[firstInvalid.id]?.focus()
      return
    }

    const updatedProfile = {
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
    }

    setProfile(updatedProfile)
    setDraft(updatedProfile)
    const message =
      'Demo UI preview updated locally. Changes are temporary and not saved to a database.'
    setDemoFeedback(message)
    onDemoAction?.(message)
  }

  return (
    <div className="profile-page">
      <section
        className="profile-section"
        aria-labelledby="profile-page-heading"
      >
        <div className="profile-container">
          <nav className="profile-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="profile-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="profile-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="profile-breadcrumb__current">
              My Profile
            </span>
          </nav>

          <header className="profile-header">
            <div className="profile-header__main">
              <div className="profile-eyebrow">
                <span className="profile-eyebrow__accent" aria-hidden="true" />
                <span>Account Dashboard — UI Preview</span>
              </div>
              <h1 id="profile-page-heading" className="profile-title">
                MY PROFILE
              </h1>
            </div>

            <div className="profile-header__meta">
              <span className="profile-header__dot" aria-hidden="true" />
              <span>DEMO ACCOUNT</span>
            </div>
          </header>

          <div className="profile-layout">
            {/* Left Account Navigation */}
            <aside className="profile-sidebar">
              <div className="profile-nav-card">
                <div className="profile-nav-card__rule" aria-hidden="true" />
                <div className="profile-nav-card__head">
                  <AccountIcon className="profile-nav-card__icon" />
                  <span className="profile-nav-card__title">ACCOUNT MENU</span>
                </div>

                <nav aria-label="Account navigation">
                  <ul className="profile-nav-list">
                    {ACCOUNT_NAV_ITEMS.map((item) => {
                      const isActive = activeTab === item.id
                      const isLogout = item.id === 'logout'
                      const routeConfig = NAV_ROUTE_MAP[item.id]
                      return (
                        <li key={item.id} className="profile-nav-item">
                          {routeConfig ? (
                            <a
                              href={routeConfig.href}
                              className="profile-nav-btn"
                              onClick={(event) =>
                                handleNavClick(event, routeConfig.targetId)
                              }
                            >
                              <span className="profile-nav-btn__index">
                                {item.index}
                              </span>
                              <span className="profile-nav-btn__label">
                                {item.label}
                              </span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              className={`profile-nav-btn${
                                isActive ? ' is-active' : ''
                              }${isLogout ? ' is-logout' : ''}`}
                              aria-current={isActive ? 'page' : undefined}
                              onClick={() => handleAccountNavSelect(item.id)}
                            >
                              <span className="profile-nav-btn__index">
                                {item.index}
                              </span>
                              <span className="profile-nav-btn__label">
                                {item.label}
                              </span>
                            </button>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </nav>

                <p className="profile-nav-card__note">
                  Frontend preview only. Backend authentication and database
                  storage are not connected yet.
                </p>
              </div>
            </aside>

            {/* Right Active Content Panel */}
            <div className="profile-content">
              {activeTab === 'profile' && (
                <>
                  {/* Displayed Demo Profile Information */}
                  <section
                    className="profile-summary-card"
                    aria-labelledby="profile-info-heading"
                  >
                    <div
                      className="profile-summary-card__top-rule"
                      aria-hidden="true"
                    />
                    <div className="profile-summary-top">
                      <div className="profile-identity">
                        <div className="profile-avatar" aria-hidden="true">
                          <span>{getInitials(profile.fullName)}</span>
                          <span className="profile-avatar__dot" />
                        </div>

                        <div className="profile-identity__text">
                          <span className="profile-demo-pill">
                            DEMO PROFILE PREVIEW
                          </span>
                          <h2
                            id="profile-info-heading"
                            className="profile-identity__name"
                          >
                            {profile.fullName}
                          </h2>
                          <p className="profile-identity__sub">
                            International Streetwear Member (Preview Data)
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="profile-edit-jump"
                        onClick={handleJumpToEdit}
                      >
                        EDIT PROFILE
                      </button>
                    </div>

                    <dl className="profile-info-grid">
                      <div className="profile-info-item">
                        <dt className="profile-info-item__label">Full Name</dt>
                        <dd className="profile-info-item__value">
                          {profile.fullName}
                        </dd>
                      </div>

                      <div className="profile-info-item">
                        <dt className="profile-info-item__label">Email</dt>
                        <dd className="profile-info-item__value">
                          {profile.email}
                        </dd>
                      </div>

                      <div className="profile-info-item">
                        <dt className="profile-info-item__label">
                          Phone Number
                        </dt>
                        <dd className="profile-info-item__value">
                          {profile.phone}
                        </dd>
                      </div>
                    </dl>
                  </section>

                  {/* Edit Profile Form */}
                  <section
                    className="profile-edit-card"
                    aria-labelledby="profile-edit-heading"
                  >
                    <div className="profile-edit-card__header">
                      <h2
                        id="profile-edit-heading"
                        className="profile-edit-card__title"
                      >
                        EDIT PROFILE
                      </h2>
                      <p className="profile-edit-card__subtitle">
                        Preview editing your details below. Changes apply only
                        to this browser view and will not persist after reload.
                      </p>
                    </div>

                    <form
                      className="profile-form"
                      onSubmit={handleSaveChanges}
                      noValidate
                      aria-label="Edit demo profile details"
                    >
                      <div className="profile-form__grid">
                        {PROFILE_FIELDS.map((field) => {
                          const errorMessage = errors[field.id]
                          const inputId = `profile-${field.id}`
                          const errorId = `${inputId}-error`

                          return (
                            <div
                              key={field.id}
                              className={`profile-field${
                                field.span === 'full'
                                  ? ' profile-field--full'
                                  : ''
                              }`}
                            >
                              <label
                                htmlFor={inputId}
                                className="profile-field__label"
                              >
                                <span>{field.label}</span>
                                <span
                                  className="profile-field__required"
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
                                value={draft[field.id]}
                                onChange={(event) =>
                                  handleFieldChange(
                                    field.id,
                                    event.target.value,
                                  )
                                }
                                aria-required="true"
                                aria-invalid={Boolean(errorMessage)}
                                aria-describedby={
                                  errorMessage ? errorId : undefined
                                }
                                className={`profile-field__input${
                                  errorMessage ? ' is-invalid' : ''
                                }`}
                              />

                              {errorMessage && (
                                <p
                                  id={errorId}
                                  className="profile-field__error"
                                  role="alert"
                                >
                                  {errorMessage}
                                </p>
                              )}
                            </div>
                          )
                        })}
                      </div>

                      <div className="profile-form__actions">
                        <button type="submit" className="profile-save-btn">
                          <span>SAVE CHANGES</span>
                          <ArrowRightIcon className="profile-save-btn__icon" />
                        </button>

                        <button
                          type="button"
                          className="profile-reset-btn"
                          onClick={handleResetDemo}
                        >
                          RESET PREVIEW
                        </button>
                      </div>

                      {demoFeedback && (
                        <div
                          className="profile-feedback"
                          role="status"
                          aria-live="polite"
                        >
                          <span
                            className="profile-feedback__dot"
                            aria-hidden="true"
                          />
                          <div className="profile-feedback__body">
                            <p className="profile-feedback__title">
                              DEMO-ONLY PREVIEW FEEDBACK
                            </p>
                            <p className="profile-feedback__copy">
                              {demoFeedback}
                            </p>
                          </div>
                        </div>
                      )}
                    </form>
                  </section>
                </>
              )}

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
