import mongoose from 'mongoose'
import { CONTINENTS } from './schema.js'

// embutido: um prato de exemplo só faz sentido dentro da área (como as tags)
const mealSchema = new mongoose.Schema({
  idMeal: { type: String, required: true, trim: true },
  strMeal: { type: String, required: true, trim: true, minlength: [2, 'at least 2 characters'] },
  strMealThumb: { type: String, trim: true, default: '' },
}, { _id: false })

// o que um DOCUMENTO pode ter
const areaSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: [3, 'at least 3 characters'] },
  country: { type: String, trim: true, uppercase: true, minlength: 2, maxlength: 2 },
  continent: { type: String, enum: CONTINENTS, default: 'Europe' },
  description: { type: String, required: true, trim: true, minlength: [5, 'at least 5 characters'] },
  meals: { type: [mealSchema], default: [] },
  // referência: cada área guarda o _id do seu ingrediente característico
  signatureIngredient: { type: mongoose.Schema.Types.ObjectId, ref: 'Ingredient', default: null },
}, { timestamps: true })

export const Area = mongoose.model('Area', areaSchema) // modelo 'Area' → coleção 'areas'
