<script setup>
import { ref, watch, onMounted } from 'vue'
import { list } from './api.js'

const recipes = ref([])
const pages = ref(1)
const count = ref(0)
const page = ref(1)
const searchQuery = ref('')
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref('')

async function loadRecipes() {
  status.value = 'loading'
  error.value = ''
  try {
    const data = await list({ page: page.value, q: searchQuery.value.trim() })
    // o servidor devolve { count, page, pages, results }
    recipes.value = data.results
    pages.value = data.pages
    count.value = data.count
    status.value = 'ready'
  } catch (err) {
    error.value = err.message || 'Erro ao carregar receitas.'
    status.value = 'error'
  }
}

function handleSearch() {
  page.value = 1
  loadRecipes()
}

watch(page, () => {
  loadRecipes()
})

onMounted(loadRecipes)
</script>

<template>
  <div style="padding: 20px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
      <h2 style="margin: 0;">Receitas</h2>
      <RouterLink
        to="/recipes/new"
        style="padding: 8px 14px; background: #42b883; color: white; text-decoration: none; border-radius: 4px;"
      >
        + Nova Receita
      </RouterLink>
    </div>

    <form @submit.prevent="handleSearch" style="display: flex; gap: 8px; margin-bottom: 18px; max-width: 420px;">
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Pesquisar receita..."
        style="flex: 1; padding: 6px 10px;"
      />
      <button type="submit" style="padding: 6px 12px; cursor: pointer;">
        Pesquisar
      </button>
    </form>

    <p v-if="status === 'loading'">A carregar receitas...</p>

    <p v-else-if="status === 'error'" style="color: red;">
      Erro ao carregar: {{ error }}
      <button type="button" @click="loadRecipes()" style="margin-left: 8px; cursor: pointer;">
        Retry
      </button>
    </p>

    <template v-else-if="status === 'ready'">
      <ul v-if="recipes.length" style="padding-left: 20px;">
        <li v-for="recipe in recipes" :key="recipe._id" style="margin-bottom: 10px;">
          <RouterLink :to="`/recipes/${recipe._id}`">
            <strong>{{ recipe.strMeal }}</strong>
          </RouterLink>
          <span>
            — Categoria: {{ recipe.category?.name || 'Desconhecida' }}
            | Origem: {{ recipe.strArea || 'Desconhecida' }}
          </span>
        </li>
      </ul>

      <p v-else style="color: #666;">
        Nenhuma receita encontrada{{ searchQuery ? ` para "${searchQuery}"` : '' }}.
      </p>

      <div style="display: flex; align-items: center; gap: 10px; margin-top: 16px;">
        <button type="button" :disabled="page <= 1" @click="page--" style="padding: 6px 12px; cursor: pointer;">
          Anterior
        </button>
        <span>Página {{ page }} de {{ pages }} · {{ count }} receitas</span>
        <button type="button" :disabled="page >= pages" @click="page++" style="padding: 6px 12px; cursor: pointer;">
          Seguinte
        </button>
      </div>
    </template>
  </div>
</template>