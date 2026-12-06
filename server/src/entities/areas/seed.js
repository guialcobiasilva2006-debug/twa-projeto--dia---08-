import { readFile } from 'node:fs/promises'
import { Area } from './model.js'
import { Ingredient } from '../ingredients/model.js'

// tem de correr DEPOIS do seed dos ingredientes: as áreas apontam para eles
export async function seed() {
  const data = JSON.parse(await readFile(new URL('../../../data/areas.json', import.meta.url), 'utf8'))

  // no JSON o ingrediente vem pelo nome (campo natural); aqui troca-se pelo _id
  const docs = []
  for (const { signatureIngredient, ...area } of data) {
    const ingredient = signatureIngredient
      ? await Ingredient.findOne({ name: signatureIngredient })
      : null
    docs.push({ ...area, signatureIngredient: ingredient?._id ?? null })
  }

  await Area.deleteMany({})
  const areas = await Area.insertMany(docs)
  console.log(`Seeded ${areas.length} areas`)
}
