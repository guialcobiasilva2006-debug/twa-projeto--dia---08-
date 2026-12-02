import express from 'express'
import recipesRouter from './routes/recipes.routes.js'
import { notFound, errorHandler } from './errors.js'

const app = express()

app.use(express.json())

app.use('/api/recipes', recipesRouter)

app.use((req, res, next) => {
  next(notFound())
})

app.use(errorHandler)

export default app