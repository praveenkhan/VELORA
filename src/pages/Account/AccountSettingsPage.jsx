import { useRef, useState } from 'react'
import { AccountIcon, ArrowRightIcon } from '../../components/icons/Icons'
import { ROUTES } from '../../utils/router'
import './AccountSettingsPage.css'

const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/
const MIN_PASSWORD_LENGTH = 8

const DEMO_ACCOUNT_INITIAL = {
  fullName: 'Alex Mercer',
  email: 'alex.mercer@velora-demo.com',
}

const INITIAL_PASSWORD_VALUES = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

const INITIAL_EMAIL_PREFS = {
  orderUpdates: true,
  promotionalEmails: false,
  newCollectionAnnouncements: true,
  marketingConsent: false,
}

const INITIAL_PRIVACY_PREFS = {
  stylePersonalization: true,
  essentialAnalytics: true,
  publicProfilePreview: false,
}

const ACCOUNT_FIELDS = [
  {
    id: 'fullName',
    label: 'Registered Name',
    type: 'text',
    autoComplete: 'name',
    placeholder: 'Alex Mercer',
  },
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'alex.mercer@velora-demo.com',
  },
]

const PASSWORD_FIELDS = [
  {
    id: 'currentPassword',
    label: 'Current Password',
    autoComplete: 'current-password',
    placeholder: 'Enter current password',
  },
  {
    id: 'newPassword',
    label: 'New Password',
    autoComplete: 'new-password',
    placeholder: 'Minimum 8 characters',
  },
  {
    id: 'confirmPassword',
    label: 'Confirm New Password',
    autoComplete: 'new-password',
    placeholder: 'Re-enter new password',
  },
]

const EMAIL_TOGGLE_ITEMS = [
  {
    id: 'orderUpdates',
    label: 'Order updates',
    description:
      'Dispatch alerts, delivery milestones, and return notifications for your orders.',
  },
  {
    id: 'promotionalEmails',
    label: 'Promotional emails',
    description:
      'Seasonal offers, private archive access, and member pricing previews.',
  },
  {
    id: 'newCollectionAnnouncements',
    label: 'New collection announcements',
    description:
      'First look alerts when new VELORA Men’s and Women’s streetwear drops launch.',
  },
]

const PRIVACY_TOGGLE_ITEMS = [
  {
    id: 'stylePersonalization',
    label: 'Storefront style personalization',
    description:
      'Use local browsing context to tailor Men’s and Women’s collection highlights.',
  },
  {
    id: 'essentialAnalytics',
    label: 'Performance & diagnostic telemetry',
    description:
      'Anonymous frontend performance checks (UI preview toggle only).',
  },
  {
    id: 'publicProfilePreview',
    label: 'Public member badge visibility',
    description:
      'Display demo member status externally. Off by default for privacy.',
  },
]

function validateAccountInfo(values) {
  const nextErrors = {}
  const name = values.fullName.trim()
  const email = values.email.trim()

  if (!name) {
    nextErrors.fullName = 'Registered Name is required.'
  }
  if (!email) {
    nextErrors.email = 'Email Address is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    nextErrors.email = 'Please enter a valid email address.'
  }

  return nextErrors
}

