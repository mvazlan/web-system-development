import bookModel from '../models/bookModel.js'
import { bookSchema } from '../db/bookSchema.js'

// Largest value a PostgreSQL INTEGER/SERIAL column can hold.
const MAX_INT = 2147483647

// req.params.id is always a string. Returns the id as a number, or null if it
// can never match a book (not a positive integer or out of the INTEGER range),
// so PostgreSQL never receives an invalid value.
export function parseId(value) {
  if (!/^\d+$/.test(value)) {
    return null
  }
  const id = Number(value)
  return id >= 1 && id <= MAX_INT ? id : null
}

// GET /books -> 200 and an array of books.
export async function getBooks(request, response) {
  const books = await bookModel.getBooks()
  return response.status(200).json(books)
}

// GET /books/:id -> 200 and one book, or JSON error 404.
export async function getBookById(request, response) {
  const id = parseId(request.params.id)
  const book = id === null ? undefined : await bookModel.getBookById(id)

  if (!book) {
    return response.status(404).json({ error: 'book not found' })
  }

  return response.status(200).json(book)
}

// POST /books -> 201 or 400. PostgreSQL generates the id.
export async function createBook(request, response) {
  const validation = bookSchema.safeParse(request.body ?? {})
  if (!validation.success) {
    return response.status(400).json({ error: validation.error.issues[0].message })
  }
  const newBook = await bookModel.createBook(validation.data)
  return response.status(201).json(newBook)
}

// DELETE /books/:id -> 204 when deleted, 404 when missing.
export async function deleteBook(request, response) {
  const id = parseId(request.params.id)
  if (id === null) {
    return response.status(404).json({ error: 'book not found' })
  }
  const deleted = await bookModel.deleteBook(id)
  if (!deleted) {
    return response.status(404).json({ error: 'book not found' })
  }
  return response.status(204).end()
}
