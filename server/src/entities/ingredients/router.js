import { Router } from 'express'
import { Ingredient } from './model.js'
import { ingredientSchema } from './schema.js'
import { validate } from '../../validate.js'
import { HttpError } from '../../errors.js'

const router = Router()

// GET /api/ingredients?page=1&q=chicken
router.get('/', async (req, res) => {
  const page = req.query.page === undefined
    ? undefined
    : Math.max(1, Number.parseInt(req.query.page, 10) || 1)
  const limit = 10

  const filter = {}
  if (req.query.q) {
    const q = String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    filter.name = { $regex: q, $options: 'i' }
  }

  const query = Ingredient.find(filter).sort('name')

  if (page === undefined) return res.json(await query)

  const count = await Ingredient.countDocuments(filter)
  const pages = Math.max(1, Math.ceil(count / limit))
  if (page > pages) throw new HttpError(404, `page ${page} of ${pages}`)

  const results = await query.skip((page - 1) * limit).limit(limit)
  res.json({ count, page, pages, results })
})

// GET /api/ingredients/:id
router.get('/:id', async (req, res) => {
  const ingredient = await Ingredient.findById(req.params.id)
    .populate('recipe', 'strMeal strMealThumb')
    .orFail(new HttpError(404, 'Ingrediente não encontrado'))

  res.json(ingredient)
})

// POST /api/ingredients
router.post('/', validate(ingredientSchema), async (req, res) => {
  const ingredient = await Ingredient.create(req.body)
  res.status(201).location(`/api/ingredients/${ingredient._id}`).json(ingredient)
})

const opts = { returnDocument: 'after', runValidators: true }

// PUT /api/ingredients/:id
router.put('/:id', validate(ingredientSchema), async (req, res) => {
  const ingredient = await Ingredient.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(new HttpError(404, 'Ingrediente não encontrado'))

  res.json(ingredient)
})

// DELETE /api/ingredients/:id
router.delete('/:id', async (req, res) => {
  await Ingredient.findByIdAndDelete(req.params.id).orFail(
    new HttpError(404, 'Ingrediente não encontrado')
  )
  res.status(204).end()
})

export default router