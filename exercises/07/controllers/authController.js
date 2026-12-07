import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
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

// Parte de Marcos: POST /login.
export async function login(request, response) {
  const { username, password } = request.body ?? {};

  if (typeof username !== 'string' || typeof password !== 'string') {
    return response.status(401).json({ error: 'invalid username or password' });
  }

  const user = getUserByUsername(username);
  const passwordCorrect = user === null
    ? false
    : await bcrypt.compare(password, user.passwordHash);

  if (!passwordCorrect) {
    return response.status(401).json({ error: 'invalid username or password' });
  }

  const userForToken = { id: user.id, username: user.username };

  // Diapositiva 42: el token caduca en una hora.
  const token = jwt.sign(userForToken, process.env.SECRET, {
    algorithm: 'HS256',
    expiresIn: 60 * 60,
  });

  return response.status(200).json({ token, username: user.username });
}

// Parte de Marcos: GET /profile (la identidad la pone requireAuth).
export function getProfile(request, response) {
  return response.status(200).json({ id: request.user.id, username: request.user.username });
}
