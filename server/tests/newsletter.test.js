import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import app from '../src/app.js'
import {
  formatHubSpotDate,
  mapNewsletterToHubSpotProperties,
  mapSubscriptionSourceToHubSpot,
} from '../src/services/newsletter.service.js'
import { parseNewsletterPayload } from '../src/validators/newsletter.validator.js'

describe('parseNewsletterPayload', () => {
  it('normalizes email (trim + lowercase) and keeps genderInterest undefined when omitted', () => {
    const result = parseNewsletterPayload({
      email: '  Alex.Mercer@Example.COM  ',
      marketingConsent: true,
      subscriptionSource: 'homepage_footer',
    })

    assert.equal(result.ok, true)
    assert.equal(result.data.email, 'alex.mercer@example.com')
    assert.equal(result.data.marketingConsent, true)
    assert.equal(result.data.subscriptionSource, 'homepage_footer')
    assert.equal('genderInterest' in result.data, false)
  })

  it('preserves trimmed genderInterest when provided without inventing defaults', () => {
    const result = parseNewsletterPayload({
      email: 'buyer@velora.test',
      marketingConsent: true,
      subscriptionSource: 'contact_page',
      genderInterest: '  Women  ',
    })

    assert.equal(result.ok, true)
    assert.equal(result.data.genderInterest, 'Women')
  })

  it('omits blank or null genderInterest cleanly', () => {
    const result = parseNewsletterPayload({
      email: 'buyer@velora.test',
      marketingConsent: true,
      subscriptionSource: 'contact_page',
      genderInterest: '   ',
    })

    assert.equal(result.ok, true)
    assert.equal('genderInterest' in result.data, false)
  })

  it('rejects invalid email, missing consent, and unsupported subscriptionSource', () => {
    const result = parseNewsletterPayload({
      email: 'not-valid-email',
      marketingConsent: false,
      subscriptionSource: 'promo_popup',
    })

    assert.equal(result.ok, false)
    assert.equal(result.statusCode, 400)
    assert.deepEqual(
      result.details.map((item) => item.field),
      ['email', 'marketingConsent', 'subscriptionSource'],
    )
  })

  it('rejects non-boolean marketingConsent such as string "true"', () => {
    const result = parseNewsletterPayload({
      email: 'user@example.com',
      marketingConsent: 'true',
      subscriptionSource: 'homepage_footer',
    })

    assert.equal(result.ok, false)
    assert.equal(result.statusCode, 400)
    assert.equal(result.details[0].field, 'marketingConsent')
  })

  it('accepts strictly allowed genderInterest values Men, Women, and Both', () => {
    for (const genderInterest of ['Men', 'Women', 'Both']) {
      const result = parseNewsletterPayload({
        email: 'buyer@velora.test',
        marketingConsent: true,
        subscriptionSource: 'homepage_footer',
        genderInterest,
      })

      assert.equal(result.ok, true)
      assert.equal(result.data.genderInterest, genderInterest)
    }
  })

  it('rejects unsupported or wrongly cased genderInterest values', () => {
    for (const invalidGender of ['All', 'women', 'male', 'Other', 123]) {
      const result = parseNewsletterPayload({
        email: 'buyer@velora.test',
        marketingConsent: true,
        subscriptionSource: 'homepage_footer',
        genderInterest: invalidGender,
      })

      assert.equal(result.ok, false)
      assert.equal(result.statusCode, 400)
      assert.equal(result.details[0].field, 'genderInterest')
    }
  })
})

