import mongoose from 'mongoose'

const recipeSchema = new mongoose.Schema(
  {
    strMeal: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    strArea: {
      type: String,
      trim: true,
      default: '',
    },
    strInstructions: {
      type: String,
      trim: true,
      default: '',
    },
    strMealThumb: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
)

export const Recipe = mongoose.models.Recipe || mongoose.model('Recipe', recipeSchema)