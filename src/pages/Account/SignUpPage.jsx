import AuthPage from './AuthPage'

const SIGNUP_FIELDS = [
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'text',
    autoComplete: 'name',
    placeholder: 'Alex Mercer',
  },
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
    autoComplete: 'new-password',
    placeholder: 'Create a password',
  },
  {
    id: 'confirmPassword',
    label: 'Confirm Password',
    type: 'password',
    autoComplete: 'new-password',
    placeholder: 'Confirm your password',
  },
]

function SignUpPage({ onNavigate, onValidationSuccess }) {
  return (
    <AuthPage
      key="signup"
      mode="signup"
      breadcrumbLabel="Sign Up"
      eyebrow="Join VELORA"
      title="SIGN UP"
      metaLabel="NEW MEMBER"
      editorialKicker="Modern Streetwear"
      editorialHeading="BUILT FOR EVERYDAY MOVEMENT."
      editorialCopy="Create your VELORA profile for streamlined order checkouts, saved details, and future release access."
      formHeading="CREATE YOUR ACCOUNT"
      formSubcopy="Complete your details below to validate your new VELORA profile."
      fields={SIGNUP_FIELDS}
      submitLabel="CREATE ACCOUNT"
      switchPrompt="Already have a VELORA account?"
      switchLinkLabel="LOG IN"
      switchTarget="login"
      buildSuccessMessage={({ fullName, email }) => ({
        title: `PROFILE VALIDATED FOR ${fullName.toUpperCase()}`,
        copy: `All fields matched for ${email}. Account storage and backend sign-up are not active in this preview.`,
        notice: `Sign-up preview validated for ${fullName}. Backend registration is not connected yet.`,
      })}
      onNavigate={onNavigate}
      onValidationSuccess={onValidationSuccess}
    />
  )
}

export default SignUpPage
