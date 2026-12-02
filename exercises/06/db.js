import pg from 'pg'

// Connection pool. The connection settings come from the PG* environment
// variables (PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE), loaded from .env.
const pool = new pg.Pool()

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

// TODO (Manuel): write operations createBook({ title, author, year }) and deleteBook(id).

export default { getBooks, getBookById }
