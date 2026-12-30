import AuthPage from './AuthPage'

const LOGIN_FIELDS = [
  {
    id: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'alex@example.com',
  },
  {
    id: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'current-password',
    placeholder: 'Enter your password',
  },
]

function LoginPage({ onNavigate, onValidationSuccess }) {
  return (
    <AuthPage
      key="login"
      mode="login"
      breadcrumbLabel="Login"
      eyebrow="Member Access"
      title="LOG IN"
      metaLabel="VELORA ACCOUNT"
      editorialKicker="Everyday Style. Elevated."
      editorialHeading="WELCOME BACK TO VELORA."
      editorialCopy="Access your VELORA account to prepare faster international checkouts and upcoming member features."
      formHeading="SIGN IN WITH EMAIL"
      formSubcopy="Enter your email address and password to continue."
      fields={LOGIN_FIELDS}
      submitLabel="LOG IN"
      switchPrompt="New to VELORA?"
      switchLinkLabel="CREATE ACCOUNT"
      switchTarget="signup"
      buildSuccessMessage={({ email }) => ({
        title: `CREDENTIALS CHECKED FOR ${email.toUpperCase()}`,
        copy: 'Form validation passed. Backend authentication and user sessions are not connected yet.',
        notice: `Login preview validated for ${email}. Backend authentication is not connected yet.`,
      })}
      onNavigate={onNavigate}
      onValidationSuccess={onValidationSuccess}
    />
  )
}

export default LoginPage
