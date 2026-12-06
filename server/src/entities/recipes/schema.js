import { z } from 'zod'

const objectId = z.string({ message: 'must be text' }).regex(/^[0-9a-f]{24}$/i, 'id inválido')

export const recipeSchema = z.object({
  idMeal: z.string().trim().optional(),
  strMeal: z.string({ message: 'must be text' }).trim().min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  category: objectId,
  strArea: z.string().trim().optional().default(''),
  strInstructions: z.string({ message: 'must be text' }).trim().min(10, 'As instruções devem ter pelo menos 10 caracteres.'),
  strMealThumb: z.string().trim().url('URL inválido').optional().or(z.literal('')),
})

export const recipePatchSchema = recipeSchema.partial()

export const listQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: objectId.optional(),
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10),
})
