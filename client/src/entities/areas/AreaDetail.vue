<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLoad } from '../../composables/useLoad.js'
import { get, remove } from './api.js'

const route = useRoute()
const router = useRouter()
const { data: area, status, error, load } = useLoad(get)
const deleteError = ref('')

watchEffect(() => {
  if (route.params.id) load(route.params.id)
})

async function onDelete() {
  if (!confirm(`Apagar a área "${area.value.name}"?`)) return
  deleteError.value = ''
  try {
    await remove(route.params.id)
    router.push('/areas')
  } catch (err) {
    deleteError.value = err.message
  }
}
</script>

<template>
  <div style="padding: 20px;">
    <p><RouterLink to="/areas">← Voltar às Áreas/Origens</RouterLink></p>

    <p v-if="status === 'loading'">A carregar…</p>
    <p v-else-if="status === 'error'">Erro: {{ error }}</p>

    <template v-else-if="status === 'ready' && area">
      <h2>{{ area.name }}</h2>
      <p class="meta">{{ area.country || '—' }} · {{ area.continent }}</p>
      <p>{{ area.description }}</p>

      <p>
        <strong>Ingrediente característico:</strong>
        <!-- a relação resolvida pelo populate no servidor -->
        <RouterLink v-if="area.signatureIngredient" :to="`/ingredients/${area.signatureIngredient._id}`">
          {{ area.signatureIngredient.name }} ({{ area.signatureIngredient.category }})
        </RouterLink>
        <span v-else> nenhum</span>
      </p>

      <h3>Pratos de exemplo</h3>
      <ul v-if="area.meals?.length">
        <li v-for="meal in area.meals" :key="meal.idMeal" style="margin-bottom: 12px;">
          <img
            v-if="meal.strMealThumb"
            :src="meal.strMealThumb"
            :alt="meal.strMeal"
            width="50"
            style="vertical-align: middle; margin-right: 10px; border-radius: 4px;"
          />
          <strong>{{ meal.strMeal }}</strong>
        </li>
      </ul>
      <p v-else>Sem pratos de exemplo.</p>

      <div class="actions">
        <RouterLink :to="`/areas/${area._id}/edit`">Editar</RouterLink>
        <button type="button" @click="onDelete">Apagar</button>
      </div>
      <p v-if="deleteError" style="color: red;">{{ deleteError }}</p>
    </template>
  </div>
</template>

<style scoped>
.meta { color: #666; }
.actions { display: flex; gap: 1rem; align-items: center; margin-top: 1.5rem; }
</style>
