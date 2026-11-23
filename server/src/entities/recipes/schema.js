import { z } from 'zod'

export const recipeSchema = z.object({
  strMeal: z.string('must be text').trim().min(3, 'at least 3 characters'),
  strCategory: z.string('must be text').trim().min(1, 'category is required'),
  strArea: z.string('must be text').trim().min(1, 'area is required'),
  strInstructions: z.string('must be text').trim().min(10, 'instructions too short'),
  strMealThumb: z.string().url('invalid URL').optional().or(z.literal('')),
})

export const recipePatchSchema = recipeSchema.partial()