import mongoose from 'mongoose'
import { z, ZodError } from 'zod'

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export const notFound = (what = 'not found') => new HttpError(404, what)

export const fieldErrors = (zodError) =>
  Object.fromEntries(
    Object.entries(z.flattenError(zodError).fieldErrors).map(([field, msgs]) => [field, msgs[0]])
  )

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({ errors: fieldErrors(err) })
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(404).json({ error: 'not found' })
  }
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.fromEntries(
      Object.entries(err.errors).map(([k, v]) => [k, v.message])
    )
    return res.status(400).json({ errors })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid JSON body' })
  }
  const status = err.status ?? 500
  if (status >= 500) console.error(err)
  res.status(status).json({ error: status >= 500 ? 'internal error' : err.message })
}