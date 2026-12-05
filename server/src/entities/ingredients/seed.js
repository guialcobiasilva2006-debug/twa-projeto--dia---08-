import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { Ingredient } from './model.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(
  readFileSync(join(__dirname, '../../../data/ingredients.json'), 'utf-8')
)

export async function seed() {
  await Ingredient.deleteMany({})
  await Ingredient.insertMany(data)
  console.log(`Seeded ${data.length} ingredients`)
}