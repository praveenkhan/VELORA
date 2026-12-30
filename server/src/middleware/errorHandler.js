export function notFoundHandler(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`)
  error.statusCode = 404
  next(error)
}

export function errorHandler(err, _req, res, next) {
  if (res.headersSent) {
    next(err)
    return
  }

  let statusCode = Number(err.statusCode || err.status) || 500
  let message = err.message || 'Internal server error.'

  if (err.type === 'entity.parse.failed') {
    statusCode = 400
    message = 'Invalid JSON request body.'
  } else if (err.type === 'entity.too.large') {
    statusCode = 413
    message = 'Request payload exceeds the 16kb limit.'
  } else if (statusCode >= 500) {
    message = 'Internal server error.'
  }

  if (statusCode >= 500) {
    console.error('[velora-server] Unhandled error:', err.message)
  }

  res.status(statusCode).json({
    ok: false,
    error: {
      message,
      statusCode,
      ...(Array.isArray(err.details) && err.details.length > 0
        ? { details: err.details }
        : {}),
    },
  })
}
