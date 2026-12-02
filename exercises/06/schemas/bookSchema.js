import { z } from 'zod'

// Each field follows the literal requirements of Module 06.
// The year range is the range of PostgreSQL's INTEGER type, to avoid a 500
// caused by a database error for an otherwise syntactically valid integer.
export const bookSchema = z.object({
  title: z.string().trim().min(1, 'title is required'),
  author: z.string().trim().min(1, 'author is required'),
  year: z.number().int().min(-2147483648).max(2147483647)
})
