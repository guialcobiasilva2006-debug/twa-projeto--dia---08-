import mongoose from 'mongoose'
import { Category } from './models/category.model.js'
import { Recipe } from './models/recipe.model.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/twa-projeto'

const initialCategories = [
  'Seafood',
  'Dessert',
  'Beef',
  'Chicken',
  'Pasta',
  'Vegetarian',
  'Pork',
  'Lamb',
]

const initialRecipes = [
  {
    strMeal: 'Bacalhau à Brás',
    categoryName: 'Seafood',
    strArea: 'Portuguese',
    strInstructions:
      'Demolhar e desfiar o bacalhau. Refogar cebola e alho em azeite, juntar o bacalhau, a batata palha e envolver com os ovos batidos até ficarem cremosos.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/1529444830.jpg',
  },
  {
    strMeal: 'Spaghetti Carbonara',
    categoryName: 'Pasta',
    strArea: 'Italian',
    strInstructions:
      'Cozer a massa al dente. Saltear guanciale, misturar gemas com queijo pecorino e envolver tudo fora do lume com um pouco da água da cozedura.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg',
  },
  {
    strMeal: 'Pastéis de Nata',
    categoryName: 'Dessert',
    strArea: 'Portuguese',
    strInstructions:
      'Forrar formas com massa folhada, preparar o creme de leite, gemas, açúcar e limão, encher as formas e assar em forno bem quente.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/uttupv1511386320.jpg',
  },
  {
    strMeal: 'Tacos al Pastor',
    categoryName: 'Pork',
    strArea: 'Mexican',
    strInstructions:
      'Marinar carne de porco com especiarias e ananás, grelhar bem e servir em tortilhas de milho com coentros e cebola.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/uvuyxu1503067369.jpg',
  },
  {
    strMeal: 'Beef Wellington',
    categoryName: 'Beef',
    strArea: 'British',
    strInstructions:
      'Selar o lombo de vaca, cobrir com duxelles de cogumelos e presunto, envolver em massa folhada e levar ao forno.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/vvpprx1487325699.jpg',
  },
  {
    strMeal: 'Ratatouille',
    categoryName: 'Vegetarian',
    strArea: 'French',
    strInstructions:
      'Fatiar beringela, curgete, pimento e tomate, dispor sobre molho de tomate temperado com ervas de Provença e assar.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/wrpwuu1511786491.jpg',
  },
  {
    strMeal: 'Pad Thai',
    categoryName: 'Seafood',
    strArea: 'Thai',
    strInstructions:
      'Saltear camarão e noodles de arroz com molho de tamarindo, molho de peixe, ovo, rebentos de soja e amendoim picado.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/uuuspp1511297945.jpg',
  },
  {
    strMeal: 'Chicken Teriyaki',
    categoryName: 'Chicken',
    strArea: 'Japanese',
    strInstructions:
      'Dourar pedaços de frango na frigideira e glacear com molho teriyaki de soja, mirin e gengibre.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  },
  {
    strMeal: 'Chocolate Brownie',
    categoryName: 'Dessert',
    strArea: 'American',
    strInstructions:
      'Derreter chocolate negro com manteiga, juntar ovos, açúcar e farinha e levar ao forno até ficar húmido no interior.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/yypvst1511386427.jpg',
  },
  {
    strMeal: 'Moussaka',
    categoryName: 'Lamb',
    strArea: 'Greek',
    strInstructions:
      'Alternar camadas de beringela assada, carne de borrego estufada e molho béchamel, gratinando no forno.',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/ctg8jd1585563097.jpg',
  },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)

  const categoryMap = {}
  for (const name of initialCategories) {
    const cat = await Category.findOneAndUpdate(
      { strCategory: name },
      { $setOnInsert: { strCategory: name } },
      { upsert: true, new: true }
    )
    categoryMap[name] = cat._id
  }

  for (const item of initialRecipes) {
    const { categoryName, ...rest } = item
    await Recipe.findOneAndUpdate(
      { strMeal: item.strMeal },
      { $set: { ...rest, category: categoryMap[categoryName] } },
      { upsert: true, new: true }
    )
  }

  console.log('Seed concluído com sucesso!')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('Erro no seed:', err)
  process.exit(1)
})