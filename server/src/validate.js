import mongoose from 'mongoose'

export const validateBody = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body)
    next()
  } catch (err) {
    next(err)
  }
}

export const isObjectId = (val) => mongoose.Types.ObjectId.isValid(val)