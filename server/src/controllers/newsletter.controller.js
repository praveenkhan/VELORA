import { processNewsletterSubscription } from '../services/newsletter.service.js'

export async function subscribeNewsletter(req, res, next) {
  try {
    const result = await processNewsletterSubscription(req.validatedNewsletter)

    res.status(200).json({
      ok: true,
      message: 'Newsletter subscription validated successfully.',
      data: result,
    })
  } catch (error) {
    next(error)
  }
}
