const EMAIL_PATTERN = /^[^\s@]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/
const MAX_EMAIL_LENGTH = 254

export const ALLOWED_SUBSCRIPTION_SOURCES = Object.freeze([
  'homepage_footer',
  'contact_page',
])

export const ALLOWED_GENDER_INTERESTS = Object.freeze([
  'Men',
  'Women',
  'Both',
])

const ALLOWED_SOURCE_SET = new Set(ALLOWED_SUBSCRIPTION_SOURCES)
const ALLOWED_GENDER_SET = new Set(ALLOWED_GENDER_INTERESTS)

export function parseNewsletterPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      ok: false,
      statusCode: 400,
      message: 'Request body must be a JSON object.',
      details: [{ field: 'body', message: 'Expected a JSON object payload.' }],
    }
  }

  const errors = []

  // Email: required string, trimmed and lowercased
  let normalizedEmail = ''
  if (typeof body.email !== 'string' || !body.email.trim()) {
    errors.push({
      field: 'email',
      message: 'Email address is required.',
    })
  } else {
    normalizedEmail = body.email.trim().toLowerCase()
    if (
      normalizedEmail.length > MAX_EMAIL_LENGTH ||
      !EMAIL_PATTERN.test(normalizedEmail)
    ) {
      errors.push({
        field: 'email',
        message: 'Please provide a valid email address.',
      })
    }
  }

  // Marketing consent: must be strictly true
  if (body.marketingConsent !== true) {
    errors.push({
      field: 'marketingConsent',
      message: 'Marketing consent must be explicitly accepted (true).',
    })
  }

  // Subscription source: must match allowlisted origins
  let normalizedSource = ''
  if (typeof body.subscriptionSource !== 'string') {
    errors.push({
      field: 'subscriptionSource',
      message:
        'Subscription source must be one of: homepage_footer, contact_page.',
    })
  } else {
    normalizedSource = body.subscriptionSource.trim()
    if (!ALLOWED_SOURCE_SET.has(normalizedSource)) {
      errors.push({
        field: 'subscriptionSource',
        message:
          'Unsupported subscription source. Allowed values: homepage_footer, contact_page.',
      })
    }
  }

  // Gender interest: optional; strictly validate non-empty values against Men, Women, Both
  let normalizedGenderInterest
  if (body.genderInterest !== undefined && body.genderInterest !== null) {
    if (typeof body.genderInterest !== 'string') {
      errors.push({
        field: 'genderInterest',
        message: 'Gender interest must be a string when provided.',
      })
    } else {
      const trimmedGender = body.genderInterest.trim()
      if (trimmedGender.length > 0) {
        if (!ALLOWED_GENDER_SET.has(trimmedGender)) {
          errors.push({
            field: 'genderInterest',
            message: `Gender interest must be one of: ${ALLOWED_GENDER_INTERESTS.join(', ')}.`,
          })
        } else {
          normalizedGenderInterest = trimmedGender
        }
      }
    }
  }

  if (errors.length > 0) {
    return {
      ok: false,
      statusCode: 400,
      message: errors[0].message,
      details: errors,
    }
  }

  const data = {
    email: normalizedEmail,
    marketingConsent: true,
    subscriptionSource: normalizedSource,
  }

  if (normalizedGenderInterest !== undefined) {
    data.genderInterest = normalizedGenderInterest
  }

  return {
    ok: true,
    data,
  }
}

export function validateNewsletterSubscribe(req, _res, next) {
  const result = parseNewsletterPayload(req.body)

  if (!result.ok) {
    const validationError = new Error(result.message)
    validationError.statusCode = result.statusCode
    validationError.details = result.details
    next(validationError)
    return
  }

  req.validatedNewsletter = result.data
  next()
}
