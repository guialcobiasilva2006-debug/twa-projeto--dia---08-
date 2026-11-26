import { z } from 'zod'

const mealSchema = z.object({
  idMeal: z.string().trim().min(1, 'idMeal is required'),
  strMeal: z.string().trim().min(2, 'at least 2 characters'),
  strMealThumb: z.string().trim().url('must be a valid URL'),
})

export const areaSchema = z.object({
  strArea: z.string().trim().min(2, 'at least 2 characters'),
  meals: z.array(mealSchema).default([]),
})

export const areaPatchSchema = areaSchema.partial()