describe('HubSpot newsletter property mapping', () => {
  it('maps homepage_footer to "Website Footer" and contact_page to "contact_page"', () => {
    assert.equal(mapSubscriptionSourceToHubSpot('homepage_footer'), 'Website Footer')
    assert.equal(mapSubscriptionSourceToHubSpot('contact_page'), 'contact_page')
    assert.throws(() => mapSubscriptionSourceToHubSpot('unknown_source'), RangeError)
  })

  it('formats subscription date as YYYY-MM-DD for HubSpot date property', () => {
    const formatted = formatHubSpotDate(new Date('2026-12-30T23:59:59.999Z'))
    assert.equal(formatted, '2026-12-30')
    assert.match(formatted, /^\d{4}-\d{2}-\d{2}$/)
    assert.throws(() => formatHubSpotDate(new Date('invalid')), TypeError)
  })

  it('builds complete HubSpot properties when genderInterest is supplied', () => {
    const properties = mapNewsletterToHubSpotProperties(
      {
        email: 'buyer@velora.test',
        marketingConsent: true,
        subscriptionSource: 'homepage_footer',
        genderInterest: 'Both',
      },
      new Date('2026-12-30T14:22:00.000Z'),
    )

    assert.deepEqual(properties, {
      email: 'buyer@velora.test',
      marketing_consent: 'true',
      subscription_source: 'Website Footer',
      subscription_date: '2026-12-30',
      gender_interest: 'Both',
    })
  })

  it('omits gender_interest in HubSpot properties when genderInterest is omitted', () => {
    const properties = mapNewsletterToHubSpotProperties(
      {
        email: 'reader@velora.test',
        marketingConsent: true,
        subscriptionSource: 'contact_page',
      },
      new Date('2026-12-30T08:00:00.000Z'),
    )

    assert.deepEqual(properties, {
      email: 'reader@velora.test',
      marketing_consent: 'true',
      subscription_source: 'contact_page',
      subscription_date: '2026-12-30',
    })
    assert.equal('gender_interest' in properties, false)
  })
})

describe('POST /api/newsletter/subscribe', () => {
  let server
  let baseUrl

  before(
    () =>
      new Promise((resolve) => {
        server = app.listen(0, '127.0.0.1', () => {
          const addr = server.address()
          baseUrl = `http://127.0.0.1:${addr.port}`
          resolve()
        })
      }),
  )

  after(
    () =>
      new Promise((resolve) => {
        server.close(() => resolve())
      }),
  )

  it('accepts valid homepage_footer subscription without genderInterest', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: '  Customer@Example.ORG ',
        marketingConsent: true,
        subscriptionSource: 'homepage_footer',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 200)
    assert.equal(body.ok, true)
    assert.equal(body.data.status, 'accepted')
    assert.equal(body.data.crmSynced, false)
    assert.equal(body.data.subscriptionSource, 'homepage_footer')
    assert.equal(body.data.marketingConsent, true)
    assert.equal('genderInterest' in body.data, false)
    assert.equal('email' in body.data, false)
    assert.match(body.data.subscriptionDate, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(!Number.isNaN(Date.parse(body.data.subscriptionDate)))
  })

  it('accepts valid contact_page subscription with optional genderInterest', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'shopper@example.com',
        marketingConsent: true,
        subscriptionSource: 'contact_page',
        genderInterest: 'Men',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 200)
    assert.equal(body.ok, true)
    assert.equal(body.data.subscriptionSource, 'contact_page')
    assert.equal(body.data.genderInterest, 'Men')
  })

  it('returns 400 with consistent JSON shape for invalid email', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'invalid@domain',
        marketingConsent: true,
        subscriptionSource: 'homepage_footer',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 400)
    assert.equal(body.ok, false)
    assert.equal(body.error.statusCode, 400)
    assert.equal(body.error.details[0].field, 'email')
  })

  it('returns 400 when marketingConsent is false', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'shopper@example.com',
        marketingConsent: false,
        subscriptionSource: 'contact_page',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 400)
    assert.equal(body.ok, false)
    assert.equal(body.error.statusCode, 400)
    assert.equal(body.error.details[0].field, 'marketingConsent')
  })

  it('returns 400 for unsupported subscriptionSource', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'shopper@example.com',
        marketingConsent: true,
        subscriptionSource: 'checkout_banner',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 400)
    assert.equal(body.ok, false)
    assert.equal(body.error.statusCode, 400)
    assert.equal(body.error.details[0].field, 'subscriptionSource')
  })

  it('returns 400 for invalid genderInterest on HTTP endpoint', async () => {
    const response = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'shopper@example.com',
        marketingConsent: true,
        subscriptionSource: 'contact_page',
        genderInterest: 'kids',
      }),
    })

    const body = await response.json()
    assert.equal(response.status, 400)
    assert.equal(body.ok, false)
    assert.equal(body.error.statusCode, 400)
    assert.equal(body.error.details[0].field, 'genderInterest')
  })

  it('keeps GET /api/health operational', async () => {
    const response = await fetch(`${baseUrl}/api/health`)
    const body = await response.json()
    assert.equal(response.status, 200)
    assert.equal(body.ok, true)
    assert.equal(body.status, 'ok')
  })
})
