export const SUBSCRIPTION_SOURCE_HUBSPOT_MAP = Object.freeze({
  homepage_footer: 'Website Footer',
  contact_page: 'contact_page',
})

/**
 * Formats a Date instance as YYYY-MM-DD (UTC) for HubSpot date properties.
 */
export function formatHubSpotDate(date = new Date()) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('Invalid subscription date.')
  }

  return date.toISOString().slice(0, 10)
}

/**
 * Maps internal frontend subscription sources to HubSpot dropdown internal values.
 */
export function mapSubscriptionSourceToHubSpot(subscriptionSource) {
  const mappedSource = SUBSCRIPTION_SOURCE_HUBSPOT_MAP[subscriptionSource]
  if (!mappedSource) {
    throw new RangeError(`Unsupported subscription source: ${subscriptionSource}`)
  }

  return mappedSource
}

/**
 * Builds the sanitized HubSpot contact properties payload without invoking HubSpot APIs.
 * Do not log subscriber email, tokens, or personal data.
 */
export function mapNewsletterToHubSpotProperties(validatedPayload, date = new Date()) {
  const properties = {
    email: validatedPayload.email,
    marketing_consent: String(validatedPayload.marketingConsent),
    subscription_source: mapSubscriptionSourceToHubSpot(
      validatedPayload.subscriptionSource
    ),
    subscription_date: formatHubSpotDate(date),
  }

  if (validatedPayload.genderInterest !== undefined) {
    properties.gender_interest = validatedPayload.genderInterest
  }

  return properties
}

/**
 * Validates and prepares a newsletter subscription record for the upcoming HubSpot CRM sync.
 */
export async function processNewsletterSubscription(validatedPayload) {
  // Structured handoff for the upcoming HubSpot CRM integration task.
  // Do not implement HubSpot API HTTP calls yet or log subscriber PII.
  const hubspotProperties = mapNewsletterToHubSpotProperties(validatedPayload)

  return {
    status: 'accepted',
    crmSynced: false,
    subscriptionSource: validatedPayload.subscriptionSource,
    marketingConsent: validatedPayload.marketingConsent,
    subscriptionDate: hubspotProperties.subscription_date,
    ...(validatedPayload.genderInterest !== undefined
      ? { genderInterest: validatedPayload.genderInterest }
      : {}),
  }
}
