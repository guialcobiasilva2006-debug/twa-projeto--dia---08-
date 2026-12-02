import express from 'express'
import { notFound, errorHandler } from './errors.js'
import categoriesRouter from './entities/categories/router.js'
import recipesRouter from './entities/recipes/router.js'
import areasRouter from './entities/areas/router.js'
import ingredientsRouter from './entities/ingredients/router.js'

const app = express()

app.use(express.json())

app.use('/api/categories', categoriesRouter)
app.use('/api/recipes', recipesRouter)
app.use('/api/areas', areasRouter)
app.use('/api/ingredients', ingredientsRouter)

app.use((req, res, next) => next(notFound(`${req.method} ${req.path}`)))
app.use(errorHandler)

export { app }
