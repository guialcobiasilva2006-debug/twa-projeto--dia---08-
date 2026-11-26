import { Router } from 'express'
import { areas } from './data.js'
import { validate } from '../../validate.js'
import { notFound } from '../../errors.js'
import { areaSchema } from './schema.js'

const router = Router()

router.get('/', (req, res) => {
  res.json(areas)
})

router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const item = areas.find((i) => i.id === id)
  if (!item) throw notFound(`area ${req.params.id} not found`)
  res.json(item)
})

router.post('/', validate(areaSchema), (req, res) => {
  const id = Math.max(0, ...areas.map((i) => i.id)) + 1
  const item = {
    id,
    ...req.body,
  }

  areas.push(item)
  res.status(201).json(item)
})

export default router