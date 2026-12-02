import { Router } from 'express'
import { getBooks, getBookById } from '../controllers/bookController.js'

const bookRouter = Router()

// Marcos: read operations.
bookRouter.get('/', getBooks)
bookRouter.get('/:id', getBookById)

// TODO (Manuel): POST / and DELETE /:id.

export default bookRouter
