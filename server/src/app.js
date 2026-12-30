import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import healthRouter from './routes/health.routes.js'
import newsletterRouter from './routes/newsletter.routes.js'

const app = express()

app.disable('x-powered-by')

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      const corsError = new Error('Origin not allowed by CORS policy.')
      corsError.statusCode = 403
      callback(corsError)
    },
  }),
)

app.use(express.json({ limit: '16kb' }))

app.use('/api', healthRouter)
app.use('/api', newsletterRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
