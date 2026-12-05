import express from 'express';
import { signUp, login, getProfile } from './controllers/authController.js';
import { requireAuth } from './middlewares/authMiddleware.js';

const app = express();

app.use(express.json());

// Parte de Manuel: registro de usuarios.
app.post('/signup', signUp);

// Parte de Marcos: inicio de sesión y ruta protegida.
app.post('/login', login);
app.get('/profile', requireAuth, getProfile);

// Errores expresados siempre como JSON.
app.use((request, response) => {
  response.status(404).json({ error: 'unknown endpoint' });
});

app.use((error, request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'invalid JSON' });
  }

  console.error(error);
  return response.status(500).json({ error: 'internal server error' });
});

export default app;
