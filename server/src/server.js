import app from './app.js'
import { env } from './config/env.js'

const server = app.listen(env.port, () => {
  console.log(
    `VELORA API server listening on http://localhost:${env.port} (${env.nodeEnv})`,
  )
})

function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down VELORA API server...`)
  server.close(() => {
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