function validatePasswordFields(values) {
  const nextErrors = {}
  const current = values.currentPassword ?? ''
  const next = values.newPassword ?? ''
  const confirm = values.confirmPassword ?? ''

  if (!current.trim()) {
    nextErrors.currentPassword = 'Current Password is required.'
  }

  if (!next.trim()) {
    nextErrors.newPassword = 'New Password is required.'
  } else if (next.length < MIN_PASSWORD_LENGTH) {
    nextErrors.newPassword = `New Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
  } else if (current && next === current) {
    nextErrors.newPassword =
      'New Password must be different from Current Password.'
  }

  if (!confirm.trim()) {
    nextErrors.confirmPassword = 'Confirm New Password is required.'
  } else if (confirm !== next) {
    nextErrors.confirmPassword = 'New passwords do not match.'
  }

  return nextErrors
}

function AccountSettingsPage({ onNavigate, onDemoAction }) {
  const [accountInfo, setAccountInfo] = useState(DEMO_ACCOUNT_INITIAL)
  const [accountDraft, setAccountDraft] = useState(DEMO_ACCOUNT_INITIAL)
  const [isEditingAccount, setIsEditingAccount] = useState(false)
  const [accountErrors, setAccountErrors] = useState({})

  const [passwords, setPasswords] = useState(INITIAL_PASSWORD_VALUES)
  const [visiblePasswords, setVisiblePasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  })
  const [passwordErrors, setPasswordErrors] = useState({})
  const [passwordFeedback, setPasswordFeedback] = useState('')

  const [emailPrefs, setEmailPrefs] = useState(INITIAL_EMAIL_PREFS)
  const [marketingError, setMarketingError] = useState('')
  const [privacyPrefs, setPrivacyPrefs] = useState(INITIAL_PRIVACY_PREFS)
  const [deletionFeedback, setDeletionFeedback] = useState('')
  const [saveFeedback, setSaveFeedback] = useState('')

  const accountInputRefs = useRef({})
  const passwordInputRefs = useRef({})
  const consentInputRef = useRef(null)

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleStartEditAccount = () => {
    setAccountDraft(accountInfo)
    setAccountErrors({})
    setIsEditingAccount(true)
    setSaveFeedback('')
  }

  const handleCancelEditAccount = () => {
    setAccountDraft(accountInfo)
    setAccountErrors({})
    setIsEditingAccount(false)
  }

  const handleAccountFieldChange = (fieldId, value) => {
    setAccountDraft((prev) => ({ ...prev, [fieldId]: value }))
    if (accountErrors[fieldId]) {
      setAccountErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        return updated
      })
    }
    if (saveFeedback) setSaveFeedback('')
  }

  const handleApplyAccountEdit = () => {
    const nextErrors = validateAccountInfo(accountDraft)
    setAccountErrors(nextErrors)

    const firstInvalid = ACCOUNT_FIELDS.find((f) => nextErrors[f.id])
    if (firstInvalid) {
      accountInputRefs.current[firstInvalid.id]?.focus()
      return
    }

    const cleaned = {
      fullName: accountDraft.fullName.trim(),
      email: accountDraft.email.trim(),
    }
    setAccountInfo(cleaned)
    setAccountDraft(cleaned)
    setIsEditingAccount(false)
    const msg =
      'Account information updated in demo preview only. No database record was modified.'
    setSaveFeedback(msg)
    onDemoAction?.(msg)
  }

  const handlePasswordChange = (fieldId, value) => {
    setPasswords((prev) => ({ ...prev, [fieldId]: value }))
    if (
      passwordErrors[fieldId] ||
      (fieldId === 'newPassword' && passwordErrors.confirmPassword)
    ) {
      setPasswordErrors((prev) => {
        const updated = { ...prev }
        delete updated[fieldId]
        if (fieldId === 'newPassword') {
          delete updated.confirmPassword
        }
        return updated
      })
    }
    if (passwordFeedback) setPasswordFeedback('')
    if (saveFeedback) setSaveFeedback('')
  }

  const handleTogglePasswordVisibility = (fieldId) => {
    setVisiblePasswords((prev) => ({ ...prev, [fieldId]: !prev[fieldId] }))
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validatePasswordFields(passwords)
    setPasswordErrors(nextErrors)

    const firstInvalid = PASSWORD_FIELDS.find((f) => nextErrors[f.id])
    if (firstInvalid) {
      setPasswordFeedback('')
      passwordInputRefs.current[firstInvalid.id]?.focus()
      return
    }

    setPasswords(INITIAL_PASSWORD_VALUES)
    const msg =
      'Password inputs validated in UI preview only. Real password changes require backend authentication and were not performed.'
    setPasswordFeedback(msg)
    onDemoAction?.(msg)
  }

  const handleEmailPrefChange = (prefId, checked) => {
    setEmailPrefs((prev) => {
      const next = { ...prev, [prefId]: checked }
      if (
        (prefId === 'marketingConsent' && checked) ||
        (prefId === 'promotionalEmails' && !checked)
      ) {
        setMarketingError('')
      }
      return next
    })
    if (saveFeedback) setSaveFeedback('')
  }

  const handlePrivacyToggle = (prefId, checked) => {
    setPrivacyPrefs((prev) => ({ ...prev, [prefId]: checked }))
    if (saveFeedback) setSaveFeedback('')
  }

  const handleDemoDeletionRequest = () => {
    const msg =
      'Demo-only action: Account deletion is not active without a backend. No account or shopping data was deleted.'
    setDeletionFeedback(msg)
    onDemoAction?.(msg)
  }

  const handleSaveAllChanges = () => {
    if (isEditingAccount) {
      const nextAccountErrors = validateAccountInfo(accountDraft)
      setAccountErrors(nextAccountErrors)
      const firstBadAccount = ACCOUNT_FIELDS.find(
        (f) => nextAccountErrors[f.id],
      )
      if (firstBadAccount) {
        setSaveFeedback('')
        accountInputRefs.current[firstBadAccount.id]?.focus()
        return
      }
      const cleaned = {
        fullName: accountDraft.fullName.trim(),
        email: accountDraft.email.trim(),
      }
      setAccountInfo(cleaned)
      setAccountDraft(cleaned)
      setIsEditingAccount(false)
    }

    const hasPasswordInput = PASSWORD_FIELDS.some(
      (f) => (passwords[f.id] ?? '').length > 0,
    )
    if (hasPasswordInput) {
      const nextPassErrors = validatePasswordFields(passwords)
      setPasswordErrors(nextPassErrors)
      const firstBadPass = PASSWORD_FIELDS.find((f) => nextPassErrors[f.id])
      if (firstBadPass) {
        setSaveFeedback('')
        passwordInputRefs.current[firstBadPass.id]?.focus()
        return
      }
    }

    if (emailPrefs.promotionalEmails && !emailPrefs.marketingConsent) {
      setMarketingError(
        'Please check the marketing consent checkbox to receive promotional emails.',
      )
      setSaveFeedback('')
      consentInputRef.current?.focus()
      return
    }

    setMarketingError('')
    if (hasPasswordInput) {
      setPasswords(INITIAL_PASSWORD_VALUES)
      setPasswordFeedback(
        'Password fields validated in UI preview only — no real password update occurred.',
      )
    }

    const msg =
      'Demo settings updated locally in this view. Changes are not permanently saved because no database is connected.'
    setSaveFeedback(msg)
    onDemoAction?.(msg)
  }

  const handleResetAll = () => {
    setAccountInfo(DEMO_ACCOUNT_INITIAL)
    setAccountDraft(DEMO_ACCOUNT_INITIAL)
    setIsEditingAccount(false)
    setAccountErrors({})
    setPasswords(INITIAL_PASSWORD_VALUES)
    setPasswordErrors({})
    setPasswordFeedback('')
    setEmailPrefs(INITIAL_EMAIL_PREFS)
    setMarketingError('')
    setPrivacyPrefs(INITIAL_PRIVACY_PREFS)
    setDeletionFeedback('')
    setSaveFeedback(
      'Demo settings reset to default preview values. No database was touched.',
    )
  }

  return (
    <div className="settings-page">
      <section
        className="settings-section"
        aria-labelledby="settings-page-heading"
      >
        <div className="settings-container">
          <nav className="settings-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="settings-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="settings-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <a
              href={ROUTES.profile}
              className="settings-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'profile')}
            >
              My Profile
            </a>
            <span className="settings-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="settings-breadcrumb__current">
              Account Settings
            </span>
          </nav>

          <header className="settings-header">
            <div className="settings-header__main">
              <div className="settings-eyebrow">
                <span className="settings-eyebrow__accent" aria-hidden="true" />
                <span>Preferences &amp; Security — UI Preview</span>
              </div>
              <h1 id="settings-page-heading" className="settings-title">
                ACCOUNT SETTINGS
              </h1>
            </div>

            <div className="settings-header__right">
              <div className="settings-header__meta">
                <span className="settings-header__dot" aria-hidden="true" />
                <span>DEMO UI ONLY</span>
              </div>

              <a
                href={ROUTES.profile}
                className="settings-profile-link"
                onClick={(event) => handleNavClick(event, 'profile')}
              >
                ← BACK TO PROFILE
              </a>
            </div>
          </header>

          <div className="settings-layout">
            {/* Left Account Navigation Sidebar */}
            <aside className="settings-sidebar">
              <div className="settings-nav-card">
                <div className="settings-nav-card__rule" aria-hidden="true" />
                <div className="settings-nav-card__head">
                  <AccountIcon className="settings-nav-card__icon" />
                  <span className="settings-nav-card__title">ACCOUNT MENU</span>
                </div>

                <nav aria-label="Account navigation">
                  <ul className="settings-nav-list">
                    <li>
                      <a
                        href={ROUTES.profile}
                        className="settings-nav-btn"
                        onClick={(event) => handleNavClick(event, 'profile')}
                      >
                        <span className="settings-nav-btn__index">01</span>
                        <span>My Profile</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={ROUTES.orders}
                        className="settings-nav-btn"
                        onClick={(event) => handleNavClick(event, 'orders')}
                      >
                        <span className="settings-nav-btn__index">02</span>
                        <span>My Orders</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={ROUTES.accountSettings}
                        className="settings-nav-btn is-active"
                        aria-current="page"
                        onClick={(event) =>
                          handleNavClick(event, 'account-settings')
                        }
                      >
                        <span className="settings-nav-btn__index">03</span>
                        <span>Account Settings</span>
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="settings-nav-btn is-logout"
                        onClick={() => {
                          onDemoAction?.(
                            'Demo logout preview — no real session is active. Your shopping bag stays intact.',
                          )
                          onNavigate?.('login')
                        }}
                      >
                        <span className="settings-nav-btn__index">04</span>
                        <span>Logout</span>
                      </button>
                    </li>
                  </ul>
                </nav>

                <p className="settings-nav-card__note">
                  Frontend UI preview only. Backend authentication, password
                  hashing, and database storage are not connected.
                </p>
              </div>
            </aside>

            {/* Right Settings Sections */}
            <div className="settings-content">
              {/* 01: Account Information */}
              <section
                className="settings-card"
                aria-labelledby="settings-account-heading"
              >
                <div
                  className="settings-card__top-rule settings-card__top-rule--dark"
                  aria-hidden="true"
                />

                <div className="settings-card__head">
                  <div>
                    <span className="settings-demo-pill">DEMO DATA ONLY</span>
                    <h2
                      id="settings-account-heading"
                      className="settings-card__title"
                    >
                      01 / ACCOUNT INFORMATION
                    </h2>
                    <p className="settings-card__subtitle">
                      Registered demo member details displayed for this frontend
                      session.
                    </p>
                  </div>

                  {!isEditingAccount && (
                    <button
                      type="button"
                      className="settings-edit-btn"
                      onClick={handleStartEditAccount}
                    >
                      EDIT
                    </button>
                  )}
                </div>

                {!isEditingAccount ? (
                  <dl className="settings-info-grid">
                    <div className="settings-info-item">
                      <dt className="settings-info-item__label">
                        Registered Name
                      </dt>
                      <dd className="settings-info-item__value">
                        {accountInfo.fullName}
                      </dd>
                    </div>

                    <div className="settings-info-item">
                      <dt className="settings-info-item__label">Email</dt>
                      <dd className="settings-info-item__value">
                        {accountInfo.email}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="settings-inline-edit">
                    <div className="settings-form-grid">
                      {ACCOUNT_FIELDS.map((field) => {
                        const errorMessage = accountErrors[field.id]
                        const inputId = `settings-${field.id}`
                        const errorId = `${inputId}-error`

                        return (
                          <div key={field.id} className="settings-field">
                            <label
                              htmlFor={inputId}
                              className="settings-field__label"
                            >
                              <span>{field.label}</span>
                              <span
                                className="settings-field__required"
                                aria-hidden="true"
                              >
                                *
                              </span>
                            </label>

                            <input
                              ref={(node) => {
                                accountInputRefs.current[field.id] = node
                              }}
                              id={inputId}
                              name={field.id}
                              type={field.type}
                              required
                              autoComplete={field.autoComplete}
                              placeholder={field.placeholder}
                              value={accountDraft[field.id]}
                              onChange={(event) =>
                                handleAccountFieldChange(
                                  field.id,
                                  event.target.value,
                                )
                              }
                              aria-required="true"
                              aria-invalid={Boolean(errorMessage)}
                              aria-describedby={
                                errorMessage ? errorId : undefined
                              }
                              className={`settings-field__input${
                                errorMessage ? ' is-invalid' : ''
                              }`}
                            />

                            {errorMessage && (
                              <p
                                id={errorId}
                                className="settings-field__error"
                                role="alert"
                              >
                                {errorMessage}
                              </p>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    <div className="settings-inline-edit__actions">
                      <button
                        type="button"
                        className="settings-btn settings-btn--primary"
                        onClick={handleApplyAccountEdit}
                      >
                        APPLY PREVIEW
                      </button>
                      <button
                        type="button"
                        className="settings-btn"
                        onClick={handleCancelEditAccount}
                      >
                        CANCEL
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* 02: Change Password */}
              <section
                className="settings-card"
                aria-labelledby="settings-password-heading"
              >
                <div
                  className="settings-card__top-rule settings-card__top-rule--accent"
                  aria-hidden="true"
                />

                <div className="settings-card__head">
                  <div>
                    <h2
                      id="settings-password-heading"
                      className="settings-card__title"
                    >
                      02 / CHANGE PASSWORD
                    </h2>
                    <p className="settings-card__subtitle">
                      Frontend validation preview (minimum 8 characters). Real
                      password updates are disabled until backend auth connects.
                    </p>
                  </div>
                </div>

                <form
                  className="settings-password-form"
                  onSubmit={handlePasswordSubmit}
                  noValidate
                  aria-label="Change password preview"
                >
                  <div className="settings-password-list">
                    {PASSWORD_FIELDS.map((field) => {
                      const errorMessage = passwordErrors[field.id]
                      const isVisible = visiblePasswords[field.id]
                      const inputId = `settings-${field.id}`
                      const errorId = `${inputId}-error`

                      return (
                        <div key={field.id} className="settings-field">
                          <label
                            htmlFor={inputId}
                            className="settings-field__label"
                          >
                            <span>{field.label}</span>
                            <span
                              className="settings-field__required"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </label>

                          <div
                            className={`settings-password-wrap${
                              errorMessage ? ' is-invalid' : ''
                            }`}
                          >
                            <input
                              ref={(node) => {
                                passwordInputRefs.current[field.id] = node
                              }}
                              id={inputId}
                              name={field.id}
                              type={isVisible ? 'text' : 'password'}
                              required
                              autoComplete={field.autoComplete}
                              placeholder={field.placeholder}
                              value={passwords[field.id]}
                              onChange={(event) =>
                                handlePasswordChange(
                                  field.id,
                                  event.target.value,
                                )
                              }
                              aria-required="true"
                              aria-invalid={Boolean(errorMessage)}
                              aria-describedby={
                                errorMessage ? errorId : undefined
                              }
                              className="settings-password-input"
                            />

                            <button
                              type="button"
                              className="settings-password-toggle"
                              aria-label={`${isVisible ? 'Hide' : 'Show'} ${field.label}`}
                              aria-pressed={isVisible}
                              onClick={() =>
                                handleTogglePasswordVisibility(field.id)
                              }
                            >
                              {isVisible ? 'HIDE' : 'SHOW'}
                            </button>
                          </div>

                          {errorMessage && (
                            <p
                              id={errorId}
                              className="settings-field__error"
                              role="alert"
                            >
                              {errorMessage}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  <div className="settings-password-actions">
                    <button
                      type="submit"
                      className="settings-btn settings-btn--primary"
                    >
                      UPDATE PASSWORD (DEMO)
                    </button>
                  </div>

                  {passwordFeedback && (
                    <div
                      className="settings-feedback"
                      role="status"
                      aria-live="polite"
                    >
                      <span
                        className="settings-feedback__dot"
                        aria-hidden="true"
                      />
                      <div className="settings-feedback__body">
                        <p className="settings-feedback__title">
                          DEMO PASSWORD VALIDATION
                        </p>
                        <p className="settings-feedback__copy">
                          {passwordFeedback}
                        </p>
                      </div>
                    </div>
                  )}
                </form>
              </section>

              {/* 03: Email Preferences */}
              <section
                className="settings-card"
                aria-labelledby="settings-email-heading"
              >
                <div className="settings-card__head">
                  <div>
                    <h2
                      id="settings-email-heading"
                      className="settings-card__title"
                    >
                      03 / EMAIL PREFERENCES
                    </h2>
                    <p className="settings-card__subtitle">
                      Choose which storefront communications to preview in this
                      interface.
                    </p>
                  </div>
                </div>

                <div className="settings-toggle-list">
                  {EMAIL_TOGGLE_ITEMS.map((item) => (
                    <label
                      key={item.id}
                      htmlFor={`email-pref-${item.id}`}
                      className="settings-toggle-row"
                    >
                      <span className="settings-toggle-row__text">
                        <span className="settings-toggle-row__label">
                          {item.label}
                        </span>
                        <span className="settings-toggle-row__desc">
                          {item.description}
                        </span>
                      </span>

                      <input
                        id={`email-pref-${item.id}`}
                        type="checkbox"
                        className="settings-checkbox"
                        checked={emailPrefs[item.id]}
                        onChange={(event) =>
                          handleEmailPrefChange(item.id, event.target.checked)
                        }
                      />
                    </label>
                  ))}
                </div>

                {/* Separate Marketing Consent Control (Unchecked by Default) */}
                <div className="settings-consent-box">
                  <label
                    htmlFor="settings-marketing-consent"
                    className="settings-consent-label"
                  >
                    <input
                      ref={consentInputRef}
                      id="settings-marketing-consent"
                      type="checkbox"
                      className="settings-checkbox"
                      checked={emailPrefs.marketingConsent}
                      aria-invalid={Boolean(marketingError)}
                      aria-describedby={
                        marketingError ? 'settings-marketing-error' : undefined
                      }
                      onChange={(event) =>
                        handleEmailPrefChange(
                          'marketingConsent',
                          event.target.checked,
                        )
                      }
                    />
                    <span className="settings-consent-text">
                      <span className="settings-consent-title">
                        MARKETING CONSENT
                      </span>
                      <span className="settings-consent-copy">
                        I agree to receive promotional emails and marketing
                        communications from VELORA. I can withdraw consent at
                        any time.
                      </span>
                    </span>
                  </label>

                  {marketingError && (
                    <p
                      id="settings-marketing-error"
                      className="settings-field__error settings-consent-error"
                      role="alert"
                    >
                      {marketingError}
                    </p>
                  )}
                </div>
              </section>

              {/* 04: Privacy Settings & Demo-Only Deletion */}
              <section
                className="settings-card"
                aria-labelledby="settings-privacy-heading"
              >
                <div className="settings-card__head">
                  <div>
                    <h2
                      id="settings-privacy-heading"
                      className="settings-card__title"
                    >
                      04 / PRIVACY SETTINGS
                    </h2>
                    <p className="settings-card__subtitle">
                      Manage local privacy UI preferences and inspect the
                      demo-only account removal section.
                    </p>
                  </div>
                </div>

                <div className="settings-toggle-list">
                  {PRIVACY_TOGGLE_ITEMS.map((item) => (
                    <label
                      key={item.id}
                      htmlFor={`privacy-pref-${item.id}`}
                      className="settings-toggle-row"
                    >
                      <span className="settings-toggle-row__text">
                        <span className="settings-toggle-row__label">
                          {item.label}
                        </span>
                        <span className="settings-toggle-row__desc">
                          {item.description}
                        </span>
                      </span>

                      <input
                        id={`privacy-pref-${item.id}`}
                        type="checkbox"
                        className="settings-checkbox"
                        checked={privacyPrefs[item.id]}
                        onChange={(event) =>
                          handlePrivacyToggle(item.id, event.target.checked)
                        }
                      />
                    </label>
                  ))}
                </div>

                <div
                  className="settings-danger-zone"
                  role="region"
                  aria-labelledby="settings-delete-heading"
                >
                  <div className="settings-danger-zone__content">
                    <span className="settings-danger-zone__pill">
                      DEMO-ONLY — ACCOUNT DELETION DISABLED
                    </span>
                    <h3
                      id="settings-delete-heading"
                      className="settings-danger-zone__title"
                    >
                      DELETE ACCOUNT
                    </h3>
                    <p className="settings-danger-zone__copy">
                      Frontend preview placeholder only. No database or live
                      account exists, and pressing this button will not delete
                      any account, profile, or shopping bag items.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="settings-danger-btn"
                    onClick={handleDemoDeletionRequest}
                  >
                    REQUEST DELETION (DEMO)
                  </button>
                </div>

                {deletionFeedback && (
                  <div
                    className="settings-feedback settings-feedback--spaced"
                    role="status"
                    aria-live="polite"
                  >
                    <span
                      className="settings-feedback__dot"
                      aria-hidden="true"
                    />
                    <div className="settings-feedback__body">
                      <p className="settings-feedback__title">
                        DEMO-ONLY ACCOUNT SAFETY NOTICE
                      </p>
                      <p className="settings-feedback__copy">
                        {deletionFeedback}
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Global Save Changes Bar */}
              <div className="settings-save-bar">
                <div className="settings-save-bar__actions">
                  <button
                    type="button"
                    className="settings-save-btn"
                    onClick={handleSaveAllChanges}
                  >
                    <span>SAVE CHANGES</span>
                    <ArrowRightIcon className="settings-save-btn__icon" />
                  </button>

                  <button
                    type="button"
                    className="settings-btn"
                    onClick={handleResetAll}
                  >
                    RESET DEFAULTS
                  </button>

                  <a
                    href={ROUTES.profile}
                    className="settings-btn"
                    onClick={(event) => handleNavClick(event, 'profile')}
                  >
                    BACK TO PROFILE
                  </a>
                </div>

                {saveFeedback && (
                  <div
                    className="settings-feedback"
                    role="status"
                    aria-live="polite"
                  >
                    <span
                      className="settings-feedback__dot"
                      aria-hidden="true"
                    />
                    <div className="settings-feedback__body">
                      <p className="settings-feedback__title">
                        DEMO-ONLY SETTINGS FEEDBACK
                      </p>
                      <p className="settings-feedback__copy">{saveFeedback}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AccountSettingsPage
