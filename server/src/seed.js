import mongoose from 'mongoose'
import { config } from './config.js'
import { seed as seedCategories } from './entities/categories/seed.js'
import { seed as seedRecipes } from './entities/recipes/seed.js'
import { seed as seedIngredients } from './entities/ingredients/seed.js'
import { seed as seedAreas } from './entities/areas/seed.js'

async function main() {
  await mongoose.connect(config.mongoUri)
  console.log('Connected to MongoDB for seeding')

  await seedCategories()
  await seedRecipes() // depois das categorias: cada receita aponta para uma
  await seedIngredients()
  await seedAreas() // depois dos ingredientes: as áreas apontam para eles

  await mongoose.disconnect()
  console.log('Seed complete')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
