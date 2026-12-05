<script setup>
import { ref, watch, onMounted } from 'vue'
import { list } from './api.js'

const ingredients = ref([])
const page = ref(1)
const pages = ref(1)
const searchQuery = ref('')
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref('')

async function loadIngredients() {
  status.value = 'loading'
  error.value = ''
  try {
    const data = await list({ page: page.value, q: searchQuery.value.trim() })
    ingredients.value = data.results ?? []
    pages.value = data.pages ?? 1
    status.value = 'ready'
  } catch (err) {
    error.value = err.message || 'Erro ao carregar ingredientes.'
    status.value = 'error'
  }
}

function handleSearch() {
  page.value = 1
  loadIngredients()
}

watch(page, () => {
  loadIngredients()
})

onMounted(loadIngredients)
</script>

<template>
  <div style="padding: 20px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
      <h2 style="margin: 0;">Ingredientes</h2>
      <RouterLink
        to="/ingredients/new"
        style="padding: 8px 14px; background: #42b883; color: white; text-decoration: none; border-radius: 4px;"
      >
        + Novo Ingrediente
      </RouterLink>
    </div>

    <form @submit.prevent="handleSearch" style="display: flex; gap: 8px; margin-bottom: 18px; max-width: 420px;">
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Pesquisar ingrediente..."
        style="flex: 1; padding: 6px 10px;"
      />
      <button type="submit" style="padding: 6px 12px; cursor: pointer;">
        Pesquisar
      </button>
    </form>

    <p v-if="status === 'loading'">A carregar ingredientes...</p>

    <p v-else-if="status === 'error'" style="color: red;">
      Erro ao carregar: {{ error }}
      <button type="button" @click="loadIngredients()" style="margin-left: 8px; cursor: pointer;">
        Retry
      </button>
    </p>

    <template v-else-if="status === 'ready'">
      <ul v-if="ingredients.length" style="padding-left: 20px;">
        <li v-for="ingredient in ingredients" :key="ingredient._id" style="margin-bottom: 10px;">
          <RouterLink :to="`/ingredients/${ingredient._id}`">
            <strong>{{ ingredient.name }}</strong>
          </RouterLink>
          <span>
            — Categoria: {{ ingredient.category || 'Desconhecida' }}
            | Calorias/100g: {{ ingredient.caloriesPer100g ?? 'N/D' }}
          </span>
        </li>
      </ul>

      <p v-else style="color: #666;">
        Nenhum ingrediente encontrado{{ searchQuery ? ` para "${searchQuery}"` : '' }}.
      </p>

      <div style="display: flex; align-items: center; gap: 10px; margin-top: 16px;">
        <button type="button" :disabled="page <= 1" @click="page--" style="padding: 6px 12px; cursor: pointer;">
          Anterior
        </button>
        <span>Página {{ page }} de {{ pages }}</span>
        <button type="button" :disabled="page >= pages" @click="page++" style="padding: 6px 12px; cursor: pointer;">
          Seguinte
        </button>
      </div>
    </template>
  </div>
</template>