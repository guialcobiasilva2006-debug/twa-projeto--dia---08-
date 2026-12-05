import { z } from 'zod'

export const ingredientSchema = z.object({
  name: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres'),
  category: z.enum(['Vegetal', 'Fruta', 'Carne', 'Lacticínios', 'Outro'], {
    message: 'Categoria inválida',
  }),
  caloriesPer100g: z.number().min(0, 'As calorias não podem ser negativas').optional(),
  description: z.string().trim().optional().default(''),
  recipe: z.string().regex(/^[0-9a-f]{24}$/i, 'id inválido').optional().nullable().default(null),
})