import express from 'express'
import { errorHandler, notFound } from './errors.js'
import recipesRouter from './entities/recipes/router.js'

export const app = express()

app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})

app.use(express.json())

app.use('/api/recipes', recipesRouter)

app.use((req, res, next) => {
  next(notFound(`no route for ${req.method} ${req.originalUrl}`))
})

app.use(errorHandler)