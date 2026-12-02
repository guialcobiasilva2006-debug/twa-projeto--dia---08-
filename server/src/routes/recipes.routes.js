import { Router } from 'express'
import { z } from 'zod'
import { Recipe } from '../models/recipe.model.js'
import { Category } from '../models/category.model.js'
import { notFound, HttpError } from '../errors.js'
import { validateBody, isObjectId } from '../validate.js'

const router = Router()

const recipeSchema = z.object({
  strMeal: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres.'),
  category: z
    .string()
    .trim()
    .refine(isObjectId, 'ID de categoria inválido (ObjectId esperado).'),
  strArea: z.string().trim().optional().default(''),
  strInstructions: z.string().trim().optional().default(''),
  strMealThumb: z
    .string()
    .trim()
    .refine((val) => !val || /^https?:\/\/.+/.test(val), 'URL da imagem inválido.')
    .optional()
    .default(''),
})

// GET /api/recipes?page=1&q=...
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const limit = 10
    const skip = (page - 1) * limit
    const q = (req.query.q || '').trim()

    const filter = q
      ? {
          $or: [
            { strMeal: { $regex: q, $options: 'i' } },
            { strArea: { $regex: q, $options: 'i' } },
          ],
        }
      : {}

    const recipes = await Recipe.find(filter)
      .populate('category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    res.json(recipes)
  } catch (err) {
    next(err)
  }
})

// GET /api/recipes/:id
router.get('/:id', async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('category')
    if (!recipe) throw notFound('Receita não encontrada')
    res.json(recipe)
  } catch (err) {
    next(err)
  }
})

// POST /api/recipes
router.post('/', validateBody(recipeSchema), async (req, res, next) => {
  try {
    const categoryExists = await Category.exists({ _id: req.body.category })
    if (!categoryExists) {
      return res.status(400).json({ errors: { category: 'A categoria indicada não existe.' } })
    }

    const created = await Recipe.create(req.body)
    const populated = await created.populate('category')
    res.status(201).json(populated)
  } catch (err) {
    next(err)
  }
})

// PUT /api/recipes/:id
router.put('/:id', validateBody(recipeSchema), async (req, res, next) => {
  try {
    const categoryExists = await Category.exists({ _id: req.body.category })
    if (!categoryExists) {
      return res.status(400).json({ errors: { category: 'A categoria indicada não existe.' } })
    }

    const updated = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('category')

    if (!updated) throw notFound('Receita não encontrada')
    res.json(updated)
  } catch (err) {
    next(err)
  }
})

// DELETE /api/recipes/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id)
    if (!deleted) throw notFound('Receita não encontrada')
    res.status(204).end()
  } catch (err) {
    next(err)
  }
})

export default router