import mongoose from 'mongoose'
import { config } from './config.js'
import { seed as seedCategories } from './entities/categories/seed.js'
import { seed as seedIngredients } from './entities/ingredients/seed.js'

async function main() {
  await mongoose.connect(config.mongoUri)
  console.log('Connected to MongoDB for seeding')

  await seedCategories()
  await seedIngredients()

  await mongoose.disconnect()
  console.log('Seed complete')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
