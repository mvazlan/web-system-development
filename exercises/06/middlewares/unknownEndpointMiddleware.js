// Module 05: a custom middleware for non-existent routes.
export const unknownEndpoint = (request, response) => {
  return response.status(404).json({ error: 'unknown endpoint' })
}
