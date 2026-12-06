import { Router } from 'express'
import { Category } from './model.js'
import { categorySchema } from './schema.js'
import { validate } from '../../validate.js'
import { HttpError } from '../../errors.js'

const router = Router()

// GET /api/categories?page=1&q=beef
router.get('/', async (req, res) => {
  const page = req.query.page ? Math.max(1, Number(req.query.page)) : undefined
  const limit = 10

  const filter = {}
  if (req.query.q) filter.name = { $regex: req.query.q, $options: 'i' }

  const query = Category.find(filter).sort('name')

  if (page === undefined) return res.json(await query)

  const count = await Category.countDocuments(filter)
  const pages = Math.max(1, Math.ceil(count / limit))
  if (page > pages) throw new HttpError(404, `page ${page} of ${pages}`)

  const results = await query.skip((page - 1) * limit).limit(limit)
  res.json({ count, page, pages, results })
})

// GET /api/categories/:id
router.get('/:id', async (req, res) => {
  const category = await Category.findById(req.params.id)
    .populate('featuredRecipe', 'strMeal strMealThumb')
    .orFail(new HttpError(404, 'Categoria não encontrada'))

  res.json(category)
})

// POST /api/categories
router.post('/', validate(categorySchema), async (req, res) => {
  const category = await Category.create(req.body)
  res.status(201).location(`/api/categories/${category._id}`).json(category)
})

const opts = { returnDocument: 'after', runValidators: true }

// PUT /api/categories/:id
router.put('/:id', validate(categorySchema), async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(new HttpError(404, 'Categoria não encontrada'))

  res.json(category)
})

// DELETE /api/categories/:id
router.delete('/:id', async (req, res) => {
  await Category.findByIdAndDelete(req.params.id).orFail(
    new HttpError(404, 'Categoria não encontrada')
  )
  res.status(204).end()
})

export default router
