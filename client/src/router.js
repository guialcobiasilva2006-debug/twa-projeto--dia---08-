import { createRouter, createWebHistory } from 'vue-router'
import Home from './Home.vue'
import RecipeList from './entities/recipes/RecipeList.vue'
import RecipeDetail from './entities/recipes/RecipeDetail.vue'
import RecipeForm from './entities/recipes/RecipeForm.vue'
// mantém aqui os imports das outras entidades do grupo (Categories, Areas, Ingredients)

const routes = [
  { path: '/', component: Home },
  { path: '/recipes', component: RecipeList },
  { path: '/recipes/new', component: RecipeForm },
  { path: '/recipes/:id', component: RecipeDetail },
  { path: '/recipes/:id/edit', component: RecipeForm },
  // mantém aqui as rotas das outras entidades do grupo
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})