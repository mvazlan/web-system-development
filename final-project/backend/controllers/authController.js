import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userModel from "../models/userModel.js";
import { signupSchema, loginSchema } from "../schemas/userSchema.js";

export async function signup(req, res) {
  const result = signupSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const { username, password } = result.data;
  if (await userModel.findByUsername(username)) {
    return res.status(409).json({ error: "Ese nombre de usuario ya existe" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    const user = await userModel.createUser(username, passwordHash);
    return res.status(201).json(user);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "Ese nombre de usuario ya existe" });
    }
    throw error;
  }
}

export async function login(req, res) {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: "Introduce usuario y contraseña" });
  }

  const user = await userModel.findByUsername(result.data.username);
  const correct = user
    ? await bcrypt.compare(result.data.password, user.password_hash)
    : false;
  if (!correct) {
    return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.SECRET,
    { expiresIn: "1h", algorithm: "HS256" },
  );
  return res.json({ token, id: user.id, username: user.username });
}

export async function profile(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) {
    return res.status(401).json({ error: "Usuario no válido" });
  }
  return res.json(user);
}
