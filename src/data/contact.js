export const CONTACT_PAGE_CONTENT = {
  eyebrow: 'Customer Care — Demo Preview',
  title: 'CONTACT US',
  metaLabel: 'DEMO FORM & CONTACT INFO',
  intro:
    'Have a sizing, order preview, or collection inquiry? Test our frontend contact form below. Submissions are validated locally for demonstration only.',
  returnShoppingLabel: 'RETURN TO SHOPPING',
}

export const DEMO_CONTACT_INFO = {
  pill: 'DEMO CONTACT DETAILS ONLY',
  heading: 'GET IN TOUCH',
  description:
    'The contact details below are sample placeholders for this frontend preview—no live email server, phone desk, or office address is represented.',
  items: [
    {
      label: 'Demo Email',
      value: 'support@velora-demo.example',
      note: 'Placeholder address — emails are not sent.',
    },
    {
      label: 'Demo Phone',
      value: '+1 (555) 010-2026',
      note: 'Sample support number — preview only.',
    },
    {
      label: 'Demo Hours',
      value: 'Mon – Fri · 9:00 AM – 6:00 PM EST',
      note: 'Placeholder support schedule.',
    },
    {
      label: 'Demo Location',
      value: '240 Sample District, Preview Suite 4B',
      note: 'Fictional placeholder studio address.',
    },
  ],
}

export const CONTACT_FORM_FIELDS = [
  {
    id: 'fullName',
    label: 'Full Name',
    type: 'text',
    autoComplete: 'name',
    placeholder: 'Alex Mercer',
    control: 'input',
  },
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'alex@example.com',
    control: 'input',
  },
  {
    id: 'subject',
    label: 'Subject',
    type: 'text',
    autoComplete: 'off',
    placeholder: 'Sizing inquiry or collection question',
    control: 'input',
    span: 'full',
  },
  {
    id: 'message',
    label: 'Message',
    autoComplete: 'off',
    placeholder: 'Share how we can help with your VELORA inquiry...',
    control: 'textarea',
    span: 'full',
  },
]

export const CONTACT_NEWSLETTER_CONTENT = {
  eyebrow: 'NEWSLETTER SUBSCRIPTION',
  heading: 'Stay in the Loop',
  description:
    'Get the latest arrivals, exclusive offers and style updates from VELORA.',
  emailPlaceholder: 'Enter your email address',
  ctaLabel: 'Subscribe',
  consentLabel:
    'I agree to receive promotional emails from VELORA. I can unsubscribe anytime.',
  errors: {
    emailRequired: 'Please enter your email address.',
    emailInvalid: 'Please enter a valid email address.',
    consentRequired:
      'Please check the marketing consent box before subscribing.',
  },
}
