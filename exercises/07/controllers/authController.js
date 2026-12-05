import bcrypt from 'bcrypt';
import { signupSchema } from '../schemas/signupSchema.js';
import { createUser, getUserByUsername } from '../models/userModel.js';

// Parte de Manuel: POST /signup.
export async function signUp(request, response) {
  const validation = signupSchema.safeParse(request.body);

  if (!validation.success) {
    return response.status(400).json({ error: 'invalid signup data' });
  }

  const { username, password } = validation.data;

  if (getUserByUsername(username)) {
    return response.status(409).json({ error: 'username already taken' });
  }

  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  // Revalidar tras el hash para evitar dos registros simultáneos con el mismo nombre.
  if (getUserByUsername(username)) {
    return response.status(409).json({ error: 'username already taken' });
  }

  const user = createUser({ username, passwordHash });

  // Nunca se devuelve ni la contraseña ni el hash.
  return response.status(201).json({ id: user.id, username: user.username });
}

// PARTE DE MARCOS: añadir aquí login (POST /login).
