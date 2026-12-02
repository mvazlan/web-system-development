import { z } from 'zod'

// The POST body must contain non-empty strings and an integer year.
export const bookSchema = z.object({
  title: z.string().trim().min(1, 'title is required'),
  author: z.string().trim().min(1, 'author is required'),
  year: z.number().int().min(-2147483648).max(2147483647)
})
