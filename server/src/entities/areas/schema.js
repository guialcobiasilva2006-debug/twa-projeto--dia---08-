import { z } from 'zod'

// partilhado com o model.js: as mesmas regras nos dois ficheiros
export const CONTINENTS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

const mealSchema = z.object({
  idMeal: z.string().trim().min(1, 'idMeal is required'),
  strMeal: z.string().trim().min(2, 'at least 2 characters'),
  strMealThumb: z.string().trim().url('must be a valid URL'),
})

// o que um PEDIDO pode trazer
export const areaSchema = z.object({
  name: z.string({ message: 'must be text' }).trim().min(3, 'at least 3 characters'),
  country: z.string().trim().regex(/^[A-Za-z]{2}$/, 'must be a 2-letter code').toUpperCase().optional(),
  continent: z.enum(CONTINENTS, { message: `must be one of ${CONTINENTS.join(', ')}` }).optional(),
  description: z.string({ message: 'must be text' }).trim().min(5, 'at least 5 characters'),
  meals: z.array(mealSchema).default([]),
  signatureIngredient: z.string().regex(/^[0-9a-f]{24}$/i, 'invalid id').nullable().optional(),
})

export const areaPatchSchema = areaSchema.partial()

// GET /api/areas?q=&continent=&page=&limit=
export const listQuerySchema = z.object({
  q: z.string().trim().optional(),
  continent: z.enum(CONTINENTS).optional(),
  page: z.coerce.number().int().min(1, 'must be >= 1').optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
})
