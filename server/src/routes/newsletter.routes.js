import { Router } from 'express'
import { subscribeNewsletter } from '../controllers/newsletter.controller.js'
import { validateNewsletterSubscribe } from '../validators/newsletter.validator.js'

const newsletterRouter = Router()

newsletterRouter.post(
  '/newsletter/subscribe',
  validateNewsletterSubscribe,
  subscribeNewsletter,
)

export default newsletterRouter
