import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import CategoryList from './entities/categories/CategoryList.vue'
import CategoryDetail from './entities/categories/CategoryDetail.vue'
import CategoryForm from './entities/categories/CategoryForm.vue'
import RecipeList from './entities/recipes/RecipeList.vue'
import RecipeDetail from './entities/recipes/RecipeDetail.vue'
import RecipeForm from './entities/recipes/RecipeForm.vue'
import IngredientList from './entities/ingredients/IngredientList.vue'
import IngredientDetail from './entities/ingredients/IngredientDetail.vue'
import IngredientForm from './entities/ingredients/IngredientForm.vue'
import AreaList from './entities/areas/AreaList.vue'
import AreaDetail from './entities/areas/AreaDetail.vue'
import AreaForm from './entities/areas/AreaForm.vue'
// mantém aqui os imports das outras entidades do grupo (Categories, Areas, Ingredients)

const routes = [
  { path: '/', component: Home },
  { path: '/recipes', component: RecipeList },
  { path: '/recipes/new', component: RecipeForm },
  { path: '/recipes/:id', component: RecipeDetail },
  { path: '/recipes/:id/edit', component: RecipeForm },
  { path: '/ingredients', component: IngredientList },
  { path: '/ingredients/:id', component: IngredientDetail },
  { path: '/ingredients/:id/edit', component: IngredientForm },
  { path: '/ingredients/new', component: IngredientForm },
  { path: '/areas', component: AreaList },
  { path: '/areas/new', component: AreaForm },
  { path: '/areas/:id', component: AreaDetail },
  { path: '/areas/:id/edit', component: AreaForm },
  { path: '/categories', component: CategoryList },
  { path: '/categories/new', component: CategoryForm },
  { path: '/categories/:id', component: CategoryDetail },
  { path: '/categories/:id/edit', component: CategoryForm },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})