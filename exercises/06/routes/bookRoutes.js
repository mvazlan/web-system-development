import { Router } from 'express'
import { getBooks, getBookById, createBook, deleteBook } from '../controllers/bookController.js'

const bookRouter = Router()

// Marcos: read operations.
bookRouter.get('/', getBooks)
bookRouter.get('/:id', getBookById)

// Manuel: write operations.
bookRouter.post('/', createBook)
bookRouter.delete('/:id', deleteBook)

export default bookRouter
