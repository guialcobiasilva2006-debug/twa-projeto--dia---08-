import { notFound } from '../../errors.js'

export const recipes = [
  {
    id: 1,
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strCategory: 'Chicken',
    strArea: 'Japanese',
    strInstructions: 'Preheat oven to 350 degrees F. Mix soy sauce, water, brown sugar, ginger and garlic...',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  },
  {
    id: 2,
    idMeal: '52771',
    strMeal: 'Spicy Arrabiata Penne',
    strCategory: 'Vegetarian',
    strArea: 'Italian',
    strInstructions: 'Bring a large pot of water to a boil. Add kosher salt to the boiling water, then add the pasta...',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
  },
  {
    id: 3,
    idMeal: '52768',
    strMeal: 'Apple Frangipan Tart',
    strCategory: 'Dessert',
    strArea: 'British',
    strInstructions: 'Preheat the oven to 200C/180C Fan/Gas 6. Put the biscuits in a large re-sealable freezer bag...',
    strMealThumb: 'https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg',
  },
]

export const nextId = () => Math.max(0, ...recipes.map((r) => r.id)) + 1

export function indexOf(id) {
  const i = recipes.findIndex((r) => r.id === Number(id))
  if (i === -1) throw notFound(`recipe ${id} not found`)
  return i
}