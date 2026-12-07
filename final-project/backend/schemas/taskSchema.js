import { z } from 'zod';

const title = z.string().trim().min(1, 'El título es obligatorio').max(120);
const description = z.string().max(500, 'La descripción es demasiado larga');
const priority = z.enum(['baja', 'media', 'alta']);

export const createTaskSchema = z.object({
  title,
  description: description.optional().default(''),
  completed: z.boolean().optional().default(false),
  priority: priority.optional().default('media'),
});

export const updateTaskSchema = z.object({
  title,
  description,
  completed: z.boolean(),
  priority,
});
