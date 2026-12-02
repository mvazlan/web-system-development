import pg from 'pg'

// Module 06 requires DB_* variables from .env. Keep fallback support for the
// PG* variables used in Marcos's original setup (node-postgres defaults).
// Every HTTP request reuses this single connection pool.
const pool = new pg.Pool({
  host: process.env.DB_HOST ?? process.env.PGHOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? process.env.PGPORT ?? 5432),
  user: process.env.DB_USER ?? process.env.PGUSER ?? 'postgres',
  password: process.env.DB_PASSWORD ?? process.env.PGPASSWORD,
  database: process.env.DB_NAME ?? process.env.PGDATABASE ?? 'books'
})

// Creates the books table if it does not exist yet.
// The database generates the id (SERIAL) and year is stored as an INTEGER.
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id     SERIAL PRIMARY KEY,
      title  TEXT    NOT NULL,
      author TEXT    NOT NULL,
      year   INTEGER NOT NULL
    )
  `)
}

// Closes every connection of the pool (useful when the tests finish).
export async function closeDb() {
  await pool.end()
}

async function getBooks() {
  const result = await pool.query(
    'SELECT id, title, author, year FROM books ORDER BY id'
  )
  return result.rows
}

// Returns the book or undefined. Parameterized query ($1) to avoid SQL injection.
async function getBookById(id) {
  const result = await pool.query(
    'SELECT id, title, author, year FROM books WHERE id = $1',
    [id]
  )
  return result.rows[0]
}

// Manuel: book creation. PostgreSQL generates id via SERIAL.
// A parameterized query keeps request values out of the SQL source text.
async function createBook({ title, author, year }) {
  const result = await pool.query(
    'INSERT INTO books (title, author, year) VALUES ($1, $2, $3) RETURNING id, title, author, year',
    [title, author, year]
  )
  return result.rows[0]
}

// Manuel: the DELETE result tells us whether an existing row was removed.
async function deleteBook(id) {
  const result = await pool.query('DELETE FROM books WHERE id = $1', [id])
  return result.rowCount === 1
}

export default { getBooks, getBookById, createBook, deleteBook }
