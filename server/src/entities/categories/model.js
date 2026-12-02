import mongoose from 'mongoose'

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'O nome é obrigatório'],
      trim: true,
      minlength: [2, 'O nome deve ter pelo menos 2 caracteres'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    thumb: {
      type: String,
      trim: true,
      default: '',
    },
    featuredRecipe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Recipe',
      default: null,
    },
  },
  { timestamps: true }
)

export const Category = mongoose.model('Category', categorySchema)
