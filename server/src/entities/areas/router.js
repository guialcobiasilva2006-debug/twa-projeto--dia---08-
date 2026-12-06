import { Router } from 'express'
import { validate } from '../../validate.js'
import { notFound } from '../../errors.js'
import { Area } from './model.js'
import '../ingredients/model.js' // regista o modelo 'Ingredient' para o populate
import { areaSchema, areaPatchSchema, listQuerySchema } from './schema.js'

const router = Router()

// GET /api/areas?q=ita&continent=Europe&page=1&limit=5
router.get('/', async (req, res) => {
  const { q, continent, page, limit = 20 } = listQuerySchema.parse(req.query)

  const filter = {}
  if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' }
  if (continent) filter.continent = continent

  const query = Area.find(filter).sort('name')
  if (page === undefined) return res.json(await query)

  const count = await Area.countDocuments(filter)
  const pages = Math.max(1, Math.ceil(count / limit))
  if (page > pages) throw notFound(`page ${page} of ${pages}`)
  const results = await query.skip((page - 1) * limit).limit(limit)
  res.json({ count, page, pages, results })
})

// GET /api/areas/:id — com a relação resolvida
router.get('/:id', async (req, res) => {
  const area = await Area.findById(req.params.id)
    .populate('signatureIngredient', 'name category')
    .orFail(notFound('area not found'))
  res.json(area)
})

router.post('/', validate(areaSchema), async (req, res) => {
  const area = await Area.create(req.body)
  res.status(201).location(`/api/areas/${area._id}`).json(area)
})

const opts = { returnDocument: 'after', runValidators: true }

router.put('/:id', validate(areaSchema), async (req, res) => {
  const area = await Area.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(notFound('area not found'))
  res.json(area)
})

router.patch('/:id', validate(areaPatchSchema), async (req, res) => {
  const area = await Area.findByIdAndUpdate(req.params.id, req.body, opts)
    .orFail(notFound('area not found'))
  res.json(area)
})

router.delete('/:id', async (req, res) => {
  await Area.findByIdAndDelete(req.params.id).orFail(notFound('area not found'))
  res.status(204).end()
})

export default router
