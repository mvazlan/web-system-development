import pool from '../db/pool.js'

// Marcos: existing read operations, now using the configured pg Pool.
async function getBooks() {
  const result = await pool.query(
    'SELECT id, title, author, year FROM books ORDER BY id'
  )
  return result.rows
}

async function getBookById(id) {
  const result = await pool.query(
    'SELECT id, title, author, year FROM books WHERE id = $1',
    [id]
  )
  return result.rows[0]
}

// Manuel: create and delete using parameterized SQL (Module 06).
async function createBook({ title, author, year }) {
  const result = await pool.query(
    'INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING id, title, author, year',
    [title, author, year]
  )
  return result.rows[0]
}

async function deleteBook(id) {
  const result = await pool.query('DELETE FROM books WHERE id = $1', [id])
  return result.rowCount > 0
}

export default { getBooks, getBookById, createBook, deleteBook }
