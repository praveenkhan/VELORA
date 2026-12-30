import { Router } from 'express'

const healthRouter = Router()

healthRouter.get('/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    status: 'ok',
    service: 'velora-server',
    message: 'VELORA API server is running.',
    timestamp: new Date().toISOString(),
  })
})

export default healthRouter
