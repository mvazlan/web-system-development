// Return malformed JSON as 400 and unexpected server errors as JSON.
// This also prevents invalid request bodies from producing an HTML 500.
export const errorHandler = (error, request, response, next) => {
  if (response.headersSent) {
    return next(error)
  }
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'invalid JSON' })
  }
  if (error.status >= 400 && error.status < 500) {
    return response.status(error.status).json({ error: 'invalid request' })
  }
  console.error(error)
  return response.status(500).json({ error: 'internal server error' })
}
