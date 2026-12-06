<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, remove } from './api.js'

const route = useRoute()
const router = useRouter()

const recipe = ref(null)
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref('')
const deleting = ref(false)

async function loadRecipe(id) {
  status.value = 'loading'
  error.value = ''
  try {
    recipe.value = await get(id)
    status.value = 'ready'
  } catch (err) {
    error.value = err.status === 404 ? 'Receita não encontrada.' : (err.message || 'Erro ao carregar receita.')
    status.value = 'error'
  }
}

async function handleDelete() {
  if (!recipe.value || deleting.value) return
  const ok = window.confirm(`Tens a certeza que queres apagar "${recipe.value.strMeal}"?`)
  if (!ok) return

  deleting.value = true
  error.value = ''
  try {
    await remove(recipe.value._id)
    await router.push('/recipes')
  } catch (err) {
    error.value = err.message || 'Erro ao apagar receita.'
    status.value = 'error'
    deleting.value = false
  }
}

watchEffect(() => {
  if (route.params.id) loadRecipe(route.params.id)
})
</script>

<template>
  <div style="padding: 20px;">
    <p v-if="status === 'loading'">A carregar detalhes da receita...</p>

    <p v-else-if="status === 'error'" style="color: red;">
      Erro: {{ error }}
    </p>

    <div v-else-if="status === 'ready' && recipe">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
        <h2 style="margin: 0;">{{ recipe.strMeal }}</h2>
        <div style="display: flex; gap: 8px;">
          <RouterLink
            :to="`/recipes/${recipe._id}/edit`"
            style="padding: 6px 12px; background: #0066cc; color: white; text-decoration: none; border-radius: 4px;"
          >
            Editar
          </RouterLink>
          <button
            type="button"
            :disabled="deleting"
            @click="handleDelete"
            style="padding: 6px 12px; background: #c00; color: white; border: none; border-radius: 4px; cursor: pointer;"
          >
            {{ deleting ? 'A apagar...' : 'Apagar' }}
          </button>
        </div>
      </div>

      <p style="margin-top: 12px;">
        <strong>Categoria:</strong>
        <!-- a relação resolvida pelo populate no servidor -->
        <RouterLink v-if="recipe.category" :to="`/categories/${recipe.category._id}`">{{ recipe.category.name }}</RouterLink>
        <span v-else>Desconhecida</span>
        | <strong>Origem:</strong> {{ recipe.strArea || 'Desconhecida' }}
      </p>

      <img
        v-if="recipe.strMealThumb"
        :src="recipe.strMealThumb"
        alt="Imagem da receita"
        style="width: 250px; border-radius: 8px; margin: 15px 0; display: block;"
      />

      <h3>Instruções:</h3>
      <p style="white-space: pre-line; max-width: 650px;">{{ recipe.strInstructions }}</p>

      <p style="margin-top: 20px;">
        <RouterLink to="/recipes">Voltar à lista</RouterLink>
      </p>
    </div>
  </div>
</template>