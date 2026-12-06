import { Router } from 'express'
import { validate } from '../../validate.js'
import { notFound } from '../../errors.js'
import { Recipe } from './model.js'
import { Category } from '../categories/model.js'
import { recipeSchema, recipePatchSchema, listQuerySchema } from './schema.js'

const router = Router()

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// a categoria indicada tem de existir: senão 400 com o erro no campo category
const badCategory = async (id) => Boolean(id) && !(await Category.exists({ _id: id }))
const categoryError = { errors: { category: 'A categoria indicada não existe.' } }

// GET /api/recipes?page=1&q=chicken&category=<id>
// com page → { count, page, pages, results }; sem page → array
router.get('/', async (req, res) => {
  const { q, category, page, limit } = listQuerySchema.parse(req.query)

  const filter = {}
  if (q) filter.strMeal = { $regex: escapeRegex(q), $options: 'i' }
  if (category) filter.category = category

  const query = Recipe.find(filter).sort('strMeal').populate('category', 'name')
  if (page === undefined) return res.json(await query)

  const count = await Recipe.countDocuments(filter)
  const pages = Math.max(1, Math.ceil(count / limit))
  const results = await query.skip((page - 1) * limit).limit(limit)
  res.json({ count, page, pages, results })
})

// GET /api/recipes/:id — com a categoria resolvida
router.get('/:id', async (req, res) => {
  const recipe = await Recipe.findById(req.params.id)
    .populate('category', 'name thumb')
    .orFail(notFound('recipe not found'))
  res.json(recipe)
})

router.post('/', validate(recipeSchema), async (req, res) => {
  if (await badCategory(req.body.category)) return res.status(400).json(categoryError)
  const recipe = await Recipe.create(req.body)
  res.status(201).location(`/api/recipes/${recipe._id}`).json(recipe)
})

const opts = { returnDocument: 'after', runValidators: true }

router.put('/:id', validate(recipeSchema), async (req, res) => {
  if (await badCategory(req.body.category)) return res.status(400).json(categoryError)
  const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(notFound('recipe not found'))
  res.json(recipe)
})

router.patch('/:id', validate(recipePatchSchema), async (req, res) => {
  if (await badCategory(req.body.category)) return res.status(400).json(categoryError)
  const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(notFound('recipe not found'))
  res.json(recipe)
})

router.delete('/:id', async (req, res) => {
  await Recipe.findByIdAndDelete(req.params.id).orFail(notFound('recipe not found'))
  res.status(204).end()
})

export default router
