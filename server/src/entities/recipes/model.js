import mongoose from 'mongoose'

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  thumb: { type: String, trim: true, default: '' },
}, { timestamps: true })

export const Recipe = mongoose.model('Recipe', recipeSchema)
