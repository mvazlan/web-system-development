import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import bookRouter from './routes/bookRoutes.js'
import { unknownEndpoint } from './middlewares/unknownEndpointMiddleware.js'
import { errorHandler } from './middlewares/errorHandlerMiddleware.js'

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use('/books', bookRouter)
app.use(unknownEndpoint)
app.use(errorHandler)

export default app
