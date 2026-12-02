import { before, after, test } from 'node:test'
import assert from 'node:assert/strict'
import app from '../app.js'
import db, { initDb, closeDb } from '../db.js'

let server
let baseUrl
const createdIds = new Set()
let createdBook

before(async () => {
  // Use only the database selected through .env; never drop or truncate tables.
  await initDb()
  server = app.listen(0)
  await new Promise((resolve, reject) => {
    if (server.listening) return resolve()
    server.once('listening', resolve)
    server.once('error', reject)
  })
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  try {
    // Clean up ONLY books created by this test run, not other users' data.
    for (const id of createdIds) {
      await db.deleteBook(id)
    }
  } finally {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve())
      })
    }
    await closeDb()
  }
})

async function send(path, options) {
  return fetch(`${baseUrl}${path}`, options)
}

function jsonRequest(data) {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }
}

async function readJson(response) {
  assert.match(response.headers.get('content-type') ?? '', /application\/json/i)
  return response.json()
}

function isBook(book) {
  assert.deepEqual(Object.keys(book).sort(), ['author', 'id', 'title', 'year'])
  assert.equal(Number.isInteger(book.id), true)
  assert.ok(book.id > 0)
  assert.equal(typeof book.title, 'string')
  assert.equal(typeof book.author, 'string')
  assert.equal(Number.isInteger(book.year), true)
}

test('GET / serves the welcome page as HTML', async () => {
  const response = await send('/')
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type') ?? '', /text\/html/i)
  assert.match(await response.text(), /Books API/)
})

test('GET /books returns 200 with a JSON array', async () => {
  const response = await send('/books')
  assert.equal(response.status, 200)
  assert.equal(Array.isArray(await readJson(response)), true)
})

test('POST /books returns 201 and generates a PostgreSQL id', async () => {
  const input = {
    title: `API Test Book ${process.pid}-${Date.now()}`,
    author: 'Test Author',
    year: 2024
  }
  const response = await send('/books', jsonRequest(input))
  assert.equal(response.status, 201)
  createdBook = await readJson(response)
  if (Number.isInteger(createdBook.id)) createdIds.add(createdBook.id)
  isBook(createdBook)
  assert.equal(createdBook.title, input.title)
  assert.equal(createdBook.author, input.author)
  assert.equal(createdBook.year, input.year)
})

test('GET /books and GET /books/:id return the persisted book', async () => {
  const singleResponse = await send(`/books/${createdBook.id}`)
  assert.equal(singleResponse.status, 200)
  assert.deepEqual(await readJson(singleResponse), createdBook)

  const allResponse = await send('/books')
  assert.equal(allResponse.status, 200)
  const books = await readJson(allResponse)
  assert.deepEqual(books.find(book => book.id === createdBook.id), createdBook)
})

test('POST /books trims strings and ignores client ids/extra fields', async () => {
  const response = await send('/books', jsonRequest({
    id: 99999999,
    title: '  Trimmed title  ',
    author: '  Trimmed author  ',
    year: 2000,
    extra: 'not stored'
  }))
  assert.equal(response.status, 201)
  const book = await readJson(response)
  if (Number.isInteger(book.id)) createdIds.add(book.id)
  isBook(book)
  assert.notEqual(book.id, 99999999)
  assert.equal(book.title, 'Trimmed title')
  assert.equal(book.author, 'Trimmed author')
})

test('POST /books rejects every invalid body with 400 JSON and inserts nothing', async () => {
  const cases = [
    { author: 'Author', year: 2024 },
    { title: '', author: 'Author', year: 2024 },
    { title: '   ', author: 'Author', year: 2024 },
    { title: 23, author: 'Author', year: 2024 },
    { title: 'Title', year: 2024 },
    { title: 'Title', author: '', year: 2024 },
    { title: 'Title', author: '    ', year: 2024 },
    { title: 'Title', author: 55, year: 2024 },
    { title: 'Title', author: 'Author' },
    { title: 'Title', author: 'Author', year: '2024' },
    { title: 'Title', author: 'Author', year: 2024.5 },
    { title: 'Title', author: 'Author', year: 2147483648 },
    { title: 'Title', author: 'Author', year: -2147483649 },
    null,
    [],
    {}
  ]
  const original = await readJson(await send('/books'))
  for (const data of cases) {
    const response = await send('/books', jsonRequest(data))
    assert.equal(response.status, 400, `Expected 400 for ${JSON.stringify(data)}`)
    const error = await readJson(response)
    assert.equal(typeof error.error, 'string')
    assert.ok(error.error.length > 0)
  }
  const current = await readJson(await send('/books'))
  assert.deepEqual(current, original, 'Invalid requests must not insert any books')
})

test('GET /books/:id returns 404 JSON for unknown or malformed IDs', async () => {
  const books = await readJson(await send('/books'))
  const ids = new Set(books.map(book => book.id))
  let missingId = 1
  while (ids.has(missingId)) missingId++

  for (const id of [String(missingId), 'abc', '1abc', '-1', '2147483648']) {
    const response = await send(`/books/${id}`)
    assert.equal(response.status, 404)
    assert.deepEqual(await readJson(response), { error: 'book not found' })
  }
})

test('DELETE /books/:id returns 204 with no body and then 404 JSON', async () => {
  const response = await send(`/books/${createdBook.id}`, { method: 'DELETE' })
  assert.equal(response.status, 204)
  assert.equal(await response.text(), '')

  const afterDeleteGet = await send(`/books/${createdBook.id}`)
  assert.equal(afterDeleteGet.status, 404)
  assert.deepEqual(await readJson(afterDeleteGet), { error: 'book not found' })

  const secondDelete = await send(`/books/${createdBook.id}`, { method: 'DELETE' })
  assert.equal(secondDelete.status, 404)
  assert.deepEqual(await readJson(secondDelete), { error: 'book not found' })
})

test('DELETE /books/:id rejects unknown and invalid IDs with 404 JSON', async () => {
  const books = await readJson(await send('/books'))
  const ids = new Set(books.map(book => book.id))
  let missingId = 1
  while (ids.has(missingId)) missingId++

  for (const id of [String(missingId), 'abc', '2147483648']) {
    const response = await send(`/books/${id}`, { method: 'DELETE' })
    assert.equal(response.status, 404)
    assert.deepEqual(await readJson(response), { error: 'book not found' })
  }
})

test('Unknown routes are handled by custom middleware with 404 JSON', async () => {
  const response = await send('/this-route-does-not-exist')
  assert.equal(response.status, 404)
  assert.deepEqual(await readJson(response), { error: 'unknown endpoint' })
})

test('Malformed JSON is a 400 JSON error (not a server error)', async () => {
  const response = await send('/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{"title":'
  })
  assert.equal(response.status, 400)
  assert.deepEqual(await readJson(response), { error: 'invalid JSON' })
})
