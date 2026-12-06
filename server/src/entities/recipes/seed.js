import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { Recipe } from './model.js'
import { Category } from '../categories/model.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(
  readFileSync(join(__dirname, '../../../data/recipes.json'), 'utf-8')
)

// corre depois do seed das categorias: o JSON usa o nome da categoria, aqui passa a _id
export async function seed() {
  const categories = await Category.find({}, 'name')
  const idByName = new Map(categories.map((c) => [c.name, c._id]))

  const docs = data.map((r) => {
    const category = idByName.get(r.category)
    if (!category) throw new Error(`recipe "${r.strMeal}": category "${r.category}" not found`)
    return { ...r, category }
  })

  await Recipe.deleteMany({})
  const recipes = await Recipe.insertMany(docs)
  console.log(`Seeded ${recipes.length} recipes`)

  // relação Category.featuredRecipe: a primeira receita de cada categoria fica em destaque
  for (const c of categories) {
    const featured = recipes.find((r) => r.category.equals(c._id))
    if (featured) await Category.updateOne({ _id: c._id }, { featuredRecipe: featured._id })
  }
}
