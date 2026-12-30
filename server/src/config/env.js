import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'

dotenv.config({
  path: fileURLToPath(new URL('../../.env', import.meta.url)),
})

const DEFAULT_PORT = 4000
const DEFAULT_ALLOWED_ORIGINS = ['http://localhost:5173']

function parsePort(rawPort) {
  const parsed = Number(rawPort)
  if (Number.isInteger(parsed) && parsed > 0 && parsed <= 65535) {
    return parsed
  }
  return DEFAULT_PORT
}

function parseAllowedOrigins(rawOrigins) {
  if (typeof rawOrigins !== 'string' || !rawOrigins.trim()) {
    return DEFAULT_ALLOWED_ORIGINS
  }

  const origins = rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return origins.length > 0 ? origins : DEFAULT_ALLOWED_ORIGINS
}

function parseOptionalSecret(rawValue) {
  return typeof rawValue === 'string' ? rawValue.trim() : ''
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parsePort(process.env.PORT),
  allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
  hubspotAccessToken: parseOptionalSecret(process.env.HUBSPOT_ACCESS_TOKEN),
}
