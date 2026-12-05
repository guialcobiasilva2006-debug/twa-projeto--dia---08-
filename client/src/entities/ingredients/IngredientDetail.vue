<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, remove } from './api.js'

const route = useRoute()
const router = useRouter()

const ingredient = ref(null)
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref('')
const deleting = ref(false)

async function loadIngredient(id) {
  status.value = 'loading'
  error.value = ''
  try {
    ingredient.value = await get(id)
    status.value = 'ready'
  } catch (err) {
    error.value = err.status === 404 ? 'Ingrediente não encontrado.' : (err.message || 'Erro ao carregar ingrediente.')
    status.value = 'error'
  }
}

async function handleDelete() {
  if (!ingredient.value || deleting.value) return
  const ok = window.confirm(`Tens a certeza que queres apagar "${ingredient.value.name}"?`)
  if (!ok) return

  deleting.value = true
  error.value = ''
  try {
    await remove(ingredient.value._id)
    await router.push('/ingredients')
  } catch (err) {
    error.value = err.message || 'Erro ao apagar ingrediente.'
    status.value = 'error'
    deleting.value = false
  }
}

watchEffect(() => {
  if (route.params.id) loadIngredient(route.params.id)
})
</script>

<template>
  <div style="padding: 20px;">
    <p v-if="status === 'loading'">A carregar detalhes do ingrediente...</p>

    <p v-else-if="status === 'error'" style="color: red;">
      Erro: {{ error }}
    </p>

    <div v-else-if="status === 'ready' && ingredient">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
        <h2 style="margin: 0;">{{ ingredient.name }}</h2>
        <div style="display: flex; gap: 8px;">
          <RouterLink
            :to="`/ingredients/${ingredient._id}/edit`"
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
        <strong>Categoria:</strong> {{ ingredient.category || 'Desconhecida' }}
        | <strong>Calorias/100g:</strong> {{ ingredient.caloriesPer100g ?? 'N/D' }}
      </p>

      <p v-if="ingredient.recipe">
        <strong>Receita:</strong>
        <RouterLink :to="`/recipes/${ingredient.recipe._id}`">{{ ingredient.recipe.strMeal }}</RouterLink>
      </p>

      <h3>Descrição:</h3>
      <p style="white-space: pre-line; max-width: 650px;">{{ ingredient.description || 'Sem descrição.' }}</p>

      <p style="margin-top: 20px;">
        <RouterLink to="/ingredients">Voltar à lista</RouterLink>
      </p>
    </div>
  </div>
</template>