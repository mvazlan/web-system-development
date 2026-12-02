// Manuel: distinguish an unknown URL from an existing book not found.
export function unknownEndpoint(request, response) {
  return response.status(404).json({ error: 'unknown endpoint' })
}

// Express 5 automatically forwards rejected async route handlers here.
// Four arguments are required for an Express error-handling middleware.
export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error)
  }

  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'invalid JSON' })
  }

  // Errors in an HTTP request body should not become an internal server error.
  if (Number.isInteger(error.status) && error.status >= 400 && error.status < 500) {
    return response.status(error.status).json({ error: 'invalid request body' })
  }

  console.error('Unhandled server error:', error)
  return response.status(500).json({ error: 'internal server error' })
}
