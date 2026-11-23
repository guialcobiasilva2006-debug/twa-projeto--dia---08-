import { Router } from 'express'
import { validate } from '../../validate.js'
import { recipes, nextId, indexOf } from './data.js'
import { recipeSchema, recipePatchSchema } from './schema.js'

const router = Router()

router.get('/', (req, res) => {
  res.json(recipes)
})

router.get('/:id', (req, res) => {
  res.json(recipes[indexOf(req.params.id)])
})

router.post('/', validate(recipeSchema), (req, res) => {
  const item = { ...req.body, id: nextId() }
  recipes.push(item)
  res.status(201).location(`/api/recipes/${item.id}`).json(item)
})

router.put('/:id', validate(recipeSchema), (req, res) => {
  const i = indexOf(req.params.id)
  recipes[i] = { ...req.body, id: recipes[i].id }
  res.json(recipes[i])
})

router.patch('/:id', validate(recipePatchSchema), (req, res) => {
  const i = indexOf(req.params.id)
  recipes[i] = { ...recipes[i], ...req.body, id: recipes[i].id }
  res.json(recipes[i])
})

router.delete('/:id', (req, res) => {
  recipes.splice(indexOf(req.params.id), 1)
  res.status(204).end()
})

export default router