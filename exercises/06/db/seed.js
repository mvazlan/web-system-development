import db, { initDb, closeDb } from '../db.js'

// Repeatable seed: leave user data alone, and insert each demo book only once.
const exampleBooks = [
  { title: 'Clean Code', author: 'Robert C. Martin', year: 2008 },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt and David Thomas', year: 1999 },
  { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', year: 2018 }
]

try {
  await initDb()
  const existing = await db.getBooks()
  let inserted = 0

  for (const book of exampleBooks) {
    const exists = existing.some(row =>
      row.title === book.title && row.author === book.author && row.year === book.year
    )
    if (!exists) {
      await db.createBook(book)
      inserted++
    }
  }

  console.log(`Seed finished: ${inserted} new books; ${exampleBooks.length} demo books available.`)
} catch (error) {
  console.error('Database seed failed:', error)
  process.exitCode = 1
} finally {
  await closeDb()
}
