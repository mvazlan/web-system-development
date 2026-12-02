import pool from './pool.js'

const SQL = `
  CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    year INTEGER NOT NULL
  );

  INSERT INTO books (title, author, year)
  VALUES
    ('Clean Code', 'Robert C. Martin', 2008),
    ('Eloquent JavaScript', 'Marijn Haverbeke', 2018),
    ('The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 1999);
`

async function main() {
  console.log('seeding...')
  try {
    await pool.query(SQL)
    console.log('done')
  } catch (error) {
    console.error('Database seed failed:', error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

main()
