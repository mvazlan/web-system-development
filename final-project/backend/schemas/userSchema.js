import { z } from 'zod';

export const signupSchema = z.object({
  username: z.string().trim().min(3, 'El usuario necesita al menos 3 caracteres').max(30),
  password: z.string()
    .min(8, 'La contraseña necesita al menos 8 caracteres')
    .regex(/[a-z]/, 'La contraseña necesita una minúscula')
    .regex(/[A-Z]/, 'La contraseña necesita una mayúscula')
    .regex(/[0-9]/, 'La contraseña necesita un número'),
});

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});
