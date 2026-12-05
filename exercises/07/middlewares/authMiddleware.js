import jwt from 'jsonwebtoken';

// Parte de Marcos: middleware propio que exige "Authorization: Bearer <token>".
export function requireAuth(request, response, next) {
  const authorization = request.get('authorization');

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return response.status(401).json({ error: 'token missing' });
  }

  const token = authorization.replace('Bearer ', '').trim();

  if (!token) {
    return response.status(401).json({ error: 'token missing' });
  }

  let decodedToken;
  try {
    // Se verifica la firma (no basta con decodificar) y solo se acepta HS256.
    decodedToken = jwt.verify(token, process.env.SECRET, { algorithms: ['HS256'] });
  } catch {
    return response.status(401).json({ error: 'token invalid' });
  }

  if (!decodedToken.id || !decodedToken.username) {
    return response.status(401).json({ error: 'token invalid' });
  }

  request.user = { id: decodedToken.id, username: decodedToken.username };
  next();
}
