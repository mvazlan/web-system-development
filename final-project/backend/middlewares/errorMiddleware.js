export function unknownEndpoint(req, res) {
  return res.status(404).json({ error: 'Ruta no encontrada' });
}

// Express llama aquí cuando falla una petición o una operación asíncrona.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON no válido' });
  }
  console.error('Error interno:', error);
  return res.status(500).json({ error: 'Error interno del servidor' });
}
