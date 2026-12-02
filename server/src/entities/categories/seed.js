import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { Category } from './model.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(
  readFileSync(join(__dirname, '../../../data/categories.json'), 'utf-8')
)

export async function seed() {
  await Category.deleteMany({})
  await Category.insertMany(data)
  console.log(`Seeded ${data.length} categories`)
}
