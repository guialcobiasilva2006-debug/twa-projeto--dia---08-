import mongoose from 'mongoose'
import '../categories/model.js' // regista o modelo Category para o populate

const recipeSchema = new mongoose.Schema(
  {
    idMeal: { type: String, trim: true, default: '' }, // id original no TheMealDB (opcional)
    strMeal: {
      type: String,
      required: [true, 'O nome da receita é obrigatório.'],
      trim: true,
      minlength: [3, 'O nome deve ter pelo menos 3 caracteres.'],
    },
    // relação: cada receita pertence a uma categoria
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'A categoria é obrigatória.'],
    },
    strArea: { type: String, trim: true, default: '' },
    strInstructions: {
      type: String,
      required: [true, 'As instruções são obrigatórias.'],
      trim: true,
      minlength: [10, 'As instruções devem ter pelo menos 10 caracteres.'],
    },
    strMealThumb: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
)

export const Recipe = mongoose.model('Recipe', recipeSchema)
