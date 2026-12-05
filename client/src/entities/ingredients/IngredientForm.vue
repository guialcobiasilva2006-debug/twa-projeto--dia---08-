<script setup>
import { reactive, ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { get, create, update } from './api.js'

const emit = defineEmits(['save'])
const route = useRoute()
const router = useRouter()

const CATEGORIES = ['Vegetal', 'Fruta', 'Carne', 'Lacticínios', 'Outro']

const isEdit = computed(() => Boolean(route.params.id))

const draft = reactive({
  name: '',
  category: '',
  caloriesPer100g: '',
  description: '',
  recipe: '',
})

const serverErrors = ref({})
const generalError = ref('')
const loadingItem = ref(false)
const submitting = ref(false)

const clientErrors = computed(() => {
  const e = {}
  if (draft.name.trim().length < 2) e.name = 'O nome deve ter pelo menos 2 caracteres.'
  if (!draft.category) e.category = 'A categoria é obrigatória.'
  if (draft.caloriesPer100g !== '' && Number(draft.caloriesPer100g) < 0) {
    e.caloriesPer100g = 'As calorias não podem ser negativas.'
  }
  return e
})

const errors = computed(() => ({
  ...clientErrors.value,
  ...serverErrors.value,
}))

const isValid = computed(() => Object.keys(clientErrors.value).length === 0)

async function initForm() {
  serverErrors.value = {}
  generalError.value = ''

  if (!isEdit.value) {
    draft.name = ''
    draft.category = ''
    draft.caloriesPer100g = ''
    draft.description = ''
    draft.recipe = ''
    return
  }

  loadingItem.value = true
  try {
    const existing = await get(route.params.id)
    draft.name = existing.name ?? ''
    draft.category = existing.category ?? ''
    draft.caloriesPer100g = existing.caloriesPer100g ?? ''
    draft.description = existing.description ?? ''
    draft.recipe = existing.recipe?._id ?? existing.recipe ?? ''
  } catch (err) {
    generalError.value = err.message || 'Erro ao carregar ingrediente.'
  } finally {
    loadingItem.value = false
  }
}

async function handleSubmit() {
  serverErrors.value = {}
  generalError.value = ''

  if (!isValid.value || submitting.value) return
  submitting.value = true

  const payload = {
    name: draft.name.trim(),
    category: draft.category,
    description: draft.description.trim(),
    recipe: draft.recipe.trim() || null,
  }
  if (draft.caloriesPer100g !== '') payload.caloriesPer100g = Number(draft.caloriesPer100g)

  try {
    if (isEdit.value) {
      const updated = await update(route.params.id, payload)
      emit('save', updated)
      await router.push(`/ingredients/${updated._id || route.params.id}`)
    } else {
      const created = await create(payload)
      emit('save', created)
      await router.push(`/ingredients/${created._id}`)
    }
  } catch (err) {
    if (err.status === 400 && err.errors && typeof err.errors === 'object') {
      serverErrors.value = err.errors
    } else {
      generalError.value = err.message || 'Erro ao guardar ingrediente.'
    }
  } finally {
    submitting.value = false
  }
}

watchEffect(() => {
  initForm()
})
</script>

<template>
  <div style="padding: 20px;">
    <h2>{{ isEdit ? 'Editar Ingrediente' : 'Adicionar Novo Ingrediente' }}</h2>

    <p v-if="loadingItem">A carregar ingrediente...</p>
    <p v-if="generalError" style="color: red; font-size: 0.9rem;">{{ generalError }}</p>

    <form
      v-if="!loadingItem"
      @submit.prevent="handleSubmit"
      novalidate
      style="display: flex; flex-direction: column; gap: 10px; max-width: 400px;"
    >
      <div>
        <label>Nome do Ingrediente: *</label><br>
        <input v-model.trim="draft.name" style="width: 100%; padding: 6px;" />
        <span v-if="errors.name" style="color: red; font-size: 0.85rem;">{{ errors.name }}</span>
      </div>

      <div>
        <label>Categoria: *</label><br>
        <select v-model="draft.category" style="width: 100%; padding: 6px;">
          <option value="" disabled>Escolhe uma categoria</option>
          <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
        </select>
        <span v-if="errors.category" style="color: red; font-size: 0.85rem;">{{ errors.category }}</span>
      </div>

      <div>
        <label>Calorias por 100g:</label><br>
        <input v-model="draft.caloriesPer100g" type="number" min="0" style="width: 100%; padding: 6px;" />
        <span v-if="errors.caloriesPer100g" style="color: red; font-size: 0.85rem;">{{ errors.caloriesPer100g }}</span>
      </div>

      <div>
        <label>Descrição:</label><br>
        <textarea v-model.trim="draft.description" rows="4" style="width: 100%; padding: 6px;"></textarea>
        <span v-if="errors.description" style="color: red; font-size: 0.85rem;">{{ errors.description }}</span>
      </div>

      <div>
        <label>ID da Receita (ObjectId, opcional):</label><br>
        <input
          v-model.trim="draft.recipe"
          placeholder="ex.: 6b0d6f7e3ce861f280556b0b"
          style="width: 100%; padding: 6px;"
        />
        <span v-if="errors.recipe" style="color: red; font-size: 0.85rem;">{{ errors.recipe }}</span>
      </div>

      <button
        type="submit"
        :disabled="!isValid || submitting"
        style="padding: 10px; background: #42b883; color: white; border: none; border-radius: 4px; cursor: pointer;"
      >
        {{ submitting ? 'A guardar...' : (isEdit ? 'Guardar Alterações' : 'Guardar Ingrediente') }}
      </button>
    </form>

    <p style="margin-top: 15px;">
      <RouterLink to="/ingredients">Voltar à lista</RouterLink>
    </p>
  </div>
</template>