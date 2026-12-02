import { z } from 'zod'

export const categorySchema = z.object({
  name: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres'),
  description: z.string().trim().optional().default(''),
  thumb: z.string().trim().optional().default(''),
  featuredRecipe: z.string().regex(/^[0-9a-f]{24}$/i, 'id inválido').optional().nullable().default(null),
})
