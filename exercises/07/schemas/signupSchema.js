import { z } from 'zod';

// Diapositiva 83: al menos 3 caracteres y 8 caracteres.
export const signupSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
});
