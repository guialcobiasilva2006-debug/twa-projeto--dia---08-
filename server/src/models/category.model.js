import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema({
  strCategory: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },
})

export const Category = mongoose.models.Category || mongoose.model('Category', categorySchema)