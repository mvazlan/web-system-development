import express from 'express';
import { signUp } from './controllers/authController.js';

const app = express();

app.use(express.json());

// Parte de Manuel: registro de usuarios.
app.post('/signup', signUp);

// PARTE DE MARCOS: registrar aquí POST /login y GET /profile.
// La ruta /profile debe usar el middleware propio de autenticación.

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
