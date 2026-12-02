import app from './app.js'
import { initDb } from './db.js'

// The assignment requires the server to listen on port 3000.
const PORT = 3000

// Make sure the books table exists before accepting requests.
await initDb()

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
