<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get, remove } from './api.js'

const route = useRoute()
const router = useRouter()
const { data: category, status, error, load } = useLoad(get)
const deleteError = ref('')

watchEffect(() => {
  if (route.params.id) load(route.params.id)
})

async function onDelete() {
  if (!confirm(`Apagar a categoria "${category.value.name}"?`)) return
  deleteError.value = ''
  try {
    await remove(route.params.id)
    router.push('/categories')
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <p><RouterLink to="/categories">← Voltar às Categorias</RouterLink></p>

  <p v-if="status === 'loading'">A carregar…</p>
  <p v-else-if="status === 'error'">Erro: {{ error }}</p>

  <template v-else-if="status === 'ready' && category">
    <div class="header">
      <img v-if="category.thumb" :src="category.thumb" :alt="category.name" width="80" />
      <h2>{{ category.name }}</h2>
    </div>
    <p v-if="category.description">{{ category.description }}</p>

    <p>
      <strong>Receita em destaque:</strong>
      <RouterLink v-if="category.featuredRecipe" :to="`/recipes/${category.featuredRecipe._id}`">
        {{ category.featuredRecipe.strMeal }}
      </RouterLink>
      <span v-else> nenhuma</span>
    </p>

    <div class="actions">
      <RouterLink :to="`/categories/${category._id}/edit`">Editar</RouterLink>
      <button type="button" @click="onDelete">Apagar</button>
    </div>
    <p v-if="deleteError" class="error">{{ deleteError }}</p>
  </template>
</template>

<style scoped>
.header { display: flex; align-items: center; gap: 1rem; }
img { border-radius: 6px; }
.actions { display: flex; gap: 1rem; align-items: center; margin-top: 1.5rem; }
.error { color: #c00; }
</style>
